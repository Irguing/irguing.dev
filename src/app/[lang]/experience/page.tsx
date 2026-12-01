import type { Metadata } from 'next'
import { langFrom } from '@/i18n/params'
import { getDictionary } from '@/i18n/get-dictionary'
import { pageMetadata } from '@/seo/metadata'
import { experience } from '@/data/experience'
import { Section } from '@/components/Section'
import { Timeline } from '@/components/Timeline'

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
    <div className="shell pb-16">
      <Section labelledBy="experience-title">
        <h1 id="experience-title" className="page-title">{dict.experience.title}</h1>
        <p className="lead mt-4">{dict.experience.intro}</p>
        <div className="mt-10">
          <Timeline entries={experience[lang]} moreLabel={dict.experience.more} expandable headingLevel={2} />
        </div>
      </Section>
    </div>
  )
}
