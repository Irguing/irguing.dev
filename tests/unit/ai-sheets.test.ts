// @vitest-environment node
import { describe, it, expect } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import { aiSheets } from '@/content/ai-sheets'

// The public example the sheets quote. Present on the author's machine, absent in CI.
const SOURCE = '../ai-dev-workflow/examples/marketplace-sync'
const withoutMarkdown = (text: string) => text.replace(/\*\*|`/g, '')

describe('AI page sheets', () => {
  it('has one sheet per step', () => {
    expect(aiSheets).toHaveLength(6)
  })
  it.skipIf(!existsSync(SOURCE))('quote their source file word for word', () => {
    for (const sheet of aiSheets) {
      const source = withoutMarkdown(readFileSync(`${SOURCE}/${sheet.file}`, 'utf8'))
      for (const line of sheet.lines) if (line.text) expect(source, `${sheet.file}: ${line.text}`).toContain(line.text)
    }
  })
})
