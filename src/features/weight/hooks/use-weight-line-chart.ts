import { useTranslation } from 'react-i18next';

import { useThemeColor } from '@/shared/hooks/use-theme-color';
import { formatShortDate } from '@/shared/lib/date';
import { formatOneDecimal } from '@/shared/lib/format';

import { weightChartScale } from '../model/chart-scale';
import type { WeightEntry } from '../model/weight-entry';

/** Above this many points the line has no dots (they would merge into a thick band). */
const MAX_POINTS_WITH_DOTS = 31;

/**
 * Line chart props for the weigh-ins (oldest first). Only the first and last points get a date
 * label, so labels never crowd. Colors come from the theme tokens (§8).
 */
export const useWeightLineChart = (points: readonly WeightEntry[]) => {
  const { t, i18n } = useTranslation();
  const language = i18n.language;
  const colors = {
    line: useThemeColor('primary'),
    axis: useThemeColor('border'),
    label: useThemeColor('muted'),
  };
  const lastIndex = points.length - 1;
  const first = points[0];
  const last = points[lastIndex];

  return {
    data: points.map((point, index) => ({
      value: point.weightKg,
      label: index === 0 || index === lastIndex ? formatShortDate(point.date, language) : '',
    })),
    scale: weightChartScale(points.map((p) => p.weightKg)),
    showDots: points.length <= MAX_POINTS_WITH_DOTS,
    colors,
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
