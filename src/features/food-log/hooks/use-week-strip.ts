import * as Haptics from 'expo-haptics';
import { useTranslation } from 'react-i18next';

import { dayOfMonth, shiftWeek, weekdayIndex, weekOf, type DateKey } from '@/shared/lib/date';

import { weekdayKey } from '../model/weekdays';
import { useLoggedDates } from './use-logged-dates';

export interface WeekDay {
  date: DateKey;
  label: string;
  dayNumber: number;
  isSelected: boolean;
  isToday: boolean;
  isFuture: boolean;
  hasLogs: boolean;
}

/** Saturday → Friday days around the selected date. Past allowed, future disabled (§14). */
export const useWeekStrip = (
  selected: DateKey,
  today: DateKey,
  onSelect: (date: DateKey) => void,
) => {
  const { t } = useTranslation();
  const week = weekOf(selected);
  const from = week[0] ?? selected;
  const to = week[6] ?? selected;
  const logged = useLoggedDates(from, to).data ?? [];

  const days: WeekDay[] = week.map((date) => ({
    date,
    label: t(`today.week.days.${weekdayKey(weekdayIndex(date))}`),
    dayNumber: dayOfMonth(date),
    isSelected: date === selected,
    isToday: date === today,
    isFuture: date > today,
    hasLogs: logged.includes(date),
  }));

  const select = (date: DateKey) => {
    if (date > today || date === selected) return;
    void Haptics.selectionAsync();
    onSelect(date);
  };

  // Next week lands on the same weekday, but never after today.
  const nextWeek = shiftWeek(selected, 1);

  return {
    days,
    isToday: selected === today,
    todayLabel: t('today.week.todayLabel', {
      day: t(`today.week.days.${weekdayKey(weekdayIndex(today))}`),
    }),
    canGoNext: to < today,
    select,
    previousWeek: () => onSelect(shiftWeek(selected, -1)),
    nextWeek: () => onSelect(nextWeek > today ? today : nextWeek),
    backToToday: () => onSelect(today),
  };
};
