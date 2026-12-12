import { View } from 'react-native';

import { Text, solidBg, tintBg, toneBorder, toneText } from '@/shared/ui';

interface MacroTileProps {
  label: string;
  /** Pre-formatted, e.g. "17.5". */
  value: string;
  unit: string;
  tone: 'protein' | 'carbs' | 'fat';
}

/** One macro in the S1 nutrition card: dot + label, big value + unit. */
export const MacroTile = ({ label, value, unit, tone }: MacroTileProps) => {
  return (
    <View
      accessible
      accessibilityLabel={`${label} ${value} ${unit}`}
      className={`flex-1 gap-1 rounded-control border p-3 ${tintBg[tone]} ${toneBorder[tone]}`}>
      <View className="flex-row items-center gap-1.5">
        <View className={`size-2 rounded-chip ${solidBg[tone]}`} />
        <Text variant="caption" className="text-muted">
          {label}
        </Text>
      </View>
      <Text variant="h3">
        {value}{' '}
        <Text variant="caption" className={toneText[tone]}>
          {unit}
        </Text>
      </Text>
    </View>
  );
};
