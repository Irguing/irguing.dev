import { describe, it, expect } from 'vitest'
import sitemap from '@/app/sitemap'
import { SITE_URL } from '@/seo/metadata'

describe('sitemap', () => {
  const entries = sitemap()
  it('lists every page in both locales', () => {
    // home, 3 cases, ai, experience, cv = 7 pages x 2 locales
    expect(entries).toHaveLength(14)
    expect(entries.map((e) => e.url)).toContain(`${SITE_URL}/en/work/island-surf-bali`)
  })
  it('declares the alternate language of each entry', () => {
    const entry = entries.find((e) => e.url === `${SITE_URL}/es/ai`)
    expect(entry?.alternates?.languages).toEqual({ es: `${SITE_URL}/es/ai`, en: `${SITE_URL}/en/ai` })
  })
})
