import { normalizeOffProduct, offSearchResponseSchema } from '../data/off/off.normalize';
import { mapValid } from '../data/sanitize';
import { normalizeUsdaFood, usdaSearchResponseSchema } from '../data/usda/usda.normalize';
import offSearch from './fixtures/off-search.json';
import usdaFood from './fixtures/usda-food.json';
import usdaSearch from './fixtures/usda-search.json';

describe('USDA normalizer', () => {
  const foods = mapValid(usdaSearchResponseSchema.parse(usdaSearch).foods, normalizeUsdaFood);

  it('maps valid search items by nutrientId, per 100 g, default serving 100 g', () => {
    expect(foods[0]).toEqual({
      id: 'usda:170379',
      source: 'usda',
      sourceRef: '170379',
      nameAr: null,
      nameEn: 'Broccoli, raw',
      brand: null,
      per100g: { kcal: 34, protein: 2.8, carbs: 6.6, fat: 0.4 },
      servingG: 100,
    });
  });

  it('falls back to the Atwater kcal (2047) and strips control/bidi characters', () => {
    expect(foods[1]).toMatchObject({
      id: 'usda:2345678',
      nameEn: 'Chicken breast, grilled evil',
      brand: 'Some Farm',
      per100g: { kcal: 165, protein: 31, carbs: 0, fat: 0 },
    });
  });

  it('drops items without kcal and malformed items, and clamps absurd values', () => {
    expect(foods.map((f) => f.id)).toEqual(['usda:170379', 'usda:2345678', 'usda:1000']);
    expect(foods[2]?.per100g).toEqual({ kcal: 900, protein: 0, carbs: 0, fat: 100 });
  });

  it('reads the details shape (nested nutrient.id + amount)', () => {
    expect(normalizeUsdaFood(usdaFood)?.per100g).toEqual({
      kcal: 34,
      protein: 2.8,
      carbs: 6.6,
      fat: 0.4,
    });
  });

  it('rejects a malformed response', () => {
    expect(usdaSearchResponseSchema.safeParse({ foods: 'nope' }).success).toBe(false);
    expect(normalizeUsdaFood(null)).toBeNull();
  });
});

describe('Open Food Facts normalizer', () => {
  const foods = mapValid(offSearchResponseSchema.parse(offSearch).products, normalizeOffProduct);

  it('maps names, first brand, numeric-string serving', () => {
    expect(foods[0]).toEqual({
      id: 'off:3560071458720',
      source: 'off',
      sourceRef: '3560071458720',
      nameAr: null,
      nameEn: 'Halloumi',
      brand: 'Carrefour',
      per100g: { kcal: 332, protein: 22, carbs: 2.1, fat: 26 },
      servingG: 60,
    });
  });

  it('puts an Arabic generic name in nameAr, converts kJ to kcal, numeric codes become strings', () => {
    expect(foods[1]).toMatchObject({
      id: 'off:6221007000000',
      nameAr: 'جبنة حلوم',
      nameEn: 'Halloumi cheese',
      per100g: { kcal: 240, protein: 24, carbs: 0, fat: 15.5 },
      servingG: 100,
    });
  });

  it('drops products missing kcal or protein, unsafe codes and non-objects', () => {
    expect(foods).toHaveLength(2);
  });
});
