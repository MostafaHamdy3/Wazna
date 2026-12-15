import type { ReactNode } from 'react';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { duration, easing, reduceMotion, stagger } from './motion';

export interface FadeInProps {
  /** Position in a staggered group: each item starts a little after the previous one. */
  index?: number;
  className?: string;
  children: ReactNode;
}

/** Fade + small rise when the content mounts (§8.1). Not for list rows (they get recycled). */
export const FadeIn = ({ index = 0, className, children }: FadeInProps) => {
  const delay = Math.min(index, stagger.maxItems - 1) * stagger.step;
  return (
    <Animated.View
      className={className}
      entering={FadeInDown.duration(duration.slow)
        .easing(easing.enter)
        .delay(delay)
        .reduceMotion(reduceMotion)}>
      {children}
    </Animated.View>
  );
};
