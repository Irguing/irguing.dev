// @vitest-environment node
import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { locales } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'

// The home accordion repeats the steps of /ai; this keeps both pages saying the same thing.
describe('AI steps on the home page', () => {
  for (const lang of locales) {
    it(`${lang}: each step detail is the exact text of its step in ai.mdx`, () => {
      const mdx = readFileSync(`src/content/${lang}/ai.mdx`, 'utf8')
      const steps = getDictionary(lang).home.aiSteps
      expect(steps).toHaveLength(6)
      for (const step of steps) expect(mdx).toContain(`**${step.name}.** ${step.detail}`)
    })
  }
})
