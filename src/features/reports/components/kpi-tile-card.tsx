import { View } from 'react-native';

import { Card, IconBadge, Text } from '@/shared/ui';

import type { KpiTile } from '../hooks/use-kpi-tiles';

interface KpiTileCardProps {
  tile: KpiTile;
}

/** One T3-B KPI: icon, label, value. */
export const KpiTileCard = ({ tile }: KpiTileCardProps) => {
  return (
    <Card
      accessible
      accessibilityLabel={`${tile.label}: ${tile.value}`}
      testID={`kpi-${tile.key}`}
      className="flex-1 gap-2">
      <View className="flex-row items-center gap-2">
        <IconBadge icon={tile.icon} tone={tile.tone} size="sm" />
        <Text variant="caption" numberOfLines={2} className="flex-1 text-muted">
          {tile.label}
        </Text>
      </View>
      <Text variant="h3" testID={`kpi-${tile.key}-value`}>
        {tile.value}
      </Text>
    </Card>
  );
};
