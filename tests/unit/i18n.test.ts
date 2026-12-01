import { describe, it, expect } from 'vitest'
import { pickLocale } from '@/i18n/negotiate'
import { switchLocalePath } from '@/i18n/paths'
import { isLocale } from '@/i18n/config'

describe('pickLocale', () => {
  it.each([
    [null, 'es'],
    ['', 'es'],
    ['en-US,en;q=0.9', 'en'],
    ['es-ES,es;q=0.9,en;q=0.8', 'es'],
    ['fr-FR,fr;q=0.9,en;q=0.8', 'en'],
    ['de-DE', 'es'],
    ['en;q=0.5,es;q=0.9', 'es'],
    ['en;q=0', 'es'],
  ])('%s -> %s', (header, expected) => {
    expect(pickLocale(header)).toBe(expected)
  })
})

describe('switchLocalePath', () => {
  it.each([
    ['/es', 'en', '/en'],
    ['/es/work/ctj', 'en', '/en/work/ctj'],
    ['/en/ai', 'es', '/es/ai'],
    ['/', 'en', '/en'],
    ['/fr/x', 'es', '/es'],
  ] as const)('%s to %s -> %s', (path, target, expected) => {
    expect(switchLocalePath(path, target)).toBe(expected)
  })
})

describe('isLocale', () => {
  it('accepts only es and en', () => {
    expect(isLocale('es')).toBe(true)
    expect(isLocale('en')).toBe(true)
    expect(isLocale('fr')).toBe(false)
  })
})
