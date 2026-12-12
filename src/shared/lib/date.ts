import { addDays, addWeeks, format, isValid, parse, startOfWeek } from 'date-fns';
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
