import { View } from 'react-native';

import { Card, IconBadge, Text, type Tone } from '@/shared/ui';
import type { IconName } from '@/shared/icons';

interface TargetTileViewProps {
  icon: IconName;
  tone: Tone;
  label: string;
  value: string;
}

/** One daily target: icon, label, value with unit. */
export const TargetTileView = ({ icon, tone, label, value }: TargetTileViewProps) => {
  return (
    <Card inset className="min-w-[45%] flex-1 flex-row items-center gap-3 p-3">
      <IconBadge icon={icon} tone={tone} size="sm" />
      <View className="flex-1">
        <Text variant="caption" className="text-muted">
          {label}
        </Text>
        <Text variant="body" weight="semibold">
          {value}
        </Text>
      </View>
    </Card>
  );
};
