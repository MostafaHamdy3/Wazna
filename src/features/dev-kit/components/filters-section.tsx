import { View } from 'react-native';

import { FilterChip, SearchField, SegmentedControl, StackedBar } from '@/shared/ui';

import { useFiltersDemo } from '../hooks/use-filters-demo';
import { KitSection } from './kit-section';

const chips = [
  { value: 'all', label: 'الكل' },
  { value: 'breakfast', label: 'فطار', icon: 'egg' },
  { value: 'proteins', label: 'بروتين', icon: 'beef' },
] as const;

export const FiltersSection = () => {
  const demo = useFiltersDemo();
  return (
    <KitSection title="Search / segmented / filter chips / stacked bar">
      <SearchField
        value={demo.search}
        onChangeText={demo.setSearch}
        placeholder="دوّر على أكلة…"
        accessibilityLabel="search"
        clearLabel="clear"
      />
      <SegmentedControl
        accessibilityLabel="tabs"
        value={demo.segment}
        onChange={demo.setSegment}
        options={[
          { value: 'all', label: 'الكل (112)' },
          { value: 'favorites', label: 'المفضلة (3)' },
          { value: 'mine', label: 'أكلاتي (1)' },
        ]}
      />
      <View className="flex-row flex-wrap gap-2">
        {chips.map((chip) => (
          <FilterChip
            key={chip.value}
            label={chip.label}
            icon={'icon' in chip ? chip.icon : undefined}
            selected={demo.chip === chip.value}
            onPress={() => demo.setChip(chip.value)}
          />
        ))}
      </View>
      <StackedBar
        accessibilityLabel="protein 12% carbs 68% fat 20%"
        segments={[
          { percent: 12, tone: 'protein' },
          { percent: 68, tone: 'carbs' },
          { percent: 20, tone: 'fat' },
        ]}
      />
    </KitSection>
  );
};
