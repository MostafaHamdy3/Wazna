import type { SQLiteDatabase } from 'expo-sqlite';

/** Thrown when the encrypted DB can't be opened. The root maps it to E1 (§9.1). */
export class DatabaseOpenError extends Error {
  constructor(
    readonly reason: 'invalid_key' | 'cannot_decrypt' | 'cipher_missing',
    options?: { cause?: unknown },
  ) {
    super(`Database open failed: ${reason}`, options);
    this.name = 'DatabaseOpenError';
  }
}

const HEX_KEY = /^[0-9a-f]{64}$/;

/**
 * Unlock the SQLCipher database. MUST run before any other statement (§9.1).
 *
 * PRAGMA can't take bound parameters, so the key is interpolated — safe ONLY because it is
 * validated to be exactly 64 lowercase hex chars first (§9.3 exception, nothing else is
 * ever interpolated into SQL).
 */
export async function unlockDatabase(db: SQLiteDatabase, keyHex: string): Promise<void> {
  if (!HEX_KEY.test(keyHex)) throw new DatabaseOpenError('invalid_key');

  await db.execAsync(`PRAGMA key = "x'${keyHex}'";`);

  // Without SQLCipher compiled in, PRAGMA key is silently ignored → the DB would be plain text.
  const cipher = await db.getFirstAsync<{ cipher_version: string }>('PRAGMA cipher_version;');
  if (!cipher?.cipher_version) throw new DatabaseOpenError('cipher_missing');

  // A wrong key only fails on the first real read.
  try {
    await db.getFirstAsync('SELECT count(*) AS n FROM sqlite_master;');
  } catch (cause) {
    throw new DatabaseOpenError('cannot_decrypt', { cause });
  }
}
