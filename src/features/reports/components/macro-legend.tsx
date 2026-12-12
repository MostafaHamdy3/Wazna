import { View } from 'react-native';

import { solidBg, Text, type Tone } from '@/shared/ui';

interface MacroLegendProps {
  items: readonly { key: string; label: string; percent: number; tone: Tone }[];
}

/** Legend under the T3-B macro split bar: colored dot · name · percent. */
export const MacroLegend = ({ items }: MacroLegendProps) => {
  return (
    <View className="flex-row flex-wrap justify-between gap-3">
      {items.map((item) => (
        <View key={item.key} className="flex-row items-center gap-1.5">
          <View className={`size-2.5 rounded-chip ${solidBg[item.tone]}`} />
          <Text variant="body-sm" className="text-muted">
            {item.label}
          </Text>
          <Text variant="body-sm" weight="semibold">
            {`${item.percent}%`}
          </Text>
        </View>
      ))}
    </View>
  );
};
