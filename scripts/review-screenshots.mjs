// Captures the main routes at 390, 1280 and 2450 px (the owner's monitor), light and dark,
// with reduced motion so every note is fully drawn.
// Usage: npm run build && npm run start (in another terminal), then:
// node scripts/review-screenshots.mjs
import { chromium } from '@playwright/test'
import { mkdirSync } from 'node:fs'

const out = '.review'
const routes = ['/es', '/es/work/ctj', '/es/ai', '/es/experience', '/es/cv', '/en']
mkdirSync(out, { recursive: true })

const browser = await chromium.launch()
try {
  for (const theme of ['light', 'dark']) {
    for (const width of [390, 1280, 2450]) {
      const page = await browser.newPage({ viewport: { width, height: 1000 }, reducedMotion: 'reduce' })
      await page.addInitScript((t) => localStorage.setItem('theme', t), theme)
      for (const route of routes) {
        await page.goto(`http://localhost:3000${route}`, { waitUntil: 'networkidle' })
        const name = `${route.slice(1).replace(/\//g, '_')}-${width}-${theme}.png`
        await page.screenshot({ path: `${out}/${name}`, fullPage: true })
      }
      await page.close()
    }
  }
} finally {
  await browser.close()
}
console.log(`36 screenshots in ${out}/`)
