import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Button, Card, Chip, Text } from '@/shared/ui';

import { useProfileCard } from '../../hooks/use-profile-card';
import { ProfileAvatar } from './profile-avatar';

/** T4 profile card. «تعديل البيانات» opens S8. */
export const ProfileCard = () => {
  const { t } = useTranslation();
  const card = useProfileCard();
  if (!card) return null;

  return (
    <Card className="gap-4" testID="profile-card">
      <View className="flex-row items-center gap-4">
        <ProfileAvatar initial={card.initial} />
        <View className="flex-1 gap-1">
          <Text variant="h2" numberOfLines={1}>
            {card.name}
          </Text>
          <Text variant="body-sm" className="text-muted">
            {card.summary}
          </Text>
          <Chip label={t(`goals.${card.goal}.title`)} icon="target" />
        </View>
      </View>
      <Button
        label={t('profile.card.edit')}
        leadingIcon="pencil"
        variant="secondary"
        size="md"
        onPress={card.openEdit}
        testID="profile-edit"
      />
    </Card>
  );
};
