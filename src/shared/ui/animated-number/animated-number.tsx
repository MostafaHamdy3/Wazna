import { StyleSheet, TextInput, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { formatInt } from '@/shared/lib/format';

import { Text, type TextVariant, type TextWeight } from '../text';
import { textClass } from '../text-class';
import { useCountUp } from './use-count-up';

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

export interface AnimatedNumberProps {
  /** Whole, non-negative number. */
  value: number;
  /** Count up from 0 on mount. Default: only later changes are animated. */
  countUpOnMount?: boolean;
  variant?: TextVariant;
  weight?: TextWeight;
  className?: string;
  testID?: string;
}

/**
 * A number that counts to its new value. The real text always holds the final value, so the
 * layout, tests and screen readers never see the in-between numbers.
 */
export const AnimatedNumber = ({
  value,
  countUpOnMount = false,
  variant = 'body',
  weight,
  className,
  testID,
}: AnimatedNumberProps) => {
  const { counterProps, counterStyle, restingStyle } = useCountUp(value, countUpOnMount);

  return (
    <View>
      <Animated.View style={restingStyle}>
        <Text variant={variant} weight={weight} className={className} testID={testID}>
          {formatInt(value)}
        </Text>
      </Animated.View>
      <View
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={styles.overlay}>
        <AnimatedTextInput
          editable={false}
          caretHidden
          underlineColorAndroid="transparent"
          animatedProps={counterProps}
          className={`text-center ${textClass(variant, weight, className)}`}
          style={[styles.counter, counterStyle]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  // Wider than the final text: a number counting down starts with more digits.
  overlay: { position: 'absolute', top: 0, bottom: 0, start: -24, end: -24 },
  counter: { flex: 1, padding: 0, textAlignVertical: 'center' },
});
