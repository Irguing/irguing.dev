import { ViewTransition } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { Locale } from '@/i18n/config'
import type { CaseStudy } from '@/content/cases'

/**
 * The whole card is the link. The screenshot shares its view-transition name with the case
 * page's hero image, so navigating morphs one into the other.
 */
export function CaseCard({ study, lang, peek }: { study: CaseStudy; lang: Locale; peek: string }) {
  const copy = study.copy[lang]
  const featured = study.variant === 'featured'
  return (
    <Link href={`/${lang}/work/${study.slug}`} className={`case-card case-card--${study.variant}`}>
      <ViewTransition name={`case-shot-${study.slug}`} share="morph" default="none">
        <div className="case-card__shot">
          <Image
            src={study.image.src}
            alt={copy.imageAlt}
            width={study.image.width}
            height={study.image.height}
            sizes={featured ? '(min-width: 860px) 700px, 100vw' : '(min-width: 860px) 340px, 100vw'}
          />
        </div>
      </ViewTransition>
      <h3 className="case-card__name">{study.name}</h3>
      <p className="case-card__tagline">{copy.tagline}</p>
      {featured ? (
        <p className="case-card__meta">
          {copy.role}
          <br />
          {copy.period}
        </p>
      ) : null}
      <span className="case-card__peek" aria-hidden="true">{peek}</span>
    </Link>
  )
}
