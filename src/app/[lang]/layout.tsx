import type { ReactNode } from 'react'
import { Hanken_Grotesk, Kalam } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { locales } from '@/i18n/config'
import { langFrom } from '@/i18n/params'
import { getDictionary } from '@/i18n/get-dictionary'
import { themeScript } from '@/theme/script'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { PersonJsonLd } from '@/components/PersonJsonLd'
import '../globals.css'

const sans = Hanken_Grotesk({ subsets: ['latin'], weight: ['400', '500', '700', '800'], variable: '--font-hanken', display: 'swap' })
// Only the margin notes use the hand-written face.
const hand = Kalam({ subsets: ['latin'], weight: ['400'], variable: '--font-kalam', display: 'swap' })

export const dynamicParams = false

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export default async function LangLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const lang = await langFrom(params)
  const dict = getDictionary(lang)
  return (
    <html lang={lang} data-theme="dark" suppressHydrationWarning className={`${sans.variable} ${hand.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">{dict.a11y.skip}</a>
        <Header lang={lang} dict={dict} />
        <main id="main">{children}</main>
        <Footer dict={dict} />
        <PersonJsonLd lang={lang} />
        {/* The analytics script only exists on Vercel; elsewhere it is a 404 and a console error. */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  )
}
