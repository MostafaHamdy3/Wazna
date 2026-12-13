import { useQuery } from '@tanstack/react-query';

import { onlineSearchKeys } from '../data/food-search.keys';
import { useFoodSearchService } from '../data/food-search.service';
import { isOnlineFoodId, type SearchError } from '../model/online-food';

export class OnlineFoodError extends Error {
  constructor(readonly reason: SearchError) {
    super(`Online food lookup failed: ${reason}`);
  }
}

/**
 * An online food that isn't saved yet (S1). Opening it from a result seeds this cache, so the
 * network is used only when S1 opens without one (e.g. a link). null = the source has no such food.
 */
export const useOnlineFood = (id: string | null, enabled: boolean) => {
  const service = useFoodSearchService();
  return useQuery({
    queryKey: onlineSearchKeys.food(id ?? ''),
    queryFn: async ({ signal }) => {
      const result = await service.getById(id ?? '', signal);
      if (!result.ok) throw new OnlineFoodError(result.error);
      return result.data;
    },
    enabled: enabled && id !== null && isOnlineFoodId(id),
    staleTime: Infinity,
    retry: false,
  });
};
