import type { Activity, Goal, Sex } from './types';

/** TDEE multipliers (§11.2 step 2). */
export const ACTIVITY_FACTORS: Record<Activity, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

/** kcal added to TDEE per goal (§11.2 step 3). */
export const GOAL_ADJUSTMENT: Record<Goal, number> = { lose: -500, maintain: 0, gain: 300 };

/** Minimum daily calories when losing weight (§11.2 step 3). */
export const CALORIE_FLOOR: Record<Sex, number> = { male: 1500, female: 1200 };

/** Protein grams per kg (§11.2 step 5). */
export const PROTEIN_FACTORS: Record<Goal, { sedentary: number; other: number }> = {
  lose: { sedentary: 1.6, other: 2.0 },
  maintain: { sedentary: 0.8, other: 1.6 },
  gain: { sedentary: 1.6, other: 1.8 },
};

/** Fat share of calories, and the lowered share used when carbs would drop too low (§11.2). */
export const FAT_SHARE = { default: 0.25, lowered: 0.2 } as const;
export const MIN_CARBS_G = 50;

export const KCAL_PER_G = { protein: 4, carbs: 4, fat: 9 } as const;

/** Water: ml per kg, rounded to this step (§11.2 step 8). */
export const WATER_ML_PER_KG = 35;
export const WATER_ROUND_ML = 250;

/** Calories are rounded to the nearest 10 (§11.2 step 3). */
export const CALORIES_ROUND = 10;
