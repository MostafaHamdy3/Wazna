import { BMI_THRESHOLDS, referenceWeightKg } from './bmi';
import { FAT_SHARE, KCAL_PER_G, MIN_CARBS_G, PROTEIN_FACTORS } from './constants';
import type { Activity, Goal } from './types';

export interface ProteinPlan {
  proteinG: number;
  /** Grams per kg. */
  factor: number;
  /** Actual weight, or the reference weight when BMI ≥ 30. */
  weightKg: number;
  usesReferenceWeight: boolean;
}

/** §11.2 step 5. */
export const proteinPlan = (input: {
  weightKg: number;
  heightCm: number;
  bmi: number;
  activity: Activity;
  goal: Goal;
}): ProteinPlan => {
  const usesReferenceWeight = input.bmi >= BMI_THRESHOLDS.overweight;
  const weightKg = usesReferenceWeight ? referenceWeightKg(input.heightCm) : input.weightKg;
  const factors = PROTEIN_FACTORS[input.goal];
  const factor = input.activity === 'sedentary' ? factors.sedentary : factors.other;
  return { proteinG: Math.round(weightKg * factor), factor, weightKg, usesReferenceWeight };
};

export const fatGrams = (calories: number, share: number) =>
  Math.round((calories * share) / KCAL_PER_G.fat);

export const carbGrams = (calories: number, proteinG: number, fatG: number) =>
  Math.round((calories - proteinG * KCAL_PER_G.protein - fatG * KCAL_PER_G.fat) / KCAL_PER_G.carbs);

export interface FatCarbSplit {
  fatG: number;
  carbsG: number;
  /** 0.25, or 0.2 when carbs would drop below 50 g. */
  fatShare: number;
}

/** §11.2 steps 6–7. */
export const splitFatAndCarbs = (calories: number, proteinG: number): FatCarbSplit => {
  const fatG = fatGrams(calories, FAT_SHARE.default);
  const carbsG = carbGrams(calories, proteinG, fatG);
  if (carbsG >= MIN_CARBS_G) return { fatG, carbsG, fatShare: FAT_SHARE.default };

  const loweredFat = fatGrams(calories, FAT_SHARE.lowered);
  return {
    fatG: loweredFat,
    carbsG: Math.max(0, carbGrams(calories, proteinG, loweredFat)),
    fatShare: FAT_SHARE.lowered,
  };
};
