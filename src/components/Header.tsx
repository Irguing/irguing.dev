import Link from 'next/link'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries/es'
import { LangSwitch } from './LangSwitch'
import { ThemeToggle } from './ThemeToggle'

export function Header({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <header className="shell flex flex-wrap items-center justify-between gap-x-4 py-4">
      <Link href={`/${lang}`} className="nav-link -ml-1.5 text-lg font-extrabold">Irguing Frautes</Link>
      <nav aria-label={dict.a11y.mainNav} className="flex items-center gap-1 text-[15px] font-medium sm:gap-3">
        <Link href={`/${lang}#work`} className="nav-link">{dict.nav.work}</Link>
        <Link href={`/${lang}/ai`} className="nav-link">{dict.nav.ai}</Link>
        <Link href={`/${lang}/experience`} className="nav-link hidden sm:inline-flex">{dict.nav.experience}</Link>
        <Link href={`/${lang}/cv`} className="nav-link">{dict.nav.cv}</Link>
        <LangSwitch current={lang} label={dict.a11y.switchLang} />
        <ThemeToggle labels={dict.theme} />
      </nav>
    </header>
  )
}
