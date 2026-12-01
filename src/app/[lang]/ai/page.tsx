import type { Metadata } from 'next'
import { langFrom } from '@/i18n/params'
import { getDictionary } from '@/i18n/get-dictionary'
import { pageMetadata } from '@/seo/metadata'
import { Section } from '@/components/Section'
import { AiSheets } from '@/components/AiSheets'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await langFrom(params)
  const dict = getDictionary(lang)
  return pageMetadata({ lang, path: '/ai', title: dict.meta.aiTitle, description: dict.meta.aiDescription })
}

export default async function AiPage({ params }: Props) {
  const lang = await langFrom(params)
  const dict = getDictionary(lang)
  return (
    <article className="shell pb-16">
      <Section labelledBy="ai-title">
        <h1 id="ai-title" className="page-title">{dict.ai.title}</h1>
        <p className="lead mt-4">{dict.home.aiIntro}</p>
      </Section>
      <section aria-labelledby="ai-cycle">
        <h2 id="ai-cycle" className="section-title">{dict.ai.cycleTitle}</h2>
        <AiSheets lang={lang} steps={dict.home.aiSteps} />
        <p className="sheets-source">{dict.ai.source}</p>
      </section>
      <section aria-labelledby="ai-tools" className="mt-16">
        <h2 id="ai-tools" className="section-title">{dict.ai.toolsTitle}</h2>
        <ul className="tools">
          {dict.ai.tools.map((tool) => (
            <li key={tool.name} className="tool"><b>{tool.name}</b><span>{tool.role}</span></li>
          ))}
        </ul>
        <a className="repo-card" href="https://github.com/Irguing/ai-dev-workflow" target="_blank" rel="noopener noreferrer">
          {dict.ai.repoLead}
          <span>ai-dev-workflow <span aria-hidden="true">→</span></span>
        </a>
      </section>
    </article>
  )
}
