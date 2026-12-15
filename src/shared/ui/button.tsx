import { ActivityIndicator, View } from 'react-native';

import type { ColorToken } from '@/shared/types/color-token';
import { useThemeColor } from '@/shared/hooks/use-theme-color';
import { Icon, type IconName } from '@/shared/icons';

import { PressableScale } from './pressable-scale';
import { Text } from './text';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive';
export type ButtonSize = 'lg' | 'md';

export interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  /** Icon before the label (reading start). */
  leadingIcon?: IconName;
  /** Icon after the label (reading end). */
  trailingIcon?: IconName;
  /** Shows a "next" arrow after the label that points in the reading direction. */
  forwardArrow?: boolean;
  fullWidth?: boolean;
  accessibilityHint?: string;
  testID?: string;
}

const containerClass: Record<ButtonVariant, string> = {
  primary: 'bg-primary',
  secondary: 'bg-surface border border-border',
  ghost: 'bg-transparent',
  destructive: 'bg-danger',
};

const labelClass: Record<ButtonVariant, string> = {
  primary: 'text-primary-foreground',
  secondary: 'text-foreground',
  ghost: 'text-primary',
  destructive: 'text-surface',
};

const contentColor: Record<ButtonVariant, ColorToken> = {
  primary: 'primary-foreground',
  secondary: 'foreground',
  ghost: 'primary',
  destructive: 'surface',
};

const sizeClass: Record<ButtonSize, string> = {
  lg: 'min-h-13 px-6',
  md: 'min-h-11 px-4',
};

export const Button = ({
  label,
  onPress,
  variant = 'primary',
  size = 'lg',
  disabled = false,
  loading = false,
  leadingIcon,
  trailingIcon,
  forwardArrow = false,
  fullWidth = true,
  accessibilityHint,
  testID,
}: ButtonProps) => {
  const inactive = disabled || loading;
  const color = contentColor[variant];
  const spinnerColor = useThemeColor(color);

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: inactive, busy: loading }}
      disabled={inactive}
      onPress={onPress}
      testID={testID}
      className={`flex-row items-center justify-center gap-2 rounded-control active:opacity-80 ${
        containerClass[variant]
      } ${sizeClass[size]} ${fullWidth ? 'self-stretch' : 'self-start'} ${
        disabled ? 'opacity-40' : ''
      }`}>
      {loading ? (
        <ActivityIndicator color={spinnerColor} />
      ) : (
        <View className="flex-row items-center gap-2">
          {leadingIcon ? <Icon name={leadingIcon} size={20} color={color} /> : null}
          <Text variant={size === 'lg' ? 'h3' : 'body'} className={labelClass[variant]}>
            {label}
          </Text>
          {trailingIcon ? <Icon name={trailingIcon} size={20} color={color} /> : null}
          {forwardArrow ? <Icon name="arrow-left" size={20} color={color} flipped /> : null}
        </View>
      )}
    </PressableScale>
  );
};
