import * as Crypto from 'expo-crypto';

/**
 * MMKV (AES-256) accepts a key of at most 32 bytes. Derive a separate 32-char key
 * from the same secret so the SQLCipher key and the MMKV key are never identical.
 */
export const deriveMmkvKey = async (secretHex: string): Promise<string> => {
  const digest = await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    `wazna.mmkv:${secretHex}`,
  );
  return digest.slice(0, 32);
};
