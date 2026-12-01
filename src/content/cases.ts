import type { Locale } from '@/i18n/config'

export type CaseSlug = 'ctj' | 'clinica-barragan' | 'island-surf-bali'
/** Visual weight of the case card: one featured case, then a tinted one and an outlined one. */
export type CaseVariant = 'featured' | 'tinted' | 'outline'
/** A figure shown big under the screenshot. Every value comes from the case's own text. */
export type CaseStat = { value: string; label: string }

export type CaseStudy = {
  slug: CaseSlug
  name: string
  variant: CaseVariant
  liveUrl: string | null
  stack: string[]
  image: { src: string; width: number; height: number }
  stats: Record<Locale, CaseStat[]>
  copy: Record<Locale, { tagline: string; summary: string; role: string; period: string; imageAlt: string }>
}

export const cases: CaseStudy[] = [
  {
    slug: 'ctj',
    name: 'Compro Tus Juegos',
    variant: 'featured',
    liveUrl: 'https://app.comprotusjuegos.com',
    stack: ['Next.js', 'React', 'TypeScript', 'Prisma', 'PostgreSQL (Neon)', 'Vercel', 'PHP', 'Perfex CRM', 'MariaDB', 'eBay APIs', 'WhatsApp Cloud API'],
    image: { src: '/images/work/ctj.png', width: 1440, height: 900 },
    stats: {
      es: [
        { value: 'días → horas', label: 'calificar lotes para envío a Miami' },
        { value: '~969', label: 'tests automatizados en la web app' },
        { value: '~10', label: 'usuarios diarios en el CRM' },
      ],
      en: [
        { value: 'days → hours', label: 'grading lots for shipment to Miami' },
        { value: '~969', label: 'automated tests in the web app' },
        { value: '~10', label: 'daily users on the CRM' },
      ],
    },
    copy: {
      es: {
        tagline: 'Web app, CRM e integraciones con eBay y WhatsApp',
        summary: 'La plataforma completa de un negocio de compraventa de videojuegos: de cotizar por WhatsApp y llevar el stock en hojas de cálculo a un sistema propio en producción.',
        role: 'Único desarrollador y responsable técnico',
        period: '2021 – actualidad',
        imageAlt: 'Página de inicio de la web app de Compro Tus Juegos',
      },
      en: {
        tagline: 'Web app, CRM, and eBay and WhatsApp integrations',
        summary: 'The whole platform of a video game resale business: from quotes over WhatsApp and stock in spreadsheets to its own system in production.',
        role: 'Sole developer and technical lead',
        period: '2021 – present',
        imageAlt: 'Home page of the Compro Tus Juegos web app',
      },
    },
  },
  {
    slug: 'clinica-barragan',
    name: 'Clínica Barragán',
    variant: 'tinted',
    liveUrl: 'https://clinicabarragan.es',
    stack: ['Astro 5', 'React 19', 'Vercel', 'Vercel Functions', 'JSON-LD', 'AVIF / WebP'],
    image: { src: '/images/work/clinica-barragan-medicina.png', width: 1440, height: 900 },
    stats: {
      es: [
        { value: '55', label: 'fichas de tratamiento con JSON-LD' },
        { value: '588', label: 'imágenes en AVIF y WebP' },
        { value: '45', label: 'vídeos en AV1, VP9 y H.264' },
      ],
      en: [
        { value: '55', label: 'treatment pages with JSON-LD' },
        { value: '588', label: 'images in AVIF and WebP' },
        { value: '45', label: 'videos in AV1, VP9 and H.264' },
      ],
    },
    copy: {
      es: {
        tagline: 'De un WordPress sin parches a Astro',
        summary: 'Rediseño y migración de la web de una clínica de cirugía y medicina estética en Madrid, sin perder SEO y reproduciendo el diseño con precisión.',
        role: 'Desarrollador full stack (freelance)',
        period: 'sep – nov 2026',
        imageAlt: 'Sección de medicina estética de clinicabarragan.es, con seis tratamientos en una rejilla',
      },
      en: {
        tagline: 'From unpatched WordPress to Astro',
        summary: "Redesign and migration of a Madrid cosmetic surgery clinic's website, keeping its SEO and building the design to the pixel.",
        role: 'Full stack developer (freelance)',
        period: 'Sep – Nov 2026',
        imageAlt: 'The aesthetic medicine section of clinicabarragan.es, with six treatments in a grid',
      },
    },
  },
  {
    slug: 'island-surf-bali',
    name: 'Island Surf Bali',
    variant: 'outline',
    liveUrl: 'https://islandsurfbali.com',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'MDX', 'Upstash Redis', 'Google Places API', 'Vitest', 'Playwright', 'GitHub Actions'],
    image: { src: '/images/work/island-surf-bali.png', width: 1440, height: 900 },
    stats: {
      es: [
        { value: '79', label: 'tests unitarios con Vitest' },
        { value: '36', label: 'tests end-to-end con Playwright y axe' },
      ],
      en: [
        { value: '79', label: 'unit tests with Vitest' },
        { value: '36', label: 'end-to-end tests with Playwright and axe' },
      ],
    },
    copy: {
      es: {
        tagline: 'Reservas por WhatsApp y una web lista para los marketplaces',
        summary: 'La web de una escuela de surf en Canggu (Bali), pensada para convertir visitas en reservas por WhatsApp y para mostrar la legitimidad que piden GetYourGuide, Viator y TripAdvisor.',
        role: 'Desarrollador full stack (freelance)',
        period: 'ago – sep 2026',
        imageAlt: 'Página de inicio de islandsurfbali.com',
      },
      en: {
        tagline: 'WhatsApp bookings and a site ready for the marketplaces',
        summary: 'The website of a surf school in Canggu (Bali), built to turn visits into WhatsApp bookings and to show the legitimacy GetYourGuide, Viator and TripAdvisor look for.',
        role: 'Full stack developer (freelance)',
        period: 'Aug – Sep 2026',
        imageAlt: 'Home page of islandsurfbali.com',
      },
    },
  },
]

export function getCase(slug: string): CaseStudy | undefined {
  return cases.find((c) => c.slug === slug)
}

/** The case after `slug`, looping back to the first one. */
export function nextCase(slug: CaseSlug): CaseStudy {
  const index = cases.findIndex((c) => c.slug === slug)
  return cases[(index + 1) % cases.length]
}
