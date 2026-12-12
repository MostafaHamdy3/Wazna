import { useShallow } from 'zustand/react/shallow';

import type { Profile } from '@/domain/nutrition';

import { draftToProfile } from '../model/draft-to-profile';
import type { OnboardingDraft } from '../model/onboarding-draft';
import { useOnboardingStore } from '../model/onboarding.store';

const selectDraft = (s: OnboardingDraft): OnboardingDraft => ({
  name: s.name,
  sex: s.sex,
  age: s.age,
  heightCm: s.heightCm,
  weightKg: s.weightKg,
  activity: s.activity,
  goal: s.goal,
});

/** The validated profile from the onboarding draft, or null while a step is missing. */
export const useDraftProfile = (): Profile | null => {
  return draftToProfile(useOnboardingStore(useShallow(selectDraft)));
};
