# irguing.dev

My portfolio: [irguing.dev](https://irguing.dev). Bilingual (ES/EN), statically generated, dark and light themes.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · MDX · Vercel

## How it's built

- **Static by default.** Every page is generated at build time for both locales (`generateStaticParams` + `dynamicParams = false`). The only runtime code is `src/proxy.ts`, which sends `/` to `/es` or `/en` based on `Accept-Language`.
- **No i18n library.** UI strings live in typed dictionaries (`src/i18n/dictionaries`), and case studies are MDX files mapped explicitly per locale (`src/content/bodies.ts`), so a missing translation fails the type check.
- **One source of truth for the CV.** `src/data/*.json` and the PDFs in `public/cv/` are generated from my CV repository by a sync script. They are never edited by hand.
- **No theme flash.** An inline script sets `data-theme` before first paint: saved choice, then system preference, then dark. A unit test runs it against the same rules as `resolveTheme()`.
- **No leaks.** A test scans everything under `src/` and `public/`, PDFs included, for my phone number and secret-shaped strings.

## Quality gates

Lint, type check, Vitest, Playwright (routes, theme, language switch, internal links and axe accessibility checks in both themes) and a Lighthouse budget of 95+ in every category, all in CI.

```bash
npm install
npm run dev
npm test
npm run test:e2e
```

## Author

Irguing Frautes · [LinkedIn](https://www.linkedin.com/in/irguing) · [How I work with AI](https://github.com/Irguing/ai-dev-workflow)
