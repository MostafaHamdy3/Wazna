/** i18n keys under today.week.days, indexed by Date#getDay() (0 = Sunday). */
export const weekdayKeys = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'] as const;

export type WeekdayKey = (typeof weekdayKeys)[number];

export const weekdayKey = (index: number): WeekdayKey => weekdayKeys[index] ?? 'sun';
