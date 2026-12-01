import type { Dictionary } from '@/i18n/dictionaries/es'

export function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer className="mx-auto flex max-w-5xl flex-wrap justify-between gap-4 border-t border-line px-6 py-8 text-sm text-muted">
      <span>© {new Date().getFullYear()} Irguing Frautes</span>
      <a href="https://github.com/Irguing/irguing.dev" className="underline underline-offset-4 hover:text-fg">{dict.footer.source}</a>
    </footer>
  )
}
