import type { ReactNode } from 'react'

/** "What I built" as cards: one column, two from 700px. The accent piece spans both, so put it first or last. */
export function Pieces({ children }: { children: ReactNode }) {
  return <div className="pieces">{children}</div>
}

/** One card. In MDX keep the text on the same line as the tag, or MDX wraps it in a second <p>. */
export function Piece({ title, stack = [], accent = false, children }: { title: string; stack?: string[]; accent?: boolean; children?: ReactNode }) {
  return (
    <article className={accent ? 'piece piece--accent' : 'piece'}>
      <h3>{title}</h3>
      <p>{children}</p>
      {stack.length ? (
        <ul className="piece__stack" aria-label="Stack">
          {stack.map((item) => <li key={item}>{item}</li>)}
        </ul>
      ) : null}
    </article>
  )
}
