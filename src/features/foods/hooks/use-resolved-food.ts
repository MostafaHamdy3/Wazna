import { isOnlineFoodId, useOnlineFood, type OnlineFood } from '@/features/food-search';

import type { Food } from '../model/food';
import { onlineToFood } from '../model/online-food-mapping';
import { useFood } from './use-food-queries';

export type ResolvedFoodStatus = 'pending' | 'error' | 'online_error' | 'missing' | 'success';

/**
 * S1's food: from `foods` first; an online id that isn't saved yet comes from online search
 * (handed over by S2/T2, or fetched by id when S1 opens on its own).
 */
export const useResolvedFood = (id: string | null) => {
  const local = useFood(id);
  const needsOnline =
    id !== null && local.status === 'success' && local.data === null && isOnlineFoodId(id);
  const online = useOnlineFood(id, needsOnline);
  const unsaved: OnlineFood | null = needsOnline ? (online.data ?? null) : null;
  const food: Food | null = local.data ?? (unsaved ? onlineToFood(unsaved) : null);

  const status = ((): ResolvedFoodStatus => {
    if (id === null) return 'missing';
    if (local.status !== 'success') return local.status;
    if (!needsOnline) return food ? 'success' : 'missing';
    if (online.status === 'error') return 'online_error';
    if (online.status === 'pending') return 'pending';
    return food ? 'success' : 'missing';
  })();

  return {
    food,
    /** Set while the food is an online result that isn't in «أكلاتي» yet. */
    unsaved,
    status,
    retry: () => void (needsOnline ? online.refetch() : local.refetch()),
  };
};
