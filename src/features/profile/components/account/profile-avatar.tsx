import { View } from 'react-native';

import { Icon } from '@/shared/icons';
import { Text } from '@/shared/ui';

/** Initial on a primary circle; a user icon when there's no name. Decorative. */
export const ProfileAvatar = ({ initial }: { initial: string | null }) => {
  return (
    <View
      accessible={false}
      className="size-16 items-center justify-center rounded-chip bg-primary">
      {initial ? (
        <Text variant="h1" className="text-primary-foreground">
          {initial}
        </Text>
      ) : (
        <Icon name="user" size={30} color="primary-foreground" />
      )}
    </View>
  );
};
