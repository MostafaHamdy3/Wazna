import { KCAL_PER_G } from './constants';
import type { MacroTotals } from './daily-progress';
import { round1 } from './rounding';

/** kcal + protein/carbs/fat grams, per 100 g or for an amount. */
export type Macros = MacroTotals;

/** §11.3: per-100 g values → values for `grams`, 1 decimal. Negative grams count as 0. */
export const scale = (per100: Macros, grams: number): Macros => {
  const factor = Math.max(grams, 0) / 100;
  return {
    kcal: round1(per100.kcal * factor),
    protein: round1(per100.protein * factor),
    carbs: round1(per100.carbs * factor),
    fat: round1(per100.fat * factor),
  };
};

/** The inverse of `scale`: values for one serving of `grams` → per 100 g (S3 saves per 100 g). */
export const per100g = (perServing: Macros, grams: number): Macros => {
  if (grams <= 0) return { kcal: 0, protein: 0, carbs: 0, fat: 0 };
  const factor = 100 / grams;
  return {
    kcal: round1(perServing.kcal * factor),
    protein: round1(perServing.protein * factor),
    carbs: round1(perServing.carbs * factor),
    fat: round1(perServing.fat * factor),
  };
};

export interface MacroSplit {
  /** Whole percentages of the macro calories; they add up to 100 (or all 0). */
  protein: number;
  carbs: number;
  fat: number;
}

/** Share of calories from each macro (4/4/9 kcal per g), for the S1 split bar. */
export const macroSplit = ({ protein, carbs, fat }: Macros): MacroSplit => {
  const p = Math.max(protein, 0) * KCAL_PER_G.protein;
  const c = Math.max(carbs, 0) * KCAL_PER_G.carbs;
  const f = Math.max(fat, 0) * KCAL_PER_G.fat;
  const total = p + c + f;
  if (total <= 0) return { protein: 0, carbs: 0, fat: 0 };
  const proteinPct = Math.round((p / total) * 100);
  const carbsPct = Math.round((c / total) * 100);
  // Fat takes the remainder so the three always sum to exactly 100.
  return { protein: proteinPct, carbs: carbsPct, fat: Math.max(0, 100 - proteinPct - carbsPct) };
};

/** S3 soft warning when the entered kcal differ from 4P + 4C + 9F by more than this share. */
export const KCAL_MISMATCH_TOLERANCE = 0.2;

/** kcal computed from the macros (4P + 4C + 9F). */
export const kcalFromMacros = ({ protein, carbs, fat }: Omit<Macros, 'kcal'>): number =>
  protein * KCAL_PER_G.protein + carbs * KCAL_PER_G.carbs + fat * KCAL_PER_G.fat;

/** §14 S3: true when |kcal − (4P+4C+9F)| > 20% of kcal. Nothing entered yet = no warning. */
export const hasKcalMismatch = (values: Macros): boolean => {
  const computed = kcalFromMacros(values);
  if (values.kcal <= 0) return computed > 0;
  return Math.abs(values.kcal - computed) > values.kcal * KCAL_MISMATCH_TOLERANCE;
};
