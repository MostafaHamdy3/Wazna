import { FlashList } from '@shopify/flash-list';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenHeader, SearchField } from '@/shared/ui';

import { OnlineResultCard } from '../components/online-result-card';
import { OnlineSearchListHeader } from '../components/online-search-list-header';
import { OnlineSearchStatus } from '../components/online-search-status';
import { useOnlineSearchScreen } from '../hooks/use-online-search-screen';
import type { OnlineFood } from '../model/online-food';

export interface OnlineSearchScreenProps {
  /** Opens S1 for a result (the route adds the target meal/day). */
  onOpenFood: (id: string) => void;
  /** Opens S3 from the empty state. */
  onAddOwnFood: () => void;
}

const NO_RESULTS: OnlineFood[] = [];

/**
 * S2 — Online search. Header + search stay fixed (the input never remounts); chips, notes and
 * results scroll in one FlashList (§7.3).
 */
export const OnlineSearchScreen = (props: OnlineSearchScreenProps) => {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const screen = useOnlineSearchScreen(props);
  const { view } = screen;
  const results = view.kind === 'results' ? view : null;

  return (
    <View className="flex-1 bg-background" testID="online-search">
      <View
        className="gap-3 border-b border-border px-5 pb-3"
        style={{ paddingTop: insets.top + 8 }}>
        <ScreenHeader
          backLabel={t('common.back')}
          onBack={screen.goBack}
          title={t('search.title')}
          testID="online-header"
        />
        <SearchField
          value={screen.text}
          onChangeText={screen.setText}
          placeholder={t('search.searchPlaceholder')}
          accessibilityLabel={t('search.searchLabel')}
          clearLabel={t('foods.clearSearch')}
          testID="online-search-field"
        />
      </View>
      <FlashList
        data={results?.foods ?? NO_RESULTS}
        keyExtractor={(food) => food.id}
        renderItem={({ item }) => <OnlineResultCard food={item} onPress={screen.openFood} />}
        ItemSeparatorComponent={ResultSeparator}
        ListHeaderComponent={
          <OnlineSearchListHeader
            sources={screen.sources}
            onToggleSource={screen.toggleSource}
            showTip={screen.showTip}
            notice={view.kind === 'results' || view.kind === 'empty' ? view.notice : null}
            resultCount={results ? results.foods.length : null}
            onRetry={screen.retry}
          />
        }
        ListEmptyComponent={
          view.kind === 'results' ? null : (
            <OnlineSearchStatus
              view={view}
              onRetry={screen.retry}
              onAddOwnFood={screen.addOwnFood}
            />
          )
        }
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={{ paddingBottom: insets.bottom + 24, paddingHorizontal: 20 }}
        testID="online-results"
      />
    </View>
  );
};

const ResultSeparator = () => <View className="h-3" />;
