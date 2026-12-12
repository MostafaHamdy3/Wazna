import { Pressable, type PressableProps } from 'react-native';

import { Icon, type IconName } from '@/shared/icons';

import { Text } from './text';

export interface TabBarItemProps extends Omit<PressableProps, 'children'> {
  icon: IconName;
  label: string;
  /** Injected by expo-router's `<TabTrigger asChild>`. */
  isFocused?: boolean;
  /** Injected by `<TabTrigger asChild>`; not a Pressable prop. */
  href?: string;
}

/** One tab in GlassTabBar: icon + label, active tab on a soft primary pill. */
export const TabBarItem = ({
  icon,
  label,
  isFocused = false,
  href: _href,
  // TabTrigger injects `flexDirection: row; justifyContent: space-between`, which would
  // override the classes below.
  style: _style,
  ...rest
}: TabBarItemProps) => {
  return (
    <Pressable
      {...rest}
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected: isFocused }}
      className={`h-13 min-w-0 flex-1 flex-row items-center justify-center gap-1 rounded-chip px-2 active:opacity-70 ${
        isFocused ? 'bg-primary-soft' : ''
      }`}>
      <Icon name={icon} size={22} color={isFocused ? 'primary' : 'muted'} />
      <Text
        variant="caption"
        numberOfLines={1}
        className={`shrink ${isFocused ? 'text-primary' : 'text-muted'}`}>
        {label}
      </Text>
    </Pressable>
  );
};
