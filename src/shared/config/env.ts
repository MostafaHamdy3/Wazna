import { z } from 'zod';

import { logger } from '@/shared/lib/logger';

/**
 * Public, bundled config (§9.5). EXPO_PUBLIC_* values ship inside the app — no secrets here.
 * Expo only inlines `process.env.EXPO_PUBLIC_*` when accessed statically, so each one is
 * read explicitly below (no dynamic access, no spreading process.env).
 */
const httpsUrl = z
  .url()
  .refine((value) => value.startsWith('https://'), { message: 'must be an https:// URL' });

const envSchema = z.object({
  usdaApiKey: z.string().trim().min(1),
  offUserAgent: z
    .string()
    .trim()
    .regex(/^[\w.-]+\/[\w.-]+ \(.+\)$/, { message: 'expected "AppName/1.0 (contact)"' }),
  privacyPolicyUrl: httpsUrl,
});

export type Env = z.infer<typeof envSchema>;

/** In production an invalid value becomes null and the feature that needs it degrades. */
export type RuntimeEnv = { [K in keyof Env]: Env[K] | null };

const readRaw = () => ({
  usdaApiKey: process.env.EXPO_PUBLIC_USDA_API_KEY,
  offUserAgent: process.env.EXPO_PUBLIC_OFF_USER_AGENT,
  privacyPolicyUrl: process.env.EXPO_PUBLIC_PRIVACY_POLICY_URL,
});

export const parseEnv = (
  raw: Record<keyof Env, string | undefined>,
  isDev: boolean,
): RuntimeEnv => {
  const result = envSchema.safeParse(raw);
  if (result.success) return result.data;

  const problems = result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`);
  if (isDev) {
    // Fail fast in development (§9.5). Copy .env.example to .env and fill it in.
    throw new Error(`Invalid environment variables:\n${problems.join('\n')}`);
  }
  logger.error('Invalid environment variables', problems);

  const fieldOk = <K extends keyof Env>(key: K): Env[K] | null => {
    const parsed = envSchema.shape[key].safeParse(raw[key]);
    return parsed.success ? (parsed.data as Env[K]) : null;
  };
  return {
    usdaApiKey: fieldOk('usdaApiKey'),
    offUserAgent: fieldOk('offUserAgent'),
    privacyPolicyUrl: fieldOk('privacyPolicyUrl'),
  };
};

let cached: RuntimeEnv | null = null;

/** Parsed once, on first use (nothing reads env during startup). */
export const getEnv = (): RuntimeEnv => {
  cached ??= parseEnv(readRaw(), __DEV__);
  return cached;
};
