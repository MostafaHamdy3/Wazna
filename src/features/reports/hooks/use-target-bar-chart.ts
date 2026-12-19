import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useThemeColor } from '@/shared/hooks/use-theme-color';
import { dayOfMonth, formatShortDate, type DateKey } from '@/shared/lib/date';
import { formatInt } from '@/shared/lib/format';
import type { Tone } from '@/shared/ui';

import { barChartMax } from '../model/bar-chart-layout';

interface TargetBarChartInput {
  values: readonly number[];
  days: readonly DateKey[];
  target: number;
  tone: Tone;
  /** Paint days over the target in danger (calories, §T3-B). */
  highlightOver: boolean;
  /** Unit after a tapped day's value, e.g. «سعر». */
  unit: string;
}

/**
 * Bars per day with theme colors (§8), each labeled with its day of the month. Tapping a bar
 * selects its day and spells out its date + value; tapping the background clears it.
 */
export const useTargetBarChart = ({
  values,
  days,
  target,
  tone,
  highlightOver,
  unit,
}: TargetBarChartInput) => {
  const { t, i18n } = useTranslation();
  // The day (not the index), so a selection that leaves the shown period simply disappears.
  const [selectedDay, setSelectedDay] = useState<DateKey | null>(null);
  const selectedIndex = selectedDay ? days.indexOf(selectedDay) : -1;
  const selectedValue = values[selectedIndex];

  const colors = {
    bar: useThemeColor(tone),
    over: useThemeColor('danger'),
    target: useThemeColor('foreground'),
    axis: useThemeColor('border'),
    label: useThemeColor('muted'),
  };

  return {
    data: values.map((value, index) => {
      const day = days[index];
      return {
        value,
        frontColor: highlightOver && target > 0 && value > target ? colors.over : colors.bar,
        label: day ? String(dayOfMonth(day)) : '',
      };
    }),
    maxValue: barChartMax(values, target),
    colors,
    selection:
      selectedDay && selectedValue !== undefined
        ? t('reports.dayValue', {
            date: formatShortDate(selectedDay, i18n.language),
            value: `${formatInt(selectedValue)} ${unit}`,
          })
        : t('reports.tapHint'),
    /** -1 = no day selected. */
    selectedIndex,
    hasSelection: selectedValue !== undefined,
    selectBar: (_item: unknown, index: number) => setSelectedDay(days[index] ?? null),
    clearSelection: () => setSelectedDay(null),
  };
};
