import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { initI18n } from '@/shared/i18n';

import { LogsRepositoryProvider, type LogsRepository } from '../data/logs.repository';
import type { LogEntry } from '../model/log-entry';
import { EditEntryScreen } from '../screens/edit-entry-screen';

jest.mock('expo-router', () => ({
  router: { back: jest.fn(), push: jest.fn() },
  useLocalSearchParams: jest.fn(() => ({})),
}));

const ID = '6f1c2a5e-8b3d-4c1f-9e2a-1b2c3d4e5f60';

const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

/** Ta'meya: 1.5 × a 50 g piece, 125 kcal. */
const entry: LogEntry = {
  id: ID,
  foodId: 'seed:taameya',
  date: '2026-11-27',
  nameAr: 'طعمية',
  nameEn: "Ta'meya",
  mealTime: 'breakfast',
  grams: 75,
  kcal: 125,
  protein: 5,
  carbs: 10,
  fat: 7,
  createdAt: 1,
  servingG: 50,
  servingLabelAr: 'قرص واحد',
  servingLabelEn: '1 piece',
};

const fakeLogs = (found: LogEntry | null = entry) =>
  ({
    add: jest.fn(async () => 'x'),
    update: jest.fn(async () => true),
    remove: jest.fn(async () => {}),
    getById: jest.fn(async () => found),
    listByDate: jest.fn(async () => []),
    dailyTotals: jest.fn(async () => ({ kcal: 0, protein: 0, carbs: 0, fat: 0 })),
    loggedDates: jest.fn(async () => []),
  }) satisfies LogsRepository;

const renderSheet = (logs: LogsRepository) => {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <SafeAreaProvider initialMetrics={metrics}>
      <QueryClientProvider client={client}>
        <LogsRepositoryProvider value={logs}>
          <EditEntryScreen />
        </LogsRepositoryProvider>
      </QueryClientProvider>
    </SafeAreaProvider>,
  );
};

beforeAll(() => initI18n('en'));

beforeEach(() => {
  jest.clearAllMocks();
  jest.mocked(useLocalSearchParams).mockReturnValue({ entryId: ID });
});

describe('S4 Edit entry', () => {
  it('starts from the logged amount and meal; save stays off until something changes', async () => {
    await renderSheet(fakeLogs());
    await waitFor(() => expect(screen.getByText("Ta'meya")).toBeOnTheScreen());
    expect(screen.getByText('1.5')).toBeOnTheScreen(); // 75 g = 1.5 pieces
    expect(screen.getByTestId('food-meal-breakfast')).toBeSelected();
    expect(screen.getByTestId('entry-save')).toBeDisabled();
  });

  it('saves a new amount and meal with live kcal, then closes', async () => {
    const logs = fakeLogs();
    await renderSheet(logs);
    await waitFor(() => expect(screen.getByText("Ta'meya")).toBeOnTheScreen());

    await fireEvent.press(screen.getByLabelText('Increase Servings'));
    await fireEvent.press(screen.getByTestId('food-meal-snack'));
    expect(screen.getByText('Save changes — 167 kcal')).toBeOnTheScreen(); // 100 g

    await fireEvent.press(screen.getByTestId('entry-save'));
    await waitFor(() =>
      expect(logs.update).toHaveBeenCalledWith(ID, { grams: 100, mealTime: 'snack' }),
    );
    await waitFor(() => expect(router.back).toHaveBeenCalled());
  });

  it('deletes only after the confirm dialog', async () => {
    const logs = fakeLogs();
    await renderSheet(logs);
    await waitFor(() => expect(screen.getByText("Ta'meya")).toBeOnTheScreen());

    await fireEvent.press(screen.getByTestId('entry-delete'));
    expect(logs.remove).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByText('Remove'));
    await waitFor(() => expect(logs.remove).toHaveBeenCalledWith(ID));
    await waitFor(() => expect(router.back).toHaveBeenCalled());
  });

  it('shows «not found» for an invalid id without querying', async () => {
    jest.mocked(useLocalSearchParams).mockReturnValue({ entryId: "x' OR 1=1" });
    const logs = fakeLogs();
    await renderSheet(logs);
    expect(screen.getByTestId('entry-missing')).toBeOnTheScreen();
    expect(logs.getById).not.toHaveBeenCalled();
  });

  it('shows «not found» when the entry was deleted', async () => {
    await renderSheet(fakeLogs(null));
    await waitFor(() => expect(screen.getByTestId('entry-missing')).toBeOnTheScreen());
  });
});
