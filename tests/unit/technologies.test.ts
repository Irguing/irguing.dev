import { describe, it, expect } from 'vitest'
import { featured, groups, allTechnologies } from '@/content/technologies'
import { es } from '@/i18n/dictionaries/es'
import { en } from '@/i18n/dictionaries/en'

describe('technologies data', () => {
  it('has the 16 approved technologies on the wall, in order', () => {
    expect(featured.map((t) => t.name)).toEqual([
      'React', 'Next.js', 'TypeScript', 'Node.js', 'PHP', 'PostgreSQL', 'Prisma', 'MySQL',
      'Vercel', 'Docker', 'GitHub', 'Vitest', 'Claude', 'WordPress', 'WooCommerce', 'WhatsApp API',
    ])
  })

  it('has 57 technologies with no repeated name or icon', () => {
    expect(allTechnologies).toHaveLength(57)
    expect(new Set(allTechnologies.map((t) => t.name)).size).toBe(57)
    expect(new Set(allTechnologies.map((t) => t.icon)).size).toBe(57)
  })

  it('marks only Azure as in progress', () => {
    expect(allTechnologies.filter((t) => t.learning).map((t) => t.name)).toEqual(['Azure'])
  })

  it('labels every group in both languages, and nothing else', () => {
    const ids = groups.map((g) => g.id).sort()
    expect(Object.keys(es.home.techGroups).sort()).toEqual(ids)
    expect(Object.keys(en.home.techGroups).sort()).toEqual(ids)
  })
})
