import { REQUEST_TIMEOUT_MS } from '../data/http';
import { createOffProvider } from '../data/off/off.provider';
import { createUsdaProvider } from '../data/usda/usda.provider';
import { normalizeQuery } from '../model/normalized-query';
import offSearch from './fixtures/off-search.json';
import usdaSearch from './fixtures/usda-search.json';

const limiter = { tryAcquire: () => true, nextAvailableAt: () => 0 };
const jsonResponse = (body: unknown, status = 200) =>
  ({ ok: status >= 200 && status < 300, status, json: async () => body }) as Response;

const signal = () => new AbortController().signal;

describe('USDA provider', () => {
  it('POSTs only the (translated) search text to FDC', async () => {
    const fetchFn = jest.fn(async () => jsonResponse(usdaSearch));
    const usda = createUsdaProvider({ apiKey: 'K&Y', rateLimiter: limiter, fetchFn });
    const result = await usda.search(normalizeQuery('فراخ'), signal());

    expect(result.ok && result.data.length).toBe(3);
    const [url, init] = fetchFn.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('https://api.nal.usda.gov/fdc/v1/foods/search?api_key=K%26Y');
    expect(init.method).toBe('POST');
    expect(JSON.parse(String(init.body))).toEqual({
      query: 'chicken',
      dataType: ['Foundation', 'SR Legacy', 'Survey (FNDDS)'],
      pageSize: 20,
    });
  });

  it('supports only queries it can read in English', () => {
    const usda = createUsdaProvider({ apiKey: 'k', rateLimiter: limiter });
    expect(usda.supports(normalizeQuery('quinoa'))).toBe(true);
    expect(usda.supports(normalizeQuery('كشري'))).toBe(false);
  });

  it('maps failures to errors as values', async () => {
    const make = (fetchFn: typeof fetch) =>
      createUsdaProvider({ apiKey: 'k', rateLimiter: limiter, fetchFn }).search(
        normalizeQuery('x'),
        signal(),
      );
    await expect(make(jest.fn(async () => jsonResponse({}, 429)))).resolves.toEqual({
      ok: false,
      error: 'rate_limited',
    });
    await expect(
      make(
        jest.fn(async () => {
          throw new TypeError('Network request failed');
        }),
      ),
    ).resolves.toEqual({ ok: false, error: 'offline' });
    await expect(make(jest.fn(async () => jsonResponse({ nope: 1 })))).resolves.toEqual({
      ok: false,
      error: 'bad_response',
    });
    await expect(make(jest.fn(async () => jsonResponse({}, 503)))).resolves.toEqual({
      ok: false,
      error: 'unknown',
    });
  });

  it('times out after 10 s', async () => {
    jest.useFakeTimers();
    const fetchFn = jest.fn(
      (_: RequestInfo | URL, init?: RequestInit) =>
        new Promise<Response>((_, reject) => {
          init?.signal?.addEventListener('abort', () => reject(new Error('aborted')));
        }),
    );
    const pending = createUsdaProvider({ apiKey: 'k', rateLimiter: limiter, fetchFn }).search(
      normalizeQuery('x'),
      signal(),
    );
    jest.advanceTimersByTime(REQUEST_TIMEOUT_MS);
    await expect(pending).resolves.toEqual({ ok: false, error: 'timeout' });
    jest.useRealTimers();
  });

  it('getById returns null for a 404', async () => {
    const usda = createUsdaProvider({
      apiKey: 'k',
      rateLimiter: limiter,
      fetchFn: jest.fn(async () => jsonResponse({}, 404)),
    });
    await expect(usda.getById('1', signal())).resolves.toEqual({ ok: true, data: null });
  });
});

describe('Open Food Facts provider', () => {
  it('GETs the legacy full-text search with the User-Agent and an encoded query', async () => {
    const fetchFn = jest.fn(async () => jsonResponse(offSearch));
    const off = createOffProvider({ userAgent: 'Wazna/1.0 (x)', rateLimiter: limiter, fetchFn });
    const result = await off.search(normalizeQuery('جبنة & حلوم'), signal());

    expect(result.ok && result.data.length).toBe(2);
    const [url, init] = fetchFn.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toContain('https://world.openfoodfacts.org/cgi/search.pl?search_terms=');
    expect(url).toContain(encodeURIComponent('جبنة & حلوم'));
    expect(url).toContain('page_size=20');
    expect(init.headers).toMatchObject({ 'User-Agent': 'Wazna/1.0 (x)' });
  });

  it('reads one product from the v3 API', async () => {
    const product = (offSearch.products as unknown[])[0];
    const fetchFn = jest.fn(async () => jsonResponse({ product }));
    const off = createOffProvider({ userAgent: 'W/1 (x)', rateLimiter: limiter, fetchFn });
    const result = await off.getById('3560071458720', signal());
    expect(result.ok && result.data?.id).toBe('off:3560071458720');
    const [url] = fetchFn.mock.calls[0] as unknown as [string];
    expect(url).toContain('/api/v3/product/3560071458720?fields=');
  });
});
