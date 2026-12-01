import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const pages = ['', '/work/ctj', '/work/clinica-barragan', '/work/island-surf-bali', '/ai', '/experience', '/cv']

for (const theme of ['dark', 'light']) {
  for (const lang of ['es', 'en']) {
    for (const path of pages) {
      test(`axe ${theme} ${lang}${path || '/'}`, async ({ page }) => {
        await page.addInitScript((t) => localStorage.setItem('theme', t), theme)
        await page.goto(`/${lang}${path}`)
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
        const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
        expect(results.violations).toEqual([])
      })
    }
  }
}
