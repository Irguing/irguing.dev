import Image from 'next/image'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries/es'
import { featured, groups, type Tech } from '@/content/technologies'
import { noteFor } from './MarginNote'
import { Section } from './Section'

const iconSrc = (tech: Tech) => `/tech/${tech.icon}.svg`

/**
 * The technologies section: a wall of 16 brand-colour tiles, then the other 41 by group.
 * Icons are decorative (alt=""): the visible name next to each one is the accessible text.
 * SVGs are served as is (unoptimized), lazy-loaded: the section sits below the first screen.
 */
export function TechSection({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <Section id="tech" labelledBy="tech-title" note={noteFor(lang, 'home.tech')}>
      <h2 id="tech-title" className="section-title">{dict.home.techTitle}</h2>
      <p className="section-intro">{dict.home.techIntro}</p>
      <ul className="tech-wall">
        {featured.map((tech) => (
          <li key={tech.name} className="tech-tile">
            <span className="tech-tile__card">
              <Image src={iconSrc(tech)} alt="" width={38} height={38} unoptimized />
            </span>
            <span className="tech-tile__name">{tech.name}</span>
          </li>
        ))}
      </ul>
      <dl className="tech-groups">
        {groups.map((group) => (
          <div key={group.id} className="tech-group">
            <dt>{dict.home.techGroups[group.id]}</dt>
            <dd>
              <ul>
                {group.items.map((tech) => (
                  <li key={tech.name} className="tech-item">
                    <Image src={iconSrc(tech)} alt="" width={16} height={16} unoptimized />
                    {tech.name}
                    {tech.learning ? <span className="tech-learning">{dict.home.techLearning}</span> : null}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
