import type { MetadataRoute } from 'next'
import { locales } from '@/i18n/config'
import { cases } from '@/content/cases'
import { SITE_URL } from '@/seo/metadata'

const paths = ['', ...cases.map((c) => `/work/${c.slug}`), '/ai', '/experience', '/cv']

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: `${SITE_URL}/${lang}${path}`,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${SITE_URL}/${l}${path}`])) },
    })),
  )
}
