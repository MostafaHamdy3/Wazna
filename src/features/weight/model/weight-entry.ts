import type { DateKey } from '@/shared/lib/date';

/** One weigh-in. A day has at most one (weight_logs.date is the primary key). */
export interface WeightEntry {
  date: DateKey;
  weightKg: number;
}

/** A T3-A history row: the change from the previous weigh-in (null for the first one). */
export interface WeightHistoryRow extends WeightEntry {
  diffKg: number | null;
}

/** Weights are kept to 0.1 kg; this also removes float drift from subtractions. */
export const roundKg = (kg: number) => Math.round(kg * 10) / 10;
