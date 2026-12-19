import { router, useLocalSearchParams } from 'expo-router';

import { todayKey } from '@/shared/lib/date';

import { parseWeightDate } from '../model/route-params';
import { useWeightEntry } from './use-weight-queries';

/**
 * S6 shell. No `date` param = a new weigh-in. With one, edit mode: the validated day and its
 * weigh-in. An invalid day and a day with no weigh-in are both «مش موجود» (§9.2).
 */
export const useLogWeightScreen = () => {
  const { date: param } = useLocalSearchParams();
  const isEditing = param !== undefined;
  const date = isEditing ? parseWeightDate(param, todayKey()) : null;
  const query = useWeightEntry(date);
  const status =
    date === null
      ? ('missing' as const)
      : query.isPending
        ? ('pending' as const)
        : query.isError
          ? ('error' as const)
          : ('missing' as const);

  return {
    isEditing,
    entry: query.data ?? null,
    status,
    retry: () => void query.refetch(),
    close: () => router.back(),
  };
};
