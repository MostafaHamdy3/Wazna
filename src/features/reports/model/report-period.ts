import { shiftDays, type DateKey } from '@/shared/lib/date';

/** T3-B periods (§16): the last 7 or 30 days, paged back by whole periods. */
export const REPORT_PERIODS = ['week', 'month'] as const;
export type ReportPeriod = (typeof REPORT_PERIODS)[number];

export const PERIOD_DAYS: Record<ReportPeriod, number> = { week: 7, month: 30 };

export interface PeriodRange {
  from: DateKey;
  to: DateKey;
  /** Every day from → to, oldest first. */
  days: DateKey[];
}

/** `offset` 0 = the period ending today, 1 = the one before it, and so on. */
export const periodRange = (period: ReportPeriod, offset: number, today: DateKey): PeriodRange => {
  const length = PERIOD_DAYS[period];
  const to = shiftDays(today, -offset * length);
  const from = shiftDays(to, 1 - length);
  return { from, to, days: Array.from({ length }, (_, i) => shiftDays(from, i)) };
};
