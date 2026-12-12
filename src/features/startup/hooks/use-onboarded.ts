import { useProfile } from '@/features/profile';
import { useSettings } from '@/features/settings';

/** Root guard input (§14): onboarding is done and a profile exists. */
export const useOnboarded = (): boolean => {
  const onboardingDone = useSettings((s) => s.onboardingDone);
  const hasProfile = useProfile() !== null;
  return onboardingDone && hasProfile;
};
