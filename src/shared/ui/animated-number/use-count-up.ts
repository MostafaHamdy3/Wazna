import { useEffect, useRef } from 'react';
import type { TextInputProps } from 'react-native';
import {
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { duration, easing, reduceMotion } from '../motion';
import { formatIntWorklet } from './format-int-worklet';

/**
 * Counts from the old value to the new one on the UI thread (§8.1), with no state per frame.
 * `counterStyle` shows the moving number only while it counts; `restingStyle` the real text.
 */
export const useCountUp = (value: number, fromZero: boolean) => {
  const start = fromZero ? 0 : value;
  const previous = useRef(start);
  const current = useSharedValue(start);
  const counting = useSharedValue(false);

  useEffect(() => {
    if (previous.current === value) return;
    previous.current = value;
    counting.set(true);
    current.set(
      withTiming(
        value,
        { duration: duration.progress, easing: easing.enter, reduceMotion },
        (finished) => {
          'worklet';
          // An interrupted count is followed by a new one, which hides the counter itself.
          if (finished) counting.set(false);
        },
      ),
    );
  }, [value, current, counting]);

  const counterProps = useAnimatedProps(() => {
    const text = formatIntWorklet(current.get());
    // `text` is the native prop behind TextInput's value.
    return { text, defaultValue: text } as Partial<TextInputProps>;
  });
  const counterStyle = useAnimatedStyle(() => ({ opacity: counting.get() ? 1 : 0 }));
  const restingStyle = useAnimatedStyle(() => ({ opacity: counting.get() ? 0 : 1 }));

  return { counterProps, counterStyle, restingStyle };
};
