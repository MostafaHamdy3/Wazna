import { createMMKV, type MMKV } from 'react-native-mmkv';

import { deriveMmkvKey } from './derive-mmkv-key';
import type { EncryptionSecret } from './encryption-key';

/**
 * Single encrypted MMKV instance (§9.1, §10.3).
 * Created once at startup, AFTER the secret is loaded, so persisted stores
 * hydrate only from encrypted storage.
 */
const MMKV_ID = 'wazna';

let instance: MMKV | null = null;

export const initStorage = async (secret: EncryptionSecret): Promise<MMKV> => {
  if (instance) return instance;
  instance = createMMKV({
    id: MMKV_ID,
    encryptionKey: await deriveMmkvKey(secret.hex),
    encryptionType: 'AES-256',
  });
  return instance;
};

export const getStorage = (): MMKV => {
  if (!instance) throw new Error('Storage used before initStorage()');
  return instance;
};

/** Removes every key (delete-all / E1). No-op if storage was never initialized. */
export const clearStorage = (): void => {
  instance?.clearAll();
};
