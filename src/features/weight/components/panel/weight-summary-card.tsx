import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import type { Goal } from '@/domain/nutrition';
import { Icon } from '@/shared/icons';
import { Card, Chip, Text, toneText } from '@/shared/ui';

import { useWeightSummaryCard } from '../../hooks/use-weight-summary-card';
import type { WeightSummary } from '../../model/weight-summary';

interface WeightSummaryCardProps {
  summary: WeightSummary;
  goal: Goal;
}

/** T3-A summary: current weight, change from the first weigh-in, goal chip. */
export const WeightSummaryCard = ({ summary, goal }: WeightSummaryCardProps) => {
  const { t } = useTranslation();
  const card = useWeightSummaryCard(summary, goal);

  return (
    <Card className="gap-3" testID="weight-summary">
      <View className="flex-row items-center justify-between gap-3">
        <Text variant="body-sm" className="text-muted">
          {t('progress.weight.current')}
        </Text>
        <Chip label={card.goalLabel} icon="target" />
      </View>
      <View className="flex-row items-baseline gap-1.5">
        <Text variant="display" testID="weight-current">
          {card.current}
        </Text>
        <Text variant="body" className="text-muted">
          {t('units.kg')}
        </Text>
      </View>
      <View className="flex-row items-center justify-between gap-3 border-t border-border pt-3">
        <View className="flex-1 flex-row items-center gap-1.5">
          <Icon name={card.trendIcon} size={18} color={card.tone} />
          <Text variant="body-sm" weight="semibold" className={toneText[card.tone]}>
            {card.change}
          </Text>
        </View>
        <Text variant="caption" className="text-muted">
          {card.start}
        </Text>
      </View>
    </Card>
  );
};
