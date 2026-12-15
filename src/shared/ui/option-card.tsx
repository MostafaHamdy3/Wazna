import type { ReactNode } from 'react';
import { View } from 'react-native';

import { SelectionMark } from './selection-mark';
import { PressableScale } from './pressable-scale';
import { Text } from './text';

export interface OptionCardProps {
  title: string;
  subtitle?: string;
  selected: boolean;
  onPress: () => void;
  /** Leading visual, usually an <IconBadge>. */
  leading?: ReactNode;
  /** row = icon · text · radio (lists). tile = stacked and centered (2-up grids). */
  layout?: 'row' | 'tile';
  testID?: string;
}

/** Single-choice option (radio semantics). Use inside a view with accessibilityRole="radiogroup". */
export const OptionCard = ({
  title,
  subtitle,
  selected,
  onPress,
  leading,
  layout = 'row',
  testID,
}: OptionCardProps) => {
  const frame = selected ? 'border-primary bg-primary-soft' : 'border-border bg-surface';

  return (
    <PressableScale
      accessibilityRole="radio"
      accessibilityState={{ checked: selected, selected }}
      accessibilityLabel={subtitle ? `${title}, ${subtitle}` : title}
      onPress={onPress}
      testID={testID}
      className={`rounded-card border-2 active:opacity-80 ${frame} ${
        layout === 'row' ? 'flex-row items-center gap-3 p-4' : 'flex-1 items-center gap-2 px-3 py-5'
      }`}>
      {layout === 'row' ? (
        <>
          {leading}
          <View className="flex-1 gap-0.5">
            <Text variant="h3">{title}</Text>
            {subtitle ? (
              <Text variant="body-sm" className="text-muted">
                {subtitle}
              </Text>
            ) : null}
          </View>
          <SelectionMark selected={selected} />
        </>
      ) : (
        <>
          {selected ? (
            <View className="absolute start-3 top-3">
              <SelectionMark selected />
            </View>
          ) : null}
          {leading}
          <Text variant="h3" className="text-center">
            {title}
          </Text>
          {subtitle ? (
            <Text variant="caption" className="text-center text-muted">
              {subtitle}
            </Text>
          ) : null}
        </>
      )}
    </PressableScale>
  );
};
