import { z } from 'zod';

import { MAX_ONLINE_QUERY_LENGTH } from './normalized-query';

/** S2 `?q=`: a string, cut to the max query length; anything else becomes '' (§9.2). */
const qSchema = z
  .string()
  .transform((q) => q.slice(0, MAX_ONLINE_QUERY_LENGTH))
  .catch('');

export const parseSearchParam = (value: unknown): string => qSchema.parse(value ?? '');
