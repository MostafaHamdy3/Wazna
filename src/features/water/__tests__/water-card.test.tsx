import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';

import { useProfileStore } from '@/features/profile';
import { initI18n } from '@/shared/i18n';
import { initStorage } from '@/shared/storage';

import { WaterCard } from '../components/water-card';
import { WaterRepositoryProvider, type WaterRepository } from '../data/water.repository';

const DATE = '2026-11-27';

/** In-memory fake that honors the repository contract. */
const createFakeWater = () => {
  const entries: number[] = [];
  const repo = {
    add: jest.fn(async (_date: string, ml: number, count = 1) => {
      for (let i = 0; i < count; i++) entries.push(ml);
    }),
    undoLast: jest.fn(async (_date: string, count = 1) => {
      entries.splice(Math.max(0, entries.length - count), count);
    }),
    totalByDate: jest.fn(async () => entries.reduce((a, b) => a + b, 0)),
  } satisfies WaterRepository;
  return repo;
};

const renderCard = (repo: WaterRepository) => {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={client}>
      <WaterRepositoryProvider value={repo}>
        <WaterCard date={DATE} />
      </WaterRepositoryProvider>
    </QueryClientProvider>,
  );
};

const total = () => screen.getByTestId('water-total');
const glass = (i: number) => screen.getByTestId(`water-glass-${i}`);

beforeAll(async () => {
  initI18n('en');
  await initStorage({ hex: 'a'.repeat(64), isNew: true }); // in-memory MMKV mock
  // Sample user: 80 kg → 2,750 ml target = 11 glasses of the default 250 ml.
  useProfileStore.getState().setProfile({
    sex: 'male',
    age: 30,
    heightCm: 175,
    weightKg: 80,
    activity: 'moderate',
    goal: 'maintain',
  });
});

describe('WaterCard', () => {
  it('shows one glass per 250 ml of the target', async () => {
    renderCard(createFakeWater());
    await waitFor(() => expect(total()).toHaveTextContent('0 / 2,750 ml'));
    expect(screen.getAllByRole('checkbox')).toHaveLength(11);
  });

  it('fills a glass with one tap and empties it with another', async () => {
    const repo = createFakeWater();
    renderCard(repo);
    await waitFor(() => expect(total()).toHaveTextContent('0 / 2,750 ml'));

    fireEvent.press(glass(0));
    await waitFor(() => expect(total()).toHaveTextContent('250 / 2,750 ml'));
    expect(repo.add).toHaveBeenCalledWith(DATE, 250, 1);
    expect(glass(0).props.accessibilityState).toMatchObject({ checked: true });

    fireEvent.press(glass(0));
    await waitFor(() => expect(total()).toHaveTextContent('0 / 2,750 ml'));
    expect(repo.undoLast).toHaveBeenCalledWith(DATE, 1);
  });

  it('sets the level: tapping the 3rd empty glass fills up to it', async () => {
    const repo = createFakeWater();
    renderCard(repo);
    await waitFor(() => expect(total()).toHaveTextContent('0 / 2,750 ml'));

    fireEvent.press(glass(2));
    await waitFor(() => expect(total()).toHaveTextContent('750 / 2,750 ml'));
    expect(repo.add).toHaveBeenCalledWith(DATE, 250, 3);

    fireEvent.press(glass(0)); // back down to 0 filled
    await waitFor(() => expect(total()).toHaveTextContent('0 / 2,750 ml'));
    expect(repo.undoLast).toHaveBeenCalledWith(DATE, 3);
  });
});
