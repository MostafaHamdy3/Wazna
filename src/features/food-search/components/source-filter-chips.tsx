import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { FilterChip } from '@/shared/ui';

import { ONLINE_SOURCES, type OnlineSource } from '../model/online-food';

interface SourceFilterChipsProps {
  selected: readonly OnlineSource[];
  onToggle: (source: OnlineSource) => void;
}

/** «أكلات عامة (USDA)» · «منتجات معلبة (Open Food Facts)»: filters results, no new request. */
export const SourceFilterChips = ({ selected, onToggle }: SourceFilterChipsProps) => {
  const { t } = useTranslation();
  return (
    <View
      accessibilityRole="toolbar"
      accessibilityLabel={t('search.sourcesLabel')}
      className="flex-row flex-wrap gap-2">
      {ONLINE_SOURCES.map((source) => {
        const isSelected = selected.includes(source);
        return (
          <FilterChip
            key={source}
            label={t(`search.sources.${source}`)}
            selected={isSelected}
            icon={isSelected ? 'check' : undefined}
            onPress={() => onToggle(source)}
            testID={`online-source-${source}`}
          />
        );
      })}
    </View>
  );
};
