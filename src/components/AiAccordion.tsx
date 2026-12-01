'use client'

import { useId, useState } from 'react'

/** Index of "Review": its own tint, and its number in ice instead of ginger when open. */
const REVIEW_STEP = 4
/** Hover opens a step only where the panels sit in a row and a real pointer exists. */
const HOVER_QUERY = '(hover: hover) and (min-width: 1100px)'

/**
 * The six AI workflow steps as an accordion: exactly one step open at a time.
 * The server renders step 1 open, so without JavaScript the section still reads.
 */
export function AiAccordion({ steps }: { steps: { name: string; detail: string }[] }) {
  const [open, setOpen] = useState(0)
  const id = useId()

  function openOnHover(index: number) {
    if (window.matchMedia(HOVER_QUERY).matches) setOpen(index)
  }

  return (
    <ol className="ai-acc">
      {steps.map((step, index) => {
        const isOpen = index === open
        const className = ['ai-acc__item', isOpen ? 'is-open' : '', index === REVIEW_STEP ? 'is-review' : ''].filter(Boolean).join(' ')
        return (
          <li key={step.name} className={className} onMouseEnter={() => openOnHover(index)}>
            <button
              type="button"
              className="ai-acc__panel"
              aria-expanded={isOpen}
              aria-controls={`${id}-${index}`}
              onClick={() => setOpen(index)}
            >
              <span className="ai-acc__n" aria-hidden="true">{index + 1}</span>
              <span className="ai-acc__name">{step.name}</span>
            </button>
            <div id={`${id}-${index}`} className="ai-acc__body">
              <strong aria-hidden="true">{step.name}</strong>
              <p>{step.detail}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
