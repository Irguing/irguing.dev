import { test, expect } from '@playwright/test'
import { notes, type NoteId } from '../../src/content/notes'

const slugs = ['ctj', 'clinica-barragan', 'island-surf-bali'] as const

for (const slug of slugs) {
  for (const width of [375, 1440]) {
    test(`${slug} at ${width}px: no overflow, screenshot in the first screen, figures and pieces`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(`/es/work/${slug}`)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      expect(overflow).toBeLessThanOrEqual(0)
      const shot = await page.locator('.case-hero').boundingBox()
      expect(shot!.y).toBeLessThan(900)
      await expect(page.getByTestId('case-stats')).toBeVisible()
      await expect(page.locator('.piece')).toHaveCount(5)
      await expect(page.locator('.piece--accent')).toHaveCount(1)
    })
  }
}

test('the facts strip sits under the title, with the live link', async ({ page }) => {
  await page.goto('/es/work/ctj')
  const title = await page.getByRole('heading', { level: 1 }).boundingBox()
  const strip = page.getByTestId('case-facts')
  await expect(strip).toBeVisible()
  expect((await strip.boundingBox())!.y).toBeGreaterThan(title!.y)
  await expect(strip.getByRole('link', { name: 'Ver el sitio en vivo' })).toHaveAttribute('href', 'https://app.comprotusjuegos.com')
})

test('CTJ diagrams stack on phones and fit the column', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 })
  await page.goto('/es/work/ctj')
  const figures = page.locator('.case-body figure')
  await expect(figures).toHaveCount(2)
  for (const figure of await figures.all()) {
    await expect(figure.locator('svg.dg-wide')).toBeHidden()
    const narrow = figure.locator('svg.dg-narrow')
    await expect(narrow).toBeVisible()
    const box = (await figure.boundingBox())!
    const svg = (await narrow.boundingBox())!
    expect(svg.x).toBeGreaterThanOrEqual(box.x)
    expect(svg.x + svg.width).toBeLessThanOrEqual(box.x + box.width + 0.5)
  }
})

test('CTJ diagrams use the wide layout on desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/es/work/ctj')
  for (const figure of await page.locator('.case-body figure').all()) {
    await expect(figure.locator('svg.dg-wide')).toBeVisible()
    await expect(figure.locator('svg.dg-narrow')).toBeHidden()
  }
})

const caseNotes: [string, NoteId[]][] = [
  ['ctj', ['case.ctj', 'case.ctj.problem']],
  ['clinica-barragan', ['case.clinica-barragan', 'case.clinica-barragan.build']],
  ['island-surf-bali', ['case.island-surf-bali', 'case.island-surf-bali.problem']],
]

for (const [slug, ids] of caseNotes) {
  test(`the approved notes of ${slug} appear on its page`, async ({ page }) => {
    await page.goto(`/es/work/${slug}`)
    for (const id of ids) await expect(page.locator('.note', { hasText: notes.es[id]! })).toBeVisible()
  })
}
