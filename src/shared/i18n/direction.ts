import { I18nManager } from 'react-native';

import { isRtlLanguage, type Language } from './language';

/** true when the native layout direction doesn't match the language (needs a reload). */
export const needsDirectionChange = (lang: Language): boolean => {
  return I18nManager.isRTL !== isRtlLanguage(lang);
};

/** Set the native layout direction. Takes effect after the next reload. */
export const applyDirection = (lang: Language): void => {
  const rtl = isRtlLanguage(lang);
  I18nManager.allowRTL(rtl);
  I18nManager.forceRTL(rtl);
};
