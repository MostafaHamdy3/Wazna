import { getDeviceLanguage } from '@/shared/i18n';

import type { PersistedSettings } from './settings.schema';

/** First-launch settings (§12.1). The language follows the device. */
export const defaultSettings = (): PersistedSettings => ({
  language: getDeviceLanguage(),
  theme: 'system',
  waterGlassMl: 250,
  onboardingDone: false,
  crashReportsEnabled: true,
});
