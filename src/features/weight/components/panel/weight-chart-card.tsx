import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Card, FilterChip, Text } from '@/shared/ui';

import type { WeightEntry } from '../../model/weight-entry';
import { WEIGHT_RANGES, type WeightRange } from '../../model/weight-limits';
import { WeightLineChart } from './weight-line-chart';

interface WeightChartCardProps {
  range: WeightRange;
  onRangeChange: (range: WeightRange) => void;
  points: readonly WeightEntry[];
}

/** A line needs two weigh-ins. */
const MIN_POINTS = 2;

/** T3-A chart card: range chips (30 / 90 days / all) + the weight line. */
export const WeightChartCard = ({ range, onRangeChange, points }: WeightChartCardProps) => {
  const { t } = useTranslation();

  return (
    <Card className="gap-4">
      <Text variant="h3">{t('progress.weight.chartTitle')}</Text>
      <View
        accessibilityRole="radiogroup"
        accessibilityLabel={t('progress.weight.rangeLabel')}
        className="flex-row gap-2">
        {WEIGHT_RANGES.map((value) => (
          <FilterChip
            key={value}
            label={t(`progress.weight.ranges.${value}`)}
            selected={value === range}
            onPress={() => onRangeChange(value)}
            testID={`weight-range-${value}`}
          />
        ))}
      </View>
      {points.length >= MIN_POINTS ? (
        <WeightLineChart points={points} />
      ) : (
        <Text variant="body-sm" className="py-6 text-center text-muted">
          {t('progress.weight.chartNeedsMore')}
        </Text>
      )}
    </Card>
  );
};
