import { createRateLimiter, type KeyValueStore } from '../data/rate-limiter';

const memoryStore = (): KeyValueStore & { data: Map<string, string> } => {
  const data = new Map<string, string>();
  return { data, getString: (k) => data.get(k), set: (k, v) => void data.set(k, v) };
};

describe('rate limiter', () => {
  const limit = { limit: 3, windowMs: 60_000 };

  it('allows `limit` requests per sliding window, then says when the next one is allowed', () => {
    const store = memoryStore();
    const limiter = createRateLimiter(store, 'k', limit);
    expect(limiter.tryAcquire(1_000)).toBe(true);
    expect(limiter.tryAcquire(2_000)).toBe(true);
    expect(limiter.tryAcquire(3_000)).toBe(true);
    expect(limiter.tryAcquire(4_000)).toBe(false);
    expect(limiter.nextAvailableAt(4_000)).toBe(61_000);
    expect(limiter.tryAcquire(61_001)).toBe(true);
  });

  it('persists across instances (app restarts) and stores at most `limit` stamps', () => {
    const store = memoryStore();
    createRateLimiter(store, 'k', limit).tryAcquire(1);
    createRateLimiter(store, 'k', limit).tryAcquire(2);
    createRateLimiter(store, 'k', limit).tryAcquire(3);
    expect(createRateLimiter(store, 'k', limit).tryAcquire(4)).toBe(false);
    expect(JSON.parse(store.data.get('k') ?? '[]')).toHaveLength(3);
  });

  it('recovers from a corrupt or tampered value', () => {
    const store = memoryStore();
    store.set('k', '{not json');
    expect(createRateLimiter(store, 'k', limit).tryAcquire(10)).toBe(true);
    store.set('k', JSON.stringify(['x', 1]));
    expect(createRateLimiter(store, 'k', limit).nextAvailableAt(10)).toBe(10);
  });

  it('ignores timestamps from the future (clock moved back)', () => {
    const store = memoryStore();
    store.set('k', JSON.stringify([999_999, 999_999, 999_999]));
    expect(createRateLimiter(store, 'k', limit).tryAcquire(10)).toBe(true);
  });
});
