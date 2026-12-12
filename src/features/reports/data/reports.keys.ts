import type { DateKey } from '@/shared/lib/date';

/**
 * React Query keys for reports. Reports read other features' tables, so they are refreshed
 * when T3 gains focus instead of by those features' mutations (which don't know about reports).
 */
export const reportKeys = {
  all: ['reports'] as const,
  summary: (from: DateKey, to: DateKey) => ['reports', 'summary', from, to] as const,
};
