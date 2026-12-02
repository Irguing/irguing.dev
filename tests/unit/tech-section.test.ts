import { describe, it, expect } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { TechSection } from '@/components/TechSection'
import { getDictionary } from '@/i18n/get-dictionary'
import { allTechnologies } from '@/content/technologies'

describe('TechSection', () => {
  const html = renderToStaticMarkup(createElement(TechSection, { lang: 'es', dict: getDictionary('es') }))

  it('renders the title, the note and every technology by name', () => {
    expect(html).toContain('id="tech"')
    expect(html).toContain('>Tecnologías<')
    expect(html).toContain('arriba, lo de cada día')
    for (const t of allTechnologies) expect(html, t.name).toContain(`>${t.name}<`)
  })

  it('puts 16 tiles on the wall', () => {
    const wall = html.slice(html.indexOf('class="tech-wall"'), html.indexOf('class="tech-groups"'))
    expect(wall.match(/class="tech-tile"/g)).toHaveLength(16)
  })

  it('uses decorative icons only: one per technology, all with an empty alt', () => {
    const imgs = html.match(/<img[^>]*>/g) ?? []
    expect(imgs).toHaveLength(57)
    for (const img of imgs) expect(img).toContain('alt=""')
  })

  it('shows "en curso" once, next to Azure', () => {
    expect(html.match(/class="tech-learning"/g)).toHaveLength(1)
    expect(html).toMatch(/>Azure<span class="tech-learning">en curso<\/span>/)
  })
})
