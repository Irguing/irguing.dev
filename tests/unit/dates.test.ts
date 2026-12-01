import { describe, it, expect } from 'vitest'
import { jobSpan } from '@/data/dates'
import { experience, experienceStats } from '@/data/experience'

const NOW = new Date(2026, 11, 1) // 1 Dec 2026

describe('jobSpan', () => {
  it('reads Spanish and English months', () => {
    expect(jobSpan('jul 2023 - nov 2026', NOW)).toEqual({ start: 2023 + 6 / 12, end: 2026 + 11 / 12 })
    expect(jobSpan('Jul 2023 - Nov 2026', NOW)).toEqual({ start: 2023 + 6 / 12, end: 2026 + 11 / 12 })
    expect(jobSpan('ago 2026 - sep 2026', NOW)).toEqual(jobSpan('Aug 2026 - Sep 2026', NOW))
  })
  it('reads bare years as whole years', () => {
    expect(jobSpan('2016', NOW)).toEqual({ start: 2016, end: 2017 })
    expect(jobSpan('2021 - ago 2026', NOW)).toEqual({ start: 2021, end: 2026 + 8 / 12 })
  })
  it('ends an ongoing job at the end of the current month', () => {
    expect(jobSpan('sep 2026 - actualidad', NOW)).toEqual({ start: 2026 + 8 / 12, end: 2027 })
    expect(jobSpan('Sep 2026 - Present', NOW)).toEqual({ start: 2026 + 8 / 12, end: 2027 })
  })
  it('refuses a date it cannot read', () => {
    expect(() => jobSpan('soon', NOW)).toThrow(/soon/)
  })
  it('reads every date in the experience data', () => {
    for (const entry of [...experience.es, ...experience.en]) {
      const { start, end } = jobSpan(entry.dates, NOW)
      expect(end, entry.dates).toBeGreaterThan(start)
    }
  })
})

describe('experienceStats', () => {
  it('counts from the data, the same in both languages', () => {
    expect(experienceStats(experience.es)).toEqual({ since: 2013, roles: 12, remote: 7 })
    expect(experienceStats(experience.en)).toEqual({ since: 2013, roles: 12, remote: 7 })
  })
})
