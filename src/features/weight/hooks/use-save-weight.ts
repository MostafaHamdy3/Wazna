import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useProfileStore } from '@/features/profile';
import { logger } from '@/shared/lib/logger';

import { weightKeys } from '../data/weight.keys';
import { useWeightRepository } from '../data/weight.repository';
import type { WeightEntry } from '../model/weight-entry';

/**
 * Logs a weigh-in (S6, O7). When it is the latest one, it becomes the profile weight, so the
 * targets follow (§12.4). Resolves to whether the profile changed that way.
 */
export const useSaveWeight = () => {
  const repository = useWeightRepository();
  const queryClient = useQueryClient();
  const updateProfile = useProfileStore((s) => s.updateProfile);

  return useMutation({
    mutationFn: async ({ date, weightKg }: WeightEntry) => {
      await repository.upsert(date, weightKg);
      const latest = await repository.latest();
      return latest?.date === date;
    },
    onSuccess: (isLatest, { weightKg }) => {
      if (isLatest) updateProfile({ weightKg });
    },
    onError: (error) => logger.error('weight.save failed', error),
    onSettled: () => queryClient.invalidateQueries({ queryKey: weightKeys.all }),
  });
};
