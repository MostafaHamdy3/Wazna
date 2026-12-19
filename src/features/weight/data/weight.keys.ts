import type { DateKey } from '@/shared/lib/date';

import type { WeightRange } from '../model/weight-limits';

/** React Query keys for weight. Invalidate `weightKeys.all` after any weight write. */
export const weightKeys = {
  all: ['weight'] as const,
  summary: ['weight', 'summary'] as const,
  chart: (range: WeightRange, from: DateKey | null) => ['weight', 'chart', range, from] as const,
  history: ['weight', 'history'] as const,
  entry: (date: DateKey) => ['weight', 'entry', date] as const,
};
