import type { Metadata } from 'next'
import { langFrom } from '@/i18n/params'
import { getDictionary } from '@/i18n/get-dictionary'
import { pageMetadata } from '@/seo/metadata'
import { experience, experienceStats } from '@/data/experience'
import { jobSpan } from '@/data/dates'
import { Section } from '@/components/Section'
import { JobCards } from '@/components/JobCards'
import { ExperienceChart } from '@/components/ExperienceChart'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await langFrom(params)
  const dict = getDictionary(lang)
  return pageMetadata({ lang, path: '/experience', title: dict.meta.experienceTitle, description: dict.meta.experienceDescription })
}

export default async function ExperiencePage({ params }: Props) {
  const lang = await langFrom(params)
  const dict = getDictionary(lang)
  const entries = experience[lang]
  const stats = experienceStats(entries)
  const now = new Date()
  const rows = entries.map((entry) => ({ entry, ...jobSpan(entry.dates, now) }))
  return (
    <div className="shell pb-16">
      <Section labelledBy="experience-title">
        <h1 id="experience-title" className="page-title">{dict.experience.title}</h1>
        <p className="lead mt-4">{dict.experience.intro}</p>
        <dl className="stats">
          <div className="stat stat--ginger"><dt>{dict.experience.stats.since}</dt><dd>{stats.since}</dd></div>
          <div className="stat"><dt>{dict.experience.stats.roles}</dt><dd>{stats.roles}</dd></div>
          <div className="stat"><dt>{dict.experience.stats.remote}</dt><dd>{stats.remote}</dd></div>
        </dl>
      </Section>
      <div className="xp-chart">
        <ExperienceChart rows={rows} labels={dict.experience.chart} nowLabel={dict.home.now} />
      </div>
      <div className="xp-list">
        <JobCards entries={entries} nowLabel={dict.home.now} showPlace />
      </div>
    </div>
  )
}
