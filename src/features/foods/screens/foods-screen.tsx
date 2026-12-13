import { FlashList } from '@shopify/flash-list';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { InlineOnlineResults } from '@/features/food-search';
import { Fab, SearchField, Text } from '@/shared/ui';

import { FoodListItem } from '../components/list/food-list-item';
import { FoodsListHeader } from '../components/list/foods-list-header';
import { FoodsStatus } from '../components/list/foods-status';
import { SearchOnlinePrompt } from '../components/list/search-online-prompt';
import { useFoodsScreen } from '../hooks/use-foods-screen';

/** Extra bottom space so the last row can scroll above the FAB. */
const FAB_CLEARANCE = 72;

/**
 * T2 — Foods. Title + search stay fixed (the input never remounts while typing); the meal
 * banner, tabs and chips scroll with one FlashList of foods (§7.3).
 */
export const FoodsScreen = () => {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const screen = useFoodsScreen();

  return (
    <View className="flex-1 bg-background">
      <View className="gap-4 px-5 pb-4" style={{ paddingTop: insets.top + 12 }}>
        <Text variant="h1" accessibilityRole="header">
          {t('foods.title')}
        </Text>
        <SearchField
          value={screen.text}
          onChangeText={screen.setText}
          placeholder={t('foods.searchPlaceholder')}
          accessibilityLabel={t('foods.searchLabel')}
          clearLabel={t('foods.clearSearch')}
          testID="foods-search"
        />
      </View>
      <FlashList
        data={screen.foods}
        keyExtractor={(food) => food.id}
        renderItem={({ item }) => (
          <FoodListItem
            food={item}
            onPress={screen.openFood}
            onToggleFavorite={screen.toggleFavorite}
          />
        )}
        ItemSeparatorComponent={FoodSeparator}
        ListHeaderComponent={
          <FoodsListHeader
            meal={screen.meal}
            onChangeMeal={screen.changeMeal}
            tab={screen.tab}
            onTabChange={screen.setTab}
            counts={screen.counts}
            category={screen.category}
            onCategoryChange={screen.setCategory}
          />
        }
        ListEmptyComponent={
          screen.inlineOnlineText ? (
            <InlineOnlineResults
              text={screen.inlineOnlineText}
              onOpenFood={screen.openOnlineFood}
              onSeeAll={screen.openOnlineSearch}
            />
          ) : (
            <FoodsStatus
              status={screen.status}
              empty={screen.emptyKind}
              onRetry={screen.retry}
              onSearchOnline={screen.openOnlineSearch}
              onAddFood={screen.openCreate}
            />
          )
        }
        ListFooterComponent={
          screen.showOnlinePrompt ? <SearchOnlinePrompt onPress={screen.openOnlineSearch} /> : null
        }
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={{
          paddingBottom: screen.bottomInset + FAB_CLEARANCE,
          paddingHorizontal: 20,
        }}
        testID="foods-list"
      />
      <Fab
        accessibilityLabel={t('foods.addFood')}
        onPress={screen.openCreate}
        bottom={screen.bottomInset}
        testID="foods-fab"
      />
    </View>
  );
};

const FoodSeparator = () => <View className="h-3" />;
