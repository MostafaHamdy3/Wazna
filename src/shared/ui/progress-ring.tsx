import type { ReactNode } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedProps } from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { useThemeColor } from '@/shared/hooks/use-theme-color';
import type { ColorToken } from '@/shared/types/color-token';

import { useAnimatedProgress } from './use-animated-progress';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export interface ProgressRingProps {
  /** 0..1 (clamped). */
  progress: number;
  size?: number;
  strokeWidth?: number;
  color?: ColorToken;
  trackColor?: ColorToken;
  /** Centered content (icon, value). */
  children?: ReactNode;
}

/** Circular progress that animates to its value (§8.1), starting at 12 o'clock. Receives primitives only (§7.2). */
export const ProgressRing = ({
  progress,
  size = 96,
  strokeWidth = 10,
  color = 'primary',
  trackColor = 'surface-2',
  children,
}: ProgressRingProps) => {
  const stroke = useThemeColor(color);
  const track = useThemeColor(trackColor);
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const value = useAnimatedProgress(progress);
  const arcProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - value.get()),
  }));

  return (
    <View style={{ width: size, height: size }} className="items-center justify-center">
      <Svg
        width={size}
        height={size}
        style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={track}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={stroke}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`}
          animatedProps={arcProps}
        />
      </Svg>
      {children}
    </View>
  );
};
