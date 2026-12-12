import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { IconButton, SegmentedControl, Text } from '@/shared/ui';

import type { ReportPeriod } from '../model/report-period';

interface PeriodControlsProps {
  period: ReportPeriod;
  onPeriodChange: (period: ReportPeriod) => void;
  rangeLabel: string;
  onPrevious: () => void;
  onNext: () => void;
  canGoNext: boolean;
}

/** T3-B «أسبوع | شهر» + ‹ 21 – 27 نوفمبر ›. */
export const PeriodControls = ({
  period,
  onPeriodChange,
  rangeLabel,
  onPrevious,
  onNext,
  canGoNext,
}: PeriodControlsProps) => {
  const { t } = useTranslation();

  return (
    <View className="gap-3">
      <SegmentedControl<ReportPeriod>
        accessibilityLabel={t('reports.periodLabel')}
        value={period}
        onChange={onPeriodChange}
        options={[
          { value: 'week', label: t('reports.periods.week'), testID: 'reports-week' },
          { value: 'month', label: t('reports.periods.month'), testID: 'reports-month' },
        ]}
      />
      <View className="flex-row items-center gap-2">
        <IconButton
          icon="chevron-left"
          variant="plain"
          accessibilityLabel={t('reports.previousPeriod')}
          onPress={onPrevious}
          testID="reports-prev"
        />
        <Text
          variant="body"
          weight="semibold"
          className="flex-1 text-center"
          testID="reports-range">
          {rangeLabel}
        </Text>
        <IconButton
          icon="chevron-right"
          variant="plain"
          accessibilityLabel={t('reports.nextPeriod')}
          onPress={onNext}
          disabled={!canGoNext}
          testID="reports-next"
        />
      </View>
    </View>
  );
};
