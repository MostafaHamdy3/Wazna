import { z } from 'zod';

/** Entry ids are `randomUUID()` values (§12.2). */
const entryIdSchema = z.uuid();

/** `[entryId]` route param → a valid id, or null (never a crash, §9.2). */
export const parseEntryId = (value: unknown): string | null => {
  const result = entryIdSchema.safeParse(value);
  return result.success ? result.data : null;
};

/** S4 for one entry. */
export const editEntryHref = (entryId: string) =>
  ({ pathname: '/log/[entryId]', params: { entryId } }) as const;
