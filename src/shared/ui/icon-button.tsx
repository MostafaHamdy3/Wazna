import type { ColorToken } from '@/shared/types/color-token';
import { Icon, type IconName } from '@/shared/icons';

import { PressableScale } from './pressable-scale';

export interface IconButtonProps {
  icon: IconName;
  /** Required: icon-only buttons need a spoken label (§5.5). */
  accessibilityLabel: string;
  onPress: () => void;
  variant?: 'filled' | 'outline' | 'plain';
  color?: ColorToken;
  disabled?: boolean;
  /** Optional press-and-hold handlers (e.g. repeat in a stepper). */
  onLongPress?: () => void;
  onPressOut?: () => void;
  testID?: string;
}

/** How long to press before a hold starts repeating (steppers). */
const LONG_PRESS_DELAY_MS = 350;

const variantClass = {
  filled: 'bg-surface-2',
  outline: 'bg-surface border border-border',
  plain: 'bg-transparent',
} as const;

/** 44 × 44 touch target. */
export const IconButton = ({
  icon,
  accessibilityLabel,
  onPress,
  variant = 'filled',
  color = 'foreground',
  disabled = false,
  onLongPress,
  onPressOut,
  testID,
}: IconButtonProps) => {
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      onLongPress={onLongPress}
      onPressOut={onPressOut}
      delayLongPress={LONG_PRESS_DELAY_MS}
      hitSlop={4}
      testID={testID}
      className={`size-11 items-center justify-center rounded-control active:opacity-70 ${
        variantClass[variant]
      } ${disabled ? 'opacity-40' : ''}`}>
      <Icon name={icon} size={22} color={color} />
    </PressableScale>
  );
};
