'use client'
import { useId, useState, type CSSProperties } from 'react'
import { isCurrent, type ExperienceEntry } from '@/data/experience'
import { JobCards } from './JobCards'

/** One job with its range already computed on the server, in fractional years. */
export type ChartRow = { entry: ExperienceEntry; start: number; end: number }
export type ChartLabels = { label: string; now: string; dev: string; support: string }

const SUPPORT = /soporte|support/i
const kind = (entry: ExperienceEntry) => (isCurrent(entry.dates) ? 'now' : SUPPORT.test(entry.role) ? 'support' : 'dev')

/**
 * Every job as a bar on a ruler of years, oldest first, so length and overlaps read at a glance.
 * Each row is a button; the selected job's card opens below. Hidden below 860px (the page shows the list).
 */
export function ExperienceChart({ rows, labels, nowLabel }: { rows: ChartRow[]; labels: ChartLabels; nowLabel: string }) {
  const from = Math.floor(Math.min(...rows.map((row) => row.start)))
  const to = Math.ceil(Math.max(...rows.map((row) => row.end)))
  const pct = (year: number) => ((year - from) / (to - from)) * 100
  const ticks = Array.from({ length: Math.floor((to - from) / 2) + 1 }, (_, k) => from + k * 2)
  const ordered = rows.map((row, index) => ({ row, index })).sort((a, b) => a.row.start - b.row.start || a.row.end - b.row.end)
  const [selected, setSelected] = useState(() => Math.max(0, rows.findIndex((row) => isCurrent(row.entry.dates))))
  const detailId = useId()
  const swatch = (color: string) => ({ '--swatch': color }) as CSSProperties

  return (
    <div className="chart" style={{ '--year': `${100 / (to - from)}%` } as CSSProperties}>
      <div role="group" aria-label={labels.label}>
        <div className="chart__ruler" aria-hidden="true">
          {ticks.map((year) => <span key={year} className="chart__tick" style={{ left: `${pct(year)}%` }}>{year}</span>)}
        </div>
        <ul className="chart__rows">
          {ordered.map(({ row, index }) => (
            <li key={`${row.entry.company}-${row.entry.dates}`}>
              <button
                type="button"
                className="chart__row"
                aria-pressed={index === selected}
                aria-controls={detailId}
                onClick={() => setSelected(index)}
              >
                <span className="chart__label">
                  {row.entry.company}
                  <span className="sr-only">, {row.entry.dates}</span>
                </span>
                <span className="chart__track" aria-hidden="true">
                  <span
                    className={`chart__bar chart__bar--${kind(row.entry)}`}
                    style={{ left: `${pct(row.start)}%`, width: `${pct(row.end) - pct(row.start)}%` }}
                  />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <ul className="chart__legend">
        <li style={swatch('var(--ginger)')}>{labels.now}</li>
        <li style={swatch('var(--ice-bg)')}>{labels.dev}</li>
        <li style={swatch('var(--review-bg)')}>{labels.support}</li>
      </ul>
      <div id={detailId} className="chart__detail" aria-live="polite">
        <JobCards key={selected} entries={[rows[selected].entry]} nowLabel={nowLabel} open showPlace />
      </div>
    </div>
  )
}
