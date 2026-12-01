import { Figure } from './Figure'

const t = {
  es: {
    title: 'Hub de eventos entre la web app y el CRM',
    desc: 'Cada evento de la web app se guarda de forma idempotente y pasa por una cola con reintentos hasta llegar al CRM. El CRM devuelve el estado de cada orden a la web por un endpoint seguro.',
    steps: [['Web app', ''], ['Evento', ''], ['Guardado', 'idempotente'], ['Cola', 'reintentos (cron)'], ['CRM', '']],
    back: 'Estado de la orden (endpoint seguro)',
  },
  en: {
    title: 'Event hub between the web app and the CRM',
    desc: 'Every web app event is stored idempotently and goes through a retry queue until it reaches the CRM. The CRM sends each order status back to the web through a secure endpoint.',
    steps: [['Web app', ''], ['Event', ''], ['Idempotent', 'storage'], ['Queue', 'retries (cron)'], ['CRM', '']],
    back: 'Order status (secure endpoint)',
  },
}

const accent = (i: number) => (i === 2 || i === 3 ? 'dg-box-accent' : 'dg-box')

export function EventHubFlow({ lang }: { lang: 'es' | 'en' }) {
  const l = t[lang]
  const xs = [10, 155, 300, 445, 590]
  const ys = [10, 80, 150, 220, 290]
  const wide = (
    <>
      {xs.slice(0, -1).map((x) => (
        <path key={x} className="dg-line" d={`M${x + 120} 70 H${x + 145}`} markerEnd="url(#ctj-hub-arrow)" />
      ))}
      <path className="dg-line" d="M650 100 V150 H70 V100" markerEnd="url(#ctj-hub-arrow)" />
      <text className="dg-sub" x="360" y="172" textAnchor="middle">{l.back}</text>
      {l.steps.map(([main, sub], i) => (
        <g key={main}>
          <rect className={accent(i)} x={xs[i]} y="40" width="120" height="60" rx="10" />
          <text className="dg-text" x={xs[i] + 60} y={sub ? 66 : 75} textAnchor="middle">{main}</text>
          {sub ? <text className="dg-sub" x={xs[i] + 60} y="86" textAnchor="middle">{sub}</text> : null}
        </g>
      ))}
    </>
  )
  const narrow = (
    <>
      {ys.slice(0, -1).map((y) => (
        <path key={y} className="dg-line" d={`M160 ${y + 50} V${y + 68}`} markerEnd="url(#ctj-hub-narrow-arrow)" />
      ))}
      <path className="dg-line" d="M60 315 H30 V35 H58" markerEnd="url(#ctj-hub-narrow-arrow)" />
      <text className="dg-sub" x="20" y="175" textAnchor="middle" transform="rotate(-90 20 175)">{l.back}</text>
      {l.steps.map(([main, sub], i) => (
        <g key={main}>
          <rect className={accent(i)} x="60" y={ys[i]} width="200" height="50" rx="10" />
          <text className="dg-text" x="160" y={sub ? ys[i] + 22 : ys[i] + 30} textAnchor="middle">{main}</text>
          {sub ? <text className="dg-sub" x="160" y={ys[i] + 40} textAnchor="middle">{sub}</text> : null}
        </g>
      ))}
    </>
  )
  return (
    <Figure
      id="ctj-hub"
      title={l.title}
      desc={l.desc}
      wide={{ viewBox: '0 0 720 200', children: wide }}
      narrow={{ viewBox: '0 0 280 350', children: narrow }}
    />
  )
}
