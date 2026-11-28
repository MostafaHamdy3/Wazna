import * as Crypto from 'expo-crypto';
import * as SecureStore from 'expo-secure-store';

/**
 * Device-bound encryption secret (§9.1).
 * 32 random bytes, hex-encoded, kept in Keychain / Android Keystore. Never log it.
 */
const SECRET_KEY = 'wazna.secret';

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

export async function loadOrCreateSecret(): Promise<EncryptionSecret> {
  const existing = await SecureStore.getItemAsync(SECRET_KEY, secureOptions);
  if (existing && /^[0-9a-f]{64}$/.test(existing)) {
    return { hex: existing, isNew: false };
  }
  const hex = toHex(await Crypto.getRandomBytesAsync(32));
  await SecureStore.setItemAsync(SECRET_KEY, hex, secureOptions);
  return { hex, isNew: true };
}

export async function deleteSecret(): Promise<void> {
  await SecureStore.deleteItemAsync(SECRET_KEY, secureOptions);
}

/**
 * MMKV (AES-256) accepts a key of at most 32 bytes. Derive a separate 32-char key
 * from the same secret so the SQLCipher key and the MMKV key are never identical.
 */
export async function deriveMmkvKey(secretHex: string): Promise<string> {
  const digest = await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    `wazna.mmkv:${secretHex}`,
  );
  return digest.slice(0, 32);
}
