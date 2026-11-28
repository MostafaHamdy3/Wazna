import * as Updates from 'expo-updates';
import { DevSettings, I18nManager } from 'react-native';

import { logger } from '@/shared/lib/logger';

import { isRtlLanguage, type Language } from './i18n';

/** true when the native layout direction doesn't match the language (needs a reload). */
export function needsDirectionChange(lang: Language): boolean {
  return I18nManager.isRTL !== isRtlLanguage(lang);
}

/** Set the native layout direction. Takes effect after the next reload. */
export function applyDirection(lang: Language): void {
  const rtl = isRtlLanguage(lang);
  I18nManager.allowRTL(rtl);
  I18nManager.forceRTL(rtl);
}

/** Restart the JS app so the new direction is applied (§10.5). */
export async function reloadApp(): Promise<void> {
  if (__DEV__) {
    DevSettings.reload();
    return;
  }
  try {
    await Updates.reloadAsync();
  } catch (error) {
    logger.error('reloadApp failed', error);
  }
}
