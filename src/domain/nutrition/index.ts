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
export {
  FOOD_CATEGORIES,
  isFoodCategory,
  type FoodCategory,
  type StoredFoodCategory,
} from './food-category';
export { MEAL_TIMES, isMealTime, mealTimeAt, type MealTime } from './meal-time';
export {
  KCAL_MISMATCH_TOLERANCE,
  hasKcalMismatch,
  kcalFromMacros,
  macroSplit,
  per100g,
  scale,
  type MacroSplit,
  type Macros,
} from './scaling';
export {
  DONE_KCAL,
  SUGGESTION_LIMITS,
  remainingMacros,
  suggestFoods,
  type Suggestion,
  type SuggestionCandidate,
  type SuggestionReason,
  type SuggestionsResult,
} from './suggestions';
