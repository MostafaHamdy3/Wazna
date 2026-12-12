import { View, type ViewProps } from 'react-native';

import { tintBg, toneBorder, type Tone } from './tones';

export interface CardProps extends ViewProps {
  /** Tinted background + border in a semantic tone. Default: plain surface card. */
  tone?: Tone;
  /** surface-2 fill, used for grouped controls (steppers, summaries). */
  inset?: boolean;
  className?: string;
}

/** Card container: radius 20, padding 16 (§8). */
export const Card = ({ tone, inset = false, className, ...rest }: CardProps) => {
  const surface = tone
    ? `${tintBg[tone]} ${toneBorder[tone]}`
    : inset
      ? 'bg-surface-2 border-border'
      : 'bg-surface border-border';
  return <View className={`rounded-card border p-4 ${surface} ${className ?? ''}`} {...rest} />;
};
