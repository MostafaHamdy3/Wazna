import { View } from 'react-native';

import { Icon, type IconName } from '@/shared/icons';
import { Text } from '@/shared/ui';

interface SettingsNoteProps {
  icon: IconName;
  message: string;
}

/** A quiet note under the options: icon + muted text, no card. */
export const SettingsNote = ({ icon, message }: SettingsNoteProps) => {
  return (
    <View className="flex-row items-center gap-2 px-1">
      <Icon name={icon} size={18} color="muted" />
      <Text variant="body-sm" className="flex-1 text-muted">
        {message}
      </Text>
    </View>
  );
};
