// Control characters (C0 + DEL) are never stored from user input or imported files (§9.2).
const CONTROL_CHARS = /[\u0000-\u001f\u007f]/g;

/** Strips control characters and trims. Apply to any untrusted text before storing it. */
export const cleanText = (text: string): string => text.replace(CONTROL_CHARS, '').trim();
