import Constants from 'expo-constants';
import * as WebBrowser from 'expo-web-browser';

import { getEnv } from '@/shared/config/env';
import { logger } from '@/shared/lib/logger';

/** T4 «عن التطبيق»: privacy-policy link (from env, §9.10) and the app version. */
export const useAboutSection = () => {
  const privacyPolicyUrl = getEnv().privacyPolicyUrl;

  const openPrivacyPolicy = async () => {
    if (!privacyPolicyUrl) return;
    try {
      await WebBrowser.openBrowserAsync(privacyPolicyUrl);
    } catch (error) {
      logger.error('openPrivacyPolicy failed', (error as Error)?.name);
    }
  };

  return {
    version: Constants.expoConfig?.version ?? '—',
    canOpenPrivacyPolicy: privacyPolicyUrl !== null,
    openPrivacyPolicy: () => void openPrivacyPolicy(),
  };
};
