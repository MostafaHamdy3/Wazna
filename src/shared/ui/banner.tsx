import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { Icon, type IconName } from '@/shared/icons';

import { IconBadge } from './icon-badge';
import { Text } from './text';
import { softBg, tintBg, toneBorder, toneText, type Tone } from './tones';

export interface BannerProps {
  message: string;
  title?: string;
  icon?: IconName;
  tone?: Extract<Tone, 'primary' | 'protein' | 'warning' | 'danger' | 'muted'>;
  action?: { label: string; icon?: IconName; onPress: () => void };
  /** Custom trailing content (e.g. a countdown), shown when there is no `action`. */
  accessory?: ReactNode;
  testID?: string;
}

/**
 * Inline status banner: errors («حصلت مشكلة»), offline, info notes (calorie floor), warnings.
 * Announced politely to screen readers.
 */
export const Banner = ({
  message,
  title,
  icon = 'info',
  tone = 'protein',
  action,
  accessory,
  testID,
}: BannerProps) => {
  return (
    <View
      testID={testID}
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      className={`flex-row items-center gap-3 rounded-card border p-4 ${tintBg[tone]} ${toneBorder[tone]}`}>
      <IconBadge icon={icon} tone={tone} size="md" />
      <View className="flex-1 gap-0.5">
        {title ? (
          <Text variant="body" weight="semibold" className={`${toneText[tone]}`}>
            {title}
          </Text>
        ) : null}
        <Text variant="body-sm" className={title ? 'text-foreground' : toneText[tone]}>
          {message}
        </Text>
      </View>
      {action ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={action.label}
          onPress={action.onPress}
          className={`min-h-11 flex-row items-center gap-1.5 rounded-control px-3 active:opacity-70 ${softBg[tone]}`}>
          {action.icon ? <Icon name={action.icon} size={18} color={tone} /> : null}
          <Text variant="body-sm" weight="semibold" className={`${toneText[tone]}`}>
            {action.label}
          </Text>
        </Pressable>
      ) : (
        accessory
      )}
    </View>
  );
};
