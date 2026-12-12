import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { useThemeColor } from '@/shared/hooks/use-theme-color';

import { Text } from '../text';
import { buildRulerScale, LABEL_WIDTH, RULER_HEIGHT } from './ruler-geometry';

interface RulerScaleProps {
  min: number;
  max: number;
  labelEvery: number;
  rtl: boolean;
}

/** Static ticks + labels. Primitive props only, so the compiler skips it on value changes. */
export const RulerScale = ({ min, max, labelEvery, rtl }: RulerScaleProps) => {
  const majorColor = useThemeColor('muted');
  const minorColor = useThemeColor('border');
  const { span, majorPath, minorPath, labels } = buildRulerScale(min, max, labelEvery, rtl);

  return (
    <>
      <Svg
        width={span + 2}
        height={RULER_HEIGHT}
        style={{ position: 'absolute', top: 0, left: -1 }}
        viewBox={`-1 0 ${span + 2} ${RULER_HEIGHT}`}>
        <Path d={minorPath} stroke={minorColor} strokeWidth={2} strokeLinecap="round" />
        <Path d={majorPath} stroke={majorColor} strokeWidth={2} strokeLinecap="round" />
      </Svg>
      {labels.map(({ value, x }) => (
        <View
          key={value}
          style={{ position: 'absolute', top: 0, left: x - LABEL_WIDTH / 2, width: LABEL_WIDTH }}>
          <Text variant="body-sm" className="text-center text-muted">
            {value}
          </Text>
        </View>
      ))}
    </>
  );
};
