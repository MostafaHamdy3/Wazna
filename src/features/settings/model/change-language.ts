import { applyDirection, i18n, type Language } from '@/shared/i18n';
import { reloadApp } from '@/shared/lib/reload-app';

import { useSettings } from './settings.store';

/**
 * Change the app language (§10.5). The caller shows the confirm dialog first.
 * Order: changeLanguage → RTL flags → save → reload.
 */
export const changeLanguage = async (language: Language): Promise<void> => {
  if (language === useSettings.getState().language) return;
  await i18n.changeLanguage(language);
  applyDirection(language);
  useSettings.getState().setLanguage(language); // MMKV write is synchronous
  await reloadApp();
};
