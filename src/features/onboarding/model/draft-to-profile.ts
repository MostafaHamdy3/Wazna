import type { Profile } from '@/domain/nutrition';
import { profileSchema } from '@/features/profile';

import type { OnboardingDraft } from './onboarding-draft';

/** The validated profile, or null while a step is still missing. */
export const draftToProfile = (draft: OnboardingDraft): Profile | null => {
  const parsed = profileSchema.safeParse({
    ...draft,
    name: draft.name.trim() === '' ? undefined : draft.name,
  });
  return parsed.success ? parsed.data : null;
};
