import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { formatInt } from '@/shared/lib/format';
import { PressableScale, Text } from '@/shared/ui';

import { glassSizeTag, type GlassSize } from '../../model/glass-size';
import { glassSizes } from '../../model/settings.schema';

interface GlassSizePickerProps {
  value: GlassSize;
  onChange: (size: GlassSize) => void;
}

/** S5-C: 200 / 250 / 300 / 500 مل as four tiles (radio semantics). */
export const GlassSizePicker = ({ value, onChange }: GlassSizePickerProps) => {
  const { t } = useTranslation();
  return (
    <View accessibilityRole="radiogroup" className="flex-row gap-2">
      {glassSizes.map((size) => {
        const selected = size === value;
        const tag = glassSizeTag[size];
        const caption = tag
          ? `${t('units.ml')} (${t(`settings.glass.tag.${tag}`)})`
          : t('units.ml');
        return (
          <PressableScale
            key={size}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected, selected }}
            accessibilityLabel={`${formatInt(size)} ${caption}`}
            onPress={() => onChange(size)}
            testID={`glass-${size}`}
            className={`min-h-16 flex-1 items-center justify-center gap-0.5 rounded-control border-2 px-1 py-3 active:opacity-80 ${
              selected ? 'border-water bg-water/10' : 'border-border bg-surface'
            }`}>
            <Text variant="h3" className={selected ? 'text-water' : 'text-foreground'}>
              {formatInt(size)}
            </Text>
            <Text
              variant="caption"
              numberOfLines={2}
              className={`text-center ${selected ? 'text-water' : 'text-muted'}`}>
              {caption}
            </Text>
          </PressableScale>
        );
      })}
    </View>
  );
};
