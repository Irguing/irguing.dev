import { describe, it, expect } from 'vitest'
import { pageMetadata, SITE_URL } from '@/seo/metadata'

describe('pageMetadata', () => {
  const meta = pageMetadata({ lang: 'en', path: '/ai', title: 'T', description: 'D' })
  it('sets the canonical URL for the page and locale', () => {
    expect(meta.alternates?.canonical).toBe(`${SITE_URL}/en/ai`)
  })
  it('lists every locale plus x-default', () => {
    expect(meta.alternates?.languages).toEqual({
      es: `${SITE_URL}/es/ai`,
      en: `${SITE_URL}/en/ai`,
      'x-default': `${SITE_URL}/es/ai`,
    })
  })
  it('sets the Open Graph locale', () => {
    expect(meta.openGraph).toMatchObject({ locale: 'en_US', url: `${SITE_URL}/en/ai` })
  })
})
