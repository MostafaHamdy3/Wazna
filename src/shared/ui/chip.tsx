import { View } from 'react-native';

import { Icon, type IconName } from '@/shared/icons';

import { Text } from './text';
import { softBg, toneBorder, toneText, type Tone } from './tones';

export interface ChipProps {
  label: string;
  tone?: Tone;
  icon?: IconName;
  /** soft = tinted fill (badges), outline = surface with a tinted border. */
  variant?: 'soft' | 'outline';
  testID?: string;
}

/** Non-interactive badge chip («تقريبي», «وزن زائد», step labels…). */
export const Chip = ({ label, tone = 'primary', icon, variant = 'soft', testID }: ChipProps) => {
  return (
    <View
      testID={testID}
      className={`flex-row items-center gap-1 self-start rounded-chip px-3 py-1 ${
        variant === 'soft' ? softBg[tone] : `border bg-surface ${toneBorder[tone]}`
      }`}>
      {icon ? <Icon name={icon} size={14} color={tone} /> : null}
      <Text variant="caption" className={toneText[tone]}>
        {label}
      </Text>
    </View>
  );
};
