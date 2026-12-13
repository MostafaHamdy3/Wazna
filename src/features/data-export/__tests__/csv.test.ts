import { CSV_BOM, csvCell, csvLine } from '../model/csv';
import { CSV_FILES, foodLogCsvRow } from '../model/csv-files';

describe('CSV writing (§20.5)', () => {
  it('escapes commas, quotes and newlines', () => {
    expect(csvCell('rice, white')).toBe('"rice, white"');
    expect(csvCell('the "big" one')).toBe('"the ""big"" one"');
    expect(csvCell('line1\nline2')).toBe('"line1\nline2"');
    expect(csvCell('كشري')).toBe('كشري');
  });

  it('writes numbers as-is and empty cells for null / non-finite', () => {
    expect(csvCell(12.5)).toBe('12.5');
    expect(csvCell(-3)).toBe('-3');
    expect(csvCell(null)).toBe('');
    expect(csvCell(Number.NaN)).toBe('');
  });

  it('neutralizes text that a spreadsheet would run as a formula', () => {
    expect(csvCell('=HYPERLINK("x")')).toBe(`"'=HYPERLINK(""x"")"`);
    expect(csvCell('+1')).toBe("'+1");
    expect(csvCell('@cmd')).toBe("'@cmd");
  });

  it('ends every line with CRLF and starts files with a UTF-8 BOM', () => {
    expect(csvLine(['a', 1, null])).toBe('a,1,\r\n');
    expect(CSV_BOM).toBe('﻿');
  });

  it('maps a food log row with the name in the UI language (fallback to the other)', () => {
    const log = {
      id: 'l1',
      foodId: 'seed:koshary',
      nameAr: 'كشري',
      nameEn: null,
      date: '2026-12-01',
      mealTime: 'lunch' as const,
      grams: 350.04,
      kcal: 559.6,
      protein: 17.54,
      carbs: 98,
      fat: 12,
      createdAt: 1,
    };
    expect(CSV_FILES.foodLogs.header).toEqual([
      'date',
      'meal_time',
      'food_name',
      'grams',
      'kcal',
      'protein',
      'carbs',
      'fat',
    ]);
    expect(foodLogCsvRow(log, 'en')).toEqual([
      '2026-12-01',
      'lunch',
      'كشري',
      350,
      560,
      17.5,
      98,
      12,
    ]);
  });
});
