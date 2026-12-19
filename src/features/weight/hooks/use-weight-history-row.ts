import { useTranslation } from 'react-i18next';

import type { Goal } from '@/domain/nutrition';
import { dayOfMonth, formatMediumDate, formatMonthShort, formatWeekday } from '@/shared/lib/date';
import { formatOneDecimal, formatSignedOneDecimal } from '@/shared/lib/format';

import { trendStyle } from '../model/trend-style';
import type { WeightHistoryRow } from '../model/weight-entry';
import { weightTrend } from '../model/weight-summary';

/** Display strings and the change chip for one T3-A history row. */
export const useWeightHistoryRow = (row: WeightHistoryRow, goal: Goal) => {
  const { t, i18n } = useTranslation();
  const language = i18n.language;

  const weight = t('progress.weight.kg', { kg: formatOneDecimal(row.weightKg) });
  const change =
    row.diffKg === null
      ? { label: t('progress.weight.firstEntry'), icon: undefined, tone: 'muted' as const }
      : {
          label: t('progress.weight.kg', { kg: formatSignedOneDecimal(row.diffKg) }),
          ...trendStyle(weightTrend(row.diffKg), goal),
        };
  const date = formatMediumDate(row.date, language);

  return {
    day: String(dayOfMonth(row.date)),
    month: formatMonthShort(row.date, language),
    weekday: formatWeekday(row.date, language),
    weightValue: formatOneDecimal(row.weightKg),
    unit: t('units.kg'),
    change,
    label: t('progress.weight.rowLabel', { date, weight, diff: change.label }),
    hint: t('progress.weight.edit.rowHint'),
  };
};
