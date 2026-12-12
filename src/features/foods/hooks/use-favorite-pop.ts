import { useAnimatedStyle, useSharedValue, withSequence, withSpring } from 'react-native-reanimated';

import { heartPop, spring } from '@/shared/ui/motion';

/** Heart pop (1 → 1.2 → 1) on the UI thread, only when a food becomes a favorite (§8.1). */
export const useFavoritePop = () => {
  const scale = useSharedValue(1);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

  const pop = () => {
    scale.set(withSequence(withSpring(heartPop.peakScale, spring), withSpring(1, spring)));
  };

  return { style, pop };
};
