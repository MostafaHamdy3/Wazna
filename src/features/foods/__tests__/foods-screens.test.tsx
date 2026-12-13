import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { router, useLocalSearchParams } from 'expo-router';
import type { ReactElement } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LogsRepositoryProvider, type LogsRepository } from '@/features/food-log';
import {
  FoodSearchServiceProvider,
  type FoodSearchService,
  type OnlineFood,
} from '@/features/food-search';
import { useSettings } from '@/features/settings';
import { initI18n } from '@/shared/i18n';
import { initStorage } from '@/shared/storage';

import { FoodsRepositoryProvider, type FoodsRepository } from '../data/foods.repository';
import { FoodDetailsScreen } from '../screens/food-details-screen';
import { FoodsScreen } from '../screens/foods-screen';
import { createFakeFoods } from '../test-utils/fake-foods.repository';

jest.mock('expo-router', () => ({
  router: { push: jest.fn(), back: jest.fn(), setParams: jest.fn(), dismissTo: jest.fn() },
  useLocalSearchParams: jest.fn(() => ({})),
}));

const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

const fakeLogs = () =>
  ({
    add: jest.fn(async () => 'log-1'),
    update: jest.fn(async () => true),
    remove: jest.fn(async () => {}),
    getById: jest.fn(async () => null),
    listByDate: jest.fn(async () => []),
    dailyTotals: jest.fn(async () => ({ kcal: 0, protein: 0, carbs: 0, fat: 0 })),
    loggedDates: jest.fn(async () => []),
  }) satisfies LogsRepository;

const usdaFood: OnlineFood = {
  id: 'usda:170379',
  source: 'usda',
  sourceRef: '170379',
  nameAr: null,
  nameEn: 'Quinoa, cooked',
  brand: null,
  per100g: { kcal: 120, protein: 4.4, carbs: 21.3, fat: 1.9 },
  servingG: 100,
};

const createFakeSearchService = () =>
  ({
    search: jest.fn(async () => ({
      foods: [usdaFood],
      failures: [],
      unsupported: [],
      retryAt: null,
    })),
    getById: jest.fn<ReturnType<FoodSearchService['getById']>, [string, AbortSignal]>(
      async (id) => ({
        ok: true as const,
        data: id === usdaFood.id ? usdaFood : null,
      }),
    ),
  }) satisfies FoodSearchService;

const renderWith = (
  ui: ReactElement,
  foods: FoodsRepository,
  logs = fakeLogs(),
  search: FoodSearchService = createFakeSearchService(),
) => {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: Infinity } },
  });
  return render(
    <GestureHandlerRootView>
      <SafeAreaProvider initialMetrics={metrics}>
        <QueryClientProvider client={client}>
          <FoodsRepositoryProvider value={foods}>
            <LogsRepositoryProvider value={logs}>
              <FoodSearchServiceProvider value={search}>{ui}</FoodSearchServiceProvider>
            </LogsRepositoryProvider>
          </FoodsRepositoryProvider>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>,
  );
};

beforeAll(async () => {
  initI18n('en');
  await initStorage({ hex: 'a'.repeat(64), isNew: true }); // in-memory MMKV mock
  useSettings.getState().setLanguage('en');
});

beforeEach(() => {
  jest.clearAllMocks();
  jest.mocked(useLocalSearchParams).mockReturnValue({});
});

describe('T2 Foods', () => {
  it('lists foods with serving, kcal and protein', async () => {
    await renderWith(<FoodsScreen />, createFakeFoods());
    await waitFor(() => expect(screen.getByText('Koshary')).toBeOnTheScreen());
    expect(screen.getByText('1 medium plate (350 g)')).toBeOnTheScreen();
    expect(screen.getByText('560 kcal')).toBeOnTheScreen();
    expect(screen.getByText('17.5 g protein')).toBeOnTheScreen();
    expect(screen.getByTestId('foods-search-online')).toBeOnTheScreen();
  });

  it('searches with Arabic normalization («كشرى» finds «كشري»)', async () => {
    await renderWith(<FoodsScreen />, createFakeFoods());
    await waitFor(() => expect(screen.getByText('Koshary')).toBeOnTheScreen());

    await fireEvent.changeText(screen.getByTestId('foods-search'), 'كشرى');
    await waitFor(() => expect(screen.queryByText('Grilled chicken breast')).not.toBeOnTheScreen());
    expect(screen.getByText('Koshary')).toBeOnTheScreen();
  });

  it('shows the not-found state with an online search action', async () => {
    await renderWith(<FoodsScreen />, createFakeFoods());
    await waitFor(() => expect(screen.getByText('Koshary')).toBeOnTheScreen());

    await fireEvent.changeText(screen.getByTestId('foods-search'), 'quinoa');
    await waitFor(() => expect(screen.getByTestId('foods-empty-search')).toBeOnTheScreen());
    await fireEvent.press(screen.getByText('Search online'));
    expect(router.push).toHaveBeenCalledWith({
      pathname: '/food/online-search',
      params: { q: 'quinoa' },
    });
  });

  it('falls back to online results inline when nothing local matches (§13.1)', async () => {
    jest.mocked(useLocalSearchParams).mockReturnValue({ mealTime: 'dinner' });
    const search = createFakeSearchService();
    await renderWith(<FoodsScreen />, createFakeFoods(), fakeLogs(), search);
    await waitFor(() => expect(screen.getByText('Koshary')).toBeOnTheScreen());

    await fireEvent.changeText(screen.getByTestId('foods-search'), 'quinoa');
    await waitFor(() => expect(screen.getByTestId('foods-online')).toBeOnTheScreen(), {
      timeout: 3000,
    });
    expect(search.search).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.getByText('Quinoa, cooked')).toBeOnTheScreen());

    await fireEvent.press(screen.getByTestId('online-usda:170379'));
    expect(router.push).toHaveBeenCalledWith({
      pathname: '/food/[id]',
      params: { id: 'usda:170379', mealTime: 'dinner' },
    });
    await fireEvent.press(screen.getByTestId('foods-online-see-all'));
    expect(router.push).toHaveBeenCalledWith({
      pathname: '/food/online-search',
      params: { q: 'quinoa', mealTime: 'dinner' },
    });
  });

  it('does not search online for short queries or other tabs', async () => {
    const search = createFakeSearchService();
    await renderWith(<FoodsScreen />, createFakeFoods(), fakeLogs(), search);
    await waitFor(() => expect(screen.getByText('Koshary')).toBeOnTheScreen());
    await fireEvent.press(screen.getByTestId('foods-tab-favorites'));
    await fireEvent.changeText(screen.getByTestId('foods-search'), 'quinoa');
    await act(() => new Promise((resolve) => setTimeout(resolve, 1000)));
    expect(search.search).not.toHaveBeenCalled();
  });

  it('shows the empty favorites state, then the food after hearting it', async () => {
    const foods = createFakeFoods();
    await renderWith(<FoodsScreen />, foods);
    await waitFor(() => expect(screen.getByText('Koshary')).toBeOnTheScreen());

    await fireEvent.press(screen.getByTestId('foods-tab-favorites'));
    await waitFor(() => expect(screen.getByTestId('foods-empty-favorites')).toBeOnTheScreen());

    await fireEvent.press(screen.getByTestId('foods-tab-all'));
    await waitFor(() => expect(screen.getByText('Koshary')).toBeOnTheScreen());
    await fireEvent.press(screen.getByTestId('food-seed:koshary-favorite'));
    await waitFor(() => expect(foods.setFavorite).toHaveBeenCalledWith('seed:koshary', true));

    await fireEvent.press(screen.getByTestId('foods-tab-favorites'));
    await waitFor(() => expect(screen.getByText('Koshary')).toBeOnTheScreen());
  });

  it('shows the meal banner from T1 and opens S1 with the same target', async () => {
    jest.mocked(useLocalSearchParams).mockReturnValue({ mealTime: 'dinner', date: '2026-12-10' });
    await renderWith(<FoodsScreen />, createFakeFoods());
    await waitFor(() => expect(screen.getByText('Koshary')).toBeOnTheScreen());
    expect(screen.getByTestId('foods-meal-banner')).toBeOnTheScreen();
    expect(screen.getByText('Dinner (Dec 10)')).toBeOnTheScreen();

    await fireEvent.press(screen.getByTestId('food-seed:koshary'));
    expect(router.push).toHaveBeenCalledWith({
      pathname: '/food/[id]',
      params: { id: 'seed:koshary', mealTime: 'dinner', date: '2026-12-10' },
    });
  });

  it('shows an error state with retry', async () => {
    const foods = createFakeFoods();
    foods.search.mockRejectedValueOnce(new Error('db'));
    await renderWith(<FoodsScreen />, foods);
    await waitFor(() => expect(screen.getByTestId('foods-error')).toBeOnTheScreen());
    await fireEvent.press(screen.getByText('Try again'));
    await waitFor(() => expect(screen.getByText('Koshary')).toBeOnTheScreen());
  });
});

describe('S1 Food details', () => {
  it('scales macros with servings and grams', async () => {
    jest.mocked(useLocalSearchParams).mockReturnValue({ id: 'seed:koshary', mealTime: 'lunch' });
    await renderWith(<FoodDetailsScreen />, createFakeFoods());
    await waitFor(() => expect(screen.getByTestId('food-kcal')).toHaveTextContent('560 Calories'));

    await fireEvent.press(screen.getByTestId('amount-stepper-inc')); // 1.5 servings = 525 g
    await waitFor(() => expect(screen.getByTestId('food-kcal')).toHaveTextContent('840 Calories'));

    await fireEvent.press(screen.getByTestId('amount-grams'));
    const grams = screen.getByTestId('amount-grams-input');
    expect(grams.props.value).toBe('525');
    await fireEvent.changeText(grams, '100');
    await waitFor(() => expect(screen.getByTestId('food-kcal')).toHaveTextContent('160 Calories'));

    await fireEvent.changeText(grams, '0');
    await waitFor(() =>
      expect(screen.getByTestId('food-add').props.accessibilityState?.disabled).toBe(true),
    );
  });

  it('adds the chosen amount to the chosen meal and goes back to T1', async () => {
    jest.mocked(useLocalSearchParams).mockReturnValue({
      id: 'seed:koshary',
      mealTime: 'lunch',
      date: '2026-12-10',
    });
    const logs = fakeLogs();
    await renderWith(<FoodDetailsScreen />, createFakeFoods(), logs);
    await waitFor(() => expect(screen.getByTestId('food-add')).toBeOnTheScreen());
    expect(screen.getByText('Add to Dec 10 — 560 kcal')).toBeOnTheScreen();

    await fireEvent.press(screen.getByTestId('food-meal-dinner'));
    await fireEvent.press(screen.getByTestId('food-add'));
    await waitFor(() =>
      expect(logs.add).toHaveBeenCalledWith({
        foodId: 'seed:koshary',
        date: '2026-12-10',
        mealTime: 'dinner',
        grams: 350,
      }),
    );
    await waitFor(() => expect(router.dismissTo).toHaveBeenCalledWith('/'));
  });

  it('shows an unsaved online food per 100 g with «Save to my foods»', async () => {
    jest.mocked(useLocalSearchParams).mockReturnValue({ id: 'usda:170379' });
    const foods = createFakeFoods();
    const search = createFakeSearchService();
    await renderWith(<FoodDetailsScreen />, foods, fakeLogs(), search);

    await waitFor(() => expect(screen.getByTestId('food-online-note')).toBeOnTheScreen());
    expect(search.getById).toHaveBeenCalledWith('usda:170379', expect.anything());
    expect(screen.getByText('Quinoa, cooked')).toBeOnTheScreen();
    expect(screen.getByText('Per 100 g: 120 kcal · 4.4 g protein')).toBeOnTheScreen();
    expect(screen.queryByTestId('food-favorite')).not.toBeOnTheScreen();

    await fireEvent.press(screen.getByTestId('food-save-online'));
    await waitFor(() => expect(foods.upsertOnline).toHaveBeenCalledWith(usdaFood));
    // Saved: now a normal food from `foods`, with its heart.
    await waitFor(() => expect(screen.getByTestId('food-favorite')).toBeOnTheScreen());
    expect(screen.queryByTestId('food-save-online')).not.toBeOnTheScreen();
  });

  it('saves an online food before logging it', async () => {
    jest.mocked(useLocalSearchParams).mockReturnValue({ id: 'usda:170379', mealTime: 'lunch' });
    const foods = createFakeFoods();
    const logs = fakeLogs();
    await renderWith(<FoodDetailsScreen />, foods, logs);
    await waitFor(() => expect(screen.getByTestId('food-add')).toBeOnTheScreen());

    await fireEvent.press(screen.getByTestId('food-add'));
    await waitFor(() =>
      expect(logs.add).toHaveBeenCalledWith(
        expect.objectContaining({ foodId: 'usda:170379', mealTime: 'lunch', grams: 100 }),
      ),
    );
    expect(foods.upsertOnline.mock.invocationCallOrder[0]).toBeLessThan(
      logs.add.mock.invocationCallOrder[0] ?? 0,
    );
  });

  it('shows an online error with retry when the food cannot be fetched', async () => {
    jest.mocked(useLocalSearchParams).mockReturnValue({ id: 'off:123' });
    const search = createFakeSearchService();
    search.getById.mockResolvedValueOnce({ ok: false, error: 'offline' });
    await renderWith(<FoodDetailsScreen />, createFakeFoods(), fakeLogs(), search);
    await waitFor(() => expect(screen.getByTestId('food-online-error')).toBeOnTheScreen());
  });

  it('shows not-found for an invalid id without querying', async () => {
    jest.mocked(useLocalSearchParams).mockReturnValue({ id: 'bad id' });
    const foods = createFakeFoods();
    await renderWith(<FoodDetailsScreen />, foods);
    await waitFor(() => expect(screen.getByTestId('food-missing')).toBeOnTheScreen());
    expect(foods.getById).not.toHaveBeenCalled();
  });
});
