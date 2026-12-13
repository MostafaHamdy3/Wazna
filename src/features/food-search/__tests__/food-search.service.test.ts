import { err, ok } from '@/shared/lib/result';

import {
  createFoodSearchService,
  interleave,
  SERVER_RATE_LIMIT_BACKOFF_MS,
} from '../data/food-search.service';
import type { FoodSearchProvider } from '../data/food-search-provider';
import type { SearchCacheRepository } from '../data/search-cache.repository';
import { normalizeQuery } from '../model/normalized-query';
import type { OnlineFood } from '../model/online-food';
import { offFood, usdaFood } from '../test-utils/online-foods';

const NOW = 1_000_000;

const memoryCache = (initial: Record<string, OnlineFood[]> = {}) => {
  const data = new Map(Object.entries(initial));
  return {
    get: jest.fn(
      async (provider: string, query: string) => data.get(`${provider}|${query}`) ?? null,
    ),
    set: jest.fn(async (provider: string, query: string, foods: OnlineFood[]) => {
      data.set(`${provider}|${query}`, foods);
    }),
  } satisfies SearchCacheRepository;
};

const provider = (patch: Partial<FoodSearchProvider> & Pick<FoodSearchProvider, 'id'>) =>
  ({
    supports: () => true,
    search: jest.fn(async () => ok([] as OnlineFood[])),
    getById: jest.fn(async () => ok(null)),
    ...patch,
  }) satisfies FoodSearchProvider;

const signal = () => new AbortController().signal;
const query = normalizeQuery('quinoa');

describe('food search orchestrator', () => {
  it('runs every provider and interleaves their results', async () => {
    const usda = provider({ id: 'usda', search: jest.fn(async () => ok([usdaFood])) });
    const off = provider({ id: 'off', search: jest.fn(async () => ok([offFood])) });
    const service = createFoodSearchService({
      providers: [usda, off],
      cache: memoryCache(),
      now: () => NOW,
    });
    await expect(service.search(query, signal())).resolves.toEqual({
      foods: [usdaFood, offFood],
      failures: [],
      unsupported: [],
      retryAt: null,
    });
  });

  it('one provider failing never hides the other (and failures are not cached)', async () => {
    const cache = memoryCache();
    const usda = provider({ id: 'usda', search: jest.fn(async () => err('timeout' as const)) });
    const off = provider({ id: 'off', search: jest.fn(async () => ok([offFood])) });
    const result = await createFoodSearchService({ providers: [usda, off], cache }).search(
      query,
      signal(),
    );
    expect(result.foods).toEqual([offFood]);
    expect(result.failures).toEqual([{ source: 'usda', error: 'timeout' }]);
    expect(cache.set).toHaveBeenCalledTimes(1);
    expect(cache.set).toHaveBeenCalledWith('off', 'quinoa', [offFood], expect.any(Number));
  });

  it('a provider that throws counts as unknown', async () => {
    const usda = provider({
      id: 'usda',
      search: jest.fn(async () => {
        throw new Error('boom');
      }),
    });
    const result = await createFoodSearchService({
      providers: [usda],
      cache: memoryCache(),
    }).search(query, signal());
    expect(result.failures).toEqual([{ source: 'usda', error: 'unknown' }]);
  });

  it('uses the cache before the network and the rate limiter', async () => {
    const rateLimiter = { tryAcquire: jest.fn(), nextAvailableAt: jest.fn() };
    const usda = provider({ id: 'usda', rateLimiter });
    const service = createFoodSearchService({
      providers: [usda],
      cache: memoryCache({ 'usda|quinoa': [usdaFood] }),
    });
    expect((await service.search(query, signal())).foods).toEqual([usdaFood]);
    expect(usda.search).not.toHaveBeenCalled();
    expect(rateLimiter.tryAcquire).not.toHaveBeenCalled();
  });

  it('reports a client-side rate limit with its retry time, without a request', async () => {
    const off = provider({
      id: 'off',
      rateLimiter: { tryAcquire: () => false, nextAvailableAt: () => NOW + 42_000 },
    });
    const result = await createFoodSearchService({
      providers: [off],
      cache: memoryCache(),
      now: () => NOW,
    }).search(query, signal());
    expect(off.search).not.toHaveBeenCalled();
    expect(result.failures).toEqual([{ source: 'off', error: 'rate_limited' }]);
    expect(result.retryAt).toBe(NOW + 42_000);
  });

  it('backs off after a server 429', async () => {
    const off = provider({ id: 'off', search: jest.fn(async () => err('rate_limited' as const)) });
    const result = await createFoodSearchService({
      providers: [off],
      cache: memoryCache(),
      now: () => NOW,
    }).search(query, signal());
    expect(result.retryAt).toBe(NOW + SERVER_RATE_LIMIT_BACKOFF_MS);
  });

  it('skips providers that do not support the query', async () => {
    const usda = provider({ id: 'usda', supports: () => false });
    const result = await createFoodSearchService({
      providers: [usda],
      cache: memoryCache(),
    }).search(query, signal());
    expect(usda.search).not.toHaveBeenCalled();
    expect(result.unsupported).toEqual(['usda']);
  });

  it('does not cache results of an aborted search', async () => {
    const cache = memoryCache();
    const controller = new AbortController();
    const usda = provider({
      id: 'usda',
      search: jest.fn(async () => {
        controller.abort();
        return ok([usdaFood]);
      }),
    });
    await createFoodSearchService({ providers: [usda], cache }).search(query, controller.signal);
    expect(cache.set).not.toHaveBeenCalled();
  });

  it('getById routes to the right provider and rejects other ids', async () => {
    const usda = provider({ id: 'usda', getById: jest.fn(async () => ok(usdaFood)) });
    const service = createFoodSearchService({ providers: [usda], cache: memoryCache() });
    await expect(service.getById('usda:170379', signal())).resolves.toEqual(ok(usdaFood));
    expect(usda.getById).toHaveBeenCalledWith('170379', expect.anything());
    await expect(service.getById('seed:koshary', signal())).resolves.toEqual(err('unknown'));
    await expect(service.getById('off:123', signal())).resolves.toEqual(err('unknown'));
  });
});

describe('interleave', () => {
  it('alternates sources and removes duplicates', () => {
    const a = { ...usdaFood, id: 'usda:1' };
    const b = { ...usdaFood, id: 'usda:2' };
    expect(
      interleave([
        [a, b],
        [offFood, a],
      ]).map((f) => f.id),
    ).toEqual(['usda:1', 'off:3560071458720', 'usda:2']);
  });
});
