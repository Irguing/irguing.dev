import type { Locale } from '@/i18n/config'
import { cvFile } from '@/content/cv'

/** Downloads the CV PDF in `lang`. The arrow points down: it downloads, it does not navigate. */
export function CvButton({ lang, label, big = false }: { lang: Locale; label: string; big?: boolean }) {
  return (
    <a href={cvFile(lang)} download hrefLang={lang} className={big ? 'cv-button cv-button--big' : 'cv-button'}>
      {label}
      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M7 1v9M3 6l4 4 4-4M2 13h10" />
      </svg>
    </a>
  )
}
