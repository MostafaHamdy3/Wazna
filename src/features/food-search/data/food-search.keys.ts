/** React Query keys for online search (§7.2). */
export const onlineSearchKeys = {
  all: ['online-search'] as const,
  search: (normalizedQuery: string) => ['online-search', 'search', normalizedQuery] as const,
  food: (id: string) => ['online-search', 'food', id] as const,
};
