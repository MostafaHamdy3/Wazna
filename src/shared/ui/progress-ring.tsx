import type { ReactNode } from 'react';
import { View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { useThemeColor } from '@/shared/hooks/use-theme-color';
import { clamp } from '@/shared/lib/math';
import type { ColorToken } from '@/shared/types/color-token';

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

/** Static circular progress, starting at 12 o'clock. Receives primitives only (§7.2). */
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
  const p = clamp(progress, 0, 1);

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
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={stroke}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={circumference * (1 - p)}
        />
      </Svg>
      {children}
    </View>
  );
};
