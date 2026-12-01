import type { CSSProperties, ReactNode } from 'react'
import type { Locale } from '@/i18n/config'
import { getNote, type NoteId } from '@/content/notes'

/**
 * A hand-written note. The text is always in the DOM; motion.css only animates how it appears.
 * `step` orders the home page's load sequence (1, 2, 3...).
 */
export function MarginNote({ children, step, className = '' }: { children: ReactNode; step?: number; className?: string }) {
  const style = step ? ({ '--step': step } as CSSProperties) : undefined
  return (
    <p className={`note ${className}`.trim()} style={style}>
      <span>{children}</span>
    </p>
  )
}

/** The approved note for `id`, or null when there is none. */
export function noteFor(lang: Locale, id: NoteId, step?: number) {
  const text = getNote(lang, id)
  return text ? <MarginNote step={step}>{text}</MarginNote> : null
}
