import type { Metadata } from 'next'
import { locales, defaultLocale, type Locale } from '@/i18n/config'

export const SITE_URL = 'https://irguing.dev'

export function pageMetadata({
  lang,
  path,
  title,
  description,
}: {
  lang: Locale
  path: string
  title: string
  description: string
}): Metadata {
  const url = `${SITE_URL}/${lang}${path}`
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((l) => [l, `${SITE_URL}/${l}${path}`]),
  )
  languages['x-default'] = `${SITE_URL}/${defaultLocale}${path}`
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Irguing Frautes',
      locale: lang === 'es' ? 'es_ES' : 'en_US',
      type: 'website',
    },
  }
}
