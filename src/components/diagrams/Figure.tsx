import type { ReactNode } from 'react'

export function Figure({ id, title, desc, viewBox, children }: { id: string; title: string; desc: string; viewBox: string; children: ReactNode }) {
  return (
    <figure className="my-8 overflow-x-auto rounded-2xl border-[1.5px] border-line/25 p-4">
      <svg viewBox={viewBox} role="img" aria-labelledby={`${id}-title ${id}-desc`} className="h-auto w-full min-w-[560px]">
        <title id={`${id}-title`}>{title}</title>
        <desc id={`${id}-desc`}>{desc}</desc>
        <defs>
          <marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="dg-arrow" />
          </marker>
        </defs>
        {children}
      </svg>
      <figcaption className="mt-3 text-sm text-ink-2">{title}</figcaption>
    </figure>
  )
}
