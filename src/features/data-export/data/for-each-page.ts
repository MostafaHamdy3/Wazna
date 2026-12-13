import { EXPORT_PAGE_SIZE } from '../model/export-options';
import type { PageRequest } from './backup.repository';

/** Reads a history page by page and hands each page on, so only one page is in memory. */
export const forEachPage = async <T>(
  read: (page: PageRequest) => Promise<T[]>,
  onPage: (rows: T[]) => Promise<void>,
): Promise<void> => {
  for (let offset = 0; ; offset += EXPORT_PAGE_SIZE) {
    const rows = await read({ offset, limit: EXPORT_PAGE_SIZE });
    if (rows.length > 0) await onPage(rows);
    if (rows.length < EXPORT_PAGE_SIZE) return;
  }
};
