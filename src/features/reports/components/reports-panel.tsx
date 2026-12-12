import { useTranslation } from 'react-i18next';
import { ScrollView, View } from 'react-native';

import { EmptyState, SkeletonCard } from '@/shared/ui';

import { useReportsPanel } from '../hooks/use-reports-panel';
import { PeriodControls } from './period-controls';
import { ReportBody } from './report-body';

/**
 * T3-B — Reports. A fixed set of cards (not a growing list), so a ScrollView. The period
 * controls stay visible in every state so the user can page to a period that has logs.
 */
export const ReportsPanel = () => {
  const { t } = useTranslation();
  const panel = useReportsPanel();

  return (
    <ScrollView
      className="flex-1"
      contentContainerClassName="gap-4 px-5 pt-4"
      contentContainerStyle={{ paddingBottom: panel.bottomInset + 16 }}
      testID="reports-scroll">
      <PeriodControls
        period={panel.period}
        onPeriodChange={panel.changePeriod}
        rangeLabel={panel.rangeLabel}
        onPrevious={panel.previous}
        onNext={panel.next}
        canGoNext={panel.canGoNext}
      />
      {panel.status === 'loading' ? (
        <View className="gap-4">
          <SkeletonCard accessibilityLabel={t('common.loading')} />
          <SkeletonCard accessibilityLabel={t('common.loading')} />
        </View>
      ) : panel.status === 'error' ? (
        <EmptyState
          icon="triangle-alert"
          tone="danger"
          title={t('errors.generic')}
          message={t('reports.loadError')}
          action={{ label: t('common.retry'), onPress: panel.retry, variant: 'secondary' }}
          testID="reports-error"
        />
      ) : panel.status === 'empty' || !panel.report ? (
        <EmptyState
          icon="chart-line"
          title={t('reports.emptyTitle')}
          message={t('reports.emptyMessage')}
          testID="reports-empty"
        />
      ) : (
        <ReportBody report={panel.report} days={panel.days} targets={panel.targets} />
      )}
    </ScrollView>
  );
};
