import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { OnlineFood } from '@/features/food-search';

import { foodKeys } from '../data/foods.keys';
import { useFoodsRepository } from '../data/foods.repository';

/** Saves an online result into `foods` («احفظ في أكلاتي», or before logging it). */
export const useSaveOnlineFood = () => {
  const repository = useFoodsRepository();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (food: OnlineFood) => repository.upsertOnline(food),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: foodKeys.all }),
  });
};
