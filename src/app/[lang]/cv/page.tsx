import type { Metadata } from 'next'
import { langFrom } from '@/i18n/params'
import { getDictionary } from '@/i18n/get-dictionary'
import { pageMetadata } from '@/seo/metadata'
import { Section } from '@/components/Section'
import { CvButton } from '@/components/CvButton'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await langFrom(params)
  const dict = getDictionary(lang)
  return pageMetadata({ lang, path: '/cv', title: dict.meta.cvTitle, description: dict.meta.cvDescription })
}

export default async function CvPage({ params }: Props) {
  const lang = await langFrom(params)
  const dict = getDictionary(lang)
  return (
    <div className="shell pb-16">
      <Section labelledBy="cv-title">
        <h1 id="cv-title" className="page-title">{dict.cv.title}</h1>
        <p className="lead mt-4">{dict.cv.intro}</p>
        <ul className="mt-8 flex flex-wrap gap-4">
          <li><CvButton lang="es" label={dict.cv.es} big /></li>
          <li><CvButton lang="en" label={dict.cv.en} big /></li>
        </ul>
      </Section>
    </div>
  )
}
