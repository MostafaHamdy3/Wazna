/** The device secret / SQLCipher key: exactly 32 bytes as 64 lowercase hex chars (§9.1). */
const HEX_KEY = /^[0-9a-f]{64}$/;

export const isHexKey = (value: string | null | undefined): value is string =>
  typeof value === 'string' && HEX_KEY.test(value);
