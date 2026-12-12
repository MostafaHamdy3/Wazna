import { useMutation, useQueryClient } from '@tanstack/react-query';

import { logger } from '@/shared/lib/logger';

import { foodKeys } from '../data/foods.keys';
import { useFoodsRepository } from '../data/foods.repository';
import type { CustomFoodInput } from '../model/custom-food-mapping';

/** Create (no id) or update (id) a custom food. Resolves to the food id. */
export const useSaveCustomFood = () => {
  const repository = useFoodsRepository();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, input }: { id: string | null; input: CustomFoodInput }) => {
      if (id === null) return repository.createCustom(input);
      await repository.updateCustom(id, input);
      return id;
    },
    onError: (error) => logger.error('foods.saveCustom failed', error),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: foodKeys.all }),
  });
};

export const useDeleteCustomFood = () => {
  const repository = useFoodsRepository();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => repository.deleteCustom(id),
    onError: (error) => logger.error('foods.deleteCustom failed', error),
    onSuccess: (_data, id) => {
      // Drop the detail so the screens still open on it don't refetch a deleted row.
      queryClient.removeQueries({ queryKey: foodKeys.detail(id) });
      return queryClient.invalidateQueries({ queryKey: foodKeys.all });
    },
  });
};
