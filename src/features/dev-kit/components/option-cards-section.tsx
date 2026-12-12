import { View } from 'react-native';

import { IconBadge, OptionCard } from '@/shared/ui';

import { useOptionDemo } from '../hooks/use-option-demo';
import { KitSection } from './kit-section';

export const OptionCardsSection = () => {
  const { option, select } = useOptionDemo();
  const isA = option === 'a';
  const isB = option === 'b';

  return (
    <KitSection title="Option cards">
      <View className="flex-row gap-3">
        <OptionCard
          layout="tile"
          title="ذكر"
          selected={isA}
          onPress={() => select('a')}
          leading={<IconBadge icon="mars" size="lg" tone={isA ? 'primary' : 'muted'} />}
        />
        <OptionCard
          layout="tile"
          title="أنثى"
          selected={isB}
          onPress={() => select('b')}
          leading={<IconBadge icon="venus" size="lg" tone={isB ? 'primary' : 'muted'} />}
        />
      </View>
      <OptionCard
        title="متوسط"
        subtitle="رياضة 3–5 أيام في الأسبوع"
        selected={isA}
        onPress={() => select('a')}
        leading={
          <IconBadge icon="activity" shape="square" solid={isA} tone={isA ? 'primary' : 'muted'} />
        }
      />
    </KitSection>
  );
};
