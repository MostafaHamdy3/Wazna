/**
 * The only logging entry point (§9.6). No-ops in production builds.
 * Never pass profile data, weights, food logs, keys or full API responses.
 */
type LogArgs = readonly unknown[];

const enabled = __DEV__;

export const logger = {
  debug: (...args: LogArgs) => {
    // eslint-disable-next-line no-console -- logger is the single allowed console sink in dev
    if (enabled) console.log('[debug]', ...args);
  },
  info: (...args: LogArgs) => {
    // eslint-disable-next-line no-console -- logger is the single allowed console sink in dev
    if (enabled) console.info('[info]', ...args);
  },
  warn: (...args: LogArgs) => {
    if (enabled) console.warn('[warn]', ...args);
  },
  error: (...args: LogArgs) => {
    if (enabled) console.error('[error]', ...args);
  },
};
