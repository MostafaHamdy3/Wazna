import type { Language } from '@/shared/i18n';
import { localized } from '@/shared/lib/localized';

import type { Food } from './food';

/** Name in the UI language, falling back to the other one (§17). */
export const foodName = (food: Pick<Food, 'nameAr' | 'nameEn'>, language: Language): string =>
  localized(food.nameAr, food.nameEn, language) ?? '—';

/** Serving label in the UI language («طبق متوسط»), falling back to the other one. */
export const servingLabel = (
  food: Pick<Food, 'servingLabelAr' | 'servingLabelEn'>,
  language: Language,
): string | null => localized(food.servingLabelAr, food.servingLabelEn, language);
