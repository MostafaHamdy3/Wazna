import { computeTargets } from '@/domain/nutrition';

import { writeBackup } from '../data/write-backup';
import { writeCsv } from '../data/write-csv';
import { EXPORT_PAGE_SIZE } from '../model/export-options';
import { parseBackup } from '../model/parse-backup';
import { validBackup } from '../test-utils/backup-fixtures';
import { createFakeBackupRepository, createMemoryFile } from '../test-utils/fake-backup.repository';

describe('JSON backup writer', () => {
  it('round-trips: what export writes, restore reads back unchanged', async () => {
    const data = validBackup();
    const { repository } = createFakeBackupRepository(data);
    const { file, text } = createMemoryFile();
    const onRows = jest.fn();

    await writeBackup({ repository, file, profile: data.profile, onRows });

    const json = JSON.parse(text());
    expect(json.exportVersion).toBe(1);
    expect(json.targets).toEqual(computeTargets(data.profile));

    const parsed = parseBackup(text());
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    const { exportedAt: _ignored, ...restored } = parsed.data;
    const { exportedAt: _original, ...expected } = data;
    expect(restored).toEqual(expected);
    // One call per non-empty history page: logs, weights, water.
    expect(onRows.mock.calls.map(([n]) => n)).toEqual([1, 1, 3]);
  });

  it('writes empty arrays when nothing is logged', async () => {
    const data = { ...validBackup(), foodLogs: [], weights: [], water: [], customFoods: [] };
    const { file, text } = createMemoryFile();
    await writeBackup({
      repository: createFakeBackupRepository(data).repository,
      file,
      profile: data.profile,
      onRows: jest.fn(),
    });
    const parsed = parseBackup(text());
    expect(parsed.ok && parsed.data.foodLogs).toEqual([]);
  });

  it('reads long histories page by page and keeps every row', async () => {
    const data = validBackup();
    const template = data.foodLogs[0]!;
    data.foodLogs = Array.from({ length: EXPORT_PAGE_SIZE * 2 + 1 }, (_, i) => ({
      ...template,
      id: `log-${i}`,
    }));
    const { repository } = createFakeBackupRepository(data);
    const read = jest.spyOn(repository, 'foodLogs');
    const { file, text } = createMemoryFile();

    await writeBackup({ repository, file, profile: data.profile, onRows: jest.fn() });

    expect(read).toHaveBeenCalledTimes(3);
    const parsed = parseBackup(text());
    expect(parsed.ok && parsed.data.foodLogs).toHaveLength(EXPORT_PAGE_SIZE * 2 + 1);
  });
});

describe('CSV writer', () => {
  it('writes the BOM, the header and one line per row', async () => {
    const { repository } = createFakeBackupRepository(validBackup());
    const { file, text } = createMemoryFile();
    await writeCsv('foodLogs', { repository, file, language: 'ar', onRows: jest.fn() });
    expect(text()).toBe(
      '﻿date,meal_time,food_name,grams,kcal,protein,carbs,fat\r\n' +
        '2026-12-01,lunch,كشري,350,560,17.5,98,12\r\n',
    );
  });

  it('writes water as one total per day', async () => {
    const { repository } = createFakeBackupRepository(validBackup());
    const { file, text } = createMemoryFile();
    await writeCsv('water', { repository, file, language: 'en', onRows: jest.fn() });
    expect(text()).toBe('﻿date,total_ml\r\n2026-12-01,500\r\n2026-12-02,300\r\n');
  });
});
