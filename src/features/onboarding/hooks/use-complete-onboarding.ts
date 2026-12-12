import * as Haptics from 'expo-haptics';

import type { Profile } from '@/domain/nutrition';
import { useProfileStore } from '@/features/profile';
import { useSettings } from '@/features/settings';

/** «ابدأ» on O7: commits the profile; the root guard then switches to the tabs. */
export const useCompleteOnboarding = () => {
  const setProfile = useProfileStore((s) => s.setProfile);
  const setOnboardingDone = useSettings((s) => s.setOnboardingDone);

  return (profile: Profile) => {
    setProfile(profile);
    setOnboardingDone(true);
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    // The draft is not reset here: that would re-render O7 into its Redirect
    // before the root guard switches to the tabs. It lives in memory only.
  };
};
