import { View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';

import { UNIT_PX } from './ruler-geometry';
import { RulerScale } from './ruler-scale';
import { RulerThumb } from './ruler-thumb';
import { useRulerGesture } from './use-ruler-gesture';

export interface RulerSliderProps {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  /** Labelled tick every N units. */
  labelEvery?: number;
  accessibilityLabel: string;
  /** Spoken unit, e.g. "سم". */
  unit?: string;
  testID?: string;
}

const ACTIONS = [{ name: 'increment' }, { name: 'decrement' }];

/**
 * Horizontal ruler: drag to change an integer value. Values grow in the reading direction
 * (to the left in Arabic). The scale is static, so a value change re-renders only this thin
 * wrapper, never the ticks.
 */
export const RulerSlider = ({
  value,
  onChange,
  min,
  max,
  labelEvery = 5,
  accessibilityLabel,
  unit,
  testID,
}: RulerSliderProps) => {
  const ruler = useRulerGesture({ value, onChange, min, max });

  return (
    <GestureDetector gesture={ruler.pan}>
      <View
        testID={testID}
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={accessibilityLabel}
        accessibilityValue={{ min, max, now: value, text: `${value} ${unit ?? ''}`.trim() }}
        accessibilityActions={ACTIONS}
        onAccessibilityAction={(e) => ruler.onAccessibilityStep(e.nativeEvent.actionName)}
        onLayout={ruler.onLayout}
        className="h-24 overflow-hidden"
        // Positions are computed for both directions, so lay the strip out LTR.
        style={{ direction: 'ltr' }}>
        <Animated.View
          style={[
            { position: 'absolute', top: 0, bottom: 0, left: 0, width: (max - min) * UNIT_PX },
            ruler.stripStyle,
          ]}
          pointerEvents="none">
          <RulerScale min={min} max={max} labelEvery={labelEvery} rtl={ruler.rtl} />
        </Animated.View>
        <RulerThumb centerX={ruler.width / 2} />
      </View>
    </GestureDetector>
  );
};
