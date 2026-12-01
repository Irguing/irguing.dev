import { describe, it, expect } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { CtjArchitecture } from '@/components/diagrams/CtjArchitecture'
import { EventHubFlow } from '@/components/diagrams/EventHubFlow'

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
