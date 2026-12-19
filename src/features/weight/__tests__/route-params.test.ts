import { parseWeightDate } from '../model/route-params';

describe('parseWeightDate', () => {
  const today = '2026-12-19';

  it('accepts a real day up to today', () => {
    expect(parseWeightDate('2026-12-19', today)).toBe('2026-12-19');
    expect(parseWeightDate('2025-02-28', today)).toBe('2025-02-28');
  });

  it('rejects future days, bad shapes and non-strings (§9.2)', () => {
    expect(parseWeightDate('2026-12-20', today)).toBeNull();
    expect(parseWeightDate('2026-02-30', today)).toBeNull();
    expect(parseWeightDate('19-12-2026', today)).toBeNull();
    expect(parseWeightDate(['2026-12-01'], today)).toBeNull();
    expect(parseWeightDate(undefined, today)).toBeNull();
  });
});
