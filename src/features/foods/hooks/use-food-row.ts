import { useTranslation } from 'react-i18next';

import { scale } from '@/domain/nutrition';
import { useSettings } from '@/features/settings';
import { formatInt, formatNumber } from '@/shared/lib/format';

import { categoryVisuals } from '../model/category-visuals';
import type { Food } from '../model/food';
import { foodName, servingLabel } from '../model/food-display';

/** Display strings for a T2 row: name, serving, kcal and protein per default serving. */
export const useFoodRow = (food: Food) => {
  const { t } = useTranslation();
  const language = useSettings((s) => s.language);
  const perServing = scale(food.per100g, food.servingG);
  const label = servingLabel(food, language);
  const grams = formatInt(food.servingG);

  return {
    name: foodName(food, language),
    serving: label ? t('foods.row.serving', { label, grams }) : `${grams} ${t('units.g')}`,
    kcal: `${formatInt(perServing.kcal)} ${t('units.kcal')}`,
    protein: t('foods.row.protein', { value: formatNumber(perServing.protein) }),
    visuals: categoryVisuals[food.category],
  };
};
