import Link from 'next/link'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries/es'
import contact from '@/data/contact.json'
import { GitHubMark } from './GitHubButton'
import { LangSwitch } from './LangSwitch'
import { ThemeToggle } from './ThemeToggle'

export function Header({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <header className="shell flex flex-wrap items-center justify-between gap-x-4 py-4">
      <Link href={`/${lang}`} className="nav-link brand -ml-1.5 text-lg font-extrabold">
        <svg viewBox="0 0 100 100" width="28" height="28" aria-hidden="true" className="brand__mark">
          <line x1="26" y1="46" x2="26" y2="80" stroke="currentColor" strokeWidth="14" strokeLinecap="round" />
          <circle cx="26" cy="24" r="9" className="brand__dot" />
          <path d="M58 80V40a16 16 0 0 1 16-16h2" stroke="currentColor" strokeWidth="14" strokeLinecap="round" fill="none" />
          <line x1="46" y1="48" x2="72" y2="48" stroke="currentColor" strokeWidth="12" strokeLinecap="round" />
        </svg>
        Irguing Frautes
      </Link>
      <nav aria-label={dict.a11y.mainNav} className="flex items-center gap-1 text-[15px] font-medium sm:gap-3">
        <Link href={`/${lang}#work`} className="nav-link">{dict.nav.work}</Link>
        <Link href={`/${lang}/ai`} className="nav-link">{dict.nav.ai}</Link>
        <Link href={`/${lang}/experience`} className="nav-link hidden sm:inline-flex">{dict.nav.experience}</Link>
        <Link href={`/${lang}/cv`} className="nav-link">{dict.nav.cv}</Link>
        <a href={contact.github} target="_blank" rel="noopener noreferrer" className="nav-link nav-link--icon" aria-label={dict.a11y.github}>
          <GitHubMark size={20} />
        </a>
        <LangSwitch current={lang} label={dict.a11y.switchLang} />
        <ThemeToggle labels={dict.theme} />
      </nav>
    </header>
  )
}
