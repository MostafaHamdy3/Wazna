import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';

import { useProfile } from '@/features/profile';
import { todayKey } from '@/shared/lib/date';
import { logger } from '@/shared/lib/logger';

import { weightKeys } from '../data/weight.keys';
import { useWeightRepository } from '../data/weight.repository';

/**
 * The profile weight is the first weigh-in, the «من البداية» baseline (owner decision
 * 2026-12-12). Whenever a profile exists and the weight log is empty (right after onboarding,
 * or an install from before weight logging), its weight is logged for today.
 */
export const useStartWeightBackfill = () => {
  const repository = useWeightRepository();
  const queryClient = useQueryClient();
  const weightKg = useProfile()?.weightKg;

  // Syncs the DB with the profile store (an external system), once per profile weight.
  useEffect(() => {
    if (weightKg === undefined) return;
    repository
      .addFirstIfEmpty(todayKey(), weightKg)
      .then((added) => {
        if (added) void queryClient.invalidateQueries({ queryKey: weightKeys.all });
      })
      .catch((error: unknown) => logger.error('weight.backfill failed', error));
  }, [repository, queryClient, weightKg]);
};
