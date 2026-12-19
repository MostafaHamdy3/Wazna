import { useInfiniteQuery, useQuery } from '@tanstack/react-query';

import { todayKey, type DateKey } from '@/shared/lib/date';

import { weightKeys } from '../data/weight.keys';
import { useWeightRepository } from '../data/weight.repository';
import { downsample } from '../model/downsample';
import {
  WEIGHT_CHART_MAX_POINTS,
  WEIGHT_HISTORY_PAGE_SIZE,
  type WeightRange,
} from '../model/weight-limits';
import { weightRangeStart } from '../model/weight-range';
import { summarizeWeight } from '../model/weight-summary';

/** First vs. latest weigh-in (null when nothing is logged). Local data: invalidated on writes (§7.2). */
export const useWeightSummary = () => {
  const repository = useWeightRepository();
  return useQuery({
    queryKey: weightKeys.summary,
    queryFn: async () => {
      const [first, latest] = await Promise.all([repository.first(), repository.latest()]);
      return summarizeWeight(first, latest);
    },
    staleTime: Infinity,
  });
};

/** One day's weigh-in for S6 edit mode. Off while `date` is null (an invalid route param). */
export const useWeightEntry = (date: DateKey | null) => {
  const repository = useWeightRepository();
  return useQuery({
    queryKey: weightKeys.entry(date ?? ''),
    queryFn: () => (date === null ? null : repository.byDate(date)),
    enabled: date !== null,
    staleTime: Infinity,
  });
};

/** Chart points for a range, oldest first, at most WEIGHT_CHART_MAX_POINTS (§7.5). */
export const useWeightChart = (range: WeightRange) => {
  const repository = useWeightRepository();
  const from = weightRangeStart(range, todayKey());
  return useQuery({
    queryKey: weightKeys.chart(range, from),
    queryFn: async () => downsample(await repository.since(from), WEIGHT_CHART_MAX_POINTS),
    staleTime: Infinity,
  });
};

/** Paginated history, newest first (§7.3). */
export const useWeightHistory = () => {
  const repository = useWeightRepository();
  return useInfiniteQuery({
    queryKey: weightKeys.history,
    queryFn: ({ pageParam }) =>
      repository.list({ limit: WEIGHT_HISTORY_PAGE_SIZE, cursor: pageParam }),
    initialPageParam: null as DateKey | null,
    // A short page is the last one; otherwise continue before its oldest row.
    getNextPageParam: (page) =>
      page.length < WEIGHT_HISTORY_PAGE_SIZE ? undefined : page[page.length - 1]?.date,
    staleTime: Infinity,
  });
};
