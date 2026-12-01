/** Index of "Review" in the steps: the step that sets this workflow apart, drawn in pen blue. */
const REVIEW_STEP = 4

/** The six steps of the AI workflow. Numbered because they are a real sequence. */
export function AiTrack({ steps }: { steps: { name: string; detail: string }[] }) {
  return (
    <ol className="ai-track">
      {steps.map((step, i) => (
        <li key={step.name} className={i === REVIEW_STEP ? 'ai-step ai-step--review' : 'ai-step'}>
          <span className="ai-step__n" aria-hidden="true">{i + 1}</span>
          <strong>{step.name}</strong>
          <span className="ai-step__line">{step.detail}</span>
        </li>
      ))}
    </ol>
  )
}
