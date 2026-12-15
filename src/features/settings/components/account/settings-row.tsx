import { View } from 'react-native';

import { Icon, type IconName } from '@/shared/icons';
import { IconBadge, PressableScale, Text, type Tone } from '@/shared/ui';

interface SettingsRowProps {
  icon: IconName;
  tone?: Tone;
  title: string;
  /** Current value at the end («العربية», «250 مل»). */
  value?: string;
  onPress: () => void;
  disabled?: boolean;
  /** Red title, no chevron («امسح كل البيانات»). */
  destructive?: boolean;
  accessibilityHint?: string;
  testID?: string;
}

/** T4 list row: icon · title · current value · chevron. */
export const SettingsRow = ({
  icon,
  tone = 'primary',
  title,
  value,
  onPress,
  disabled = false,
  destructive = false,
  accessibilityHint,
  testID,
}: SettingsRowProps) => {
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={value ? `${title}, ${value}` : title}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      testID={testID}
      className={`min-h-14 flex-row items-center gap-3 py-2 active:opacity-70 ${
        disabled ? 'opacity-50' : ''
      }`}>
      <IconBadge icon={icon} tone={destructive ? 'danger' : tone} shape="square" size="sm" />
      <Text
        variant="body"
        weight="medium"
        className={`flex-1 ${destructive ? 'text-danger' : 'text-foreground'}`}>
        {title}
      </Text>
      {value ? (
        <Text variant="body-sm" className="text-muted">
          {value}
        </Text>
      ) : null}
      {destructive ? null : (
        <View>
          <Icon name="chevron-right" size={18} color="muted" />
        </View>
      )}
    </PressableScale>
  );
};
