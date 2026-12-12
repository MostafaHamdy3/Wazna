import { parseSettingsSheet } from '../model/settings-sheet';

describe('parseSettingsSheet', () => {
  it.each(['language', 'theme', 'glass'])('accepts %s', (sheet) => {
    expect(parseSettingsSheet(sheet)).toBe(sheet);
  });

  it.each([
    ['unknown sheet', 'delete'],
    ['array param', ['theme']],
    ['missing', undefined],
    ['injection-ish', "theme' OR 1=1"],
  ])('rejects %s', (_label, value) => {
    expect(parseSettingsSheet(value)).toBeNull();
  });
});
