import { daysBetween, monthEnd, monthStart, shiftDays, type DateKey } from '@/shared/lib/date';

/**
 * T3-B periods (§16): the last 7 days, or a calendar month (the current one runs from the 1st
 * to today, owner decision 2026-12-19). Both page back by whole periods.
 */
export const REPORT_PERIODS = ['week', 'month'] as const;
export type ReportPeriod = (typeof REPORT_PERIODS)[number];

const WEEK_DAYS = 7;

export interface PeriodRange {
  from: DateKey;
  to: DateKey;
  /** Every day from → to, oldest first. */
  days: DateKey[];
}

const range = (from: DateKey, to: DateKey): PeriodRange => ({
  from,
  to,
  days: daysBetween(from, to),
});

/** `offset` 0 = the current period (never past today), 1 = the one before it, and so on. */
export const periodRange = (period: ReportPeriod, offset: number, today: DateKey): PeriodRange => {
  if (period === 'month') {
    const from = monthStart(today, -offset);
    return range(from, offset === 0 ? today : monthEnd(from));
  }
  const to = shiftDays(today, -offset * WEEK_DAYS);
  return range(shiftDays(to, 1 - WEEK_DAYS), to);
};
