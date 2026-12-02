import type { Locale } from '@/i18n/config'

/** Every place a margin note can appear. */
export const noteIds = [
  'hero.scan',
  'hero.photo',
  'home.work',
  'home.ai',
  'home.experience',
  'home.tech',
  'contact.cat',
  'case.ctj',
  'case.clinica-barragan',
  'case.island-surf-bali',
  'case.ctj.problem',
  'case.clinica-barragan.build',
  'case.island-surf-bali.problem',
  'ai.step1',
  'ai.step2',
  'ai.step3',
  'ai.step4',
  'ai.step5',
  'ai.step6',
] as const

export type NoteId = (typeof noteIds)[number]

/**
 * Margin notes, hand-written in the owner's voice. Only notes the owner approved go here
 * (Task 17); a missing note renders nothing, never a filler.
 */
export const notes: Record<Locale, Partial<Record<NoteId, string>>> = {
  es: {
    'hero.scan': 'en plantilla desde septiembre de 2026; antes, freelance para CTJ desde 2021',
    'hero.photo': 'sí, el del pelo largo soy yo',
    'home.work': 'empieza por CTJ: ahí soy el único desarrollador y todo está en producción',
    'home.ai': 'el paso que más me importa es revisar: quien escribe el código no lo aprueba',
    'home.experience': 'de webs en WordPress en Caracas (2013) a la plataforma completa de un negocio',
    'home.tech': 'arriba, lo de cada día',
    'contact.cat': 'y este es Link (por Zelda), adorablemente loco',
    'case.ctj': 'único desarrollador: arquitectura, hoja de ruta e infraestructura',
    'case.clinica-barragan': 'el WordPress llevaba sin parches desde 2020; en una web sanitaria eso pesa',
    'case.island-surf-bali': 'reservas por WhatsApp: sin formularios ni datos personales que guardar',
    'case.ctj.problem': 'WhatsApp, Excel y Google Sheets, y nada hablaba con nada',
    'case.clinica-barragan.build': 'la paridad con el diseño se comprueba en cada build',
    'case.island-surf-bali.problem': 'lo que miran GetYourGuide, Viator y TripAdvisor, a la vista',
    'ai.step1': 'lo que queda fuera también se escribe',
    'ai.step2': 'cada paso dice cómo comprobar que funciona',
    'ai.step3': 'el agente que construye no tiene que adivinar nada',
    'ai.step4': 'primero el test, y tiene que fallar',
    'ai.step5': 'la corrección vuelve a Construir, con la línea y el arreglo',
    'ai.step6': 'nada está terminado hasta leer la salida',
  },
  en: {
    'hero.scan': 'on staff since September 2026; before that, freelancing for CTJ since 2021',
    'hero.photo': "yes, I'm the one with the long hair",
    'home.work': "start with CTJ: I'm the only developer there and all of it is in production",
    'home.ai': 'the step I care about most is review: whoever writes the code never approves it',
    'home.experience': 'from WordPress sites in Caracas (2013) to the whole platform of a business',
    'home.tech': 'top row: what I use every day',
    'contact.cat': 'and this is Link (named after Zelda), adorably crazy',
    'case.ctj': 'sole developer: architecture, roadmap and infrastructure',
    'case.clinica-barragan': "the WordPress hadn't been patched since 2020; on a healthcare site that matters",
    'case.island-surf-bali': 'bookings over WhatsApp: no forms and no personal data to store',
    'case.ctj.problem': 'WhatsApp, Excel and Google Sheets, and none of it talked to the rest',
    'case.clinica-barragan.build': 'parity with the design is checked on every build',
    'case.island-surf-bali.problem': 'what GetYourGuide, Viator and TripAdvisor look for, in plain sight',
    'ai.step1': 'what stays out gets written down too',
    'ai.step2': 'every step says how to prove it works',
    'ai.step3': 'the building agent never has to guess',
    'ai.step4': 'test first, and it has to fail',
    'ai.step5': 'the fix goes back to Build, with the line and the change',
    'ai.step6': 'nothing is done until the output is read',
  },
}

export const getNote = (lang: Locale, id: NoteId): string | undefined => notes[lang][id]
