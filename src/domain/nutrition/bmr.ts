import type { Profile } from './types';

/** Mifflin-St Jeor (unrounded, §11.2 step 1). */
export const bmr = ({ sex, weightKg, heightCm, age }: Profile): number => {
  return 10 * weightKg + 6.25 * heightCm - 5 * age + (sex === 'male' ? 5 : -161);
};
