import { View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';

import { Text } from './text';
import { solidBg, toneText, type Tone } from './tones';
import { useAnimatedProgress } from './use-animated-progress';

export interface MacroBarProps {
  label: string;
  /** Pre-formatted amount, e.g. "100 / 128 جم". */
  value: string;
  /** consumed / target; may exceed 1 (the bar is clamped, the percent is not). */
  progress: number;
  tone: Extract<Tone, 'kcal' | 'protein' | 'carbs' | 'fat' | 'water'>;
  testID?: string;
}

/** Labelled horizontal progress bar for one nutrient (T1, S1, S8). */
export const MacroBar = ({ label, value, progress, tone, testID }: MacroBarProps) => {
  const percent = Math.round(Math.max(progress, 0) * 100);
  const fill = useAnimatedProgress(progress);
  const fillStyle = useAnimatedStyle(() => ({ width: `${fill.get() * 100}%` }));

  return (
    <View
      testID={testID}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={`${label} ${value}`}
      accessibilityValue={{ min: 0, max: 100, now: Math.min(percent, 100) }}
      className="gap-2">
      <View className="flex-row items-center justify-between gap-2">
        <View className="flex-row items-center gap-2">
          <View className={`size-2.5 rounded-chip ${solidBg[tone]}`} />
          <Text variant="body-sm">{label}</Text>
        </View>
        <Text variant="caption" className="text-muted">
          {value}{' '}
          <Text variant="caption" className={toneText[tone]}>
            ({percent}%)
          </Text>
        </Text>
      </View>
      <View className="h-2.5 overflow-hidden rounded-chip bg-surface-2">
        {/* Dynamic width: the one value Uniwind classes can't express. */}
        <Animated.View className={`h-full rounded-chip ${solidBg[tone]}`} style={fillStyle} />
      </View>
    </View>
  );
};
