import { router, useCanGoBack } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { ONBOARDING_STEPS } from '../model/onboarding-steps';

/** Step label and back navigation for the onboarding header. */
export const useOnboardingHeader = (step: number | undefined) => {
  const { t } = useTranslation();
  const hasHistory = useCanGoBack();
  return {
    stepLabel: step ? t('onboarding.step', { current: step, total: ONBOARDING_STEPS }) : '',
    canGoBack: step !== undefined && step > 1 && hasHistory,
    goBack: () => router.back(),
  };
};
