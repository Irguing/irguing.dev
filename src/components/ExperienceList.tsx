import type { ExperienceEntry } from '@/data/experience'

export function ExperienceList({
  entries,
  withBullets,
  headingLevel = 3,
}: {
  entries: ExperienceEntry[]
  withBullets: boolean
  /** Keeps the heading order valid: 2 right under the page h1, 3 under a section h2. */
  headingLevel?: 2 | 3
}) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <ol className="space-y-8">
      {entries.map((entry) => (
        <li key={`${entry.company}-${entry.dates}`} className="border-l-2 border-line pl-5">
          <p className="text-sm text-muted">{entry.dates} · {entry.location}</p>
          <Heading className="mt-1 text-lg font-semibold">{entry.role} · {entry.company}</Heading>
          {entry.context ? <p className="mt-1 text-sm italic text-muted">{entry.context}</p> : null}
          {withBullets ? (
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted">
              {entry.bullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
          ) : null}
        </li>
      ))}
    </ol>
  )
}
