import type { Dictionary } from '@/i18n/dictionaries/es'

export function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer className="shell flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-ink-2">
      <span>© {new Date().getFullYear()} Irguing Frautes, Madrid</span>
      <a href="https://github.com/Irguing/irguing.dev" target="_blank" rel="noopener noreferrer" className="more-link mt-0">{dict.footer.source}</a>
    </footer>
  )
}
