import { err, ok, type Result } from '@/shared/lib/result';

import type { SearchError } from '../model/online-food';

/** Network timeout for every provider call (§9.4). */
export const REQUEST_TIMEOUT_MS = 10_000;

export type HttpResult = Result<unknown, SearchError> | { ok: false; error: 'not_found' };

/**
 * `fetch` + JSON with a 10 s timeout, the caller's abort signal, and failures mapped to
 * SearchError values (never thrown). A fetch that throws before any response means no network.
 */
export const requestJson = async (
  url: string,
  init: RequestInit,
  signal: AbortSignal,
  fetchFn: typeof fetch = fetch,
): Promise<HttpResult> => {
  if (!url.startsWith('https://')) return err('unknown');
  const controller = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, REQUEST_TIMEOUT_MS);
  const forwardAbort = () => controller.abort();
  if (signal.aborted) controller.abort();
  signal.addEventListener('abort', forwardAbort);

  try {
    const response = await fetchFn(url, { ...init, signal: controller.signal });
    if (response.status === 404) return { ok: false, error: 'not_found' };
    if (response.status === 429) return err('rate_limited');
    if (!response.ok) return err(response.status >= 500 ? 'unknown' : 'bad_response');
    try {
      return ok(await response.json());
    } catch {
      return err('bad_response');
    }
  } catch {
    if (timedOut) return err('timeout');
    if (controller.signal.aborted) return err('unknown'); // cancelled by the caller
    return err('offline');
  } finally {
    clearTimeout(timer);
    signal.removeEventListener('abort', forwardAbort);
  }
};
