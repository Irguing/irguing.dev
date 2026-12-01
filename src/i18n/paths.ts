import { isLocale, type Locale } from './config'

/** Same page in another locale; unknown paths fall back to that locale's home. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const segments = pathname.split('/').filter(Boolean)
  if (segments.length === 0 || !isLocale(segments[0])) return `/${target}`
  segments[0] = target
  return `/${segments.join('/')}`
}
