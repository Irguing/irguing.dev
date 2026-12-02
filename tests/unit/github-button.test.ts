import { describe, it, expect } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { GitHubButton } from '@/components/GitHubButton'
import contact from '@/data/contact.json'

describe('GitHubButton', () => {
  const html = renderToStaticMarkup(createElement(GitHubButton, { label: 'Ver mi GitHub' }))

  it('links to the GitHub profile from contact.json', () => {
    expect(contact.github).toBe('https://github.com/Irguing')
    expect(html).toContain(`href="${contact.github}"`)
  })

  it('opens in a new tab without leaking the opener', () => {
    expect(html).toContain('target="_blank"')
    expect(html).toContain('rel="noopener noreferrer"')
  })

  it('shows the label and keeps its icons out of the accessibility tree', () => {
    expect(html).toContain('Ver mi GitHub')
    const svgs = html.match(/<svg[^>]*>/g) ?? []
    expect(svgs).toHaveLength(2)
    for (const svg of svgs) expect(svg).toContain('aria-hidden="true"')
  })
})
