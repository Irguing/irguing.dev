// Captures the public home page of each case study at 1440x900.
// Usage: node scripts/capture-screenshots.mjs
import { chromium } from '@playwright/test'

// [slug, url, cookie banner button to dismiss (optional)]
const targets = [
  ['ctj', 'https://app.comprotusjuegos.com', 'Rechazar'],
  ['clinica-barragan', 'https://clinicabarragan.es'],
  ['island-surf-bali', 'https://islandsurfbali.com'],
]

const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
  for (const [slug, url, dismiss] of targets) {
    await page.goto(url, { waitUntil: 'load', timeout: 60_000 })
    if (dismiss) {
      const button = page.getByRole('button', { name: dismiss, exact: true })
      await button.click({ timeout: 10_000 })
      await button.waitFor({ state: 'hidden' })
    }
    await page.waitForTimeout(2500)
    await page.screenshot({ path: `public/images/work/${slug}.png` })
    console.log(`captured ${slug}`)
  }
} finally {
  await browser.close()
}
