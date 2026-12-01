import { describe, it, expect } from 'vitest'
import { existsSync, readdirSync } from 'node:fs'
import { cases, nextCase } from '@/content/cases'
import { locales } from '@/i18n/config'
import { cvFile } from '@/content/cv'

describe('case studies', () => {
  it('have an MDX body per locale and nothing else', () => {
    for (const lang of locales) {
      const files = readdirSync(`src/content/${lang}/work`).sort()
      expect(files).toEqual(cases.map((c) => `${c.slug}.mdx`).sort())
    }
  })
  it('have complete copy in every locale', () => {
    for (const study of cases) {
      for (const lang of locales) {
        for (const value of Object.values(study.copy[lang])) expect(value.trim().length).toBeGreaterThan(0)
      }
    }
  })
})

describe('cv files', () => {
  it('point to the published PDFs', () => {
    for (const lang of locales) expect(existsSync(`public${cvFile(lang)}`), cvFile(lang)).toBe(true)
  })
})

describe('case order', () => {
  it('has exactly one featured case, first', () => {
    expect(cases.filter((c) => c.variant === 'featured').map((c) => c.slug)).toEqual(['ctj'])
    expect(cases[0].variant).toBe('featured')
  })
  it('loops through every case with nextCase', () => {
    expect(cases.map((c) => nextCase(c.slug).slug)).toEqual(['clinica-barragan', 'island-surf-bali', 'ctj'])
  })
})

describe('case stats', () => {
  it('have 2 or 3 tiles, the same count in every locale and nothing empty', () => {
    for (const study of cases) {
      const counts = locales.map((lang) => study.stats[lang].length)
      expect(new Set(counts).size, study.slug).toBe(1)
      expect(counts[0], study.slug).toBeGreaterThanOrEqual(2)
      expect(counts[0], study.slug).toBeLessThanOrEqual(3)
      for (const lang of locales) {
        for (const stat of study.stats[lang]) {
          expect(stat.value.trim(), `${study.slug} ${lang}`).not.toBe('')
          expect(stat.label.trim(), `${study.slug} ${lang}`).not.toBe('')
        }
      }
    }
  })
})
