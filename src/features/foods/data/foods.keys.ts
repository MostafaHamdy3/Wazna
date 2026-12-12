import type { MealTime } from '@/domain/nutrition';

import type { FoodQuery } from '../model/food';

/** React Query keys for foods (§7.2). Invalidate `foodKeys.all` after a food write. */
export const foodKeys = {
  all: ['foods'] as const,
  lists: ['foods', 'list'] as const,
  list: (query: FoodQuery) => ['foods', 'list', query] as const,
  /** Under `lists`, so favorite toggles update it like any other list. */
  meal: (mealTime: MealTime) => ['foods', 'list', 'meal', mealTime] as const,
  counts: ['foods', 'counts'] as const,
  detail: (id: string) => ['foods', 'detail', id] as const,
};
