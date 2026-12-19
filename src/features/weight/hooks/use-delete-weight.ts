import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useProfileStore } from '@/features/profile';
import type { DateKey } from '@/shared/lib/date';
import { logger } from '@/shared/lib/logger';

import { weightKeys } from '../data/weight.keys';
import { useWeightRepository } from '../data/weight.repository';

/**
 * Deletes a day's weigh-in. Deleting the latest one hands the profile weight to the one before
 * it, so the targets follow. Resolves to that new latest weigh-in, or null when the profile
 * stays as it is.
 */
export const useDeleteWeight = () => {
  const repository = useWeightRepository();
  const queryClient = useQueryClient();
  const updateProfile = useProfileStore((s) => s.updateProfile);

  return useMutation({
    mutationFn: async (date: DateKey) => {
      // Refused when it is the only weigh-in left (the UI hides that case too).
      if (!(await repository.remove(date))) throw new Error('weight.remove refused');
      const latest = await repository.latest();
      return latest !== null && latest.date < date ? latest : null;
    },
    onSuccess: (newLatest) => {
      if (newLatest) updateProfile({ weightKg: newLatest.weightKg });
    },
    onError: (error) => logger.error('weight.remove failed', error),
    onSettled: () => queryClient.invalidateQueries({ queryKey: weightKeys.all }),
  });
};
