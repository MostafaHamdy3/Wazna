import type { Goal } from '@/domain/nutrition';
import type { DateKey } from '@/shared/lib/date';

import { roundKg, type WeightEntry } from './weight-entry';

export type WeightTrend = 'down' | 'up' | 'flat';

/** T3-A summary: the latest weigh-in against the first one («من البداية»). */
export interface WeightSummary {
  currentKg: number;
  latestDate: DateKey;
  startKg: number;
  startDate: DateKey;
  changeKg: number;
  trend: WeightTrend;
}

export const weightTrend = (changeKg: number): WeightTrend =>
  changeKg < 0 ? 'down' : changeKg > 0 ? 'up' : 'flat';

/** null when nothing is logged yet. */
export const summarizeWeight = (
  first: WeightEntry | null,
  latest: WeightEntry | null,
): WeightSummary | null => {
  if (!first || !latest) return null;
  const changeKg = roundKg(latest.weightKg - first.weightKg);
  return {
    currentKg: latest.weightKg,
    latestDate: latest.date,
    startKg: first.weightKg,
    startDate: first.date,
    changeKg,
    trend: weightTrend(changeKg),
  };
};

/** Whether a change goes the way the goal wants (lose ↓, gain ↑). null = neutral (maintain, flat). */
export const isTowardGoal = (trend: WeightTrend, goal: Goal): boolean | null => {
  if (trend === 'flat' || goal === 'maintain') return null;
  return goal === 'lose' ? trend === 'down' : trend === 'up';
};
