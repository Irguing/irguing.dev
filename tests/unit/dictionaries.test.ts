import { describe, it, expect } from 'vitest'
import { es } from '@/i18n/dictionaries/es'
import { en } from '@/i18n/dictionaries/en'
import { getDictionary } from '@/i18n/get-dictionary'

function leaves(obj: unknown, prefix = ''): Record<string, unknown> {
  if (typeof obj !== 'object' || obj === null) return { [prefix]: obj }
  return Object.entries(obj).reduce<Record<string, unknown>>(
    (acc, [k, v]) => ({ ...acc, ...leaves(v, prefix ? `${prefix}.${k}` : k) }),
    {},
  )
}

describe('dictionaries', () => {
  it('have the same keys', () => {
    expect(Object.keys(leaves(en)).sort()).toEqual(Object.keys(leaves(es)).sort())
  })
  it('have no empty strings', () => {
    for (const dict of [es, en]) {
      for (const [key, value] of Object.entries(leaves(dict))) {
        expect(typeof value === 'string' && value.trim().length > 0, key).toBe(true)
      }
    }
  })
  it('getDictionary returns the locale dictionary', () => {
    expect(getDictionary('es')).toBe(es)
    expect(getDictionary('en')).toBe(en)
  })
})
