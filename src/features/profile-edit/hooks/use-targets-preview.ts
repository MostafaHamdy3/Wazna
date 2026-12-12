import { useWatch } from 'react-hook-form';

import { computeTargets } from '@/domain/nutrition';
import { useTargets } from '@/features/profile';

import { formToProfile, profileFormSchema, type ProfileFormInput } from '../model/profile-form';

/** Targets of the form as it is now, and the calorie change from the current targets. */
export const useTargetsPreview = () => {
  const current = useTargets();
  const values = useWatch<ProfileFormInput>();
  const parsed = profileFormSchema.safeParse(values);
  if (!parsed.success) return null;

  const next = computeTargets(formToProfile(parsed.data));
  return {
    calories: next.calories,
    proteinG: next.proteinG,
    kcalDiff: current ? next.calories - current.calories : 0,
  };
};
