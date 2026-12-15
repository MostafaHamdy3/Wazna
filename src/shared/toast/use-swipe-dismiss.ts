import { usePanGesture } from 'react-native-gesture-handler';
import { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { spring, swipeDismiss } from '@/shared/ui/motion';

/**
 * Drag down to dismiss (§8.1), on the UI thread. A short or cancelled drag springs back.
 * Taps still reach the toast's action: the drag starts only after a small downward move.
 */
export const useSwipeDismiss = (onDismiss: () => void) => {
  const offset = useSharedValue(0);

  const pan = usePanGesture({
    testID: 'toast-swipe',
    activeOffsetY: swipeDismiss.activateAt,
    failOffsetX: [-swipeDismiss.failAtX, swipeDismiss.failAtX],
    onUpdate: (e) => {
      'worklet';
      offset.set(Math.max(0, e.translationY));
    },
    onDeactivate: (e) => {
      'worklet';
      const farEnough = e.translationY >= swipeDismiss.distance;
      const flicked = e.translationY > 0 && e.velocityY >= swipeDismiss.velocity;
      if (!e.canceled && (farEnough || flicked)) scheduleOnRN(onDismiss);
      else offset.set(withSpring(0, spring));
    },
  });

  const style = useAnimatedStyle(() => ({ transform: [{ translateY: offset.get() }] }));

  return { pan, style };
};
