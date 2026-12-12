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
