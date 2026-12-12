import { escapeLike } from '@/shared/db/escape-like';
import { searchTokens } from '@/shared/lib/arabic-normalize';

import { MY_FOOD_SOURCES, type FoodQuery } from '../model/food';
import { FOOD_COLUMNS } from './food-row';

/** Most rows one search returns (the full seed fits; online saves are capped too). */
export const FOOD_SEARCH_LIMIT = 300;

/** `source IN ('custom','usda','off')`, built from constants. */
export const MY_FOODS_SQL = `source IN (${MY_FOOD_SOURCES.map((s) => `'${s}'`).join(', ')})`;

const LIKE = "LIKE ? ESCAPE '\\'";

/**
 * Local search (§13.2): every normalized token must appear in `search_text` (AND). Order:
 * favorites → a word starting with the first token → alphabetical in the UI language.
 * Only constant SQL fragments are concatenated; every value is bound (§9.3).
 */
export const buildFoodSearch = (query: FoodQuery, limit = FOOD_SEARCH_LIMIT) => {
  const where: string[] = [];
  const params: (string | number)[] = [];

  if (query.category) {
    where.push('category = ?');
    params.push(query.category);
  }
  if (query.tab === 'favorites') where.push('is_favorite = 1');
  if (query.tab === 'mine') where.push(MY_FOODS_SQL);

  const tokens = searchTokens(query.text);
  for (const token of tokens) {
    where.push(`search_text ${LIKE}`);
    params.push(`%${escapeLike(token)}%`);
  }

  const order = ['is_favorite DESC'];
  const first = tokens[0];
  if (first) {
    order.push(`((' ' || search_text) ${LIKE}) DESC`);
    params.push(`% ${escapeLike(first)}%`);
  }
  order.push(
    query.language === 'ar'
      ? 'COALESCE(name_ar, name_en) COLLATE NOCASE'
      : 'COALESCE(name_en, name_ar) COLLATE NOCASE',
  );
  params.push(limit);

  const sql = `SELECT ${FOOD_COLUMNS} FROM foods
${where.length > 0 ? `WHERE ${where.join(' AND ')}` : ''}
ORDER BY ${order.join(', ')}
LIMIT ?`;
  return { sql, params };
};
