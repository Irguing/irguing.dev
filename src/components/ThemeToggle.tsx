'use client'

import { useSyncExternalStore } from 'react'

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}
const getSnapshot = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')
const getServerSnapshot = () => null

export function ThemeToggle({ labels }: { labels: { toDark: string; toLight: string } }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const label = theme === 'light' ? labels.toDark : labels.toLight

  function toggle() {
    const next = theme === 'light' ? 'dark' : 'light'
    const root = document.documentElement
    // layout.css cross-fades colors only while this attribute is set, so the first paint never animates.
    root.dataset.themeAnim = ''
    root.dataset.theme = next
    window.setTimeout(() => {
      delete root.dataset.themeAnim
    }, 400)
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      data-testid="theme-toggle"
      className="theme-toggle grid size-11 place-items-center rounded-full border-[1.5px] border-line text-lg"
    >
      <span aria-hidden="true">{theme === 'light' ? '☾' : '☀'}</span>
    </button>
  )
}
