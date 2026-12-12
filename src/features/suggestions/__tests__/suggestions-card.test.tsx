import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { router } from 'expo-router';

import type { MacroTotals } from '@/domain/nutrition';
import { LogsRepositoryProvider, type LogsRepository } from '@/features/food-log';
import { FoodsRepositoryProvider, type Food, type FoodsRepository } from '@/features/foods';
import { useProfileStore } from '@/features/profile';
import { initI18n } from '@/shared/i18n';
import { initStorage } from '@/shared/storage';

import { SuggestionsCard } from '../components/suggestions-card';

jest.mock('expo-router', () => ({ router: { push: jest.fn(), back: jest.fn() } }));

/** Any-meal food with 100 g servings, so per-100 g values are the serving values. */
const food = (id: string, kcal: number, protein: number, carbs: number, fat: number): Food => ({
  id: `seed:${id}`,
  source: 'seed',
  nameAr: null,
  nameEn: id,
  category: 'proteins',
  mealTimes: null,
  per100g: { kcal, protein, carbs, fat },
  servingG: 100,
  servingLabelAr: null,
  servingLabelEn: null,
  isEstimate: false,
  isFavorite: false,
});

const FOODS = [
  food('tuna', 139, 31, 0, 1),
  food('cottage', 90, 14, 3, 2),
  food('koshary', 560, 17, 98, 12),
  food('rice', 195, 4, 43, 0.5),
];

const fakeFoods = () =>
  ({ listForMeal: jest.fn(async () => FOODS) }) as Partial<FoodsRepository> as FoodsRepository;

const fakeLogs = (totals: MacroTotals) =>
  ({
    dailyTotals: jest.fn(async () => totals),
    listByDate: jest.fn(async () => []),
  }) as Partial<LogsRepository> as LogsRepository;

const renderCard = (totals: MacroTotals) => {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={client}>
      <FoodsRepositoryProvider value={fakeFoods()}>
        <LogsRepositoryProvider value={fakeLogs(totals)}>
          <SuggestionsCard />
        </LogsRepositoryProvider>
      </FoodsRepositoryProvider>
    </QueryClientProvider>,
  );
};

beforeAll(async () => {
  initI18n('en');
  await initStorage({ hex: 'a'.repeat(64), isNew: true }); // in-memory MMKV mock
  // Sample user: 2,710 kcal · P 128 · C 381 · F 75.
  useProfileStore.getState().setProfile({
    sex: 'male',
    age: 30,
    heightCm: 175,
    weightKg: 80,
    activity: 'moderate',
    goal: 'maintain',
  });
});

describe('SuggestionsCard', () => {
  it('shows the top 3 for the current meal', async () => {
    await renderCard({ kcal: 0, protein: 0, carbs: 0, fat: 0 });
    await waitFor(() => expect(screen.getByTestId('suggestion-seed:tuna')).toBeOnTheScreen());
    expect(screen.getAllByRole('button', { name: /kcal ·/ })).toHaveLength(3);
    expect(screen.queryByTestId('suggestion-seed:rice')).toBeNull();
    expect(screen.getByText('31g')).toBeOnTheScreen();
  });

  it('suggests nothing once the calories are used up', async () => {
    await renderCard({ kcal: 2650, protein: 100, carbs: 300, fat: 60 });
    await waitFor(() => expect(screen.getByTestId('suggestions-done')).toBeOnTheScreen());
    expect(screen.queryByTestId('suggestions-see-all')).toBeNull();
  });

  it('never suggests a food that passes a remaining macro', async () => {
    // 400 kcal left, but only 10 g protein and 5 g fat: only rice fits.
    await renderCard({ kcal: 2310, protein: 118, carbs: 200, fat: 70 });
    await waitFor(() => expect(screen.getByTestId('suggestion-seed:rice')).toBeOnTheScreen());
    expect(screen.queryByTestId('suggestion-seed:tuna')).toBeNull();
    expect(screen.queryByTestId('suggestion-seed:koshary')).toBeNull();
  });

  it('says so when nothing fits', async () => {
    await renderCard({ kcal: 2400, protein: 128, carbs: 381, fat: 75 });
    await waitFor(() => expect(screen.getByTestId('suggestions-empty')).toBeOnTheScreen());
  });

  it('opens S1 for a suggestion and S7 from «see all»', async () => {
    await renderCard({ kcal: 0, protein: 0, carbs: 0, fat: 0 });
    await fireEvent.press(await screen.findByTestId('suggestion-seed:tuna'));
    expect(router.push).toHaveBeenCalledWith(
      expect.objectContaining({
        pathname: '/food/[id]',
        params: expect.objectContaining({ id: 'seed:tuna' }),
      }),
    );
    await fireEvent.press(screen.getByTestId('suggestions-see-all'));
    expect(router.push).toHaveBeenCalledWith('/suggestions');
  });
});
