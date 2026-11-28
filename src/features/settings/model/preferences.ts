import { Uniwind } from 'uniwind';

import { applyDirection, i18n, reloadApp, type Language } from '@/shared/i18n';

import type { ThemePreference } from './settings.schema';
import { useSettings } from './settings.store';

/** Apply and persist the theme. Takes effect immediately (no reload). */
export function changeTheme(theme: ThemePreference): void {
  Uniwind.setTheme(theme);
  useSettings.getState().setTheme(theme);
}

/**
 * Change the app language (§10.5). The caller shows the confirm dialog first.
 * Order: changeLanguage → RTL flags → save → reload.
 */
export async function changeLanguage(language: Language): Promise<void> {
  if (language === useSettings.getState().language) return;
  await i18n.changeLanguage(language);
  applyDirection(language);
  useSettings.getState().setLanguage(language); // MMKV write is synchronous
  await reloadApp();
}
