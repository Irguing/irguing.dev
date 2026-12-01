import type { CSSProperties } from 'react'
import type { CaseStat } from '@/content/cases'

/** The case's figures, big, under the screenshot. The first tile is ginger, the rest ice. */
export function CaseStats({ stats }: { stats: CaseStat[] }) {
  return (
    <ul className="case-stats" data-testid="case-stats" style={{ '--cols': stats.length } as CSSProperties}>
      {stats.map((stat) => (
        <li key={stat.label} className="case-stat">
          <strong className="case-stat__value">{stat.value}</strong>
          <span className="case-stat__label">{stat.label}</span>
        </li>
      ))}
    </ul>
  )
}
