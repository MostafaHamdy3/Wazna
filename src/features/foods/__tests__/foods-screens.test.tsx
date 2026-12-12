import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { router, useLocalSearchParams } from 'expo-router';
import type { ReactElement } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LogsRepositoryProvider, type LogsRepository } from '@/features/food-log';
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

const renderWith = (ui: ReactElement, foods: FoodsRepository, logs = fakeLogs()) => {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <GestureHandlerRootView>
      <SafeAreaProvider initialMetrics={metrics}>
        <QueryClientProvider client={client}>
          <FoodsRepositoryProvider value={foods}>
            <LogsRepositoryProvider value={logs}>{ui}</LogsRepositoryProvider>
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
    await waitFor(() =>
      expect(screen.queryByText('Grilled chicken breast')).not.toBeOnTheScreen(),
    );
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

  it('shows not-found for an invalid id without querying', async () => {
    jest.mocked(useLocalSearchParams).mockReturnValue({ id: 'bad id' });
    const foods = createFakeFoods();
    await renderWith(<FoodDetailsScreen />, foods);
    await waitFor(() => expect(screen.getByTestId('food-missing')).toBeOnTheScreen());
    expect(foods.getById).not.toHaveBeenCalled();
  });
});
