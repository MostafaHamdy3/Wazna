export { BMI_THRESHOLDS, REFERENCE_BMI, bmi, bmiCategory } from './bmi';
export { bmr } from './bmr';
export {
  ACTIVITY_FACTORS,
  CALORIE_FLOOR,
  FAT_SHARE,
  GOAL_ADJUSTMENT,
  KCAL_PER_G,
  WATER_ML_PER_KG,
} from './constants';
export { computeTargets, explainTargets, type TargetsBreakdown } from './targets';
export {
  ACTIVITIES,
  GOALS,
  PROFILE_LIMITS,
  SEXES,
  type Activity,
  type BmiCategory,
  type Goal,
  type Profile,
  type Sex,
  type Targets,
} from './types';
export {
  EMPTY_TOTALS,
  dailyProgress,
  waterGlasses,
  type DailyProgress,
  type MacroProgress,
  type MacroTotals,
  type WaterGlasses,
} from './daily-progress';
export { MEAL_TIMES, isMealTime, type MealTime } from './meal-time';
