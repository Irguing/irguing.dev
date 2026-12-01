import { ViewTransition } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { locales, isLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'
import { pageMetadata } from '@/seo/metadata'
import { cases, getCase, nextCase } from '@/content/cases'
import { caseBodies } from '@/content/bodies'
import { noteFor } from '@/components/MarginNote'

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
  const next = nextCase(study.slug)
  return (
    <>
      <div className="reading-progress" aria-hidden="true" />
      <article className="shell pb-16 pt-2">
        <div className="case-layout">
          <header className="case-head">
            <Link href={`/${lang}#work`} className="crumb">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 2L4 7l5 5" />
              </svg>
              {dict.work.back}
            </Link>
            <h1 className="page-title">{study.name}</h1>
            <p className="case-lead">{copy.summary}</p>
          </header>

          <div className="case-aside">
            <div className="case-facts" data-testid="case-facts">
              <dl>
                <dt>{dict.work.role}</dt>
                <dd>{copy.role}</dd>
                <dt>{dict.work.period}</dt>
                <dd>{copy.period}</dd>
                <dt>{dict.work.stack}</dt>
                <dd>
                  <ul className="case-facts__stack">
                    {study.stack.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </dd>
              </dl>
              {study.liveUrl ? (
                <a href={study.liveUrl} target="_blank" rel="noopener noreferrer" className="case-facts__live">{dict.work.live}</a>
              ) : null}
            </div>
            {noteFor(lang, `case.${study.slug}` as const)}
          </div>

          <div className="case-body">
            <ViewTransition name={`case-shot-${study.slug}`} share="morph" default="none">
              <div className={`case-hero case-hero--${study.variant}`}>
                <Image
                  src={study.image.src}
                  alt={copy.imageAlt}
                  width={study.image.width}
                  height={study.image.height}
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 860px) 860px, 100vw"
                />
              </div>
            </ViewTransition>
            <div className="prose mt-8">
              <Body />
            </div>
            <Link href={`/${lang}/work/${next.slug}`} className="next-case" data-testid="next-case">
              <span>
                <small>{dict.work.next}</small>
                <strong>{next.name}</strong>
              </span>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 2l5 5-5 5" />
              </svg>
            </Link>
          </div>
        </div>
      </article>
    </>
  )
}
