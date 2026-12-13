import { normalizeQuery } from '../model/normalized-query';
import { searchView, showEnglishTip } from '../model/search-view';
import { offFood, searchResult, usdaFood } from '../test-utils/online-foods';

describe('searchView', () => {
  it('is idle for a short query and loading before the first result', () => {
    expect(searchView({ active: false, result: undefined, sources: [] })).toEqual({ kind: 'idle' });
    expect(searchView({ active: true, result: undefined, sources: [] })).toEqual({
      kind: 'loading',
    });
  });

  it('filters results by the selected sources without a new request', () => {
    const view = searchView({ active: true, result: searchResult(), sources: ['off'] });
    expect(view).toEqual({ kind: 'results', foods: [offFood], notice: null });
  });

  it('shows partial results with a «one source down» note', () => {
    const result = searchResult({
      foods: [usdaFood],
      failures: [{ source: 'off', error: 'timeout' }],
    });
    expect(searchView({ active: true, result, sources: [] })).toEqual({
      kind: 'results',
      foods: [usdaFood],
      notice: { kind: 'source_down' },
    });
  });

  it('shows a countdown note when a source is rate limited', () => {
    const result = searchResult({
      foods: [usdaFood],
      failures: [{ source: 'off', error: 'rate_limited' }],
      retryAt: 5000,
    });
    expect(searchView({ active: true, result, sources: [] })).toMatchObject({
      notice: { kind: 'rate_limited', retryAt: 5000 },
    });
  });

  it('is offline / rate limited / error only when no shown source answered', () => {
    const offline = searchResult({
      foods: [],
      failures: [
        { source: 'usda', error: 'offline' },
        { source: 'off', error: 'offline' },
      ],
    });
    expect(searchView({ active: true, result: offline, sources: [] })).toEqual({ kind: 'offline' });

    const limited = searchResult({
      foods: [],
      unsupported: ['usda'],
      failures: [{ source: 'off', error: 'rate_limited' }],
      retryAt: 9000,
    });
    expect(searchView({ active: true, result: limited, sources: [] })).toEqual({
      kind: 'rate_limited',
      retryAt: 9000,
    });

    const broken = searchResult({
      foods: [],
      failures: [{ source: 'off', error: 'bad_response' }],
    });
    expect(searchView({ active: true, result: broken, sources: ['off'] })).toEqual({
      kind: 'error',
    });
  });

  it('is empty when a source answered with nothing', () => {
    const result = searchResult({ foods: [], failures: [{ source: 'off', error: 'timeout' }] });
    expect(searchView({ active: true, result, sources: [] })).toEqual({
      kind: 'empty',
      notice: { kind: 'source_down' },
    });
  });
});

describe('showEnglishTip', () => {
  it('shows for Arabic queries USDA could not read or with few results', () => {
    expect(showEnglishTip(normalizeQuery('كشري'), searchResult({ unsupported: ['usda'] }))).toBe(
      true,
    );
    expect(showEnglishTip(normalizeQuery('فراخ'), searchResult())).toBe(true);
    expect(showEnglishTip(normalizeQuery('quinoa'), searchResult({ foods: [] }))).toBe(false);
    expect(showEnglishTip(normalizeQuery('فراخ'), undefined)).toBe(false);
  });
});
