export type DatabaseOpenFailure = 'invalid_key' | 'cannot_decrypt' | 'cipher_missing';

/** Thrown when the encrypted DB can't be opened. The root maps it to E1 (§9.1). */
export class DatabaseOpenError extends Error {
  constructor(
    readonly reason: DatabaseOpenFailure,
    options?: { cause?: unknown },
  ) {
    super(`Database open failed: ${reason}`, options);
    this.name = 'DatabaseOpenError';
  }
}

/** true when the data exists but this device's key can't open it (→ E1). */
export const isUnreadableDataError = (error: unknown): boolean =>
  error instanceof DatabaseOpenError &&
  (error.reason === 'cannot_decrypt' || error.reason === 'invalid_key');
