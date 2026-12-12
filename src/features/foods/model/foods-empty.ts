import type { FoodQuery } from './food';

/** Which empty state T2 shows when a query returns nothing (SCREENS.md T2 «States»). */
export type FoodsEmptyKind = 'search' | 'favorites' | 'mine' | 'category';

export const foodsEmptyKind = (query: Pick<FoodQuery, 'text' | 'tab'>): FoodsEmptyKind => {
  if (query.text.trim() !== '') return 'search';
  if (query.tab === 'favorites') return 'favorites';
  if (query.tab === 'mine') return 'mine';
  return 'category';
};
