import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { locales, isLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { pageMetadata } from '@/seo/metadata'
import { cases, getCase } from '@/content/cases'
import { caseBodies } from '@/content/bodies'

type Props = { params: Promise<{ lang: string; slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return locales.flatMap((lang) => cases.map((c) => ({ lang, slug: c.slug })))
}

async function resolve(params: Props['params']) {
  const { lang, slug } = await params
  const study = getCase(slug)
  if (!isLocale(lang) || !study) notFound()
  return { lang, study }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, study } = await resolve(params)
  return pageMetadata({ lang, path: `/work/${study.slug}`, title: `${study.name} · Irguing Frautes`, description: study.copy[lang].summary })
}

export default async function WorkPage({ params }: Props) {
  const { lang, study } = await resolve(params)
  const dict = getDictionary(lang)
  const copy = study.copy[lang]
  const Body = caseBodies[lang][study.slug]
  return (
    <article className="mx-auto max-w-3xl px-6 pb-16 pt-6">
      <Link href={`/${lang}#work`} className="text-sm text-muted underline underline-offset-4 hover:text-fg">← {dict.work.back}</Link>
      <p className="mt-10 text-sm text-muted">{copy.period}</p>
      <h1 className="mt-2 font-display text-5xl sm:text-6xl">{study.name}</h1>
      <p className="mt-5 text-lg text-muted">{copy.summary}</p>
      <dl className="mt-8 grid gap-6 text-sm sm:grid-cols-2">
        <div>
          <dt className="font-semibold">{dict.work.role}</dt>
          <dd className="mt-1 text-muted">{copy.role}</dd>
        </div>
        <div>
          <dt className="font-semibold">{dict.work.stack}</dt>
          <dd className="mt-1 text-muted">{study.stack.join(' · ')}</dd>
        </div>
      </dl>
      {study.liveUrl ? (
        <a href={study.liveUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block font-semibold text-accent underline underline-offset-4">
          {dict.work.live} ↗
        </a>
      ) : null}
      <Image
        src={study.image.src}
        alt={copy.imageAlt}
        width={study.image.width}
        height={study.image.height}
        priority
        sizes="(min-width: 768px) 720px, 100vw"
        className="mt-10 rounded-xl border border-line"
      />
      <div className="prose mt-6">
        <Body />
      </div>
    </article>
  )
}
