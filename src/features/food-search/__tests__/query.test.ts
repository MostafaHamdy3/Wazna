import { translateToEnglish } from '../model/ar-en-terms';
import { normalizeQuery } from '../model/normalized-query';
import { isOnlineFoodId, parseOnlineFoodId } from '../model/online-food';
import { parseSearchParam } from '../model/route-params';

describe('normalizeQuery', () => {
  it('keeps English queries for every provider', () => {
    expect(normalizeQuery('  Quinoa   Salad ')).toEqual({
      text: 'Quinoa Salad',
      normalized: 'quinoa salad',
      hasArabic: false,
      english: 'quinoa salad',
    });
  });

  it('translates Arabic food words for USDA (with normalization)', () => {
    expect(normalizeQuery('فراخ مشويّة').english).toBe('chicken grilled');
    expect(normalizeQuery('جبنة').english).toBe('cheese');
    expect(normalizeQuery('زبدة فول سوداني').english).toBe('peanut butter');
  });

  it('returns null english when no Arabic word is known', () => {
    const query = normalizeQuery('كشري');
    expect(query.hasArabic).toBe(true);
    expect(query.english).toBeNull();
  });

  it('keeps Latin words in a mixed query', () => {
    expect(translateToEnglish('تونه heinz')).toBe('tuna heinz');
  });

  it('cuts very long input', () => {
    expect(normalizeQuery('a'.repeat(500)).text).toHaveLength(100);
  });
});

describe('online ids and params', () => {
  it('parses only usda/off ids with safe refs', () => {
    expect(parseOnlineFoodId('usda:170379')).toEqual({ source: 'usda', ref: '170379' });
    expect(parseOnlineFoodId('off:3560071458720')).toEqual({ source: 'off', ref: '3560071458720' });
    expect(isOnlineFoodId('seed:koshary')).toBe(false);
    expect(isOnlineFoodId('usda:../x')).toBe(false);
    expect(isOnlineFoodId('off:1:2')).toBe(false);
  });

  it('accepts only a string q', () => {
    expect(parseSearchParam('quinoa')).toBe('quinoa');
    expect(parseSearchParam(['a', 'b'])).toBe('');
    expect(parseSearchParam(undefined)).toBe('');
  });
});
