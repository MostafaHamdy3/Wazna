import * as Crypto from 'expo-crypto';
import * as SecureStore from 'expo-secure-store';

import { isHexKey } from '@/shared/lib/hex-key';

/**
 * Device-bound encryption secret (§9.1).
 * 32 random bytes, hex-encoded, kept in Keychain / Android Keystore. Never log it.
 */
const SECRET_KEY = 'wazna.secret';
const SECRET_BYTES = 32;

const secureOptions: SecureStore.SecureStoreOptions = {
  keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY,
};

export interface EncryptionSecret {
  /** 64-char hex string (32 bytes). Used for SQLCipher. */
  hex: string;
  /** true when the secret was generated during this launch (fresh install or after a wipe). */
  isNew: boolean;
}

const toHex = (bytes: Uint8Array) =>
  Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');

export const loadOrCreateSecret = async (): Promise<EncryptionSecret> => {
  const existing = await SecureStore.getItemAsync(SECRET_KEY, secureOptions);
  if (isHexKey(existing)) return { hex: existing, isNew: false };

  const hex = toHex(await Crypto.getRandomBytesAsync(SECRET_BYTES));
  await SecureStore.setItemAsync(SECRET_KEY, hex, secureOptions);
  return { hex, isNew: true };
};

export const deleteSecret = async (): Promise<void> => {
  await SecureStore.deleteItemAsync(SECRET_KEY, secureOptions);
};
