import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';

import type { DateKey } from '@/shared/lib/date';

import { reportKeys } from '../data/reports.keys';
import { useReportsRepository } from '../data/reports.repository';

/**
 * A period's SQL aggregates. Local data (`staleTime: Infinity`), refreshed each time the screen
 * gains focus, because food, water and weight are written elsewhere (see reportKeys).
 */
export const useReportSummary = (from: DateKey, to: DateKey) => {
  const repository = useReportsRepository();
  const queryClient = useQueryClient();

  // perf: useFocusEffect re-runs whenever its callback's identity changes (§7.1 rule 2), so it
  // must stay stable or every render would invalidate → refetch → render again.
  const refresh = useCallback(() => {
    void queryClient.invalidateQueries({ queryKey: reportKeys.all });
  }, [queryClient]);
  useFocusEffect(refresh);

  return useQuery({
    queryKey: reportKeys.summary(from, to),
    queryFn: () => repository.summary(from, to),
    staleTime: Infinity,
  });
};
