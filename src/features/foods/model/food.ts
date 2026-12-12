import type { Macros, MealTime, StoredFoodCategory } from '@/domain/nutrition';
import type { Language } from '@/shared/i18n';

export type FoodSource = 'seed' | 'custom' | 'usda' | 'off';

/** One `foods` row as the UI uses it (§12.2). Values are per 100 g. */
export interface Food {
  id: string;
  source: FoodSource;
  nameAr: string | null;
  nameEn: string | null;
  category: StoredFoodCategory;
  /** null = fits any meal. */
  mealTimes: MealTime[] | null;
  per100g: Macros;
  servingG: number;
  servingLabelAr: string | null;
  servingLabelEn: string | null;
  isEstimate: boolean;
  isFavorite: boolean;
}

/** T2 tabs: الكل · المفضلة · أكلاتي (custom + saved online foods). */
export type FoodTab = 'all' | 'favorites' | 'mine';
export const FOOD_TABS = ['all', 'favorites', 'mine'] as const satisfies readonly FoodTab[];

/** Sources listed under «أكلاتي» (§13.2). */
export const MY_FOOD_SOURCES = ['custom', 'usda', 'off'] as const satisfies readonly FoodSource[];

export interface FoodQuery {
  text: string;
  /** A seed category, or null for all. */
  category: StoredFoodCategory | null;
  tab: FoodTab;
  /** Alphabetical order follows the UI language. */
  language: Language;
}

export interface FoodCounts {
  all: number;
  favorites: number;
  mine: number;
}

/** Only user-created foods can be edited or deleted. */
export const isCustomFood = (food: Pick<Food, 'source'>) => food.source === 'custom';
