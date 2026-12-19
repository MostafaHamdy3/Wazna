import { useState } from 'react';
import { I18nManager } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useThemeColor } from '@/shared/hooks/use-theme-color';
import { dayOfMonth, formatShortDate, type DateKey } from '@/shared/lib/date';
import { formatOneDecimal } from '@/shared/lib/format';

import { weightChartScale } from '../model/chart-scale';
import { lineDataIndex, lineValueOrder } from '../model/line-layout';
import type { WeightEntry } from '../model/weight-entry';

/** Above this many points the line has no dots (they would merge into a thick band). */
const MAX_POINTS_WITH_DOTS = 31;

/**
 * Line chart props for the weigh-ins (oldest first). Each point is labeled with its day of the
 * month; tapping a point or its day spells out its date + weight under the chart, and tapping it
 * again clears it. Colors come from the theme tokens (§8).
 * In RTL the library mirrors the line but not the labels, so the values go in reversed while each
 * label stays on its own slot (see model/line-layout.ts).
 */
export const useWeightLineChart = (points: readonly WeightEntry[]) => {
  const { t, i18n } = useTranslation();
  const language = i18n.language;
  // The date (not the index), so a selection that leaves the shown range simply disappears.
  const [selectedDate, setSelectedDate] = useState<DateKey | null>(null);
  const selectedIndex = points.findIndex((point) => point.date === selectedDate);
  const selected = points[selectedIndex];

  const colors = {
    line: useThemeColor('primary'),
    axis: useThemeColor('border'),
    label: useThemeColor('muted'),
  };
  const mirrored = I18nManager.isRTL;
  const values = lineValueOrder(points, mirrored).map((point) => point.weightKg);
  const togglePoint = (index: number) => {
    const date = points[index]?.date ?? null;
    setSelectedDate((current) => (current === date ? null : date));
  };
  const first = points[0];
  const last = points[points.length - 1];

  return {
    rows: points.map((point, index) => ({
      value: values[index] ?? point.weightKg,
      day: String(dayOfMonth(point.date)),
      date: formatShortDate(point.date, language),
    })),
    scale: weightChartScale(points.map((p) => p.weightKg)),
    mirrored,
    showDots: points.length <= MAX_POINTS_WITH_DOTS,
    colors,
    /** Point (slot) index; -1 = no point selected. */
    selectedIndex,
    /** The selected point in the library's data order (-1 = none), for its focused dot. */
    focusedDataIndex:
      selectedIndex < 0 ? -1 : lineDataIndex(selectedIndex, points.length, mirrored),
    hasSelection: selected !== undefined,
    selection: selected
      ? t('progress.weight.pointValue', {
          date: formatShortDate(selected.date, language),
          value: formatOneDecimal(selected.weightKg),
        })
      : t('progress.weight.tapHint'),
    /** Tap on a day label (point index). */
    togglePoint,
    /** Tap on the line (the library's data index). */
    toggleDataPoint: (dataIndex: number) =>
      togglePoint(lineDataIndex(dataIndex, points.length, mirrored)),
    accessibilityLabel:
      first && last
        ? t('progress.weight.chartLabel', {
            from: formatShortDate(first.date, language),
            to: formatShortDate(last.date, language),
            start: formatOneDecimal(first.weightKg),
            end: formatOneDecimal(last.weightKg),
          })
        : '',
  };
};
