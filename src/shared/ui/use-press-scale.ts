import type { GestureResponderEvent, PressableProps } from 'react-native';
import { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { pressScale, spring } from './motion';

type PressHandlers = Pick<PressableProps, 'onPressIn' | 'onPressOut'>;

/** Scale-down while pressed, on the UI thread (§8.1). Keeps the caller's own handlers working. */
export const usePressScale = ({ onPressIn, onPressOut }: PressHandlers) => {
  const scale = useSharedValue(1);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

  return {
    style,
    onPressIn: (event: GestureResponderEvent) => {
      scale.set(withSpring(pressScale.pressed, spring));
      onPressIn?.(event);
    },
    onPressOut: (event: GestureResponderEvent) => {
      scale.set(withSpring(1, spring));
      onPressOut?.(event);
    },
  };
};
