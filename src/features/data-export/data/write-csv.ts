import type { Language } from '@/shared/i18n';

import { CSV_BOM, csvLine, type CsvValue } from '../model/csv';
import { CSV_FILES, foodLogCsvRow, waterCsvRow, weightCsvRow } from '../model/csv-files';
import type { CsvPart } from '../model/export-options';
import type { BackupRepository } from './backup.repository';
import type { ExportFile } from './export-file';
import { forEachPage } from './for-each-page';

interface WriteCsvOptions {
  repository: BackupRepository;
  file: ExportFile;
  language: Language;
  /** Called after each page with the number of rows written. */
  onRows: (count: number) => void;
}

const writeRows = <T>(
  read: (page: { offset: number; limit: number }) => Promise<T[]>,
  toRow: (item: T) => CsvValue[],
  { file, onRows }: WriteCsvOptions,
) =>
  forEachPage(read, async (items) => {
    await file.append(items.map((item) => csvLine(toRow(item))).join(''));
    onRows(items.length);
  });

/** Writes one CSV (§20.5): BOM, header, then the rows oldest first. */
export const writeCsv = async (part: CsvPart, options: WriteCsvOptions): Promise<void> => {
  const { repository, file, language } = options;
  await file.append(CSV_BOM + csvLine(CSV_FILES[part].header));

  switch (part) {
    case 'foodLogs':
      return writeRows(repository.foodLogs, (log) => foodLogCsvRow(log, language), options);
    case 'weight':
      return writeRows(repository.weights, weightCsvRow, options);
    case 'water':
      return writeRows(repository.waterByDay, waterCsvRow, options);
  }
};
