import { test, expect } from '@playwright/test'

// Chromium emulates colorScheme 'no-preference' as light, so the "no preference -> dark"
// fallback is covered by tests/unit/theme.test.ts instead.
test('follows a dark system preference', async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: 'dark' })
  const page = await context.newPage()
  await page.goto('/es')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await context.close()
})

test('follows a light system preference', async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: 'light' })
  const page = await context.newPage()
  await page.goto('/es')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await context.close()
})

test('the toggle persists across reloads', async ({ page }) => {
  await page.goto('/es')
  const before = await page.locator('html').getAttribute('data-theme')
  await page.getByTestId('theme-toggle').click()
  const after = before === 'dark' ? 'light' : 'dark'
  await expect(page.locator('html')).toHaveAttribute('data-theme', after)
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', after)
})
