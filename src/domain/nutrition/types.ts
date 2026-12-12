export type Sex = 'male' | 'female';
export type Activity = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
export type Goal = 'lose' | 'maintain' | 'gain';
export type BmiCategory = 'underweight' | 'normal' | 'overweight' | 'obese';

export const SEXES = ['male', 'female'] as const satisfies readonly Sex[];
export const ACTIVITIES = [
  'sedentary',
  'light',
  'moderate',
  'active',
  'very_active',
] as const satisfies readonly Activity[];
export const GOALS = ['lose', 'maintain', 'gain'] as const satisfies readonly Goal[];

/** Accepted input ranges (§11.1, widened by the owner on 2026-11-29). */
export const PROFILE_LIMITS = {
  age: { min: 7, max: 100 },
  /** Below this age the adult formulas are only a rough guide (shown as a note on O7). */
  adultAge: 18,
  heightCm: { min: 30, max: 250 },
  weightKg: { min: 10, max: 250 },
  nameMaxLength: 40,
} as const;

export interface Profile {
  name?: string;
  sex: Sex;
  age: number;
  heightCm: number;
  weightKg: number;
  activity: Activity;
  goal: Goal;
}

export interface Targets {
  bmr: number;
  tdee: number;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  waterMl: number;
  bmi: number;
  bmiCategory: BmiCategory;
  calorieFloorApplied: boolean;
}
