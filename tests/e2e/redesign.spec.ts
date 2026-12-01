import { test, expect } from '@playwright/test'
import { notes } from '../../src/content/notes'

test('a case card opens the case and "next case" loops through all of them', async ({ page }) => {
  await page.goto('/es')
  await page.locator('#work a[href="/es/work/ctj"]').click()
  await expect(page).toHaveURL(/\/es\/work\/ctj$/)
  for (const slug of ['clinica-barragan', 'island-surf-bali', 'ctj']) {
    await page.getByTestId('next-case').click()
    await expect(page).toHaveURL(new RegExp(`/es/work/${slug}$`))
  }
})

test('case facts stay in view while reading on desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/es/work/ctj')
  await page.mouse.wheel(0, 2000)
  await expect(async () => {
    const box = await page.getByTestId('case-facts').boundingBox()
    expect(box!.y).toBeGreaterThanOrEqual(0)
    expect(box!.y).toBeLessThan(800)
  }).toPass()
})

for (const path of ['/es', '/en', '/es/work/ctj', '/es/ai', '/es/experience', '/es/cv']) {
  test(`no horizontal scroll at 390px on ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(path)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow).toBeLessThanOrEqual(0)
  })
}

test('with reduced motion nothing animates and the highlight is already drawn', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await context.newPage()
  await page.goto('/es')
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0)
  const size = await page.locator('main mark').first().evaluate((el) => getComputedStyle(el).backgroundSize)
  expect(size).toBe('100% 40%')
  await context.close()
})

test('the home load sequence only animates notes, the highlight and the current-job dot', async ({ page }) => {
  await page.goto('/es')
  const strays = await page.evaluate(() =>
    document
      .getAnimations()
      .map((a) => (a.effect as KeyframeEffect).target as Element)
      .filter((el) => !el.closest('.note, mark, .timeline-now'))
      .map((el) => el.className),
  )
  expect(strays).toEqual([])
})

test('experience highlights expand on click', async ({ page }) => {
  await page.goto('/es/experience')
  const first = page.locator('.timeline-more').first()
  await expect(first.locator('li').first()).toBeHidden()
  await first.locator('summary').click()
  await expect(first.locator('li').first()).toBeVisible()
})

test('the hero CV button downloads the PDF in the page language', async ({ page }) => {
  for (const lang of ['es', 'en']) {
    await page.goto(`/${lang}`)
    await expect(page.locator('main .cv-button').first()).toHaveAttribute('href', `/cv/cv-irguing-frautes-dev-${lang}.pdf`)
  }
})

test('every approved home note is rendered', async ({ page }) => {
  await page.goto('/es')
  const homeIds = Object.keys(notes.es).filter((id) => !id.startsWith('case.'))
  for (const id of homeIds) {
    const text = notes.es[id as keyof typeof notes.es]!
    await expect(page.getByText(text, { exact: true })).toHaveCount(1)
  }
})
