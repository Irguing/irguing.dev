import { describe, it, expect } from 'vitest'
import { resolveTheme } from '@/theme/resolve'
import { themeScript } from '@/theme/script'

function runScript(stored: string | null, prefersLight: boolean): string | undefined {
  localStorage.clear()
  if (stored !== null) localStorage.setItem('theme', stored)
  window.matchMedia = ((query: string) => ({
    matches: query.includes('light') && prefersLight,
    media: query,
    addEventListener() {},
    removeEventListener() {},
  })) as unknown as typeof window.matchMedia
  delete document.documentElement.dataset.theme
  new Function(themeScript)()
  return document.documentElement.dataset.theme
}

describe('theme', () => {
  it.each([
    [null, false, 'dark'],
    [null, true, 'light'],
    ['light', false, 'light'],
    ['dark', true, 'dark'],
    ['bogus', true, 'light'],
  ] as const)('stored=%s prefersLight=%s -> %s', (stored, prefersLight, expected) => {
    expect(resolveTheme(stored, prefersLight)).toBe(expected)
    expect(runScript(stored, prefersLight)).toBe(expected)
  })
})
