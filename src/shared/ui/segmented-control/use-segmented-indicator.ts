import { useState } from 'react';
import { I18nManager, type LayoutChangeEvent } from 'react-native';
import { useAnimatedStyle, withTiming } from 'react-native-reanimated';

import { duration, easing, reduceMotion } from '../motion';

/** Inner padding of the track (matches `p-1`). */
export const TRACK_PADDING = 4;

/**
 * The sliding "selected" pill (§8.1): one equal-width segment per option, moved on the UI
 * thread. Transforms aren't mirrored by RN, so the offset flips sign in RTL.
 */
export const useSegmentedIndicator = (count: number, selectedIndex: number) => {
  const [trackWidth, setTrackWidth] = useState(0);
  const segmentWidth = count > 0 ? Math.max(trackWidth - TRACK_PADDING * 2, 0) / count : 0;
  const offset = Math.max(selectedIndex, 0) * segmentWidth * (I18nManager.isRTL ? -1 : 1);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: withTiming(offset, {
          duration: duration.base,
          easing: easing.enter,
          reduceMotion,
        }),
      },
    ],
  }));

  return {
    onLayout: (e: LayoutChangeEvent) => setTrackWidth(e.nativeEvent.layout.width),
    segmentWidth,
    indicatorStyle,
  };
};
