import type { MacroTotals } from '@/domain/nutrition';
import type { DateKey } from '@/shared/lib/date';

/** What was eaten on one logged day (SQL `SUM … GROUP BY date`). */
export interface DayIntake extends MacroTotals {
  date: DateKey;
}

export interface DayWater {
  date: DateKey;
  ml: number;
}

export interface DayWeight {
  date: DateKey;
  weightKg: number;
}

/** Raw aggregates for a period; only days that have entries appear. Oldest first. */
export interface ReportData {
  intake: DayIntake[];
  water: DayWater[];
  weights: DayWeight[];
}
