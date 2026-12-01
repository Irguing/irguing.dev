import type { ReactNode } from 'react'

type Layout = { viewBox: string; children: ReactNode }

/**
 * A case-study diagram drawn twice: `wide` from 640px up and `narrow` (stacked top to bottom) below.
 * prose.css hides one with display:none, so a screen reader announces only the visible one.
 * Arrow markers are `#<id>-arrow` in the wide SVG and `#<id>-narrow-arrow` in the narrow one.
 */
export function Figure({ id, title, desc, wide, narrow }: { id: string; title: string; desc: string; wide: Layout; narrow: Layout }) {
  return (
    <figure className="my-8 rounded-2xl border-[1.5px] border-line/25 p-4">
      <Drawing id={id} className="dg-wide" title={title} desc={desc} layout={wide} />
      <Drawing id={`${id}-narrow`} className="dg-narrow" title={title} desc={desc} layout={narrow} />
      <figcaption className="mt-3 text-sm text-ink-2">{title}</figcaption>
    </figure>
  )
}

function Drawing({ id, className, title, desc, layout }: { id: string; className: string; title: string; desc: string; layout: Layout }) {
  return (
    <svg viewBox={layout.viewBox} role="img" aria-labelledby={`${id}-title ${id}-desc`} className={`${className} h-auto w-full`}>
      <title id={`${id}-title`}>{title}</title>
      <desc id={`${id}-desc`}>{desc}</desc>
      <defs>
        <marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" className="dg-arrow" />
        </marker>
      </defs>
      {layout.children}
    </svg>
  )
}
