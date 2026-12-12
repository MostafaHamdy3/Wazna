import { buildSearchText, normalizeArabic, searchTokens } from '../arabic-normalize';

describe('normalizeArabic (§13.2)', () => {
  it('matches «كشرى» with «كشري»', () => {
    expect(normalizeArabic('كشرى')).toBe(normalizeArabic('كشري'));
  });

  it('strips diacritics and tatweel', () => {
    expect(normalizeArabic('فُولٌ مُدَمَّس')).toBe('فول مدمس');
    expect(normalizeArabic('كشـــري')).toBe('كشري');
  });

  it('unifies alef, taa marbuta, yaa and hamza forms', () => {
    expect(normalizeArabic('أإآ ة ى ؤ ئ')).toBe('ااا ه ي و ي');
  });

  it('lowercases and collapses spaces', () => {
    expect(normalizeArabic('  Grilled   CHICKEN ')).toBe('grilled chicken');
  });
});

describe('buildSearchText', () => {
  it('joins names and keywords, skipping empty parts', () => {
    expect(buildSearchText(['كشري', null, 'Koshary', undefined, 'كشرى koshari'])).toBe(
      'كشري koshary كشري koshari',
    );
  });
});

describe('searchTokens', () => {
  it('returns no tokens for blank input', () => {
    expect(searchTokens('   ')).toEqual([]);
  });

  it('splits into normalized tokens, at most 5', () => {
    expect(searchTokens('صدر  فراخ')).toEqual(['صدر', 'فراخ']);
    expect(searchTokens('a b c d e f g')).toHaveLength(5);
  });
});
