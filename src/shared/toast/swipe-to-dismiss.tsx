import type { ReactNode } from 'react';
import { GestureDetector } from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';

import { useSwipeDismiss } from './use-swipe-dismiss';

interface SwipeToDismissProps {
  onDismiss: () => void;
  children: ReactNode;
}

/** Follows the finger downwards and dismisses on release. The parent plays the exit animation. */
export const SwipeToDismiss = ({ onDismiss, children }: SwipeToDismissProps) => {
  const swipe = useSwipeDismiss(onDismiss);

  return (
    <GestureDetector gesture={swipe.pan}>
      <Animated.View style={swipe.style}>{children}</Animated.View>
    </GestureDetector>
  );
};
