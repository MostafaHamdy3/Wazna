import { useEffect } from 'react';
import { useSharedValue, withTiming } from 'react-native-reanimated';

import { clamp } from '@/shared/lib/math';

import { duration, easing, reduceMotion } from './motion';

/** A 0..1 shared value that fills from `from` on mount, then follows `progress` (§8.1). */
export const useAnimatedProgress = (progress: number, from = 0) => {
  const target = clamp(progress, 0, 1);
  const value = useSharedValue(clamp(from, 0, 1));

  useEffect(() => {
    value.set(
      withTiming(target, { duration: duration.progress, easing: easing.enter, reduceMotion }),
    );
  }, [target, value]);

  return value;
};
