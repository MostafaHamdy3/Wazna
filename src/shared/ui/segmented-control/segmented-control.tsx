import { Pressable, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { Text } from '../text';
import { TRACK_PADDING, useSegmentedIndicator } from './use-segmented-indicator';

export interface SegmentOption<T extends string> {
  value: T;
  label: string;
  testID?: string;
}

export interface SegmentedControlProps<T extends string> {
  options: readonly SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Spoken name of the group, e.g. «طريقة الكمية». */
  accessibilityLabel: string;
  testID?: string;
}

/** Equal-width segments on a surface-2 track with a sliding selected pill (T2, S1, T3). */
export const SegmentedControl = <T extends string>({
  options,
  value,
  onChange,
  accessibilityLabel,
  testID,
}: SegmentedControlProps<T>) => {
  const selectedIndex = options.findIndex((o) => o.value === value);
  const indicator = useSegmentedIndicator(options.length, selectedIndex);

  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel={accessibilityLabel}
      onLayout={indicator.onLayout}
      testID={testID}
      className="flex-row rounded-control bg-surface-2 p-1">
      {indicator.segmentWidth > 0 && selectedIndex >= 0 ? (
        <Animated.View
          pointerEvents="none"
          className="absolute rounded-control border border-border bg-surface"
          style={[
            {
              top: TRACK_PADDING,
              bottom: TRACK_PADDING,
              start: TRACK_PADDING,
              width: indicator.segmentWidth,
            },
            indicator.indicatorStyle,
          ]}
        />
      ) : null}
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={option.label}
            onPress={() => onChange(option.value)}
            testID={option.testID}
            className="min-h-11 flex-1 items-center justify-center px-2">
            <Text
              variant="body-sm"
              weight={selected ? 'semibold' : 'medium'}
              numberOfLines={1}
              className={selected ? 'text-foreground' : 'text-muted'}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};
