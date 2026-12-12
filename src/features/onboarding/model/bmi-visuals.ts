import { BMI_THRESHOLDS, type BmiCategory } from '@/domain/nutrition';
import { clamp } from '@/shared/lib/math';
import type { Tone } from '@/shared/ui';

export const BMI_CATEGORIES: readonly BmiCategory[] = [
  'underweight',
  'normal',
  'overweight',
  'obese',
];

/** Ends of the drawn scale (the categories themselves are open-ended). */
const SCALE_MIN = 15;
const SCALE_MAX = 40;

/** Equal-width segments; each maps this BMI range onto its quarter of the bar. */
const RANGES: Record<BmiCategory, readonly [number, number]> = {
  underweight: [SCALE_MIN, BMI_THRESHOLDS.underweight],
  normal: [BMI_THRESHOLDS.underweight, BMI_THRESHOLDS.normal],
  overweight: [BMI_THRESHOLDS.normal, BMI_THRESHOLDS.overweight],
  obese: [BMI_THRESHOLDS.overweight, SCALE_MAX],
};

/** Calm, non-judgmental tone for chips and tiles (obese stays warning, not red). */
export const bmiTone: Record<BmiCategory, Tone> = {
  underweight: 'protein',
  normal: 'primary',
  overweight: 'warning',
  obese: 'warning',
};

export const bmiSegmentClass: Record<BmiCategory, string> = {
  underweight: 'bg-protein',
  normal: 'bg-primary',
  overweight: 'bg-warning',
  obese: 'bg-danger',
};

export const bmiActiveText: Record<BmiCategory, string> = {
  underweight: 'text-protein',
  normal: 'text-primary',
  overweight: 'text-warning',
  obese: 'text-danger',
};

/** Marker position on the four-segment bar, 0..100 from the reading start. */
export const bmiMarkerPercent = (bmi: number, category: BmiCategory): number => {
  const index = BMI_CATEGORIES.indexOf(category);
  const [lo, hi] = RANGES[category];
  const within = clamp((bmi - lo) / (hi - lo), 0, 1);
  return ((index + within) / BMI_CATEGORIES.length) * 100;
};
