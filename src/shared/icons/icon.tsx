import { I18nManager } from 'react-native';

import { useThemeColor } from '@/shared/hooks/use-theme-color';
import type { ColorToken } from '@/shared/types/color-token';

import { directionalIcons, filledIcons, icons, type IconName } from './registry';

export interface IconProps {
  name: IconName;
  size?: number;
  /** Theme token name (§18), resolved to the current theme's color. */
  color?: ColorToken;
  strokeWidth?: number;
  /** Keeps the stroke width constant in pixels at any size (Lucide `absoluteStrokeWidth`). */
  absoluteStrokeWidth?: boolean;
  /** Points the other way, e.g. arrow-left used as a "forward" arrow. Combined with RTL mirroring. */
  flipped?: boolean;
  testID?: string;
}

/** Lucide icon. Directional icons mirror in RTL. Decorative: label the parent control. */
export const Icon = ({
  name,
  size = 24,
  color = 'foreground',
  strokeWidth = 2,
  absoluteStrokeWidth = false,
  flipped = false,
  testID,
}: IconProps) => {
  const Svg = icons[name];
  const resolved = useThemeColor(color);
  const mirror = (I18nManager.isRTL && directionalIcons.has(name)) !== flipped;
  return (
    <Svg
      size={size}
      color={resolved}
      fill={filledIcons.has(name) ? resolved : 'none'}
      strokeWidth={strokeWidth}
      absoluteStrokeWidth={absoluteStrokeWidth}
      testID={testID}
      style={mirror ? { transform: [{ scaleX: -1 }] } : undefined}
      accessible={false}
    />
  );
};
