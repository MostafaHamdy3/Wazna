import { z } from 'zod';

/** The slice of MMKV the limiter needs (easy to fake in tests). */
export interface KeyValueStore {
  getString: (key: string) => string | undefined;
  set: (key: string, value: string) => void;
}

export interface RateLimiter {
  /** Records one request and returns true, or returns false when the window is full. */
  tryAcquire: (now?: number) => boolean;
  /** When the next request is allowed (≤ now when allowed already). */
  nextAvailableAt: (now?: number) => number;
}

export interface RateLimit {
  limit: number;
  windowMs: number;
}

const timestampsSchema = z.array(z.number().finite());

/**
 * Sliding-window limiter, persisted so it survives restarts (§13.5). Stores at most `limit`
 * timestamps, so the stored value stays tiny.
 */
export const createRateLimiter = (
  store: KeyValueStore,
  key: string,
  { limit, windowMs }: RateLimit,
): RateLimiter => {
  const recent = (now: number): number[] => {
    let parsed: unknown = [];
    try {
      parsed = JSON.parse(store.getString(key) ?? '[]');
    } catch {
      // Corrupt value: start over.
    }
    const result = timestampsSchema.safeParse(parsed);
    // A timestamp from the future (clock moved back) is dropped too.
    return (result.success ? result.data : []).filter((t) => t > now - windowMs && t <= now);
  };

  return {
    tryAcquire: (now = Date.now()) => {
      const stamps = recent(now);
      if (stamps.length >= limit) return false;
      store.set(key, JSON.stringify([...stamps, now].slice(-limit)));
      return true;
    },
    nextAvailableAt: (now = Date.now()) => {
      const stamps = recent(now).sort((a, b) => a - b);
      if (stamps.length < limit) return now;
      return (stamps[stamps.length - limit] ?? now) + windowMs;
    },
  };
};
