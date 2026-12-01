import { Figure } from './Figure'

const t = {
  es: {
    title: 'El ciclo de trabajo con agentes de IA',
    desc: 'Especificación, plan, handoff, construcción por un agente, revisión por otro agente con correcciones de vuelta a la construcción, verificación y publicación.',
    steps: [['Spec', ''], ['Plan', ''], ['Handoff', ''], ['Construir', 'agente A'], ['Revisar', 'agente B'], ['Verificar', ''], ['Publicar', '']],
    loop: 'correcciones',
  },
  en: {
    title: 'The AI agent workflow',
    desc: 'Spec, plan, handoff, build by one agent, review by another agent with corrections back to the build, verify and release.',
    steps: [['Spec', ''], ['Plan', ''], ['Handoff', ''], ['Build', 'agent A'], ['Review', 'agent B'], ['Verify', ''], ['Release', '']],
    loop: 'corrections',
  },
}

export function AiLoop({ lang }: { lang: 'es' | 'en' }) {
  const l = t[lang]
  const xs = [10, 112, 214, 316, 418, 520, 622]
  return (
    <Figure id="ai-loop" title={l.title} desc={l.desc} viewBox="0 0 720 170">
      {xs.slice(0, -1).map((x) => (
        <path key={x} className="dg-line" d={`M${x + 88} 65 H${x + 102}`} markerEnd="url(#ai-loop-arrow)" />
      ))}
      <path className="dg-line" d="M462 90 V130 H360 V90" markerEnd="url(#ai-loop-arrow)" />
      <text className="dg-sub" x="411" y="152" textAnchor="middle">{l.loop}</text>
      {l.steps.map(([main, sub], i) => (
        <g key={main}>
          <rect className={i === 3 || i === 4 ? 'dg-box-accent' : 'dg-box'} x={xs[i]} y="40" width="88" height="50" rx="10" />
          <text className="dg-text" x={xs[i] + 44} y={sub ? 62 : 70} textAnchor="middle">{main}</text>
          {sub ? <text className="dg-sub" x={xs[i] + 44} y="79" textAnchor="middle">{sub}</text> : null}
        </g>
      ))}
    </Figure>
  )
}
