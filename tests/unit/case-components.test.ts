import { describe, it, expect } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { CtjArchitecture } from '@/components/diagrams/CtjArchitecture'
import { EventHubFlow } from '@/components/diagrams/EventHubFlow'
import { Piece } from '@/components/mdx/Pieces'

const idsIn = (html: string) => [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])

describe('case diagrams', () => {
  const diagrams = [['CtjArchitecture', CtjArchitecture], ['EventHubFlow', EventHubFlow]] as const
  for (const [name, Diagram] of diagrams) {
    it(`${name} has a wide and a narrow SVG, with unique ids and no forced width`, () => {
      const html = renderToStaticMarkup(createElement(Diagram, { lang: 'es' }))
      expect(html.match(/<svg/g)).toHaveLength(2)
      expect(html).toMatch(/<svg[^>]*class="[^"]*dg-wide/)
      expect(html).toMatch(/<svg[^>]*class="[^"]*dg-narrow/)
      expect(html).not.toContain('min-w-')
      expect(html).not.toContain('overflow-x-auto')
      const ids = idsIn(html)
      expect(new Set(ids).size).toBe(ids.length)
      for (const [, ref] of html.matchAll(/url\(#([^)]+)\)/g)) expect(ids).toContain(ref)
      for (const [, refs] of html.matchAll(/aria-labelledby="([^"]+)"/g)) {
        for (const ref of refs.split(' ')) expect(ids).toContain(ref)
      }
    })
  }
})

describe('Piece', () => {
  it('renders the title, the text and the stack, and marks the accent piece', () => {
    const html = renderToStaticMarkup(createElement(Piece, { title: 'Hub de eventos', stack: ['cron'], accent: true }, 'Entre la web app y el CRM.'))
    expect(html).toContain('class="piece piece--accent"')
    expect(html).toContain('<h3>Hub de eventos</h3>')
    expect(html).toContain('<p>Entre la web app y el CRM.</p>')
    expect(html).toContain('<li>cron</li>')
  })
  it('renders no stack list when there is no stack', () => {
    const html = renderToStaticMarkup(createElement(Piece, { title: 'Validaciones en el build' }, 'Enlaces rotos.'))
    expect(html).toContain('class="piece"')
    expect(html).not.toContain('<ul')
  })
})
