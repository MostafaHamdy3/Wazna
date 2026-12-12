import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import type { Goal } from '@/domain/nutrition';
import { EmptyState, SkeletonCard, Text } from '@/shared/ui';

import type { WeightPanelStatus } from '../../hooks/use-weight-panel';
import type { WeightEntry } from '../../model/weight-entry';
import type { WeightRange } from '../../model/weight-limits';
import type { WeightSummary } from '../../model/weight-summary';
import { WeightChartCard } from './weight-chart-card';
import { WeightSummaryCard } from './weight-summary-card';

interface WeightOverviewProps {
  status: WeightPanelStatus;
  summary: WeightSummary | null;
  goal: Goal;
  range: WeightRange;
  onRangeChange: (range: WeightRange) => void;
  chartPoints: readonly WeightEntry[];
  onRetry: () => void;
}

/** The T3-A list header: the summary and chart cards, or the loading / error / empty state. */
export const WeightOverview = ({
  status,
  summary,
  goal,
  range,
  onRangeChange,
  chartPoints,
  onRetry,
}: WeightOverviewProps) => {
  const { t } = useTranslation();

  if (status === 'loading') {
    return (
      <View className="gap-4">
        <SkeletonCard accessibilityLabel={t('common.loading')} />
        <SkeletonCard accessibilityLabel={t('common.loading')} />
      </View>
    );
  }
  if (status === 'error') {
    return (
      <EmptyState
        icon="triangle-alert"
        tone="danger"
        title={t('errors.generic')}
        message={t('progress.weight.loadError')}
        action={{ label: t('common.retry'), onPress: onRetry, variant: 'secondary' }}
        testID="weight-error"
      />
    );
  }
  if (status === 'empty' || !summary) {
    return (
      <EmptyState
        icon="scale"
        title={t('progress.weight.emptyTitle')}
        message={t('progress.weight.emptyMessage')}
        testID="weight-empty"
      />
    );
  }

  return (
    <View className="gap-4 pb-3">
      <WeightSummaryCard summary={summary} goal={goal} />
      <WeightChartCard range={range} onRangeChange={onRangeChange} points={chartPoints} />
      <Text variant="h3" accessibilityRole="header" className="pt-2">
        {t('progress.weight.historyTitle')}
      </Text>
    </View>
  );
};
