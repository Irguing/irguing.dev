import type { ReactNode } from 'react'

/**
 * One row of the page grid: content in the main column, an optional margin note beside it.
 * Below 860px the grid has one column and the note follows the content.
 */
export function Section({ id, labelledBy, note, children }: { id?: string; labelledBy?: string; note?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className="page-row">
      <div className="page-main">{children}</div>
      {note ? <div className="page-margin">{note}</div> : null}
    </section>
  )
}
