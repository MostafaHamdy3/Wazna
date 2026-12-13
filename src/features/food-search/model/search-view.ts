import type { OnlineSearchResult } from '../data/food-search.service';
import type { NormalizedQuery } from './normalized-query';
import { ONLINE_SOURCES, type OnlineFood, type OnlineSource } from './online-food';

/** A small note above results when only part of the search worked. */
export type SearchNotice = { kind: 'rate_limited'; retryAt: number } | { kind: 'source_down' };

/** What S2 / the T2 inline section shows (SCREENS.md S2 «States»). */
export type SearchView =
  | { kind: 'idle' }
  | { kind: 'loading' }
  | { kind: 'results'; foods: OnlineFood[]; notice: SearchNotice | null }
  | { kind: 'empty'; notice: SearchNotice | null }
  | { kind: 'offline' }
  | { kind: 'rate_limited'; retryAt: number }
  | { kind: 'error' };

interface SearchViewInput {
  /** false while the query is too short to search. */
  active: boolean;
  result: OnlineSearchResult | undefined;
  /** Source filter chips; an empty list means all. */
  sources: readonly OnlineSource[];
}

const noticeFor = (result: OnlineSearchResult, failed: OnlineSource[]): SearchNotice | null => {
  if (failed.length === 0) return null;
  return result.retryAt !== null && result.failures.some((f) => f.error === 'rate_limited')
    ? { kind: 'rate_limited', retryAt: result.retryAt }
    : { kind: 'source_down' };
};

export const searchView = ({ active, result, sources }: SearchViewInput): SearchView => {
  if (!active) return { kind: 'idle' };
  if (!result) return { kind: 'loading' };

  const shown = (source: OnlineSource) => sources.length === 0 || sources.includes(source);
  const foods = result.foods.filter((food) => shown(food.source));
  const failures = result.failures.filter((f) => shown(f.source));
  const failed = failures.map((f) => f.source);
  const notice = noticeFor(result, failed);
  if (foods.length > 0) return { kind: 'results', foods, notice };

  // Nothing found: did any shown, supporting source answer at all?
  const answered = (sources.length === 0 ? ONLINE_SOURCES : sources).some(
    (s) => !failed.includes(s) && !result.unsupported.includes(s),
  );
  if (answered || failures.length === 0) return { kind: 'empty', notice };
  if (failures.some((f) => f.error === 'offline')) return { kind: 'offline' };
  if (notice?.kind === 'rate_limited') return { kind: 'rate_limited', retryAt: notice.retryAt };
  return { kind: 'error' };
};

/** Fewer results than this from an Arabic query → suggest typing in English. */
const FEW_RESULTS = 5;

/** «جرب تكتب اسم الأكلة بالإنجليزي…»: Arabic query that USDA couldn't read, or few results. */
export const showEnglishTip = (query: NormalizedQuery, result: OnlineSearchResult | undefined) =>
  query.hasArabic &&
  result !== undefined &&
  (result.unsupported.includes('usda') || result.foods.length < FEW_RESULTS);
