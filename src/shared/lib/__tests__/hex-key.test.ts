import { isHexKey } from '../hex-key';

describe('isHexKey', () => {
  it('accepts 64 lowercase hex chars', () => {
    expect(isHexKey('a'.repeat(64))).toBe(true);
  });

  it.each(['A'.repeat(64), 'a'.repeat(63), `${'a'.repeat(63)}g`, '', null, undefined])(
    'rejects %p',
    (value) => {
      expect(isHexKey(value)).toBe(false);
    },
  );
});
