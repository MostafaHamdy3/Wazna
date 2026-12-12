import ar from '../locales/ar.json';
import en from '../locales/en.json';

const keyPaths = (obj: object, prefix = ''): string[] =>
  Object.entries(obj).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return value !== null && typeof value === 'object' ? [path, ...keyPaths(value, path)] : [path];
  });

describe('locales', () => {
  it('ar.json and en.json have the same key tree', () => {
    expect(keyPaths(en).sort()).toEqual(keyPaths(ar).sort());
  });

  it('has all required namespaces (§17)', () => {
    const namespaces = [
      'common',
      'units',
      'onboarding',
      'today',
      'foods',
      'food',
      'search',
      'progress',
      'reports',
      'profile',
      'settings',
      'errors',
      'categories',
      'mealTimes',
      'activity',
      'goals',
      'bmi',
    ];
    expect(Object.keys(ar).sort()).toEqual([...namespaces].sort());
  });
});
