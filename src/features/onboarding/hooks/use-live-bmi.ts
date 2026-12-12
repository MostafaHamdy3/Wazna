import { useWatch } from 'react-hook-form';

import { bmi, bmiCategory } from '@/domain/nutrition';

import { bmiTone } from '../model/bmi-visuals';
import type { BodyValues } from '../model/onboarding.schema';

/** BMI of the O4 form, subscribed to height + weight only (§7.2). */
export const useLiveBmi = () => {
  const [height, weight] = useWatch<BodyValues, ['heightCm', 'weightKg']>({
    name: ['heightCm', 'weightKg'],
  });
  const value = bmi(weight, height);
  const category = bmiCategory(value);
  return { value, category, tone: bmiTone[category] };
};
