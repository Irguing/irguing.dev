import { describe, it, expect } from 'vitest'
import { notes, noteIds } from '@/content/notes'
import { locales } from '@/i18n/config'

describe('margin notes', () => {
  it('exist in both locales or in neither', () => {
    expect(Object.keys(notes.en).sort()).toEqual(Object.keys(notes.es).sort())
  })
  it('use known ids', () => {
    for (const lang of locales) for (const id of Object.keys(notes[lang])) expect(noteIds).toContain(id)
  })
  it('are short and never empty', () => {
    for (const lang of locales) {
      for (const text of Object.values(notes[lang])) {
        expect(text?.trim().length).toBeGreaterThan(0)
        expect(text!.length).toBeLessThanOrEqual(90)
      }
    }
  })
  it('include the case section notes approved on 2026-12-01', () => {
    const ids = ['case.ctj.problem', 'case.clinica-barragan.build', 'case.island-surf-bali.problem'] as const
    for (const lang of locales) for (const id of ids) expect(notes[lang][id], `${lang} ${id}`).toBeTruthy()
  })
  it('include the technologies note approved on 2026-12-02', () => {
    for (const lang of locales) expect(notes[lang]['home.tech'], lang).toBeTruthy()
  })
})
