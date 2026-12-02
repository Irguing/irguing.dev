import Image from 'next/image'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries/es'
import { getNote } from '@/content/notes'
import { CvButton } from './CvButton'
import { GitHubButton } from './GitHubButton'
import { MarginNote, noteFor } from './MarginNote'
import { Section } from './Section'

const STACK = ['React', 'Next.js', 'Node', 'TypeScript']

export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const photoNote = getNote(lang, 'hero.photo')
  return (
    <Section labelledBy="hero-title" note={noteFor(lang, 'hero.scan', 1)}>
      <div className="hero">
        <div>
          <p className="hero-role">{dict.hero.role}</p>
          <h1 id="hero-title" className="hero-title">{dict.hero.title}</h1>
          <p className="lead">
            {dict.hero.leadBefore}
            <mark>{dict.hero.leadMark}</mark>
            {dict.hero.leadAfter}
          </p>
          <ul className="chips" aria-label={dict.hero.stackLabel}>
            {[...STACK, dict.hero.remote].map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className="hero-ctas">
            <CvButton lang={lang} label={dict.hero.ctaCv} />
            <GitHubButton label={dict.hero.ctaGithub} />
          </div>
        </div>
        <figure className="hero-photo">
          <Image src="/images/me/irguing.jpg" alt={dict.hero.photoAlt} width={960} height={1200} preload sizes="(min-width: 860px) 340px, 80vw" />
          {photoNote ? <MarginNote step={3} className="hero-photo-note">{photoNote}</MarginNote> : null}
        </figure>
      </div>
    </Section>
  )
}
