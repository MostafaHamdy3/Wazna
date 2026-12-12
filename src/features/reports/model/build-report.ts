import { macroSplit, type MacroSplit } from '@/domain/nutrition';
import type { DateKey } from '@/shared/lib/date';

import type { ReportData } from './report-data';

/** A day is «في الهدف» when its calories are within ±10% of the target (§16). */
export const KCAL_TARGET_TOLERANCE = 0.1;
/** Protein counts as reached at ≥ 90% of the target (§16). */
export const PROTEIN_REACHED_SHARE = 0.9;

/** The current targets the period is compared with (a documented limitation, §16). */
export interface ReportTargets {
  kcal: number;
  protein: number;
}

export interface ReportKpis {
  /** Averages over logged days only; null when nothing was logged. */
  avgKcal: number | null;
  avgProtein: number | null;
  daysLogged: number;
  totalDays: number;
  daysOnTarget: number;
  proteinDays: number;
  /** Last − first weigh-in in the period; null with fewer than 2 weigh-ins. */
  weightChangeKg: number | null;
  /** Average over days with water logged; null when none. */
  avgWaterMl: number | null;
}

export interface Report {
  kpis: ReportKpis;
  /** One value per day of the period (0 for days without entries), oldest first. */
  kcalByDay: number[];
  proteinByDay: number[];
  /** Calorie share of each macro over the whole period. */
  split: MacroSplit;
}

const sum = (values: readonly number[]) => values.reduce((total, v) => total + v, 0);
const average = (values: readonly number[]) =>
  values.length === 0 ? null : sum(values) / values.length;
const round1 = (n: number) => Math.round(n * 10) / 10;

/** T3-B numbers from the period's SQL aggregates (§16). Pure. */
export const buildReport = (
  data: ReportData,
  days: readonly DateKey[],
  targets: ReportTargets,
): Report => {
  const { intake, water, weights } = data;
  const byDate = new Map(intake.map((day) => [day.date, day]));
  const firstWeight = weights[0];
  const lastWeight = weights[weights.length - 1];

  return {
    kpis: {
      avgKcal: average(intake.map((d) => d.kcal)),
      avgProtein: average(intake.map((d) => d.protein)),
      daysLogged: intake.length,
      totalDays: days.length,
      daysOnTarget: intake.filter(
        (d) =>
          targets.kcal > 0 &&
          Math.abs(d.kcal - targets.kcal) <= targets.kcal * KCAL_TARGET_TOLERANCE,
      ).length,
      proteinDays: intake.filter(
        (d) => targets.protein > 0 && d.protein >= targets.protein * PROTEIN_REACHED_SHARE,
      ).length,
      weightChangeKg:
        weights.length >= 2 && firstWeight && lastWeight
          ? round1(lastWeight.weightKg - firstWeight.weightKg)
          : null,
      avgWaterMl: average(water.map((d) => d.ml)),
    },
    kcalByDay: days.map((date) => byDate.get(date)?.kcal ?? 0),
    proteinByDay: days.map((date) => byDate.get(date)?.protein ?? 0),
    split: macroSplit({
      kcal: sum(intake.map((d) => d.kcal)),
      protein: sum(intake.map((d) => d.protein)),
      carbs: sum(intake.map((d) => d.carbs)),
      fat: sum(intake.map((d) => d.fat)),
    }),
  };
};
