import Link from 'next/link'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries/es'
import { LangSwitch } from './LangSwitch'
import { ThemeToggle } from './ThemeToggle'

export function Header({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <header className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-6">
      <Link href={`/${lang}`} className="font-display text-xl">
        irguing<span className="text-accent">.</span>dev
      </Link>
      <nav aria-label={dict.a11y.mainNav} className="flex items-center gap-2 text-sm text-muted sm:gap-4">
        <Link href={`/${lang}#work`} className="hover:text-fg">{dict.nav.work}</Link>
        <Link href={`/${lang}/ai`} className="hover:text-fg">{dict.nav.ai}</Link>
        <Link href={`/${lang}/experience`} className="hidden hover:text-fg sm:inline">{dict.nav.experience}</Link>
        <LangSwitch current={lang} label={dict.a11y.switchLang} />
        <ThemeToggle labels={dict.theme} />
        <Link href={`/${lang}/cv`} className="rounded-full bg-fg px-4 py-2.5 font-semibold text-bg">{dict.nav.cv}</Link>
      </nav>
    </header>
  )
}
