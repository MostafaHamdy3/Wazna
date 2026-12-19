import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { useProfileStore } from '@/features/profile';
import { initStorage } from '@/shared/storage';

import { WeightRepositoryProvider, type WeightRepository } from '../data/weight.repository';
import { useDeleteWeight } from '../hooks/use-delete-weight';
import { useSaveWeight } from '../hooks/use-save-weight';
import type { WeightEntry } from '../model/weight-entry';

/** In-memory fake that honors the repository contract (one entry per day). */
const createFakeWeights = (initial: WeightEntry[]) => {
  const byDate = new Map(initial.map((e) => [e.date, e.weightKg]));
  const sorted = () =>
    [...byDate]
      .map(([date, weightKg]) => ({ date, weightKg }))
      .sort((a, b) => (a.date < b.date ? -1 : 1));
  return {
    upsert: jest.fn(async (date: string, kg: number) => void byDate.set(date, kg)),
    addFirstIfEmpty: jest.fn(async (date: string, kg: number) => {
      if (byDate.size > 0) return false;
      byDate.set(date, kg);
      return true;
    }),
    byDate: jest.fn(async (date: string) => {
      const weightKg = byDate.get(date);
      return weightKg === undefined ? null : { date, weightKg };
    }),
    remove: jest.fn(async (date: string) => byDate.size > 1 && byDate.delete(date)),
    latest: jest.fn(async () => sorted().at(-1) ?? null),
    first: jest.fn(async () => sorted()[0] ?? null),
    list: jest.fn(async () => []),
    since: jest.fn(async () => sorted()),
  } satisfies WeightRepository;
};

const wrapperFor = (repo: WeightRepository) => {
  const client = new QueryClient({ defaultOptions: { mutations: { retry: false } } });
  const Wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>
      <WeightRepositoryProvider value={repo}>{children}</WeightRepositoryProvider>
    </QueryClientProvider>
  );
  return Wrapper;
};

beforeAll(async () => {
  await initStorage({ hex: 'a'.repeat(64), isNew: true }); // in-memory MMKV mock
});

beforeEach(() => {
  useProfileStore.getState().setProfile({
    sex: 'male',
    age: 30,
    heightCm: 175,
    weightKg: 80,
    activity: 'moderate',
    goal: 'lose',
  });
});

describe('useSaveWeight', () => {
  it('updates the profile weight when the entry is the latest', async () => {
    const repo = createFakeWeights([{ date: '2026-11-20', weightKg: 80 }]);
    const { result } = await renderHook(() => useSaveWeight(), { wrapper: wrapperFor(repo) });

    await act(async () => {
      await result.current.mutateAsync({ date: '2026-11-27', weightKg: 79.4 });
    });

    await waitFor(() => expect(useProfileStore.getState().profile?.weightKg).toBe(79.4));
    expect(repo.upsert).toHaveBeenCalledWith('2026-11-27', 79.4);
  });

  it('keeps the profile weight for a past day that has a newer entry', async () => {
    const repo = createFakeWeights([{ date: '2026-11-27', weightKg: 80 }]);
    const { result } = await renderHook(() => useSaveWeight(), { wrapper: wrapperFor(repo) });

    let isLatest: boolean | undefined;
    await act(async () => {
      isLatest = await result.current.mutateAsync({ date: '2026-11-10', weightKg: 83 });
    });

    expect(isLatest).toBe(false);
    expect(useProfileStore.getState().profile?.weightKg).toBe(80);
  });
});

describe('useDeleteWeight', () => {
  it('hands the profile weight to the previous entry when the latest is deleted', async () => {
    const repo = createFakeWeights([
      { date: '2026-11-20', weightKg: 81 },
      { date: '2026-11-27', weightKg: 80 },
    ]);
    const { result } = await renderHook(() => useDeleteWeight(), { wrapper: wrapperFor(repo) });

    await act(async () => {
      await result.current.mutateAsync('2026-11-27');
    });

    await waitFor(() => expect(useProfileStore.getState().profile?.weightKg).toBe(81));
    await expect(repo.byDate('2026-11-27')).resolves.toBeNull();
  });

  it('keeps the profile weight when an older entry is deleted', async () => {
    const repo = createFakeWeights([
      { date: '2026-11-20', weightKg: 81 },
      { date: '2026-11-27', weightKg: 80 },
    ]);
    const { result } = await renderHook(() => useDeleteWeight(), { wrapper: wrapperFor(repo) });

    let newLatest: WeightEntry | null | undefined;
    await act(async () => {
      newLatest = await result.current.mutateAsync('2026-11-20');
    });

    expect(newLatest).toBeNull();
    expect(useProfileStore.getState().profile?.weightKg).toBe(80);
  });

  it('fails for the only entry left and keeps it', async () => {
    const repo = createFakeWeights([{ date: '2026-11-27', weightKg: 80 }]);
    const { result } = await renderHook(() => useDeleteWeight(), { wrapper: wrapperFor(repo) });

    await act(async () => {
      await expect(result.current.mutateAsync('2026-11-27')).rejects.toThrow();
    });

    await expect(repo.byDate('2026-11-27')).resolves.toEqual({ date: '2026-11-27', weightKg: 80 });
  });
});
