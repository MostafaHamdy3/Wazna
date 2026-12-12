import { useTranslation } from 'react-i18next';
import { Pressable } from 'react-native';
import Animated from 'react-native-reanimated';

import { Icon } from '@/shared/icons';

import { useFavoritePop } from '../hooks/use-favorite-pop';

interface FavoriteButtonProps {
  isFavorite: boolean;
  onToggle: (favorite: boolean) => void;
  /** outline = bordered square (S1 header); plain = round tinted (list rows). */
  variant?: 'plain' | 'outline';
  testID?: string;
}

/** Heart toggle with a pop when it turns on. 44 × 44 touch target. */
export const FavoriteButton = ({
  isFavorite,
  onToggle,
  variant = 'plain',
  testID,
}: FavoriteButtonProps) => {
  const { t } = useTranslation();
  const heart = useFavoritePop();

  const press = () => {
    if (!isFavorite) heart.pop();
    onToggle(!isFavorite);
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={isFavorite ? t('common.favoriteOff') : t('common.favoriteOn')}
      accessibilityState={{ selected: isFavorite }}
      onPress={press}
      hitSlop={4}
      testID={testID}
      className={`size-11 items-center justify-center active:opacity-70 ${
        variant === 'outline'
          ? 'rounded-control border border-border bg-surface'
          : 'rounded-chip bg-danger/10'
      }`}>
      <Animated.View style={heart.style}>
        <Icon name={isFavorite ? 'heart-filled' : 'heart'} size={22} color="danger" />
      </Animated.View>
    </Pressable>
  );
};
