import { View } from 'react-native';

import { Icon, type IconName } from '@/shared/icons';

import { softBg, solidBg, type Tone } from './tones';

export interface IconBadgeProps {
  icon: IconName;
  tone?: Tone;
  shape?: 'circle' | 'square';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Solid fill with a contrasting icon (e.g. a selected option). */
  solid?: boolean;
}

const sizes = {
  sm: { box: 'size-8', icon: 16 },
  md: { box: 'size-11', icon: 22 },
  lg: { box: 'size-14', icon: 26 },
  xl: { box: 'size-20', icon: 36 },
} as const;

/** An icon on a tinted circle/square. Decorative. */
export const IconBadge = ({
  icon,
  tone = 'primary',
  shape = 'circle',
  size = 'md',
  solid = false,
}: IconBadgeProps) => {
  const s = sizes[size];
  return (
    <View
      accessible={false}
      className={`items-center justify-center ${s.box} ${
        shape === 'circle' ? 'rounded-chip' : 'rounded-control'
      } ${solid ? solidBg[tone] : softBg[tone]}`}>
      <Icon name={icon} size={s.icon} color={solid ? 'primary-foreground' : tone} />
    </View>
  );
};
