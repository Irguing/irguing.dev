import type { Locale } from '@/i18n/config'
import { SITE_URL } from '@/seo/metadata'
import contact from '@/data/contact.json'

export function PersonJsonLd({ lang }: { lang: Locale }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Irguing Frautes',
    jobTitle: 'Lead Full Stack Developer',
    url: `${SITE_URL}/${lang}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Madrid', addressCountry: 'ES' },
    sameAs: [contact.linkedin, contact.github],
    knowsLanguage: ['es', 'en'],
  }
  // Escape "<" so the JSON can never close the script tag.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}
