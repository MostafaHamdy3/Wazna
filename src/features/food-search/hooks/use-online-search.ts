import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { onlineSearchKeys } from '../data/food-search.keys';
import { useFoodSearchService, type OnlineSearchResult } from '../data/food-search.service';
import { normalizeQuery } from '../model/normalized-query';

/** A complete result stays fresh this long; one with a failed source is retried on next use. */
const FRESH_MS = 5 * 60 * 1000;

/**
 * Online search for `text` (already debounced by the caller). Changing the text aborts the
 * previous request through React Query's signal (§13.6); the previous results stay visible.
 */
export const useOnlineSearch = (text: string, enabled: boolean) => {
  const service = useFoodSearchService();
  const query = normalizeQuery(text);
  const result = useQuery({
    queryKey: onlineSearchKeys.search(query.normalized),
    queryFn: ({ signal }) => service.search(query, signal),
    enabled: enabled && query.normalized !== '',
    staleTime: (q) =>
      (q.state.data as OnlineSearchResult | undefined)?.failures.length ? 0 : FRESH_MS,
    placeholderData: keepPreviousData,
    retry: false,
  });
  return { query, result };
};
