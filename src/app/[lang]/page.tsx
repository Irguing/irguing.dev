import type { Metadata } from 'next'
import Link from 'next/link'
import { langFrom } from '@/i18n/params'
import { getDictionary } from '@/i18n/get-dictionary'
import { pageMetadata } from '@/seo/metadata'
import { cases } from '@/content/cases'
import { experience } from '@/data/experience'
import { Hero } from '@/components/Hero'
import { Section } from '@/components/Section'
import { noteFor } from '@/components/MarginNote'
import { CaseCard } from '@/components/CaseCard'
import { TechSection } from '@/components/TechSection'
import { AiAccordion } from '@/components/AiAccordion'
import { JobCards } from '@/components/JobCards'
import { ContactBlock } from '@/components/ContactBlock'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await langFrom(params)
  const dict = getDictionary(lang)
  return pageMetadata({ lang, path: '', title: dict.meta.homeTitle, description: dict.meta.homeDescription })
}

export default async function Home({ params }: Props) {
  const lang = await langFrom(params)
  const dict = getDictionary(lang)
  return (
    // `intro` scopes the one load sequence (motion.css) to the home page.
    <div className="shell intro">
      <Hero lang={lang} dict={dict} />

      <Section id="work" labelledBy="work-title" note={noteFor(lang, 'home.work', 2)}>
        <h2 id="work-title" className="section-title">{dict.home.workTitle}</h2>
        <div className="case-grid">
          {cases.map((study) => <CaseCard key={study.slug} study={study} lang={lang} peek={dict.work.peek} />)}
        </div>
      </Section>

      <TechSection lang={lang} dict={dict} />

      <Section labelledBy="ai-title" note={noteFor(lang, 'home.ai')}>
        <h2 id="ai-title" className="section-title">{dict.home.aiTitle}</h2>
        <p className="section-intro">{dict.home.aiIntro}</p>
        <AiAccordion steps={dict.home.aiSteps} />
        <Link href={`/${lang}/ai`} className="more-link">{dict.home.aiLink}</Link>
      </Section>

      <Section labelledBy="experience-title" note={noteFor(lang, 'home.experience')}>
        <h2 id="experience-title" className="section-title">{dict.home.experienceTitle}</h2>
        <JobCards entries={experience[lang].slice(0, 4)} nowLabel={dict.home.now} />
        <Link href={`/${lang}/experience`} className="more-link">{dict.home.experienceLink}</Link>
      </Section>

      <Section id="contact" labelledBy="contact-title">
        <ContactBlock lang={lang} dict={dict} />
      </Section>
    </div>
  )
}
