import { useTranslation } from 'react-i18next';
import Animated from 'react-native-reanimated';

import { Icon } from '@/shared/icons';
import { PressableScale } from '@/shared/ui';

import { useGlassMotion } from '../hooks/use-glass-motion';

interface GlassButtonProps {
  index: number;
  filled: boolean;
  glassMl: number;
  onPress: () => void;
}

/** Matches `size-11`. */
const GLASS_SIZE = 44;

/** One glass of the daily target; tap toggles it. 44 × 44 touch target. */
export const GlassButton = ({ index, filled, glassMl, onPress }: GlassButtonProps) => {
  const { t } = useTranslation();
  const motion = useGlassMotion(filled, GLASS_SIZE);

  const press = () => {
    motion.bounce();
    onPress();
  };

  return (
    <PressableScale
      accessibilityRole="checkbox"
      accessibilityState={{ checked: filled }}
      accessibilityLabel={t('today.water.glassLabel', { number: index + 1, ml: glassMl })}
      onPress={press}
      testID={`water-glass-${index}`}
      className={`size-11 items-center justify-center overflow-hidden rounded-control border bg-surface active:opacity-70 ${
        filled ? 'border-water' : 'border-water/40'
      }`}>
      <Animated.View
        pointerEvents="none"
        className="absolute inset-0 bg-water"
        style={motion.fillStyle}
      />
      <Animated.View style={motion.iconStyle}>
        <Icon name="glass-water" size={20} color={filled ? 'surface' : 'water'} />
      </Animated.View>
    </PressableScale>
  );
};
