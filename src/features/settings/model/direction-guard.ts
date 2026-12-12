import { applyDirection, needsDirectionChange, type Language } from '@/shared/i18n';
import { logger } from '@/shared/lib/logger';
import { reloadApp } from '@/shared/lib/reload-app';
import { getStorage, storageKeys } from '@/shared/storage';

/** Don't reload again within this window: the platform may refuse the direction change. */
const RELOAD_GUARD_MS = 15_000;

/**
 * Makes the native layout direction match the language. Reloads the app once if it doesn't.
 * Returns true when a reload was started (the caller should stop booting).
 */
export const ensureDirection = async (language: Language): Promise<boolean> => {
  if (!needsDirectionChange(language)) return false;

  const storage = getStorage();
  const lastReload = storage.getNumber(storageKeys.rtlReloadAt) ?? 0;
  if (Date.now() - lastReload <= RELOAD_GUARD_MS) {
    logger.warn('Layout direction does not match language after reload');
    return false;
  }

  storage.set(storageKeys.rtlReloadAt, Date.now());
  applyDirection(language);
  await reloadApp();
  return true;
};
