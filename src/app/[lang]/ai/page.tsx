import type { Metadata } from 'next'
import { langFrom } from '@/i18n/params'
import { getDictionary } from '@/i18n/get-dictionary'
import { pageMetadata } from '@/seo/metadata'
import { aiBodies } from '@/content/bodies'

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
    <article className="mx-auto max-w-3xl px-6 pb-16 pt-6">
      <h1 className="font-display text-5xl sm:text-6xl">{dict.ai.title}</h1>
      <div className="prose mt-8 text-lg">
        <Body />
      </div>
    </article>
  )
}
