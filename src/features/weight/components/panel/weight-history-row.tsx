import { View } from 'react-native';

import { Text } from '@/shared/ui';

import { useWeightHistoryRow } from '../../hooks/use-weight-history-row';
import type { WeightHistoryRow as Row } from '../../model/weight-entry';

interface WeightHistoryRowProps {
  row: Row;
}

/** T3-A history row: date · weight · change from the previous weigh-in. */
export const WeightHistoryRow = ({ row }: WeightHistoryRowProps) => {
  const view = useWeightHistoryRow(row);

  return (
    <View
      accessible
      accessibilityLabel={view.label}
      testID={`weight-row-${row.date}`}
      className="min-h-14 flex-row items-center gap-3 rounded-control border border-border bg-surface px-4 py-3">
      <Text variant="body-sm" className="flex-1">
        {view.date}
      </Text>
      <Text variant="body" weight="semibold">
        {view.weight}
      </Text>
      <Text variant="caption" className="w-20 text-end text-muted">
        {view.diff}
      </Text>
    </View>
  );
};
