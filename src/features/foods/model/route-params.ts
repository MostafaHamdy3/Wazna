import { z } from 'zod';

import { MEAL_TIMES } from '@/domain/nutrition';
import { isDateKey } from '@/shared/lib/date';

/** `seed:koshary`, `custom:<uuid>`, `usda:<fdcId>`, `off:<barcode>` (§12.2). */
export const foodIdSchema = z.string().regex(/^(seed|custom|usda|off):[A-Za-z0-9._-]{1,100}$/);

/** A valid single string or nothing: invalid values are dropped, never a crash (§9.2). */
const optional = <T extends z.ZodType>(schema: T) => schema.optional().catch(undefined);

/** Where an added food goes: T1 passes `mealTime` + `date` through T2 to S1. */
export const logTargetSchema = z.object({
  mealTime: optional(z.enum(MEAL_TIMES)),
  date: optional(z.string().refine(isDateKey)),
});

export type LogTarget = z.infer<typeof logTargetSchema>;

/** Route params arrive as string | string[]; anything malformed becomes undefined. */
export const parseLogTarget = (params: Record<string, unknown>): LogTarget =>
  logTargetSchema.parse({ mealTime: params.mealTime, date: params.date });

export const parseFoodId = (value: unknown): string | null => {
  const result = foodIdSchema.safeParse(value);
  return result.success ? result.data : null;
};
