import type { Locale } from '@/i18n/config'

/** Every place a margin note can appear. */
export const noteIds = [
  'hero.scan',
  'hero.photo',
  'home.work',
  'home.ai',
  'home.experience',
  'contact.cat',
  'case.ctj',
  'case.clinica-barragan',
  'case.island-surf-bali',
] as const

export type NoteId = (typeof noteIds)[number]

/**
 * Margin notes, hand-written in the owner's voice. Only notes the owner approved go here
 * (Task 17); a missing note renders nothing, never a filler.
 */
export const notes: Record<Locale, Partial<Record<NoteId, string>>> = {
  es: {},
  en: {},
}

export const getNote = (lang: Locale, id: NoteId): string | undefined => notes[lang][id]
