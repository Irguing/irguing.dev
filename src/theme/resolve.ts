export type Theme = 'dark' | 'light'

/** Saved choice wins, then the system preference, then dark. */
export function resolveTheme(stored: string | null, prefersLight: boolean): Theme {
  if (stored === 'dark' || stored === 'light') return stored
  return prefersLight ? 'light' : 'dark'
}
