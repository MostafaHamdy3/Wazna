import { round1 } from './rounding';
import type { BmiCategory } from './types';

/** Upper bound (exclusive) of each BMI category; ≥ overweight is obese (§11.2 step 4). */
export const BMI_THRESHOLDS = { underweight: 18.5, normal: 25, overweight: 30 } as const;

/** BMI used for the protein reference weight when obese (§11.2 step 5). */
export const REFERENCE_BMI = 25;

const heightM = (heightCm: number) => heightCm / 100;

export const bmi = (weightKg: number, heightCm: number): number => {
  const m = heightM(heightCm);
  return round1(weightKg / (m * m));
};

export const bmiCategory = (value: number): BmiCategory => {
  if (value < BMI_THRESHOLDS.underweight) return 'underweight';
  if (value < BMI_THRESHOLDS.normal) return 'normal';
  if (value < BMI_THRESHOLDS.overweight) return 'overweight';
  return 'obese';
};

/** Weight at REFERENCE_BMI for this height: `25 × m²`. */
export const referenceWeightKg = (heightCm: number): number => {
  const m = heightM(heightCm);
  return REFERENCE_BMI * m * m;
};
