import { router, useLocalSearchParams } from 'expo-router';

import { useSettings } from '@/features/settings';

import { toCustomFoodForm } from '../model/custom-food-mapping';
import { emptyCustomFoodForm } from '../model/custom-food.schema';
import { isCustomFood } from '../model/food';
import { parseFoodId } from '../model/route-params';
import { useFood } from './use-food-queries';

/**
 * S3 route state: create (no `id`) or edit (`id` of a custom food). The form mounts only once
 * its initial values are known, so edit defaults never arrive after the first render.
 */
export const useCustomFoodScreen = () => {
  const language = useSettings((s) => s.language);
  const rawId = useLocalSearchParams().id;
  const id = rawId === undefined ? null : parseFoodId(rawId);
  const editing = rawId !== undefined;
  const query = useFood(id);
  const food = query.data ?? null;

  const status = !editing
    ? ('ready' as const)
    : id === null
      ? ('missing' as const)
      : query.status === 'success'
        ? food && isCustomFood(food)
          ? ('ready' as const)
          : ('missing' as const)
        : query.status;

  return {
    editing,
    id: editing ? id : null,
    status,
    initial: food && editing ? toCustomFoodForm(food, language) : emptyCustomFoodForm,
    retry: () => void query.refetch(),
    goBack: () => router.back(),
  };
};
