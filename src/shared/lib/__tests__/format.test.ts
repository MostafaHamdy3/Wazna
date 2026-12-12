import { formatSignedOneDecimal } from '../format';

describe('formatSignedOneDecimal', () => {
  it('signs changes with a true minus or a plus', () => {
    expect(formatSignedOneDecimal(-2.5)).toBe('−2.5');
    expect(formatSignedOneDecimal(0.4)).toBe('+0.4');
    expect(formatSignedOneDecimal(0)).toBe('0.0');
  });
});
