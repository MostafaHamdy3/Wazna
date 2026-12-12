/** The escape character to pair with every LIKE built from user input: `LIKE ? ESCAPE '\'`. */
export const LIKE_ESCAPE = '\\';

/** Escapes `%`, `_` and `\` so user text matches literally inside a LIKE pattern (§9.3). */
export const escapeLike = (text: string): string => text.replace(/[\\%_]/g, (c) => `\\${c}`);
