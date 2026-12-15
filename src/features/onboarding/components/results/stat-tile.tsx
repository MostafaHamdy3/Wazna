import { View } from 'react-native';

import type { IconName } from '@/shared/icons';
import { formatInt } from '@/shared/lib/format';
import { AnimatedNumber, Card, IconBadge, Text, toneText, type Tone } from '@/shared/ui';

interface StatTileProps {
  tone: Tone;
  icon: IconName;
  label: string;
  value: number;
  unit: string;
  testID?: string;
}

/** Centered tile: icon, label, value + unit. */
export const StatTile = ({ tone, icon, label, value, unit, testID }: StatTileProps) => {
  return (
    <Card
      tone={tone}
      className="flex-1 items-center gap-2 px-2"
      accessible
      accessibilityLabel={`${label}: ${formatInt(value)} ${unit}`}
      testID={testID}>
      <IconBadge icon={icon} tone={tone} size="md" />
      <Text variant="body-sm" className="text-muted">
        {label}
      </Text>
      <View className="flex-row items-baseline gap-1">
        <AnimatedNumber value={value} variant="h3" countUpOnMount />
        <Text variant="caption" className={toneText[tone]}>
          {unit}
        </Text>
      </View>
    </Card>
  );
};
