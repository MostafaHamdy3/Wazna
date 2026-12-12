import { computeTargets, type Targets } from '@/domain/nutrition';

import { useProfile } from '../model/profile.store';

/** Daily targets derived from the stored profile (§11.2 step 9). Never stored. */
export const useTargets = (): Targets | null => {
  const profile = useProfile();
  return profile ? computeTargets(profile) : null;
};
