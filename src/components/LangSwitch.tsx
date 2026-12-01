'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { locales, type Locale } from '@/i18n/config'
import { switchLocalePath } from '@/i18n/paths'

export function LangSwitch({ current, label }: { current: Locale; label: string }) {
  const pathname = usePathname() ?? `/${current}`
  const target = locales.find((l) => l !== current) ?? current
  return (
    <Link
      href={switchLocalePath(pathname, target)}
      hrefLang={target}
      lang={target}
      title={label}
      data-testid="lang-switch"
      className="grid h-11 min-w-11 place-items-center rounded-full px-2 font-semibold uppercase hover:text-fg"
    >
      {/* The accessible name must contain the visible text (WCAG 2.5.3), so no aria-label. */}
      <span>
        {target}
        <span className="sr-only"> · {label}</span>
      </span>
    </Link>
  )
}
