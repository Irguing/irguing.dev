import type { Metadata } from 'next'
import Link from 'next/link'
import { langFrom } from '@/i18n/params'
import { getDictionary } from '@/i18n/get-dictionary'
import { pageMetadata } from '@/seo/metadata'
import { cases } from '@/content/cases'
import { experience } from '@/data/experience'
import { CaseCard } from '@/components/CaseCard'
import { ExperienceList } from '@/components/ExperienceList'
import { Contact } from '@/components/Contact'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await langFrom(params)
  const dict = getDictionary(lang)
  return pageMetadata({ lang, path: '', title: dict.meta.homeTitle, description: dict.meta.homeDescription })
}

export default async function Home({ params }: Props) {
  const lang = await langFrom(params)
  const dict = getDictionary(lang)
  const [featured, ...rest] = cases
  return (
    <>
      <section className="mx-auto max-w-5xl px-6 pb-16 pt-10 sm:pt-16">
        <p className="text-sm font-semibold text-muted">{dict.hero.eyebrow}</p>
        <h1 className="mt-4 max-w-4xl font-display text-5xl sm:text-7xl">
          {dict.hero.title} <span className="text-accent">{dict.hero.titleAccent}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">{dict.hero.lead}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={`/${lang}#work`} className="rounded-full bg-accent px-6 py-3 font-semibold text-bg">{dict.hero.ctaWork}</Link>
          <Link href={`/${lang}/cv`} className="rounded-full border border-line px-6 py-3 font-semibold hover:border-fg">{dict.hero.ctaCv}</Link>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-5xl scroll-mt-8 px-6 py-12">
        <h2 className="font-display text-4xl">{dict.home.workTitle}</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <CaseCard study={featured} lang={lang} featured />
          {rest.map((study) => <CaseCard key={study.slug} study={study} lang={lang} />)}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="font-display text-4xl">{dict.home.aiTitle}</h2>
        <p className="mt-4 max-w-2xl text-lg text-muted">{dict.home.aiBody}</p>
        <Link href={`/${lang}/ai`} className="mt-4 inline-block font-semibold text-accent underline underline-offset-4">{dict.home.aiLink}</Link>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="font-display text-4xl">{dict.home.experienceTitle}</h2>
        <div className="mt-8"><ExperienceList entries={experience[lang].slice(0, 4)} withBullets={false} /></div>
        <Link href={`/${lang}/experience`} className="mt-8 inline-block font-semibold text-accent underline underline-offset-4">{dict.home.experienceLink}</Link>
      </section>

      <Contact dict={dict} />
    </>
  )
}
