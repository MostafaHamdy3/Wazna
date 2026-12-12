import { useMutation, useQueryClient } from '@tanstack/react-query';
import * as Haptics from 'expo-haptics';

import { logger } from '@/shared/lib/logger';

import { foodKeys } from '../data/foods.keys';
import { useFoodsRepository } from '../data/foods.repository';
import type { Food } from '../model/food';

interface SetFavorite {
  id: string;
  favorite: boolean;
}

const withFavorite = (food: Food, { id, favorite }: SetFavorite) =>
  food.id === id ? { ...food, isFavorite: favorite } : food;

/**
 * Hearts/unhearts a food. Optimistic in every cached list and the detail. Lists are only
 * marked stale (not refetched) so the row doesn't jump to the top under the user's finger;
 * the new order shows on the next search/filter change.
 */
export const useSetFavorite = () => {
  const repository = useFoodsRepository();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, favorite }: SetFavorite) => repository.setFavorite(id, favorite),
    onMutate: async (change) => {
      if (change.favorite) void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      await queryClient.cancelQueries({ queryKey: foodKeys.all });
      queryClient.setQueriesData<Food[]>({ queryKey: foodKeys.lists }, (foods) =>
        foods?.map((food) => withFavorite(food, change)),
      );
      queryClient.setQueryData<Food | null>(foodKeys.detail(change.id), (food) =>
        food ? withFavorite(food, change) : food,
      );
    },
    onError: (error) => logger.error('foods.setFavorite failed', error),
    onSettled: (_data, _error, { id }) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: foodKeys.lists, refetchType: 'none' }),
        queryClient.invalidateQueries({ queryKey: foodKeys.counts }),
        queryClient.invalidateQueries({ queryKey: foodKeys.detail(id) }),
      ]),
  });
};
