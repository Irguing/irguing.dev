import { describe, it, expect } from 'vitest'
import { experience, isCurrent } from '@/data/experience'
import contact from '@/data/contact.json'

const startYear = (dates: string) => Number(dates.match(/\d{4}/)?.[0])

describe('experience data', () => {
  it('has the same companies in the same order in both locales', () => {
    expect(experience.es.map((e) => e.company)).toEqual(experience.en.map((e) => e.company))
  })
  it('is newest first', () => {
    for (const list of [experience.es, experience.en]) {
      const years = list.map((e) => startYear(e.dates))
      expect(years.every((y) => Number.isFinite(y))).toBe(true)
      expect([...years].sort((a, b) => b - a)).toEqual(years)
    }
  })
  it('has every required field', () => {
    for (const entry of [...experience.es, ...experience.en]) {
      expect(entry.company && entry.role && entry.location && entry.dates).toBeTruthy()
      expect(entry.bullets.length).toBeGreaterThan(0)
    }
  })
})

describe('contact data', () => {
  it('has an email and the two profile links', () => {
    expect(contact.email).toMatch(/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/)
    expect(contact.linkedin).toBe('https://www.linkedin.com/in/irguing')
    expect(contact.github).toBe('https://github.com/Irguing')
  })
})

describe('current job', () => {
  it('is exactly one entry per locale, the first one', () => {
    for (const list of [experience.es, experience.en]) {
      expect(list.filter((e) => isCurrent(e.dates))).toHaveLength(1)
      expect(isCurrent(list[0].dates)).toBe(true)
    }
  })
})
