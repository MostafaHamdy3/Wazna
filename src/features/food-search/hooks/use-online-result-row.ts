import { useTranslation } from 'react-i18next';

import { useSettings } from '@/features/settings';
import { formatInt, formatOneDecimal } from '@/shared/lib/format';
import { localized } from '@/shared/lib/localized';

import type { OnlineFood } from '../model/online-food';

/** Display strings for one online result (values per 100 g). */
export const useOnlineResultRow = (food: OnlineFood) => {
  const { t } = useTranslation();
  const language = useSettings((s) => s.language);
  const name = localized(food.nameAr, food.nameEn, language) ?? '—';
  const { kcal, protein, carbs, fat } = food.per100g;
  return {
    name,
    kcal: t('search.row.kcal', { value: formatInt(kcal) }),
    protein: t('search.row.protein', { value: formatOneDecimal(protein) }),
    carbsFat: t('search.row.carbsFat', {
      carbs: formatOneDecimal(carbs),
      fat: formatOneDecimal(fat),
    }),
    a11y: t('search.row.a11y', {
      name,
      kcal: formatInt(kcal),
      protein: formatOneDecimal(protein),
    }),
  };
};
