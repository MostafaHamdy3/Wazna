import { router, useLocalSearchParams } from 'expo-router';

import { customFoodHref, foodDetailsHref } from '../model/food-routes';
import { parseLogTarget } from '../model/route-params';

/** S2's ways out, composed in its route: a result → S1 (keeping T1's meal/day), empty → S3. */
export const useOnlineSearchNavigation = () => {
  const target = parseLogTarget(useLocalSearchParams());
  return {
    onOpenFood: (id: string) => router.push(foodDetailsHref(id, target)),
    onAddOwnFood: () => router.push(customFoodHref()),
  };
};
