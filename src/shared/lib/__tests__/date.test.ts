import {
  dayOfMonth,
  formatLongDate,
  formatMediumDate,
  formatMonthShort,
  formatWeekday,
  fromDateKey,
  isDateKey,
  shiftDays,
  shiftWeek,
  toDateKey,
  weekOf,
  weekdayIndex,
} from '../date';

describe('date keys', () => {
  it('round-trips a local date', () => {
    expect(toDateKey(new Date(2026, 10, 27, 23, 59))).toBe('2026-11-27');
    expect(toDateKey(fromDateKey('2026-11-27'))).toBe('2026-11-27');
  });

  it('validates the format', () => {
    expect(isDateKey('2026-11-27')).toBe(true);
    expect(isDateKey('2026-13-40')).toBe(false);
    expect(isDateKey('27-11-2026')).toBe(false);
    expect(isDateKey(42)).toBe(false);
  });
});

describe('weekOf', () => {
  it('runs Saturday → Friday', () => {
    expect(weekOf('2026-11-27')).toEqual([
      '2026-11-21',
      '2026-11-22',
      '2026-11-23',
      '2026-11-24',
      '2026-11-25',
      '2026-11-26',
      '2026-11-27',
    ]);
    expect(weekOf('2026-11-21')[0]).toBe('2026-11-21');
    expect(weekdayIndex('2026-11-21')).toBe(6);
  });

  it('shifts by whole weeks', () => {
    expect(shiftWeek('2026-11-27', -1)).toBe('2026-11-20');
    expect(dayOfMonth('2026-11-27')).toBe(27);
  });
});

describe('formatLongDate', () => {
  it('uses Western digits in both languages', () => {
    expect(formatLongDate('2026-11-27', 'ar')).toBe('الجمعة، 27 نوفمبر 2026');
    expect(formatLongDate('2026-11-27', 'en')).toBe('Friday, November 27, 2026');
  });
});

describe('shiftDays', () => {
  it('crosses month and year boundaries', () => {
    expect(shiftDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(shiftDays('2026-03-01', -1)).toBe('2026-02-28');
  });
});

describe('formatMediumDate', () => {
  it('shows day, month and year with Western digits', () => {
    expect(formatMediumDate('2026-11-27', 'ar')).toBe('27 نوفمبر 2026');
    expect(formatMediumDate('2026-11-27', 'en')).toBe('Nov 27, 2026');
  });
});

describe('formatMonthShort / formatWeekday', () => {
  it('names the month and weekday in each language', () => {
    expect(formatMonthShort('2026-11-27', 'ar')).toBe('نوفمبر');
    expect(formatMonthShort('2026-11-27', 'en')).toBe('Nov');
    expect(formatWeekday('2026-11-27', 'ar')).toBe('الجمعة');
    expect(formatWeekday('2026-11-27', 'en')).toBe('Friday');
  });
});
