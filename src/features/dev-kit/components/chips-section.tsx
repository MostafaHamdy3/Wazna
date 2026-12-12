import { View } from 'react-native';

import { Chip, IconBadge, StepProgress } from '@/shared/ui';

import { KitSection } from './kit-section';

export const ChipsSection = () => {
  return (
    <KitSection title="Chips / badges / step">
      <View className="flex-row flex-wrap gap-2">
        <Chip label="الخطوة 1 من 4" />
        <Chip label="وزن زائد" tone="warning" variant="outline" />
        <Chip label="تقريبي" tone="warning" />
        <Chip label="USDA" tone="protein" />
        <Chip label="kcal" tone="kcal" icon="flame" />
      </View>
      <View className="flex-row flex-wrap gap-2">
        <IconBadge icon="mars" />
        <IconBadge icon="activity" shape="square" tone="muted" />
        <IconBadge icon="target" shape="square" solid />
        <IconBadge icon="trending-down" shape="square" tone="kcal" />
        <IconBadge icon="beef" tone="protein" />
        <IconBadge icon="wheat" tone="carbs" />
        <IconBadge icon="droplet" tone="fat" />
        <IconBadge icon="glass-water" tone="water" />
      </View>
      <StepProgress current={2} total={4} accessibilityLabel="step 2 of 4" />
    </KitSection>
  );
};
