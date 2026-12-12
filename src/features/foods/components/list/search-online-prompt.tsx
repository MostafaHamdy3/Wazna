import { useTranslation } from 'react-i18next';
import { Pressable } from 'react-native';

import { Icon } from '@/shared/icons';
import { Text } from '@/shared/ui';

interface SearchOnlinePromptProps {
  onPress: () => void;
}

/** List footer: «مش لاقي اللي بتدور عليه؟ ابحث أونلاين» → S2. */
export const SearchOnlinePrompt = ({ onPress }: SearchOnlinePromptProps) => {
  const { t } = useTranslation();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      testID="foods-search-online"
      className="mt-4 min-h-13 flex-row items-center justify-center gap-2 rounded-card bg-surface-2 px-4 active:opacity-70">
      <Icon name="cloud" size={20} color="primary" />
      <Text variant="body-sm" weight="semibold">
        {t('foods.searchOnline')}
      </Text>
    </Pressable>
  );
};
