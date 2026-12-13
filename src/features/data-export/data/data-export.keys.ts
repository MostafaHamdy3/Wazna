/** React Query keys for export/restore. Counts refetch every time the sheet opens. */
export const dataExportKeys = {
  all: ['data-export'] as const,
  counts: ['data-export', 'counts'] as const,
};
