import { bmi, bmiCategory } from './bmi';
import { bmr } from './bmr';
import {
  ACTIVITY_FACTORS,
  CALORIE_FLOOR,
  CALORIES_ROUND,
  GOAL_ADJUSTMENT,
  WATER_ML_PER_KG,
  WATER_ROUND_ML,
} from './constants';
import { proteinPlan, splitFatAndCarbs } from './macros';
import { round2, roundTo } from './rounding';
import type { Profile, Targets } from './types';

/** The intermediate values behind each target, for the O7 «how we calculated» card. */
export interface TargetsBreakdown {
  targets: Targets;
  activityFactor: number;
  goalAdjustment: number;
  /** TDEE + goal adjustment, before the floor and rounding. */
  caloriesBeforeFloor: number;
  /** The floor used, or null when it wasn't needed. */
  calorieFloor: number | null;
  /** Protein grams per kg. */
  proteinFactor: number;
  /** Actual weight, or the reference weight `25 × m²` when BMI ≥ 30. */
  proteinWeightKg: number;
  usesReferenceWeight: boolean;
  /** Share of calories from fat: 0.25, or 0.2 when carbs would drop below 50 g. */
  fatShare: number;
}

/** Daily targets plus the steps that produced them (§11.2). Pure and cheap. */
export const explainTargets = (profile: Profile): TargetsBreakdown => {
  const { sex, weightKg, heightCm, activity, goal } = profile;

  const rawBmr = bmr(profile);
  const activityFactor = ACTIVITY_FACTORS[activity];
  const rawTdee = rawBmr * activityFactor;

  const goalAdjustment = GOAL_ADJUSTMENT[goal];
  const caloriesBeforeFloor = rawTdee + goalAdjustment;
  const floorApplied = goal === 'lose' && caloriesBeforeFloor < CALORIE_FLOOR[sex];
  const calories = roundTo(floorApplied ? CALORIE_FLOOR[sex] : caloriesBeforeFloor, CALORIES_ROUND);

  const bmiValue = bmi(weightKg, heightCm);
  const protein = proteinPlan({ weightKg, heightCm, bmi: bmiValue, activity, goal });
  const { fatG, carbsG, fatShare } = splitFatAndCarbs(calories, protein.proteinG);

  return {
    targets: {
      bmr: round2(rawBmr),
      tdee: round2(rawTdee),
      calories,
      proteinG: protein.proteinG,
      carbsG,
      fatG,
      waterMl: roundTo(weightKg * WATER_ML_PER_KG, WATER_ROUND_ML),
      bmi: bmiValue,
      bmiCategory: bmiCategory(bmiValue),
      calorieFloorApplied: floorApplied,
    },
    activityFactor,
    goalAdjustment,
    caloriesBeforeFloor,
    calorieFloor: floorApplied ? CALORIE_FLOOR[sex] : null,
    proteinFactor: protein.factor,
    proteinWeightKg: protein.weightKg,
    usesReferenceWeight: protein.usesReferenceWeight,
    fatShare,
  };
};

/** Daily targets from a profile (§11.2). Pure and cheap: derive, never store. */
export const computeTargets = (profile: Profile): Targets => {
  return explainTargets(profile).targets;
};
