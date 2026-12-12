import { View } from 'react-native';

import { Icon, icons, type IconName } from '@/shared/icons';

import { KitSection } from './kit-section';

const iconNames = Object.keys(icons) as IconName[];

export const IconsSection = () => {
  return (
    <KitSection title="Icons">
      <View className="flex-row flex-wrap gap-3">
        {iconNames.map((name) => (
          <Icon key={name} name={name} />
        ))}
      </View>
    </KitSection>
  );
};
