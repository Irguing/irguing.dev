import type { Dictionary } from '@/i18n/dictionaries/es'

/** Group ids; their labels live in the dictionaries (home.techGroups). */
export type GroupId = keyof Dictionary['home']['techGroups']

/**
 * One technology. `icon` is the file name in public/tech/ without ".svg".
 * Every entry is backed by Carrera's data/cv.md or data/experiencia-notas.md (confirmed 2026-12-02).
 * `learning` marks a technology the owner is still studying (shown as "in progress").
 */
export type Tech = { name: string; icon: string; learning?: true }

const tech = (name: string, icon: string): Tech => ({ name, icon })

/** The wall: what weighs most for the roles the owner applies to. Order approved on 2026-12-02. */
export const featured: Tech[] = [
  tech('React', 'react'),
  tech('Next.js', 'nextdotjs'),
  tech('TypeScript', 'typescript'),
  tech('Node.js', 'nodedotjs'),
  tech('PHP', 'php'),
  tech('PostgreSQL', 'postgresql'),
  tech('Prisma', 'prisma'),
  tech('MySQL', 'mysql'),
  tech('Vercel', 'vercel'),
  tech('Docker', 'docker'),
  tech('GitHub', 'github'),
  tech('Vitest', 'vitest'),
  tech('Claude', 'claude'),
  tech('WordPress', 'wordpress'),
  tech('WooCommerce', 'woocommerce'),
  tech('WhatsApp API', 'whatsapp'),
]

export const groups: { id: GroupId; items: Tech[] }[] = [
  { id: 'frontend', items: [tech('Astro', 'astro'), tech('Tailwind CSS', 'tailwindcss'), tech('JavaScript', 'javascript'), tech('HTML5', 'html5'), tech('CSS', 'css'), tech('MDX', 'mdx')] },
  { id: 'data', items: [tech('MariaDB', 'mariadb'), tech('Neon', 'neon'), tech('Upstash Redis', 'upstash')] },
  { id: 'testing', items: [tech('Playwright', 'playwright'), tech('PHPUnit', 'phpunit'), tech('Lighthouse', 'lighthouse')] },
  { id: 'infra', items: [tech('Git', 'git'), tech('GitHub Actions', 'githubactions'), { name: 'Azure', icon: 'azure', learning: true }] },
  { id: 'integrations', items: [tech('eBay APIs', 'ebay'), tech('Meta (Graph API, Pixel)', 'meta'), tech('Google Places API', 'googlemaps'), tech('Google Analytics', 'googleanalytics')] },
  { id: 'ai', items: [tech('Codex (OpenAI)', 'openai'), tech('MCP', 'modelcontextprotocol')] },
  { id: 'commerce', items: [tech('Shopify', 'shopify'), tech('Stripe', 'stripe'), tech('PrestaShop', 'prestashop'), tech('Joomla', 'joomla'), tech('Wix', 'wix'), tech('LearnDash', 'learndash'), tech('Perfex CRM', 'perfex')] },
  { id: 'design', items: [tech('Photoshop', 'photoshop'), tech('Illustrator', 'illustrator'), tech('Premiere Pro', 'premierepro')] },
  { id: 'support', items: [tech('Microsoft 365', 'microsoft365'), tech('Intune / Autopilot', 'intune'), tech('Windows 11', 'windows11'), tech('Active Directory', 'activedirectory'), tech('SCCM', 'sccm'), tech('ServiceNow', 'servicenow'), tech('MikroTik', 'mikrotik')] },
  { id: 'work', items: [tech('Jira', 'jira'), tech('Trello', 'trello'), tech('Slack', 'slack')] },
]

export const allTechnologies: Tech[] = [...featured, ...groups.flatMap((g) => g.items)]
