import { isCurrent, type ExperienceEntry } from '@/data/experience'

/**
 * Recent jobs on the home page: one native <details> card each, so they open without JavaScript.
 * The current job is tinted ginger and labelled "now"; its dot pulses three times on load (motion.css).
 */
export function JobCards({ entries, nowLabel }: { entries: ExperienceEntry[]; nowLabel: string }) {
  return (
    <ul className="jobs">
      {entries.map((entry) => {
        const now = isCurrent(entry.dates)
        return (
          <li key={`${entry.company}-${entry.dates}`}>
            <details className={now ? 'job job--now' : 'job'}>
              <summary>
                <span className="job__when">{entry.dates}</span>
                <span className="job__who">
                  <span className="job__company">{entry.company}</span>
                  {now ? <span className="job__now">{nowLabel}</span> : null}
                  <span className="job__role">{entry.role}</span>
                </span>
                <span className="job__chev" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 5l4 4 4-4" />
                  </svg>
                </span>
              </summary>
              <ul className="job__more">
                {entry.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            </details>
          </li>
        )
      })}
    </ul>
  )
}
