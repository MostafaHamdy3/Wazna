import { View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';

import { useAnimatedProgress } from './use-animated-progress';

export interface StepProgressProps {
  current: number;
  total: number;
  /** Spoken text, e.g. "الخطوة 1 من 4". */
  accessibilityLabel: string;
}

/**
 * Thin progress bar for multi-step flows. Fills from the reading start. Each step is its own
 * screen with its own bar, so on mount it grows from the previous step to the current one.
 */
export const StepProgress = ({ current, total, accessibilityLabel }: StepProgressProps) => {
  const fill = useAnimatedProgress(current / total, (current - 1) / total);
  const fillStyle = useAnimatedStyle(() => ({ width: `${fill.get() * 100}%` }));

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ min: 0, max: total, now: current }}
      className="h-1.5 w-full flex-row overflow-hidden rounded-chip bg-surface-2">
      <Animated.View className="h-full rounded-chip bg-primary" style={fillStyle} />
    </View>
  );
};
