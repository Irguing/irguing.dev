// Usage: npm run build && npm run start (in another terminal), then:
// node scripts/lighthouse-local.mjs http://localhost:3000/es http://localhost:3000/en/work/ctj
// Lighthouse launches Playwright's full Chromium itself. Attaching it to a browser started by
// chromium.launch() hangs on Windows (that launches the headless shell), and `lhci autorun`
// fails there with EPERM when it deletes its temp folder.
import { chromium } from '@playwright/test'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const urls = process.argv.slice(2)
const dir = mkdtempSync(join(tmpdir(), 'lh-'))
let failed = false
try {
  for (const [i, url] of urls.entries()) {
    const report = join(dir, `${i}.json`)
    execFileSync(
      'npx',
      ['-y', 'lighthouse', url, '--chrome-flags=--headless=new', '--output=json', `--output-path=${report}`, '--quiet'],
      { stdio: 'inherit', env: { ...process.env, CHROME_PATH: chromium.executablePath() }, shell: process.platform === 'win32' },
    )
    const scores = Object.fromEntries(
      Object.entries(JSON.parse(readFileSync(report, 'utf8')).categories).map(([k, v]) => [k, Math.round(v.score * 100)]),
    )
    console.log(url, scores)
    if (Object.values(scores).some((s) => s < 95)) failed = true
  }
} finally {
  rmSync(dir, { recursive: true, force: true })
}
process.exit(failed ? 1 : 0)
