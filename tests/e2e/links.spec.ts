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
