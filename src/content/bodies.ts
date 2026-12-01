import type { MDXContent } from 'mdx/types'
import type { Locale } from '@/i18n/config'
import type { CaseSlug } from './cases'
import CtjEs from './es/work/ctj.mdx'
import CtjEn from './en/work/ctj.mdx'
import ClinicaEs from './es/work/clinica-barragan.mdx'
import ClinicaEn from './en/work/clinica-barragan.mdx'
import SurfEs from './es/work/island-surf-bali.mdx'
import SurfEn from './en/work/island-surf-bali.mdx'
import AiEs from './es/ai.mdx'
import AiEn from './en/ai.mdx'

export const caseBodies: Record<Locale, Record<CaseSlug, MDXContent>> = {
  es: { ctj: CtjEs, 'clinica-barragan': ClinicaEs, 'island-surf-bali': SurfEs },
  en: { ctj: CtjEn, 'clinica-barragan': ClinicaEn, 'island-surf-bali': SurfEn },
}

export const aiBodies: Record<Locale, MDXContent> = { es: AiEs, en: AiEn }
