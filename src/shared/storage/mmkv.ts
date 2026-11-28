import { createMMKV, type MMKV } from 'react-native-mmkv';

import { deriveMmkvKey, type EncryptionSecret } from './encryption-key';

/**
 * Single encrypted MMKV instance (§9.1, §10.3).
 * Created once at startup, AFTER the secret is loaded, so persisted stores
 * hydrate only from encrypted storage.
 */
const MMKV_ID = 'wazna';

let instance: MMKV | null = null;

export async function initStorage(secret: EncryptionSecret): Promise<MMKV> {
  if (instance) return instance;
  instance = createMMKV({
    id: MMKV_ID,
    encryptionKey: await deriveMmkvKey(secret.hex),
    encryptionType: 'AES-256',
  });
  return instance;
}

export function getStorage(): MMKV {
  if (!instance) throw new Error('Storage used before initStorage()');
  return instance;
}

/** All MMKV keys share this prefix (§10.3). */
export const storageKeys = {
  profile: 'wazna.profile',
  settings: 'wazna.settings',
  seedVersion: 'wazna.seedVersion',
  usdaRate: 'wazna.usda.rate',
  offRate: 'wazna.off.rate',
} as const;
