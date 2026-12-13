import { useTranslation } from 'react-i18next';

import type { Macros } from '@/domain/nutrition';
import { formatInt, formatOneDecimal } from '@/shared/lib/format';
import { Banner } from '@/shared/ui';

interface OnlineFoodNoteProps {
  per100g: Macros;
}

/** S1 online variant: «بيانات من النت، راجع القيم» + the values per 100 g. */
export const OnlineFoodNote = ({ per100g }: OnlineFoodNoteProps) => {
  const { t } = useTranslation();
  return (
    <Banner
      tone="warning"
      icon="cloud"
      title={t('food.details.onlineNote')}
      message={t('food.details.onlinePer100g', {
        kcal: formatInt(per100g.kcal),
        protein: formatOneDecimal(per100g.protein),
      })}
      testID="food-online-note"
    />
  );
};
