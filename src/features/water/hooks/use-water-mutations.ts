import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { DateKey } from '@/shared/lib/date';
import { logger } from '@/shared/lib/logger';

import { waterKeys } from '../data/water.keys';
import { useWaterRepository } from '../data/water.repository';

interface ChangeGlasses {
  date: DateKey;
  /** +n adds n glasses, −n removes the last n entries. */
  delta: number;
  glassMl: number;
}

/** Adds or removes glasses. Optimistic, so quick taps feel instant; the DB value wins after. */
export const useChangeWaterGlasses = () => {
  const repository = useWaterRepository();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ date, delta, glassMl }: ChangeGlasses) =>
      delta > 0 ? repository.add(date, glassMl, delta) : repository.undoLast(date, -delta),
    onMutate: async ({ date, delta, glassMl }) => {
      const key = waterKeys.day(date);
      await queryClient.cancelQueries({ queryKey: key });
      queryClient.setQueryData<number>(key, (total = 0) => Math.max(0, total + delta * glassMl));
    },
    onError: (error) => logger.error('water.change failed', error),
    onSettled: (_data, _error, { date }) =>
      queryClient.invalidateQueries({ queryKey: waterKeys.day(date) }),
  });
};
