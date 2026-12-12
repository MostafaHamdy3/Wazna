import { FlashList } from '@shopify/flash-list';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Fab } from '@/shared/ui';

import { MealCard } from '../components/today/meal-card';
import { MealsStatus } from '../components/today/meals-status';
import { TodayOverview } from '../components/today/today-overview';
import { useTodayScreen } from '../hooks/use-today-screen';

/** Extra bottom space so the last card can scroll above the FAB. */
const FAB_CLEARANCE = 72;

/**
 * T1 — Today. One FlashList (§7.3): the overview cards are its header, the 4 meal cards its
 * rows. Rows change size only through list data, which FlashList re-measures.
 */
interface TodayScreenProps {
  /** The suggestions card, composed by the route (§4.2). */
  suggestions?: ReactNode;
}

export const TodayScreen = ({ suggestions }: TodayScreenProps) => {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const screen = useTodayScreen();

  return (
    <View className="flex-1 bg-background">
      <FlashList
        data={screen.sections}
        keyExtractor={(section) => section.mealTime}
        getItemType={(section) => (section.entries.length === 0 ? 'empty' : 'meal')}
        renderItem={({ item }) => <MealCard section={item} onAdd={screen.openFoods} />}
        ItemSeparatorComponent={MealSeparator}
        ListHeaderComponent={
          <TodayOverview
            date={screen.date}
            today={screen.today}
            onSelectDate={screen.selectDate}
            onOpenProfile={screen.openProfile}
            suggestions={suggestions}
          />
        }
        ListEmptyComponent={<MealsStatus status={screen.mealsStatus} onRetry={screen.retryMeals} />}
        contentContainerStyle={{
          paddingTop: insets.top + 12,
          paddingBottom: screen.bottomInset + FAB_CLEARANCE,
          paddingHorizontal: 20,
        }}
        testID="today-list"
      />
      <Fab
        accessibilityLabel={t('today.addFood')}
        onPress={() => screen.openFoods()}
        bottom={screen.bottomInset}
        testID="today-fab"
      />
    </View>
  );
};

const MealSeparator = () => <View className="h-4" />;
