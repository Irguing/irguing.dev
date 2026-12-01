import { test, expect } from '@playwright/test'

const pages = ['', '/work/ctj', '/work/clinica-barragan', '/work/island-surf-bali', '/ai', '/experience', '/cv']

for (const lang of ['es', 'en']) {
  for (const path of pages) {
    test(`${lang}${path || '/'} renders`, async ({ page }) => {
      const response = await page.goto(`/${lang}${path}`)
      expect(response?.status()).toBe(200)
      await expect(page.locator('h1')).toBeVisible()
      await expect(page.locator('html')).toHaveAttribute('lang', lang)
    })
  }
}

test('/ redirects to English for an English browser', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'en-US' })
  const page = await context.newPage()
  await page.goto('/')
  await expect(page).toHaveURL(/\/en$/)
  await context.close()
})

test('/ falls back to Spanish for an unsupported language', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'de-DE' })
  const page = await context.newPage()
  await page.goto('/')
  await expect(page).toHaveURL(/\/es$/)
  await context.close()
})

test('unknown locale and unknown page return 404', async ({ request }) => {
  expect((await request.get('/fr')).status()).toBe(404)
  expect((await request.get('/es/does-not-exist')).status()).toBe(404)
})

test('language switch keeps the page', async ({ page }) => {
  await page.goto('/es/work/ctj')
  await page.getByTestId('lang-switch').click()
  await expect(page).toHaveURL(/\/en\/work\/ctj$/)
})
