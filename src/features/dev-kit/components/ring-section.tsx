import { View } from 'react-native';

import { Icon } from '@/shared/icons';
import { ProgressRing } from '@/shared/ui';

import { KitSection } from './kit-section';

export const RingSection = () => {
  return (
    <KitSection title="Ring">
      <View className="flex-row gap-4">
        <ProgressRing progress={1} color="kcal">
          <Icon name="flame" color="kcal" />
        </ProgressRing>
        <ProgressRing progress={0.4} color="protein" />
        <ProgressRing progress={1} color="danger" />
      </View>
    </KitSection>
  );
};
