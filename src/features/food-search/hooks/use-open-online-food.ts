import { useQueryClient } from '@tanstack/react-query';

import { onlineSearchKeys } from '../data/food-search.keys';
import type { OnlineFood } from '../model/online-food';

/** Opens S1 for a result: hands the food to S1 through the query cache, no second request. */
export const useOpenOnlineFood = (open: (id: string) => void) => {
  const queryClient = useQueryClient();
  return (food: OnlineFood) => {
    queryClient.setQueryData(onlineSearchKeys.food(food.id), food);
    open(food.id);
  };
};
