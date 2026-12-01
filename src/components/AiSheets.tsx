import type { Locale } from '@/i18n/config'
import { aiSheets, EXAMPLE_URL, type SheetTone } from '@/content/ai-sheets'
import { getNote, type NoteId } from '@/content/notes'
import { MarginNote } from './MarginNote'

/** Decorative prefixes; screen readers get the line itself. */
const PREFIX: Partial<Record<SheetTone, string>> = { cmd: '$ ', del: '- ', add: '+ ' }
const REVIEW_STEP = 4

/** The six steps of the method, each with a literal excerpt of the document that step produces. */
export function AiSheets({ lang, steps }: { lang: Locale; steps: { name: string; detail: string }[] }) {
  return (
    <ol className="sheets">
      {steps.map((step, index) => {
        const sheet = aiSheets[index]
        const note = getNote(lang, `ai.step${index + 1}` as NoteId)
        const variant = sheet.terminal ? ' sheet--term' : index === REVIEW_STEP ? ' sheet--review' : ''
        return (
          <li key={step.name} className="sheet-step">
            <h3 className="sheet-step__title">
              <span className="sheet-step__n" aria-hidden="true">{index + 1}</span>
              {step.name}
            </h3>
            <p className="sheet-step__detail">{step.detail}</p>
            <figure className={`sheet${variant}`}>
              <figcaption className="sheet__file">
                <a href={`${EXAMPLE_URL}/${sheet.file}`} target="_blank" rel="noopener noreferrer">{sheet.file}</a>
              </figcaption>
              <pre className="sheet__body">
                {sheet.lines.map((line, j) => (
                  <span key={j} className={line.tone ? `sheet__line is-${line.tone}` : 'sheet__line'}>
                    {line.tone && PREFIX[line.tone] ? <span className="sheet__mark" aria-hidden="true">{PREFIX[line.tone]}</span> : null}
                    {line.text}
                  </span>
                ))}
              </pre>
            </figure>
            {note ? <MarginNote>{note}</MarginNote> : null}
          </li>
        )
      })}
    </ol>
  )
}
