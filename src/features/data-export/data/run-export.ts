import type { Profile } from '@/domain/nutrition';
import type { Language } from '@/shared/i18n';
import { todayKey } from '@/shared/lib/date';

import { backupFileName } from '../model/backup-file-name';
import { CSV_FILES } from '../model/csv-files';
import type { CsvPart, ExportCounts, ExportFormat } from '../model/export-options';
import type { BackupRepository } from './backup.repository';
import { createExportFile, isSharingAvailable, type ExportFile } from './export-file';
import { writeBackup } from './write-backup';
import { writeCsv } from './write-csv';

export interface ExportRequest {
  format: ExportFormat;
  /** CSV only: the files to make. */
  parts: readonly CsvPart[];
  counts: ExportCounts;
  repository: BackupRepository;
  profile: Profile;
  language: Language;
  shareTitle: string;
  /** 0 → 1 while the files are written. */
  onProgress: (fraction: number) => void;
}

export type ExportOutcome = 'shared' | 'share_unavailable';

interface ExportJob {
  name: string;
  kind: 'csv' | 'json';
  rows: number;
  write: (file: ExportFile, onRows: (count: number) => void) => Promise<void>;
}

const jobsFor = (request: ExportRequest): ExportJob[] => {
  const { format, parts, counts, repository, profile, language } = request;
  if (format === 'json') {
    return [
      {
        name: backupFileName(todayKey()),
        kind: 'json',
        rows: counts.foodLogs + counts.weight + counts.waterEntries,
        write: (file, onRows) => writeBackup({ repository, file, profile, onRows }),
      },
    ];
  }
  return parts.map((part) => ({
    name: CSV_FILES[part].fileName,
    kind: 'csv',
    rows: counts[part],
    write: (file, onRows) => writeCsv(part, { repository, file, language, onRows }),
  }));
};

/**
 * S9 export (§20.5, §9.12): writes every file into the app cache in pages, then opens the share
 * sheet for each one in turn. The files are deleted afterwards, also when anything fails.
 * Throws on a write failure.
 */
export const runExport = async (request: ExportRequest): Promise<ExportOutcome> => {
  if (!(await isSharingAvailable())) return 'share_unavailable';

  const jobs = jobsFor(request);
  const total = jobs.reduce((sum, job) => sum + job.rows, 0);
  let written = 0;
  const onRows = (count: number) => {
    written += count;
    request.onProgress(total > 0 ? Math.min(written / total, 1) : 1);
  };

  const files: ExportFile[] = [];
  try {
    for (const job of jobs) {
      const file = createExportFile(job.name, job.kind);
      files.push(file);
      await job.write(file, onRows);
      file.finish();
    }
    request.onProgress(1);
    for (const file of files) await file.share(request.shareTitle);
    return 'shared';
  } finally {
    for (const file of files) file.remove();
  }
};
