import type { Targets } from './types';

/** Summed nutrition for a day (kcal + grams). */
export interface MacroTotals {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
}

export const EMPTY_TOTALS: MacroTotals = { kcal: 0, protein: 0, carbs: 0, fat: 0 };

export interface MacroProgress {
  consumed: number;
  target: number;
  /** consumed / target, not clamped (1.2 = 120%). 0 when the target is 0. */
  ratio: number;
}

export interface DailyProgress {
  /** target − consumed. Negative when over the target. */
  remainingKcal: number;
  isOver: boolean;
  kcal: MacroProgress;
  protein: MacroProgress;
  carbs: MacroProgress;
  fat: MacroProgress;
}

const progress = (consumed: number, target: number): MacroProgress => ({
  consumed,
  target,
  ratio: target > 0 ? consumed / target : 0,
});

/** T1 ring + bars: what was eaten against the day's targets. */
export const dailyProgress = (targets: Targets, totals: MacroTotals): DailyProgress => {
  const remainingKcal = targets.calories - totals.kcal;
  return {
    remainingKcal,
    isOver: remainingKcal < 0,
    kcal: progress(totals.kcal, targets.calories),
    protein: progress(totals.protein, targets.proteinG),
    carbs: progress(totals.carbs, targets.carbsG),
    fat: progress(totals.fat, targets.fatG),
  };
};

export interface WaterGlasses {
  /** Glasses needed to reach the target (rounded up). */
  total: number;
  /** Whole glasses drunk so far, capped at `total`. */
  filled: number;
}

/** Water card glasses: 2,750 ml target / 250 ml glass = 11, 1,500 ml drunk = 6 filled. */
export const waterGlasses = (
  targetMl: number,
  glassMl: number,
  consumedMl: number,
): WaterGlasses => {
  if (glassMl <= 0) return { total: 0, filled: 0 };
  const total = Math.ceil(Math.max(targetMl, 0) / glassMl);
  const filled = Math.min(Math.floor(Math.max(consumedMl, 0) / glassMl), total);
  return { total, filled };
};
