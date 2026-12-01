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
  it('have the AI page in every locale', () => {
    for (const lang of locales) expect(existsSync(`src/content/${lang}/ai.mdx`)).toBe(true)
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
