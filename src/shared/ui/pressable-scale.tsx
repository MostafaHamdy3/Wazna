import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';

import { usePressScale } from './use-press-scale';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export interface PressableScaleProps extends Omit<PressableProps, 'style'> {
  style?: StyleProp<ViewStyle>;
  className?: string;
}

/** `Pressable` with the app's press feedback (§8.1). Use it for buttons, cards, chips and rows. */
export const PressableScale = ({ style, onPressIn, onPressOut, ...rest }: PressableScaleProps) => {
  const press = usePressScale({ onPressIn, onPressOut });
  return (
    <AnimatedPressable
      {...rest}
      onPressIn={press.onPressIn}
      onPressOut={press.onPressOut}
      style={[style, press.style]}
    />
  );
};
