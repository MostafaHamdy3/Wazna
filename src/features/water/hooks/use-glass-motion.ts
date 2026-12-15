import { useEffect } from 'react';
import {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { duration, easing, glassPop, reduceMotion, spring } from '@/shared/ui/motion';

/** Water level rising / falling inside a glass button, and a bounce for the tapped one (§8.1). */
export const useGlassMotion = (filled: boolean, height: number) => {
  const level = useSharedValue(filled ? 1 : 0);
  const scale = useSharedValue(1);

  useEffect(() => {
    level.set(
      withTiming(filled ? 1 : 0, { duration: duration.base, easing: easing.enter, reduceMotion }),
    );
  }, [filled, level]);

  const fillStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (1 - level.get()) * height }],
  }));
  const iconStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

  const bounce = () =>
    scale.set(withSequence(withSpring(glassPop.peakScale, spring), withSpring(1, spring)));

  return { fillStyle, iconStyle, bounce };
};
