import { MEAL_TIMES, type MealTime } from '@/domain/nutrition';

import type { LogEntry } from './log-entry';

/** One T1 meal card: the list row unit (always 4, in fixed order). */
export interface MealSection {
  mealTime: MealTime;
  kcal: number;
  entries: LogEntry[];
}

/** Groups the day's entries by meal, keeping DB order inside each meal. */
export const buildMealSections = (entries: readonly LogEntry[]): MealSection[] =>
  MEAL_TIMES.map((mealTime) => {
    const items = entries.filter((e) => e.mealTime === mealTime);
    return { mealTime, kcal: items.reduce((sum, e) => sum + e.kcal, 0), entries: items };
  });
