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
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#16213A', color: '#EEF2F8', padding: 72 }}>
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 32, fontWeight: 800 }}>
          <div style={{ display: 'flex', width: 22, height: 22, borderRadius: 11, background: '#E9A26A', marginRight: 16 }} />
          Irguing Frautes
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', maxWidth: 1000, fontSize: 72, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>{dict.hero.title}</div>
          <div style={{ display: 'flex', marginTop: 28, fontSize: 30, color: '#B9DDF2' }}>{dict.hero.role}</div>
        </div>
      </div>
    ),
    size,
  )
}
