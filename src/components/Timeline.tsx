import { isCurrent, type ExperienceEntry } from '@/data/experience'

export function Timeline({
  entries,
  moreLabel,
  expandable = false,
  headingLevel = 3,
}: {
  entries: ExperienceEntry[]
  moreLabel: string
  /** Full page: shows the location and each job's highlights in a native <details>. */
  expandable?: boolean
  /** Keeps the heading order valid: 2 right under the page h1, 3 under a section h2. */
  headingLevel?: 2 | 3
}) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <ol className="timeline">
      {entries.map((entry) => (
        <li key={`${entry.company}-${entry.dates}`} className={isCurrent(entry.dates) ? 'timeline-item timeline-now' : 'timeline-item'}>
          <Heading className="timeline-company">{entry.company}</Heading>
          <p className="timeline-dates">{entry.dates}</p>
          <p className="timeline-role">{entry.role}</p>
          {expandable ? <p className="timeline-place">{entry.location}</p> : null}
          {entry.context ? <p className="timeline-context">{entry.context}</p> : null}
          {expandable ? (
            <details className="timeline-more">
              <summary>{moreLabel}</summary>
              <ul>
                {entry.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            </details>
          ) : null}
        </li>
      ))}
    </ol>
  )
}
