// @vitest-environment node
import { describe, it, expect } from 'vitest'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'

const PHONE = /692\D{0,3}949\D{0,3}691/
const SECRET = /sk_(live|test)_[A-Za-z0-9]{8,}|whsec_[A-Za-z0-9]{8,}|postgres(ql)?:\/\/[^\s"']+@/
const TEXT = new Set(['.ts', '.tsx', '.mdx', '.json', '.css', '.md', '.txt', '.svg', '.xml', '.html'])

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? walk(path) : [path]
  })
}

async function pdfText(path: string): Promise<string> {
  const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs')
  const doc = await getDocument({ data: new Uint8Array(readFileSync(path)), useSystemFonts: true }).promise
  const pages = await Promise.all(
    Array.from({ length: doc.numPages }, async (_, i) => {
      const content = await (await doc.getPage(i + 1)).getTextContent()
      return content.items.map((item) => ('str' in item ? item.str : '')).join(' ')
    }),
  )
  return pages.join('\n')
}

const files = [...walk('src'), ...walk('public')]

describe('no leaks in published files', () => {
  it('text files contain no phone number or secret', () => {
    for (const file of files.filter((f) => TEXT.has(extname(f)))) {
      const text = readFileSync(file, 'utf8')
      expect(PHONE.test(text), file).toBe(false)
      expect(SECRET.test(text), file).toBe(false)
    }
  })

  it('CV PDFs are readable and contain no phone number', async () => {
    const pdfs = files.filter((f) => extname(f) === '.pdf')
    expect(pdfs).toHaveLength(2)
    for (const pdf of pdfs) {
      const text = await pdfText(pdf)
      // Proves the text extraction works; without it the phone check could pass on an unreadable PDF.
      expect(text, pdf).toContain('linkedin.com/in/irguing')
      expect(PHONE.test(text), pdf).toBe(false)
    }
  }, 30_000)
})
