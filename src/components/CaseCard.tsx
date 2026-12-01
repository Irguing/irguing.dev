import Link from 'next/link'
import Image from 'next/image'
import type { Locale } from '@/i18n/config'
import type { CaseStudy } from '@/content/cases'

export function CaseCard({ study, lang, featured = false }: { study: CaseStudy; lang: Locale; featured?: boolean }) {
  const copy = study.copy[lang]
  return (
    <Link
      href={`/${lang}/work/${study.slug}`}
      className={`group block rounded-2xl border p-5 transition-transform hover:-translate-y-0.5 ${featured ? 'md:col-span-2' : ''}`}
      style={{ background: study.variant === 'tinted' ? 'var(--ice-bg)' : study.variant === 'featured' ? 'var(--ginger-bg)' : 'transparent' }}
    >
      <p className="text-sm text-muted">{copy.period}</p>
      <h3 className="mt-1 font-display text-2xl">{study.name}</h3>
      <p className="mt-2 text-muted">{copy.tagline}</p>
      <Image
        src={study.image.src}
        alt={copy.imageAlt}
        width={study.image.width}
        height={study.image.height}
        sizes={featured ? '(min-width: 768px) 640px, 100vw' : '(min-width: 768px) 320px, 100vw'}
        className="mt-4 rounded-lg border border-line"
      />
    </Link>
  )
}
