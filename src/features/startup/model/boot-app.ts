import { hydrateProfile } from '@/features/profile';
import { bootstrapPreferences } from '@/features/settings';
import { initStorage, loadOrCreateSecret } from '@/shared/storage';

export type BootState =
  { status: 'loading' } | { status: 'ready'; keyHex: string } | { status: 'failed' };

/**
 * Startup sequence (§7.7): device-bound key → encrypted MMKV → profile + settings
 * (i18n, theme, direction). The encrypted DB is opened later by <DatabaseProvider> with the
 * same key. Returns null when the app is reloading (direction change).
 */
export const bootApp = async (): Promise<BootState | null> => {
  const secret = await loadOrCreateSecret();
  await initStorage(secret);
  await hydrateProfile();
  const prefs = await bootstrapPreferences();
  if (prefs.status === 'reloading') return null;
  return { status: 'ready', keyHex: secret.hex };
};
