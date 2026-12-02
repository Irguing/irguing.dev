import { describe, it, expect } from 'vitest'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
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

describe('technology icons', () => {
  const sources = readFileSync('public/tech/SOURCES.md', 'utf8')

  it('has an SVG for every technology, listed in SOURCES.md', () => {
    for (const t of allTechnologies) {
      expect(existsSync(`public/tech/${t.icon}.svg`), `${t.icon}.svg`).toBe(true)
      expect(sources, `${t.icon}.svg in SOURCES.md`).toContain(`| ${t.icon}.svg |`)
    }
  })

  it('has no SVG that no technology uses', () => {
    const used = new Set(allTechnologies.map((t) => `${t.icon}.svg`))
    for (const file of readdirSync('public/tech').filter((f) => f.endsWith('.svg'))) expect(used, file).toContain(file)
  })
})
