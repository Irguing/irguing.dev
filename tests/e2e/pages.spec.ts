import { test, expect } from '@playwright/test'

const EXAMPLE = 'https://github.com/Irguing/ai-dev-workflow/blob/main/examples/marketplace-sync/'

test('/ai: six steps, each with a sheet linked to its source file', async ({ page }) => {
  await page.goto('/es/ai')
  await expect(page.locator('.sheet')).toHaveCount(6)
  for (const link of await page.locator('.sheet__file a').all()) {
    expect(await link.getAttribute('href')).toMatch(new RegExp(`^${EXAMPLE}(spec|plan|handoff|review)\.md$`))
  }
  await expect(page.getByText('suite at 41 tests', { exact: false })).toBeVisible()
  await expect(page.locator('.sheet__line.is-add')).toContainText('marketplaceCurrency')
})

test('/experience: the figures come from the data', async ({ page }) => {
  await page.goto('/es/experience')
  await expect(page.locator('.stat dd')).toHaveText(['2013', '12', '7'])
})

test('/experience chart: the current job starts selected; a click selects another', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/es/experience', { waitUntil: 'networkidle' })
  const rows = page.locator('.chart__row')
  await expect(rows).toHaveCount(12)
  await expect(page.locator('.chart__row[aria-pressed="true"]')).toContainText('Compro Tus Juegos')
  const detail = page.locator('.chart__detail')
  await expect(detail.locator('.job__role')).toHaveText('Lead Full Stack Developer')
  await expect(detail.locator('.job__more li').first()).toBeVisible()
  const viar = rows.filter({ hasText: 'Viar' })
  await viar.click()
  await expect(viar).toHaveAttribute('aria-pressed', 'true')
  await expect(detail.locator('.job__company')).toHaveText('Viar')
  await expect(detail.locator('.job__place')).toHaveText('Santiago, Chile')
})

test('/experience on mobile: the list replaces the chart', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/es/experience')
  await expect(page.locator('.xp-chart')).toBeHidden()
  const cards = page.locator('.xp-list .job')
  await expect(cards).toHaveCount(12)
  await expect(cards.first().locator('.job__more li').first()).toBeHidden()
  await cards.first().locator('summary').click()
  await expect(cards.first().locator('.job__more li').first()).toBeVisible()
})
