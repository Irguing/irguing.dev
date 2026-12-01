import { ImageResponse } from 'next/og'
import { isLocale, locales } from '@/i18n/config'
import { getDictionary } from '@/i18n/get-dictionary'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Irguing Frautes · Lead Full Stack Developer'

// Prerender one card per locale at build time instead of on each request.
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const dict = getDictionary(isLocale(lang) ? lang : 'es')
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#111110', color: '#f3efe7', padding: 72 }}>
        <div style={{ display: 'flex', fontSize: 32, fontWeight: 800 }}>irguing<span style={{ color: '#ff6a2b' }}>.</span>dev</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 76, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>
            <span>{dict.hero.title}</span>
            <span style={{ color: '#ff6a2b' }}>{dict.hero.titleAccent}</span>
          </div>
          <div style={{ display: 'flex', fontSize: 30, color: '#b9b2a6', marginTop: 28 }}>Irguing Frautes · {dict.hero.eyebrow}</div>
        </div>
      </div>
    ),
    size,
  )
}
