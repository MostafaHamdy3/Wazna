import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { reduceMotion, skeletonPulse } from './motion';

export interface SkeletonProps {
  /** Size/shape classes, e.g. "h-4 w-32 rounded-chip". */
  className?: string;
}

/** Pulsing placeholder block. Runs on the UI thread (§7.4); static with Reduce Motion on. */
export const Skeleton = ({ className }: SkeletonProps) => {
  const opacity = useSharedValue(1);

  useEffect(() => {
    opacity.set(
      withRepeat(
        withTiming(skeletonPulse.minOpacity, { duration: skeletonPulse.duration, reduceMotion }),
        -1,
        true,
        undefined,
        reduceMotion,
      ),
    );
    return () => cancelAnimation(opacity);
  }, [opacity]);

  const style = useAnimatedStyle(() => ({ opacity: opacity.get() }));

  return (
    <Animated.View accessible={false} style={style}>
      <View className={`rounded-control bg-surface-2 ${className ?? ''}`} />
    </Animated.View>
  );
};
