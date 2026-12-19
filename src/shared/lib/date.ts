import {
  addDays,
  addMonths,
  addWeeks,
  differenceInCalendarDays,
  endOfMonth,
  format,
  isValid,
  parse,
  startOfMonth,
  startOfWeek,
} from 'date-fns';
import { ar } from 'date-fns/locale/ar';
import { enUS } from 'date-fns/locale/en-US';

/** Local calendar day as 'YYYY-MM-DD' (§12.2 `date` columns). */
export type DateKey = string;

const KEY_FORMAT = 'yyyy-MM-dd';
const KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/** The week starts on Saturday (Egypt). */
const WEEK_STARTS_ON = 6;

export const toDateKey = (date: Date): DateKey => format(date, KEY_FORMAT);

export const todayKey = (): DateKey => toDateKey(new Date());

/** Parses a key as a local date (midnight). */
export const fromDateKey = (key: DateKey): Date => parse(key, KEY_FORMAT, new Date());

export const isDateKey = (value: unknown): value is DateKey =>
  typeof value === 'string' && KEY_PATTERN.test(value) && isValid(fromDateKey(value));

/** The 7 days (Saturday → Friday) of the week that contains `key`. */
export const weekOf = (key: DateKey): DateKey[] => {
  const start = startOfWeek(fromDateKey(key), { weekStartsOn: WEEK_STARTS_ON });
  return Array.from({ length: 7 }, (_, i) => toDateKey(addDays(start, i)));
};

/** The day `delta` days away (negative = earlier). */
export const shiftDays = (key: DateKey, delta: number): DateKey =>
  toDateKey(addDays(fromDateKey(key), delta));

/** Same weekday `delta` weeks away. */
export const shiftWeek = (key: DateKey, delta: number): DateKey =>
  toDateKey(addWeeks(fromDateKey(key), delta));

/** First day of the month `delta` months away from `key`'s month (negative = earlier). */
export const monthStart = (key: DateKey, delta = 0): DateKey =>
  toDateKey(startOfMonth(addMonths(fromDateKey(key), delta)));

/** Last day of `key`'s month. */
export const monthEnd = (key: DateKey): DateKey => toDateKey(endOfMonth(fromDateKey(key)));

/** Every day from `from` to `to` (both included), oldest first. */
export const daysBetween = (from: DateKey, to: DateKey): DateKey[] => {
  const count = differenceInCalendarDays(fromDateKey(to), fromDateKey(from)) + 1;
  return Array.from({ length: Math.max(count, 0) }, (_, i) => shiftDays(from, i));
};

/** Day of the month, e.g. 27. */
export const dayOfMonth = (key: DateKey): number => fromDateKey(key).getDate();

/** 0 = Sunday … 6 = Saturday. */
export const weekdayIndex = (key: DateKey): number => fromDateKey(key).getDay();

/** «الجمعة، 27 نوفمبر 2026» / "Friday, November 27, 2026". Western digits in both. */
export const formatLongDate = (key: DateKey, language: string): string =>
  language === 'ar'
    ? format(fromDateKey(key), 'EEEE، d MMMM yyyy', { locale: ar })
    : format(fromDateKey(key), 'EEEE, MMMM d, yyyy', { locale: enUS });

/** «27 نوفمبر» / "Nov 27". Western digits in both. */
export const formatShortDate = (key: DateKey, language: string): string =>
  language === 'ar'
    ? format(fromDateKey(key), 'd MMMM', { locale: ar })
    : format(fromDateKey(key), 'MMM d', { locale: enUS });

/** «27 نوفمبر 2026» / "Nov 27, 2026". Western digits in both. */
export const formatMediumDate = (key: DateKey, language: string): string =>
  language === 'ar'
    ? format(fromDateKey(key), 'd MMMM yyyy', { locale: ar })
    : format(fromDateKey(key), 'MMM d, yyyy', { locale: enUS });

/** «ديسمبر» / "Dec": the month alone, for compact date tiles. */
export const formatMonthShort = (key: DateKey, language: string): string =>
  language === 'ar'
    ? format(fromDateKey(key), 'MMMM', { locale: ar })
    : format(fromDateKey(key), 'MMM', { locale: enUS });

/** «السبت» / "Saturday". */
export const formatWeekday = (key: DateKey, language: string): string =>
  format(fromDateKey(key), 'EEEE', { locale: language === 'ar' ? ar : enUS });
