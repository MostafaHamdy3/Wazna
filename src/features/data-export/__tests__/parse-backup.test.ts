import { parseBackup } from '../model/parse-backup';
import { summarizeBackup } from '../model/summarize-backup';
import { validBackup } from '../test-utils/backup-fixtures';

const parse = (value: unknown) => parseBackup(JSON.stringify(value));

describe('parseBackup (restore validation, §9.2)', () => {
  it('accepts a valid backup and ignores extra fields such as targets', () => {
    const result = parse({ ...validBackup(), targets: { calories: 2710 } });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.foodLogs).toHaveLength(1);
      expect(result.data).not.toHaveProperty('targets');
    }
  });

  it('rejects text that is not JSON', () => {
    expect(parseBackup('not json {')).toEqual({ ok: false, error: 'invalid' });
  });

  it('rejects JSON that is not a backup', () => {
    expect(parse({ hello: 'world' })).toEqual({ ok: false, error: 'invalid' });
    expect(parse([1, 2, 3])).toEqual({ ok: false, error: 'invalid' });
  });

  it('tells a newer backup apart from a broken one', () => {
    expect(parse({ ...validBackup(), exportVersion: 2 })).toEqual({
      ok: false,
      error: 'newer_version',
    });
  });

  it('rejects the whole file when one value is out of range', () => {
    const backup = validBackup();
    backup.weights[0]!.weightKg = 900;
    expect(parse(backup)).toEqual({ ok: false, error: 'invalid' });

    const badDate = validBackup();
    badDate.foodLogs[0]!.date = '2026-13-45';
    expect(parse(badDate)).toEqual({ ok: false, error: 'invalid' });

    const badProfile = { ...validBackup(), profile: { ...validBackup().profile, age: 3 } };
    expect(parse(badProfile)).toEqual({ ok: false, error: 'invalid' });
  });

  it('never lets an own food overwrite a built-in one', () => {
    const backup = validBackup();
    backup.customFoods[0]!.id = 'seed:koshary';
    expect(parse(backup)).toEqual({ ok: false, error: 'invalid' });

    const mismatched = validBackup();
    mismatched.onlineFoods[0]!.id = 'off:2345'; // source is usda
    expect(parse(mismatched)).toEqual({ ok: false, error: 'invalid' });
  });

  it('strips control characters from names and treats blank names as missing', () => {
    const backup = validBackup();
    backup.foodLogs[0]!.nameAr = '  كشري\u0007 ';
    backup.foodLogs[0]!.nameEn = '   ';
    const result = parse(backup);
    expect(result.ok && result.data.foodLogs[0]).toMatchObject({ nameAr: 'كشري', nameEn: null });
  });

  it('rejects names longer than 120 characters', () => {
    const backup = validBackup();
    backup.foodLogs[0]!.nameEn = 'x'.repeat(121);
    expect(parse(backup)).toEqual({ ok: false, error: 'invalid' });
  });

  it('summarizes the file for the confirm step', () => {
    expect(summarizeBackup(validBackup())).toMatchObject({
      foodLogs: 1,
      weights: 1,
      waterDays: 2,
      foods: 2,
    });
  });
});
