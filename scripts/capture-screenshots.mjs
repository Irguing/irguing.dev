// Captures each case study's public site at 1440x900: the top of the page, or the section given.
// Usage: node scripts/capture-screenshots.mjs [slug ...]   (no slugs = all of them)
import { chromium } from '@playwright/test'

// [slug, url, cookie banner button to dismiss (optional), section to frame (optional)]
// Clínica Barragán frames its "Medicina Estética" section: the hero photo didn't suit the portfolio.
const targets = [
  ['ctj', 'https://app.comprotusjuegos.com', 'Rechazar'],
  ['clinica-barragan', 'https://clinicabarragan.es', null, '#medicina'],
  ['island-surf-bali', 'https://islandsurfbali.com'],
]

const only = process.argv.slice(2)
const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
  for (const [slug, url, dismiss, section] of targets) {
    if (only.length && !only.includes(slug)) continue
    await page.goto(url, { waitUntil: 'load', timeout: 60_000 })
    if (dismiss) {
      const button = page.getByRole('button', { name: dismiss, exact: true })
      await button.click({ timeout: 10_000 })
      await button.waitFor({ state: 'hidden' })
    }
    if (section) {
      // Scroll down step by step first so lazy images above and inside the section load.
      for (let y = 0; y < 6000; y += 600) {
        await page.evaluate((top) => window.scrollTo(0, top), y)
        await page.waitForTimeout(150)
      }
      await page.locator(section).evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY))
    }
    await page.waitForTimeout(2500)
    // A framed section gets its own file name, so image caches keyed by URL never serve the old shot.
    const file = section ? `${slug}-${section.slice(1)}.png` : `${slug}.png`
    await page.screenshot({ path: `public/images/work/${file}` })
    console.log(`captured ${file}`)
  }
} finally {
  await browser.close()
}
