import type { Metadata } from 'next'
import { langFrom } from '@/i18n/params'
import { getDictionary } from '@/i18n/get-dictionary'
import { pageMetadata } from '@/seo/metadata'
import { experience } from '@/data/experience'
import { ExperienceList } from '@/components/ExperienceList'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await langFrom(params)
  const dict = getDictionary(lang)
  return pageMetadata({ lang, path: '/experience', title: dict.meta.experienceTitle, description: dict.meta.experienceDescription })
}

export default async function ExperiencePage({ params }: Props) {
  const lang = await langFrom(params)
  const dict = getDictionary(lang)
  return (
    <section className="mx-auto max-w-3xl px-6 pb-16 pt-6">
      <h1 className="font-display text-5xl sm:text-6xl">{dict.experience.title}</h1>
      <p className="mt-5 text-lg text-muted">{dict.experience.intro}</p>
      <div className="mt-12"><ExperienceList entries={experience[lang]} withBullets headingLevel={2} /></div>
    </section>
  )
}
