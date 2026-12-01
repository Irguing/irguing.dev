import type { Metadata } from 'next'
import { langFrom } from '@/i18n/params'
import { getDictionary } from '@/i18n/get-dictionary'
import { pageMetadata } from '@/seo/metadata'
import { aiBodies } from '@/content/bodies'
import { Section } from '@/components/Section'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await langFrom(params)
  const dict = getDictionary(lang)
  return pageMetadata({ lang, path: '/ai', title: dict.meta.aiTitle, description: dict.meta.aiDescription })
}

export default async function AiPage({ params }: Props) {
  const lang = await langFrom(params)
  const dict = getDictionary(lang)
  const Body = aiBodies[lang]
  return (
    <article className="shell pb-16">
      <Section labelledBy="ai-title">
        <h1 id="ai-title" className="page-title">{dict.ai.title}</h1>
        <div className="prose mt-8 text-lg">
          <Body />
        </div>
      </Section>
    </article>
  )
}
