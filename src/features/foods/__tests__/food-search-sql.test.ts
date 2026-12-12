import { buildFoodSearch, MY_FOODS_SQL } from '../data/food-search-sql';
import type { FoodQuery } from '../model/food';

const query = (patch: Partial<FoodQuery> = {}): FoodQuery => ({
  text: '',
  category: null,
  tab: 'all',
  language: 'ar',
  ...patch,
});

describe('buildFoodSearch (§13.2, §9.3)', () => {
  it('lists everything, favorites first then alphabetical, with a bound limit', () => {
    const { sql, params } = buildFoodSearch(query(), 50);
    expect(sql).not.toContain('WHERE');
    expect(sql).toMatch(/ORDER BY is_favorite DESC, COALESCE\(name_ar, name_en\)/);
    expect(params).toEqual([50]);
  });

  it('orders by the English name in English', () => {
    expect(buildFoodSearch(query({ language: 'en' })).sql).toContain('COALESCE(name_en, name_ar)');
  });

  it('normalizes the query so «كشرى» matches «كشري»', () => {
    const { params } = buildFoodSearch(query({ text: 'كشرى' }));
    expect(params[0]).toBe('%كشري%');
  });

  it('requires every token (AND) and ranks word-prefix matches', () => {
    const { sql, params } = buildFoodSearch(query({ text: 'صدر فراخ' }), 10);
    expect(sql.match(/search_text LIKE \? ESCAPE '\\'/g)).toHaveLength(2);
    expect(sql).toContain(" AND ");
    expect(sql).toContain("((' ' || search_text) LIKE ? ESCAPE '\\') DESC");
    expect(params).toEqual(['%صدر%', '%فراخ%', '% صدر%', 10]);
  });

  it('escapes LIKE wildcards and never interpolates user text', () => {
    const { sql, params } = buildFoodSearch(query({ text: "50%_off'\\" }));
    expect(sql).not.toContain('50');
    expect(params[0]).toBe("%50\\%\\_off'\\\\%");
  });

  it('filters by category and tab', () => {
    const favorites = buildFoodSearch(query({ category: 'dairy', tab: 'favorites' }));
    expect(favorites.sql).toContain('WHERE category = ? AND is_favorite = 1');
    expect(favorites.params[0]).toBe('dairy');

    const mine = buildFoodSearch(query({ tab: 'mine' }));
    expect(mine.sql).toContain(MY_FOODS_SQL);
    expect(MY_FOODS_SQL).toBe("source IN ('custom', 'usda', 'off')");
  });
});
