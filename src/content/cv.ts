import type { Locale } from '@/i18n/config'

/** Public CV PDFs (web variant, without the phone number), copied by Carrera/scripts/sync-portfolio.mjs. */
export const cvFile = (lang: Locale) => `/cv/cv-irguing-frautes-dev-${lang}.pdf`
