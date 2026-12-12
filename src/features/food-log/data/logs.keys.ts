import type { DateKey } from '@/shared/lib/date';

/** React Query keys for the food log. Invalidate `logKeys.all` after any log write. */
export const logKeys = {
  all: ['logs'] as const,
  entries: (date: DateKey) => ['logs', 'day', date, 'entries'] as const,
  entry: (id: string) => ['logs', 'entry', id] as const,
  totals: (date: DateKey) => ['logs', 'day', date, 'totals'] as const,
  loggedDates: (from: DateKey, to: DateKey) => ['logs', 'dates', from, to] as const,
};
