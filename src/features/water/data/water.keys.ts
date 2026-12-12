import type { DateKey } from '@/shared/lib/date';

/** React Query keys for water (§7.2). */
export const waterKeys = {
  all: ['water'] as const,
  day: (date: DateKey) => ['water', 'day', date] as const,
};
