import { useEffect, useRef, useState } from 'react';
import { I18nManager, type LayoutChangeEvent } from 'react-native';
import { usePanGesture } from 'react-native-gesture-handler';
import {
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { clamp } from '@/shared/lib/math';

import { reduceMotion, rulerSettle } from '../motion';
import { UNIT_PX } from './ruler-geometry';

interface Options {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
}

/**
 * Drag logic for RulerSlider. The drag runs on the UI thread; JS is notified only when the
 * integer value changes (§7.4).
 */
export const useRulerGesture = ({ value, onChange, min, max }: Options) => {
  const dir = I18nManager.isRTL ? -1 : 1;
  const [width, setWidth] = useState(0);
  const offset = useSharedValue(value);
  const start = useSharedValue(value);
  // Values this ruler sent to the parent that the parent may still echo back as `value`.
  // Echoes lag behind the UI thread, so they must never move the ruler (that caused the
  // jump back to old values after release).
  const emitted = useRef(new Set<number>());

  const emit = (next: number) => {
    emitted.current.add(next);
    onChange(next);
  };

  // Only real external changes (form reset, a new initial value) move the ruler, instantly.
  useEffect(() => {
    if (emitted.current.has(value)) {
      if (Math.round(offset.get()) === value) emitted.current.clear();
      return;
    }
    emitted.current.clear();
    offset.set(value);
  }, [value, offset]);

  const pan = usePanGesture({
    activeOffsetX: [-6, 6],
    failOffsetY: [-12, 12],
    onActivate: () => {
      'worklet';
      start.set(offset.get());
    },
    onUpdate: (e) => {
      'worklet';
      const next = start.get() - (dir * e.translationX) / UNIT_PX;
      offset.set(Math.min(max, Math.max(min, next)));
    },
    onFinalize: () => {
      'worklet';
      offset.set(
        withTiming(Math.round(offset.get()), { duration: rulerSettle.duration, reduceMotion }),
      );
    },
  });

  useAnimatedReaction(
    () => Math.round(offset.get()),
    (current, previous) => {
      if (previous !== null && current !== previous) scheduleOnRN(emit, current);
    },
  );

  const stripStyle = useAnimatedStyle(() => {
    const pos = dir === 1 ? (offset.get() - min) * UNIT_PX : (max - offset.get()) * UNIT_PX;
    return { transform: [{ translateX: width / 2 - pos }] };
  });

  const stepBy = (delta: 1 | -1) => offset.set(clamp(value + delta, min, max));

  return {
    pan,
    stripStyle,
    width,
    rtl: dir === -1,
    onLayout: (e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width),
    onAccessibilityStep: (action: string) => stepBy(action === 'increment' ? 1 : -1),
  };
};
