import { toCustomFoodForm, toCustomFoodInput } from '../model/custom-food-mapping';
import { customFoodSchema, customFoodErrorKey } from '../model/custom-food.schema';
import type { Food } from '../model/food';
import { foodsEmptyKind } from '../model/foods-empty';
import { parseFoodId, parseLogTarget } from '../model/route-params';

const form = {
  name: ' شاورما فراخ ',
  otherName: 'Chicken shawarma',
  servingLabel: 'سندوتش',
  servingG: '٢٠٠',
  kcal: '380',
  protein: '32',
  carbs: '28',
  fat: '14٫5',
  category: 'fast_food' as const,
};

describe('route params (§9.2)', () => {
  it('accepts known food id formats only', () => {
    expect(parseFoodId('seed:koshary')).toBe('seed:koshary');
    expect(parseFoodId('custom:6f1c-aa')).toBe('custom:6f1c-aa');
    expect(parseFoodId('evil:1')).toBeNull();
    expect(parseFoodId("seed:x' OR 1=1")).toBeNull();
    expect(parseFoodId(['seed:a', 'seed:b'])).toBeNull();
  });

  it('keeps a valid meal/date and drops invalid ones', () => {
    expect(parseLogTarget({ mealTime: 'lunch', date: '2026-12-12' })).toEqual({
      mealTime: 'lunch',
      date: '2026-12-12',
    });
    expect(parseLogTarget({ mealTime: 'brunch', date: '2026-13-45' })).toEqual({
      mealTime: undefined,
      date: undefined,
    });
  });
});

describe('S3 custom food', () => {
  it('parses Arabic digits and trims text', () => {
    const values = customFoodSchema.parse(form);
    expect(values).toMatchObject({ name: 'شاورما فراخ', servingG: 200, fat: 14.5 });
  });

  it('rejects missing and out-of-range values with i18n keys', () => {
    const result = customFoodSchema.safeParse({
      ...form,
      name: '  ',
      servingG: '0',
      kcal: '',
      category: undefined,
    });
    const messages = Object.fromEntries(
      (result.error?.issues ?? []).map((i) => [i.path[0], i.message]),
    );
    expect(messages).toMatchObject({
      name: 'required',
      servingG: 'servingRange',
      kcal: 'required',
      category: 'category',
    });
    expect(customFoodErrorKey('Invalid input')).toBe('number');
  });

  it('saves per 100 g, names by UI language', () => {
    const values = customFoodSchema.parse(form);
    expect(toCustomFoodInput(values, 'ar')).toEqual({
      nameAr: 'شاورما فراخ',
      nameEn: 'Chicken shawarma',
      category: 'fast_food',
      servingG: 200,
      servingLabel: 'سندوتش',
      per100g: { kcal: 190, protein: 16, carbs: 14, fat: 7.3 },
    });
    expect(toCustomFoodInput({ ...values, otherName: '' }, 'en')).toMatchObject({
      nameAr: null,
      nameEn: 'شاورما فراخ',
    });
  });

  it('fills the edit form per serving', () => {
    const food: Food = {
      id: 'custom:1',
      source: 'custom',
      nameAr: 'شاورما فراخ',
      nameEn: null,
      category: 'fast_food',
      mealTimes: null,
      per100g: { kcal: 190, protein: 16, carbs: 14, fat: 7 },
      servingG: 200,
      servingLabelAr: 'سندوتش',
      servingLabelEn: 'سندوتش',
      isEstimate: false,
      isFavorite: false,
    };
    expect(toCustomFoodForm(food, 'ar')).toEqual({
      name: 'شاورما فراخ',
      otherName: '',
      servingLabel: 'سندوتش',
      servingG: '200',
      kcal: '380',
      protein: '32',
      carbs: '28',
      fat: '14',
      category: 'fast_food',
    });
    // English UI with no English name: the Arabic one becomes the main name.
    expect(toCustomFoodForm(food, 'en')).toMatchObject({ name: 'شاورما فراخ', otherName: '' });
  });
});

describe('T2 empty state', () => {
  it('picks the state that matches the query', () => {
    expect(foodsEmptyKind({ text: 'xyz', tab: 'favorites' })).toBe('search');
    expect(foodsEmptyKind({ text: '', tab: 'favorites' })).toBe('favorites');
    expect(foodsEmptyKind({ text: ' ', tab: 'mine' })).toBe('mine');
    expect(foodsEmptyKind({ text: '', tab: 'all' })).toBe('category');
  });
});
