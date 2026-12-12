import { useTranslation } from 'react-i18next';
import { Pressable } from 'react-native';

import { Icon } from '@/shared/icons';

interface GlassButtonProps {
  index: number;
  filled: boolean;
  glassMl: number;
  onPress: () => void;
}

/** One glass of the daily target; tap toggles it. 44 × 44 touch target. */
export const GlassButton = ({ index, filled, glassMl, onPress }: GlassButtonProps) => {
  const { t } = useTranslation();
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: filled }}
      accessibilityLabel={t('today.water.glassLabel', { number: index + 1, ml: glassMl })}
      onPress={onPress}
      testID={`water-glass-${index}`}
      className={`size-11 items-center justify-center rounded-control active:opacity-70 ${
        filled ? 'bg-water' : 'border border-water/40 bg-surface'
      }`}>
      <Icon name="glass-water" size={20} color={filled ? 'surface' : 'water'} />
    </Pressable>
  );
};
