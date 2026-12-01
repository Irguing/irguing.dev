import { test, expect } from '@playwright/test'

test('every internal link answers 200', async ({ page, request }) => {
  const seen = new Set<string>()
  for (const start of ['/es', '/en']) {
    await page.goto(start)
    const hrefs = await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href') ?? ''))
    for (const href of hrefs) seen.add(href.split('#')[0])
  }
  for (const href of [...seen, '/es/cv', '/en/cv', '/cv/cv-irguing-frautes-dev-es.pdf', '/cv/cv-irguing-frautes-dev-en.pdf', '/sitemap.xml', '/robots.txt']) {
    const response = await request.get(href)
    expect(response.status(), href).toBe(200)
  }
})

const pages = ['/es', '/en', '/es/ai', '/es/experience', '/es/cv', '/es/work/ctj', '/es/work/clinica-barragan', '/es/work/island-surf-bali']

for (const path of pages) {
  test(`external links on ${path} open in a new tab`, async ({ page }) => {
    await page.goto(path)
    const links = await page.locator('a[href^="http"]').evaluateAll((as) =>
      as.map((a) => ({ href: a.getAttribute('href'), target: a.getAttribute('target'), rel: a.getAttribute('rel') ?? '' })),
    )
    for (const link of links) {
      expect(link.target, link.href!).toBe('_blank')
      expect(link.rel, link.href!).toContain('noopener')
    }
  })
}
