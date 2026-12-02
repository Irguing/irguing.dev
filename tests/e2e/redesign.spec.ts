import { test, expect, devices } from '@playwright/test'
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

test('the home load sequence only animates notes, the highlight and the "now" dot', async ({ page }) => {
  await page.goto('/es')
  const strays = await page.evaluate(() =>
    document
      .getAnimations()
      .map((a) => (a.effect as KeyframeEffect).target as Element)
      .filter((el) => !el.closest('.note, mark, .job__now'))
      .map((el) => el.className),
  )
  expect(strays).toEqual([])
})

test('the hero CV button downloads the PDF in the page language', async ({ page }) => {
  for (const lang of ['es', 'en']) {
    await page.goto(`/${lang}`)
    await expect(page.locator('main .cv-button').first()).toHaveAttribute('href', `/cv/cv-irguing-frautes-dev-${lang}.pdf`)
  }
})

test('the hero GitHub button sits next to the CV button and opens the profile', async ({ page }) => {
  for (const [lang, label] of [['es', 'Ver mi GitHub'], ['en', 'See my GitHub']]) {
    await page.goto(`/${lang}`)
    const button = page.locator('main .hero-ctas .github-button')
    await expect(button).toHaveText(label)
    await expect(button).toHaveAttribute('href', 'https://github.com/Irguing')
    await expect(button).toHaveAttribute('target', '_blank')
    await expect(page.locator('main .hero-ctas .cv-button')).toBeVisible()
  }
})

test('the header links to GitHub on every page, with an accessible name', async ({ page }) => {
  for (const [path, name] of [['/es', 'GitHub (se abre en una pestaña nueva)'], ['/en/ai', 'GitHub (opens in a new tab)'], ['/es/work/ctj', 'GitHub (se abre en una pestaña nueva)']]) {
    await page.goto(path)
    const link = page.getByRole('navigation').getByRole('link', { name })
    await expect(link).toBeVisible()
    await expect(link).toHaveAttribute('href', 'https://github.com/Irguing')
  }
})

test('every approved home note is rendered', async ({ page }) => {
  await page.goto('/es')
  const homeIds = Object.keys(notes.es).filter((id) => !id.startsWith('case.') && !id.startsWith('ai.'))
  for (const id of homeIds) {
    const text = notes.es[id as keyof typeof notes.es]!
    await expect(page.getByText(text, { exact: true })).toHaveCount(1)
  }
})

test('AI accordion: one step open; hover and the keyboard open another (desktop)', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  // networkidle: the accordion only reacts once React has hydrated.
  await page.goto('/es', { waitUntil: 'networkidle' })
  const panels = page.locator('.ai-acc__panel')
  await expect(panels).toHaveCount(6)
  await expect(page.locator('.ai-acc__panel[aria-expanded="true"]')).toHaveCount(1)
  await expect(panels.nth(0)).toHaveAttribute('aria-expanded', 'true')
  await page.locator('.ai-acc__item').nth(4).hover()
  await expect(panels.nth(4)).toHaveAttribute('aria-expanded', 'true')
  await expect(panels.nth(0)).toHaveAttribute('aria-expanded', 'false')
  await panels.nth(1).focus()
  await page.keyboard.press('Enter')
  await expect(panels.nth(1)).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('.ai-acc__item').nth(1).locator('.ai-acc__body p')).toBeVisible()
})

test('AI accordion opens with a tap on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/es', { waitUntil: 'networkidle' })
  const handoff = page.locator('.ai-acc__item').nth(2)
  await expect(handoff.locator('.ai-acc__body p')).toBeHidden()
  await handoff.locator('.ai-acc__panel').click()
  await expect(handoff.locator('.ai-acc__panel')).toHaveAttribute('aria-expanded', 'true')
  await expect(handoff.locator('.ai-acc__body p')).toBeVisible()
})

test('home job cards open on click and mark the current job', async ({ page }) => {
  await page.goto('/es')
  await expect(page.locator('.job--now')).toHaveCount(1)
  const first = page.locator('.job').first()
  await expect(first.locator('.job__more li').first()).toBeHidden()
  await first.locator('summary').click()
  await expect(first.locator('.job__more li').first()).toBeVisible()
})

test('every approved AI step note is rendered on /ai', async ({ page }) => {
  await page.goto('/es/ai')
  const ids = Object.keys(notes.es).filter((id) => id.startsWith('ai.'))
  expect(ids).toHaveLength(6)
  for (const id of ids) {
    const text = notes.es[id as keyof typeof notes.es]!
    await expect(page.getByText(text, { exact: true })).toHaveCount(1)
  }
})

test('the technologies section follows Casos, with 16 tiles and Azure in progress', async ({ page }) => {
  for (const [lang, learning] of [['es', 'en curso'], ['en', 'in progress']]) {
    await page.goto(`/${lang}`)
    expect(await page.locator('#work').evaluate((el) => el.nextElementSibling?.id)).toBe('tech')
    await expect(page.locator('#tech .tech-wall > li')).toHaveCount(16)
    await expect(page.locator('#tech .tech-item', { hasText: 'Azure' }).locator('.tech-learning')).toHaveText(learning)
  }
})

test('on a touch screen the wall shows every name', async ({ browser }) => {
  const context = await browser.newContext({ ...devices['Pixel 7'], baseURL: 'http://localhost:3000' })
  const page = await context.newPage()
  await page.goto('/es')
  const opacities = await page.locator('#tech .tech-tile__name').evaluateAll((els) => els.map((el) => getComputedStyle(el).opacity))
  expect(opacities).toEqual(Array(16).fill('1'))
  await context.close()
})

// The photo note has an opaque background. It must sit fully below the photo and its 9px outline
// (outline-offset 6 + 3), even when it wraps to two lines, and stay inside the hero section.
for (const lang of ['es', 'en']) {
  test(`the photo note never covers the photo nor leaves the hero (${lang})`, async ({ page }) => {
    for (const width of [860, 1000, 1280, 2450]) {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(`/${lang}`)
      const box = await page.evaluate(() => {
        const rect = (selector: string) => document.querySelector(selector)!.getBoundingClientRect()
        return { img: rect('.hero-photo img').bottom, noteTop: rect('.hero-photo-note').top, noteBottom: rect('.hero-photo-note').bottom, section: rect('section').bottom }
      })
      expect(box.noteTop, `${width}px: note top vs photo outline`).toBeGreaterThanOrEqual(box.img + 9)
      expect(box.noteBottom, `${width}px: note bottom vs hero`).toBeLessThanOrEqual(box.section)
    }
  })
}
