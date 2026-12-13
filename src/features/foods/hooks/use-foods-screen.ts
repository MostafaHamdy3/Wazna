import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { FoodCategory, MealTime } from '@/domain/nutrition';
import { MIN_INLINE_QUERY_LENGTH, ONLINE_SEARCH_DEBOUNCE_MS } from '@/features/food-search';
import { useSettings } from '@/features/settings';
import { useDebouncedValue } from '@/shared/hooks/use-debounced-value';
import { formatShortDate, todayKey } from '@/shared/lib/date';
import { useTabBarInset } from '@/shared/ui';

import type { Food, FoodTab } from '../model/food';
import { foodsEmptyKind } from '../model/foods-empty';
import { customFoodHref, foodDetailsHref, onlineSearchHref } from '../model/food-routes';
import { parseLogTarget } from '../model/route-params';
import { useFoodCounts, useFoodSearch } from './use-food-queries';
import { useSetFavorite } from './use-set-favorite';

/** Local search debounce (§7.4). */
const LOCAL_SEARCH_DEBOUNCE_MS = 150;

/**
 * T2 state. Search text, tab and category are local; the target meal/day come from the route
 * (T1 «+ أضف»), so «تغيير الوجبة» just rewrites the `mealTime` param.
 */
export const useFoodsScreen = () => {
  const { t } = useTranslation();
  const language = useSettings((s) => s.language);
  const target = parseLogTarget(useLocalSearchParams());
  const [text, setText] = useState('');
  const [tab, setTab] = useState<FoodTab>('all');
  const [category, setCategory] = useState<FoodCategory | null>(null);
  const debouncedText = useDebouncedValue(text, LOCAL_SEARCH_DEBOUNCE_MS);
  const onlineText = useDebouncedValue(text, ONLINE_SEARCH_DEBOUNCE_MS).trim();
  const query = { text: debouncedText, tab, category, language };

  const results = useFoodSearch(query);
  const counts = useFoodCounts();
  const setFavorite = useSetFavorite();
  const bottomInset = useTabBarInset();
  const foods = results.data ?? [];
  // Nothing on the device for a real query → search online inline after 800 ms idle (§13.1).
  const localFoundNothing =
    results.status === 'success' && !results.isPlaceholderData && foods.length === 0;
  const inlineOnlineText =
    tab === 'all' &&
    category === null &&
    localFoundNothing &&
    onlineText.length >= MIN_INLINE_QUERY_LENGTH &&
    onlineText === debouncedText.trim()
      ? onlineText
      : null;

  const day = target.date ?? todayKey();
  const meal = target.mealTime
    ? {
        mealTime: target.mealTime,
        dayLabel: day === todayKey() ? t('common.today') : formatShortDate(day, language),
      }
    : null;

  return {
    text,
    setText,
    tab,
    setTab,
    category,
    setCategory,
    meal,
    counts: counts.data,
    foods,
    status: results.status,
    emptyKind: foodsEmptyKind(query),
    showOnlinePrompt: tab === 'all' && foods.length > 0,
    inlineOnlineText,
    bottomInset,
    retry: () => void results.refetch(),
    changeMeal: (mealTime: MealTime) => router.setParams({ mealTime }),
    toggleFavorite: (food: Food, favorite: boolean) =>
      setFavorite.mutate({ id: food.id, favorite }),
    openFood: (food: Food) => router.push(foodDetailsHref(food.id, target)),
    openCreate: () => router.push(customFoodHref()),
    openOnlineSearch: () => router.push(onlineSearchHref(text.trim(), target)),
    openOnlineFood: (id: string) => router.push(foodDetailsHref(id, target)),
  };
};
