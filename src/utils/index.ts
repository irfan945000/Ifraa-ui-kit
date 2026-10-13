export type ClassValue = string | number | boolean | undefined | null | { [key: string]: boolean | undefined | null };

/**
 * Combines class names conditionally into a clean string.
 */
export function cx(...inputs: ClassValue[]): string {
  const classes: string[] = [];

  for (const input of inputs) {
    if (!input) continue;

    if (typeof input === 'string' || typeof input === 'number') {
      classes.push(String(input));
    } else if (typeof input === 'object') {
      for (const key in input) {
        if (Object.prototype.hasOwnProperty.call(input, key) && input[key]) {
          classes.push(key);
        }
      }
    }
  }

  return classes.join(' ');
}

/**
 * Generates unique IDs for components
 */
export function generateId(prefix = 'ifra'): string {
  return `${prefix}-${Math.random().toString(36).substring(2, 9)}`;
}
