import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { useLocalSearchParams } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { useSettings } from '@/features/settings';
import { initI18n } from '@/shared/i18n';
import { initStorage } from '@/shared/storage';

import { FoodSearchServiceProvider, type OnlineSearchResult } from '../data/food-search.service';
import { OnlineSearchScreen } from '../screens/online-search-screen';
import {
  createFakeSearchService,
  offFood,
  searchResult,
  usdaFood,
} from '../test-utils/online-foods';

jest.mock('expo-router', () => ({
  router: { back: jest.fn() },
  useLocalSearchParams: jest.fn(() => ({ q: 'quinoa' })),
}));

const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

const DEBOUNCE_WAIT = { timeout: 3000 };

const renderS2 = async (result: OnlineSearchResult = searchResult()) => {
  const service = createFakeSearchService(result);
  const onOpenFood = jest.fn();
  const onAddOwnFood = jest.fn();
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: Infinity } },
  });
  await render(
    <SafeAreaProvider initialMetrics={metrics}>
      <QueryClientProvider client={client}>
        <FoodSearchServiceProvider value={service}>
          <OnlineSearchScreen onOpenFood={onOpenFood} onAddOwnFood={onAddOwnFood} />
        </FoodSearchServiceProvider>
      </QueryClientProvider>
    </SafeAreaProvider>,
  );
  return { service, onOpenFood, onAddOwnFood, client };
};

beforeAll(async () => {
  initI18n('en');
  await initStorage({ hex: 'a'.repeat(64), isNew: true }); // in-memory MMKV mock
  useSettings.getState().setLanguage('en');
});

beforeEach(() => {
  jest.clearAllMocks();
  jest.mocked(useLocalSearchParams).mockReturnValue({ q: 'quinoa' });
});

describe('S2 Online search', () => {
  it('searches the pre-filled text and lists results per 100 g with source badges', async () => {
    const { service } = await renderS2();
    expect(screen.getByTestId('online-search-field').props.value).toBe('quinoa');
    await waitFor(
      () => expect(screen.getByText('Quinoa, cooked')).toBeOnTheScreen(),
      DEBOUNCE_WAIT,
    );
    expect(service.search).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Results (2)')).toBeOnTheScreen();
    expect(screen.getByText('120 kcal')).toBeOnTheScreen();
    expect(screen.getByText('Carrefour')).toBeOnTheScreen();
    expect(screen.getByText('Open Food Facts')).toBeOnTheScreen();
  });

  it('filters by source chips without a new request; the last chip stays on', async () => {
    const { service } = await renderS2();
    await waitFor(() => expect(screen.getByText('Halloumi')).toBeOnTheScreen(), DEBOUNCE_WAIT);

    await fireEvent.press(screen.getByTestId('online-source-usda'));
    await waitFor(() => expect(screen.queryByText('Quinoa, cooked')).not.toBeOnTheScreen());
    expect(screen.getByText('Halloumi')).toBeOnTheScreen();

    await fireEvent.press(screen.getByTestId('online-source-off')); // last one: ignored
    expect(screen.getByText('Halloumi')).toBeOnTheScreen();
    expect(service.search).toHaveBeenCalledTimes(1);
  });

  it('opens S1 from a result and hands the food over through the cache', async () => {
    const { onOpenFood, client } = await renderS2();
    await waitFor(() => expect(screen.getByText('Halloumi')).toBeOnTheScreen(), DEBOUNCE_WAIT);
    await fireEvent.press(screen.getByTestId(`online-${offFood.id}`));
    expect(onOpenFood).toHaveBeenCalledWith(offFood.id);
    expect(client.getQueryData(['online-search', 'food', offFood.id])).toEqual(offFood);
  });

  it('shows the empty state with «add it yourself»', async () => {
    const { onAddOwnFood } = await renderS2(searchResult({ foods: [] }));
    await waitFor(
      () => expect(screen.getByTestId('online-empty')).toBeOnTheScreen(),
      DEBOUNCE_WAIT,
    );
    await fireEvent.press(screen.getByText('Add it yourself'));
    expect(onAddOwnFood).toHaveBeenCalled();
  });

  it('shows the offline state', async () => {
    await renderS2(
      searchResult({
        foods: [],
        failures: [
          { source: 'usda', error: 'offline' },
          { source: 'off', error: 'offline' },
        ],
      }),
    );
    await waitFor(
      () => expect(screen.getByTestId('online-offline')).toBeOnTheScreen(),
      DEBOUNCE_WAIT,
    );
  });

  it('shows the rate limit with a countdown', async () => {
    await renderS2(
      searchResult({
        foods: [],
        unsupported: ['usda'],
        failures: [{ source: 'off', error: 'rate_limited' }],
        retryAt: Date.now() + 42_000,
      }),
    );
    await waitFor(
      () => expect(screen.getByTestId('online-rate-limited')).toBeOnTheScreen(),
      DEBOUNCE_WAIT,
    );
    expect(screen.getByTestId('online-countdown')).toHaveTextContent(/^4[12]s$/);
  });

  it('shows the «one source down» note and the English tip for Arabic queries', async () => {
    jest.mocked(useLocalSearchParams).mockReturnValue({ q: 'فراخ' });
    await renderS2(
      searchResult({ foods: [usdaFood], failures: [{ source: 'off', error: 'timeout' }] }),
    );
    await waitFor(
      () => expect(screen.getByTestId('online-notice-source-down')).toBeOnTheScreen(),
      DEBOUNCE_WAIT,
    );
    expect(screen.getByTestId('online-tip')).toBeOnTheScreen();
  });

  it('stays idle for a too-short query', async () => {
    jest.mocked(useLocalSearchParams).mockReturnValue({});
    const { service } = await renderS2();
    expect(screen.getByTestId('online-idle')).toBeOnTheScreen();
    await fireEvent.changeText(screen.getByTestId('online-search-field'), 'a');
    await act(() => new Promise((resolve) => setTimeout(resolve, 1000)));
    expect(service.search).not.toHaveBeenCalled();
  });
});
