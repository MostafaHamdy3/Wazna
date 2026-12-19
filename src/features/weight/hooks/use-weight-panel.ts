import { router } from 'expo-router';
import { useState } from 'react';

import { useProfile } from '@/features/profile';
import type { DateKey } from '@/shared/lib/date';
import { useTabBarInset } from '@/shared/ui';

import { editWeightHref } from '../model/route-params';
import type { WeightRange } from '../model/weight-limits';
import { useWeightChart, useWeightHistory, useWeightSummary } from './use-weight-queries';

export type WeightPanelStatus = 'loading' | 'error' | 'empty' | 'ready';

/** T3-A state: summary, chart range + points, paginated history, «سجّل وزنك». */
export const useWeightPanel = () => {
  const [range, setRange] = useState<WeightRange>('30');
  const summary = useWeightSummary();
  const chart = useWeightChart(range);
  const history = useWeightHistory();
  const goal = useProfile()?.goal ?? 'maintain';
  const bottomInset = useTabBarInset();

  const status: WeightPanelStatus =
    summary.status === 'pending'
      ? 'loading'
      : summary.status === 'error'
        ? 'error'
        : summary.data
          ? 'ready'
          : 'empty';

  return {
    status,
    summary: summary.data ?? null,
    goal,
    range,
    setRange,
    chartPoints: chart.data ?? [],
    rows: status === 'ready' ? (history.data?.pages.flat() ?? []) : [],
    isLoadingMore: history.isFetchingNextPage,
    loadMore: () => {
      if (history.hasNextPage && !history.isFetchingNextPage) void history.fetchNextPage();
    },
    retry: () => {
      void summary.refetch();
      void history.refetch();
    },
    openLog: () => router.push('/weight/log'),
    openEntry: (date: DateKey) => router.push(editWeightHref(date)),
    bottomInset,
  };
};
