import { Uniwind } from 'uniwind';

import { initI18n } from '@/shared/i18n';

import { ensureDirection } from './direction-guard';
import { hydrateSettings } from './settings.store';

export type PreferencesBootstrap = { status: 'ready' } | { status: 'reloading' };

/**
 * Applies persisted preferences at startup. Requires initStorage() first.
 * hydrate settings → i18n → theme → layout direction (may reload once).
 */
export const bootstrapPreferences = async (): Promise<PreferencesBootstrap> => {
  const { language, theme } = await hydrateSettings();
  initI18n(language);
  Uniwind.setTheme(theme);
  return (await ensureDirection(language)) ? { status: 'reloading' } : { status: 'ready' };
};
