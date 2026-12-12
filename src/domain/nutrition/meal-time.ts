export type MealTime = 'breakfast' | 'lunch' | 'dinner' | 'snack';

/** Display order of the meal sections (T1, S1 chips). */
export const MEAL_TIMES = [
  'breakfast',
  'lunch',
  'dinner',
  'snack',
] as const satisfies readonly MealTime[];

export const isMealTime = (value: unknown): value is MealTime =>
  typeof value === 'string' && (MEAL_TIMES as readonly string[]).includes(value);

/**
 * The meal that fits a local hour (§15 step 2): 05–10 breakfast · 11–15 lunch · 16–17 snack ·
 * 18–22 dinner · otherwise snack.
 */
export const mealTimeAt = (hour: number): MealTime => {
  if (hour >= 5 && hour < 11) return 'breakfast';
  if (hour >= 11 && hour < 16) return 'lunch';
  if (hour >= 18 && hour < 23) return 'dinner';
  return 'snack';
};
