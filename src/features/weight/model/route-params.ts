import { isDateKey, type DateKey } from '@/shared/lib/date';

/** S6 `?date=` param → a valid day up to today, or null (never a crash, §9.2). */
export const parseWeightDate = (value: unknown, today: DateKey): DateKey | null =>
  isDateKey(value) && value <= today ? value : null;

/** S6 in edit mode for one day's weigh-in. */
export const editWeightHref = (date: DateKey) =>
  ({ pathname: '/weight/log', params: { date } }) as const;
