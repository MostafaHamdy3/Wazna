import { isFoodCategory, per100g, scale, type FoodCategory, type Macros } from '@/domain/nutrition';
import type { Language } from '@/shared/i18n';

import type { CustomFoodFormValues, CustomFoodValues } from './custom-food.schema';
import type { Food } from './food';

/** What the repository stores for a custom food (values per 100 g). */
export interface CustomFoodInput {
  nameAr: string | null;
  nameEn: string | null;
  category: FoodCategory;
  servingG: number;
  /** Written in the user's own words; used for both languages. */
  servingLabel: string | null;
  per100g: Macros;
}

const orNull = (s: string) => (s === '' ? null : s);

/** S3 save: the UI-language name goes to its column, the other name to the other one. */
export const toCustomFoodInput = (
  values: CustomFoodValues,
  language: Language,
): CustomFoodInput => {
  const other = orNull(values.otherName);
  return {
    nameAr: language === 'ar' ? values.name : other,
    nameEn: language === 'ar' ? other : values.name,
    category: values.category,
    servingG: values.servingG,
    servingLabel: orNull(values.servingLabel),
    per100g: per100g(values, values.servingG),
  };
};

/** S3 edit mode: a saved custom food back into per-serving form text. */
export const toCustomFoodForm = (food: Food, language: Language): CustomFoodFormValues => {
  const serving = scale(food.per100g, food.servingG);
  const [name, other] =
    language === 'ar' ? [food.nameAr, food.nameEn] : [food.nameEn, food.nameAr];
  return {
    name: name ?? other ?? '',
    otherName: name ? (other ?? '') : '',
    servingLabel: (language === 'ar' ? food.servingLabelAr : food.servingLabelEn) ?? '',
    // String(), not a formatter: thousands separators would not parse back.
    servingG: String(food.servingG),
    kcal: String(serving.kcal),
    protein: String(serving.protein),
    carbs: String(serving.carbs),
    fat: String(serving.fat),
    category: isFoodCategory(food.category) ? food.category : undefined,
  };
};
