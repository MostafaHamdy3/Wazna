import type { Language } from '@/shared/i18n';

import type { Food } from './food';

/** Name in the UI language, falling back to the other one (§17). */
export const foodName = (food: Pick<Food, 'nameAr' | 'nameEn'>, language: Language): string =>
  (language === 'ar' ? (food.nameAr ?? food.nameEn) : (food.nameEn ?? food.nameAr)) ?? '—';

/** Serving label in the UI language («طبق متوسط»), falling back to the other one. */
export const servingLabel = (
  food: Pick<Food, 'servingLabelAr' | 'servingLabelEn'>,
  language: Language,
): string | null =>
  language === 'ar'
    ? (food.servingLabelAr ?? food.servingLabelEn)
    : (food.servingLabelEn ?? food.servingLabelAr);
