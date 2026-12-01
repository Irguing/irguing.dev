import type { Metadata } from 'next'
import { langFrom } from '@/i18n/params'
import { getDictionary } from '@/i18n/get-dictionary'
import { pageMetadata } from '@/seo/metadata'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await langFrom(params)
  const dict = getDictionary(lang)
  return pageMetadata({ lang, path: '/cv', title: dict.meta.cvTitle, description: dict.meta.cvDescription })
}

export default async function CvPage({ params }: Props) {
  const lang = await langFrom(params)
  const dict = getDictionary(lang)
  const files = [
    { href: '/cv/cv-irguing-frautes-dev-es.pdf', label: dict.cv.es, hrefLang: 'es' },
    { href: '/cv/cv-irguing-frautes-dev-en.pdf', label: dict.cv.en, hrefLang: 'en' },
  ]
  return (
    <section className="mx-auto max-w-3xl px-6 pb-16 pt-6">
      <h1 className="font-display text-5xl sm:text-6xl">{dict.cv.title}</h1>
      <p className="mt-5 text-lg text-muted">{dict.cv.intro}</p>
      <ul className="mt-10 flex flex-wrap gap-3">
        {files.map((f) => (
          <li key={f.href}>
            <a href={f.href} hrefLang={f.hrefLang} download className="inline-block rounded-full bg-fg px-6 py-3 font-semibold text-bg">{f.label}</a>
          </li>
        ))}
      </ul>
    </section>
  )
}
