// @vitest-environment node
import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'

const css = readFileSync('src/styles/tokens.css', 'utf8')

function block(selector: string): Record<string, string> {
  const start = css.indexOf(selector)
  const body = css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start))
  return Object.fromEntries([...body.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})/g)].map((m) => [m[1], m[2]]))
}

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

// [text, background]: every pair the components render.
const pairs: [string, string][] = [
  ['ink', 'paper'], ['ink-2', 'paper'], ['pen', 'paper'],
  ['on-ginger', 'ginger'],
  ['ink', 'ginger-bg'], ['ink-2', 'ginger-bg'],
  ['ink', 'ice-bg'], ['ink-2', 'ice-bg'],
  ['paper', 'ink'], ['mark', 'ink'], ['ink', 'mark'],
  // AI accordion: the open panel's number, and the closed "Review" panel.
  ['ginger-on-ink', 'ink'],
  ['ink', 'review-bg'], ['ink-2', 'review-bg'],
  // AI page sheets: documents, terminals and the review diff.
  ['ink', 'sheet'], ['ink-2', 'sheet'], ['ok', 'sheet'],
  ['ink', 'diff-del'], ['ink', 'diff-add'],
  ['term-ink', 'term-bg'], ['term-dim', 'term-bg'], ['term-ok', 'term-bg'], ['term-bad', 'term-bg'],
]

describe('color tokens', () => {
  for (const theme of ['light', 'dark']) {
    const tokens = block(`[data-theme="${theme}"]`)
    it(`${theme}: defines every token used in a pair`, () => {
      for (const [fg, bg] of pairs) {
        expect(tokens[fg], fg).toMatch(/^#[0-9a-fA-F]{6}$/)
        expect(tokens[bg], bg).toMatch(/^#[0-9a-fA-F]{6}$/)
      }
    })
    for (const [fg, bg] of pairs) {
      it(`${theme}: ${fg} on ${bg} meets WCAG AA`, () => {
        expect(contrast(tokens[fg], tokens[bg])).toBeGreaterThanOrEqual(4.5)
      })
    }
  }
})
