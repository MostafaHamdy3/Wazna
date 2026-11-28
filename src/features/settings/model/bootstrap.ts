import { Uniwind } from 'uniwind';

import { applyDirection, initI18n, needsDirectionChange, reloadApp } from '@/shared/i18n';
import { logger } from '@/shared/lib/logger';
import { getStorage } from '@/shared/storage';

import { hydrateSettings } from './settings.store';

const RTL_RELOAD_GUARD_KEY = 'wazna.rtlReloadAt';
const RTL_RELOAD_GUARD_MS = 15_000;

export type PreferencesBootstrap = { status: 'ready' } | { status: 'reloading' };

/**
 * Applies persisted preferences at startup. Requires initStorage() first.
 * - hydrate settings (validated)
 * - init i18n with the saved / device language
 * - apply the theme
 * - make sure the native layout direction matches the language (reload once if not)
 */
export async function bootstrapPreferences(): Promise<PreferencesBootstrap> {
  const { language, theme } = await hydrateSettings();

  initI18n(language);
  Uniwind.setTheme(theme);

  if (needsDirectionChange(language)) {
    const storage = getStorage();
    const lastReload = storage.getNumber(RTL_RELOAD_GUARD_KEY) ?? 0;
    // Guard against a reload loop if the platform refuses the direction change.
    if (Date.now() - lastReload > RTL_RELOAD_GUARD_MS) {
      storage.set(RTL_RELOAD_GUARD_KEY, Date.now());
      applyDirection(language);
      await reloadApp();
      return { status: 'reloading' };
    }
    logger.warn('Layout direction does not match language after reload');
  }

  return { status: 'ready' };
}
