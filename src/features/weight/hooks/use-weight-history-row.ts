import { useTranslation } from 'react-i18next';

import { formatMediumDate } from '@/shared/lib/date';
import { formatOneDecimal, formatSignedOneDecimal } from '@/shared/lib/format';

import type { WeightHistoryRow } from '../model/weight-entry';

/** Display strings for one T3-A history row. */
export const useWeightHistoryRow = (row: WeightHistoryRow) => {
  const { t, i18n } = useTranslation();

  const date = formatMediumDate(row.date, i18n.language);
  const weight = t('progress.weight.kg', { kg: formatOneDecimal(row.weightKg) });
  const diff =
    row.diffKg === null
      ? t('progress.weight.firstEntry')
      : t('progress.weight.kg', { kg: formatSignedOneDecimal(row.diffKg) });

  return { date, weight, diff, label: t('progress.weight.rowLabel', { date, weight, diff }) };
};
