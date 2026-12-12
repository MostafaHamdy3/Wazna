import { dailyProgress, EMPTY_TOTALS } from '@/domain/nutrition';
import { useTargets } from '@/features/profile';
import type { DateKey } from '@/shared/lib/date';

import { useDailyTotals } from './use-daily-totals';

/**
 * Targets vs. eaten for `date`. Derived on render, never stored (§7.2).
 * Shows zeros until the (local, instant) query resolves, so the cards never change size.
 */
export const useDayProgress = (date: DateKey) => {
  const targets = useTargets();
  const totals = useDailyTotals(date).data ?? EMPTY_TOTALS;
  return targets ? dailyProgress(targets, totals) : null;
};
