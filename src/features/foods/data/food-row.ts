import { isMealTime, type MealTime, type StoredFoodCategory } from '@/domain/nutrition';

import type { Food, FoodSource } from '../model/food';

/** Columns every food read selects. Constants only, never user values. */
export const FOOD_COLUMNS = `id, source, name_ar, name_en, category, meal_times, kcal_100g,
  protein_100g, carbs_100g, fat_100g, serving_g, serving_label_ar, serving_label_en,
  is_estimate, is_favorite`;

export interface FoodRow {
  id: string;
  source: string;
  name_ar: string | null;
  name_en: string | null;
  category: string;
  meal_times: string | null;
  kcal_100g: number;
  protein_100g: number;
  carbs_100g: number;
  fat_100g: number;
  serving_g: number;
  serving_label_ar: string | null;
  serving_label_en: string | null;
  is_estimate: number;
  is_favorite: number;
}

const parseMealTimes = (csv: string | null): MealTime[] | null => {
  if (!csv) return null;
  const meals = csv.split(',').filter(isMealTime);
  return meals.length > 0 ? meals : null;
};

export const toFood = (row: FoodRow): Food => ({
  id: row.id,
  // The CHECK constraint guarantees the source; the cast keeps the type narrow.
  source: row.source as FoodSource,
  nameAr: row.name_ar,
  nameEn: row.name_en,
  category: row.category as StoredFoodCategory,
  mealTimes: parseMealTimes(row.meal_times),
  per100g: {
    kcal: row.kcal_100g,
    protein: row.protein_100g,
    carbs: row.carbs_100g,
    fat: row.fat_100g,
  },
  servingG: row.serving_g,
  servingLabelAr: row.serving_label_ar,
  servingLabelEn: row.serving_label_en,
  isEstimate: row.is_estimate === 1,
  isFavorite: row.is_favorite === 1,
});
