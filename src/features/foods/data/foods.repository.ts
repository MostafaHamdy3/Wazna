import type { MealTime } from '@/domain/nutrition';
import type { OnlineFood } from '@/features/food-search';
import { createRepositoryContext } from '@/shared/lib/create-repository-context';

import type { CustomFoodInput } from '../model/custom-food-mapping';
import type { Food, FoodCounts, FoodQuery } from '../model/food';

/** Foods (§12.4). */
export interface FoodsRepository {
  search: (query: FoodQuery) => Promise<Food[]>;
  /** Totals for the T2 tabs, independent of the current search. */
  counts: () => Promise<FoodCounts>;
  /** Foods that fit a meal time (their `meal_times` include it, or are NULL = any). */
  listForMeal: (mealTime: MealTime) => Promise<Food[]>;
  getById: (id: string) => Promise<Food | null>;
  setFavorite: (id: string, favorite: boolean) => Promise<void>;
  /** Returns the new food's id (`custom:<uuid>`). */
  createCustom: (input: CustomFoodInput) => Promise<string>;
  /** Only touches custom foods. */
  updateCustom: (id: string, input: CustomFoodInput) => Promise<void>;
  /**
   * Saves an online result as `usda:<id>` / `off:<code>` (S1 «احفظ في أكلاتي» or logging it).
   * Updates values on a repeat save but keeps `is_favorite` and `created_at`.
   */
  upsertOnline: (food: OnlineFood) => Promise<void>;
  /** Only deletes custom foods; their log entries keep their snapshot (ON DELETE SET NULL). */
  deleteCustom: (id: string) => Promise<void>;
}

export const [FoodsRepositoryProvider, useFoodsRepository] =
  createRepositoryContext<FoodsRepository>('FoodsRepository');
