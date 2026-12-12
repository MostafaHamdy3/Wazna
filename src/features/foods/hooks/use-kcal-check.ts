import { useWatch } from 'react-hook-form';

import { hasKcalMismatch, kcalFromMacros } from '@/domain/nutrition';
import { parseNumberInput } from '@/shared/lib/numeric-input';

import type { CustomFoodFormValues } from '../model/custom-food.schema';

/**
 * S3 soft warning: kcal vs 4P + 4C + 9F (§14). Watches only the four value fields (§7.2).
 * Null until all four are valid numbers.
 */
export const useKcalCheck = (): { computedKcal: number } | null => {
  const [kcal, protein, carbs, fat] = useWatch<CustomFoodFormValues, ['kcal', 'protein', 'carbs', 'fat']>({
    name: ['kcal', 'protein', 'carbs', 'fat'],
  }).map(parseNumberInput);

  if (kcal == null || protein == null || carbs == null || fat == null) return null;
  const values = { kcal, protein, carbs, fat };
  return hasKcalMismatch(values) ? { computedKcal: kcalFromMacros(values) } : null;
};
