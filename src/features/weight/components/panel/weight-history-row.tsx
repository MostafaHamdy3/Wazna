import { View } from 'react-native';

import type { Goal } from '@/domain/nutrition';
import { Chip, PressableScale, Text } from '@/shared/ui';

import { useWeightHistoryRow } from '../../hooks/use-weight-history-row';
import type { WeightHistoryRow as Row } from '../../model/weight-entry';

interface WeightHistoryRowProps {
  row: Row;
  goal: Goal;
  /** Opens S6 to edit or delete this day's weigh-in. */
  onPress: () => void;
}

/** T3-A history row: date tile · weight + weekday · change chip (colored by the goal). Tap → S6 edit. */
export const WeightHistoryRow = ({ row, goal, onPress }: WeightHistoryRowProps) => {
  const view = useWeightHistoryRow(row, goal);

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={view.label}
      accessibilityHint={view.hint}
      onPress={onPress}
      testID={`weight-row-${row.date}`}
      className="flex-row items-center gap-3 rounded-card border border-border bg-surface p-3">
      <View className="min-w-14 items-center justify-center rounded-control bg-surface-2 px-2 py-1.5">
        <Text variant="h3">{view.day}</Text>
        <Text variant="caption" className="text-muted" numberOfLines={1}>
          {view.month}
        </Text>
      </View>
      <View className="flex-1 gap-0.5">
        <View className="flex-row items-baseline gap-1">
          <Text variant="h3">{view.weightValue}</Text>
          <Text variant="caption" className="text-muted">
            {view.unit}
          </Text>
        </View>
        <Text variant="caption" className="text-muted">
          {view.weekday}
        </Text>
      </View>
      {/* Chip is self-start; the wrapper centers it vertically. */}
      <View>
        <Chip label={view.change.label} tone={view.change.tone} icon={view.change.icon} />
      </View>
    </PressableScale>
  );
};
