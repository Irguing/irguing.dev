import type { ReactNode } from 'react'
import type { Locale } from '@/i18n/config'
import type { NoteId } from '@/content/notes'
import { Section } from '@/components/Section'
import { noteFor } from '@/components/MarginNote'

/** One section of a case-study MDX body: the text in the main column and, optionally, its margin note. */
export function CaseSection({ lang, note, children }: { lang: Locale; note?: NoteId; children: ReactNode }) {
  return <Section note={note ? noteFor(lang, note) : undefined}>{children}</Section>
}
