import { describe, it, expect } from 'vitest'
import { existsSync, readdirSync } from 'node:fs'
import { cases } from '@/content/cases'
import { locales } from '@/i18n/config'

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
