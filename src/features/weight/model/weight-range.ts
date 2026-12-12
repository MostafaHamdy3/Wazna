import { shiftDays, type DateKey } from '@/shared/lib/date';

import { WEIGHT_RANGE_DAYS, type WeightRange } from './weight-limits';

/** First day a chart range covers (today included), or null for «الكل». */
export const weightRangeStart = (range: WeightRange, today: DateKey): DateKey | null =>
  range === 'all' ? null : shiftDays(today, 1 - WEIGHT_RANGE_DAYS[range]);
