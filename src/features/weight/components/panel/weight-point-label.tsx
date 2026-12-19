import { Pressable } from 'react-native';

import { Text } from '@/shared/ui';

interface WeightPointLabelProps {
  day: string;
  /** Spoken date, e.g. «19 ديسمبر». */
  date: string;
  selected: boolean;
  width: number;
  /** Width of the slot the chart gives the label; the label is centered on it. */
  slotWidth: number;
  onPress: () => void;
}

/** Day of the month under one point of the weight line; tap it for the point's weight. */
export const WeightPointLabel = ({
  day,
  date,
  selected,
  width,
  slotWidth,
  onPress,
}: WeightPointLabelProps) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="button"
    accessibilityLabel={date}
    accessibilityState={{ selected }}
    hitSlop={8}
    // Symmetric offset, so it centers the same way in both directions.
    style={{ position: 'absolute', width, left: (slotWidth - width) / 2, alignItems: 'center' }}>
    <Text
      variant="caption"
      weight={selected ? 'bold' : undefined}
      numberOfLines={1}
      className={selected ? 'text-primary' : 'text-muted'}>
      {day}
    </Text>
  </Pressable>
);
