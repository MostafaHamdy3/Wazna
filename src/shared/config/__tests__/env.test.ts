import { parseEnv } from '../env';

const valid = {
  usdaApiKey: 'abc123',
  offUserAgent: 'Wazna/1.0 (contact@example.com)',
};

describe('parseEnv', () => {
  it('returns parsed values when valid', () => {
    expect(parseEnv(valid, true)).toEqual(valid);
  });

  it('throws in development when a value is invalid', () => {
    expect(() => parseEnv({ ...valid, usdaApiKey: undefined }, true)).toThrow(/usdaApiKey/);
  });

  it('rejects a malformed OFF user agent', () => {
    expect(() => parseEnv({ ...valid, offUserAgent: 'wazna' }, true)).toThrow(/offUserAgent/);
  });

  it('in production nulls only the invalid fields', () => {
    expect(parseEnv({ ...valid, offUserAgent: 'nope' }, false)).toEqual({
      ...valid,
      offUserAgent: null,
    });
  });
});
