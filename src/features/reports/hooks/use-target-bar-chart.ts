import { useThemeColor } from '@/shared/hooks/use-theme-color';
import { dayOfMonth, type DateKey } from '@/shared/lib/date';
import type { Tone } from '@/shared/ui';

import { barChartMax, showsBarLabel } from '../model/bar-chart-layout';

interface TargetBarChartInput {
  values: readonly number[];
  days: readonly DateKey[];
  target: number;
  tone: Tone;
  /** Paint days over the target in danger (calories, §T3-B). */
  highlightOver: boolean;
}

/** Bars per day with theme colors (§8); labels are day-of-month numbers, sparse in a month. */
export const useTargetBarChart = ({
  values,
  days,
  target,
  tone,
  highlightOver,
}: TargetBarChartInput) => {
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
        label: day && showsBarLabel(index, values.length) ? String(dayOfMonth(day)) : '',
      };
    }),
    maxValue: barChartMax(values, target),
    colors,
  };
};
