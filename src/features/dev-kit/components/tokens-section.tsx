import { View } from 'react-native';

import { Text } from '@/shared/ui';

import { swatches } from '../model/kit-constants';
import { KitSection } from './kit-section';

export const TokensSection = () => {
  return (
    <KitSection title="Tokens">
      <View className="flex-row flex-wrap gap-2">
        {swatches.map((cls) => (
          <View key={cls} className="w-[30%] items-center gap-1">
            <View className={`h-10 w-full rounded-control border border-border ${cls}`} />
            <Text variant="caption" className="text-muted">
              {cls.replace('bg-', '')}
            </Text>
          </View>
        ))}
      </View>
    </KitSection>
  );
};
