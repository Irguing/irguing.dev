import { Figure } from './Figure'

const t = {
  es: { title: 'Arquitectura de la plataforma de Compro Tus Juegos', desc: 'Los clientes usan la web app en Next.js, que guarda sus datos en PostgreSQL y se sincroniza con el CRM mediante un hub de eventos. El CRM se integra con eBay y con WhatsApp.', customers: 'Clientes', hub: 'Hub de eventos' },
  en: { title: 'Compro Tus Juegos platform architecture', desc: 'Customers use the Next.js web app, which stores its data in PostgreSQL and syncs with the CRM through an event hub. The CRM integrates with eBay and WhatsApp.', customers: 'Customers', hub: 'Event hub' },
}

export function CtjArchitecture({ lang }: { lang: 'es' | 'en' }) {
  const l = t[lang]
  return (
    <Figure id="ctj-arch" title={l.title} desc={l.desc} viewBox="0 0 720 250">
      <path className="dg-line" d="M120 70 H160" />
      <path className="dg-line" d="M310 70 H350" />
      <path className="dg-line" d="M490 70 H530" />
      <path className="dg-line" d="M235 100 V170" />
      <path className="dg-line" d="M620 100 V135 H535 V170" />
      <path className="dg-line" d="M620 135 H655 V170" />
      <rect className="dg-box" x="10" y="40" width="110" height="60" rx="10" />
      <text className="dg-text" x="65" y="75" textAnchor="middle">{l.customers}</text>
      <rect className="dg-box" x="160" y="30" width="150" height="70" rx="10" />
      <text className="dg-text" x="235" y="60" textAnchor="middle">Web app</text>
      <text className="dg-sub" x="235" y="82" textAnchor="middle">Next.js · Vercel</text>
      <rect className="dg-box-accent" x="350" y="40" width="140" height="60" rx="10" />
      <text className="dg-text" x="420" y="75" textAnchor="middle">{l.hub}</text>
      <rect className="dg-box" x="530" y="30" width="180" height="70" rx="10" />
      <text className="dg-text" x="620" y="60" textAnchor="middle">CRM</text>
      <text className="dg-sub" x="620" y="82" textAnchor="middle">Perfex · MariaDB</text>
      <rect className="dg-box" x="160" y="170" width="150" height="60" rx="10" />
      <text className="dg-text" x="235" y="196" textAnchor="middle">PostgreSQL</text>
      <text className="dg-sub" x="235" y="216" textAnchor="middle">Neon</text>
      <rect className="dg-box" x="480" y="170" width="110" height="60" rx="10" />
      <text className="dg-text" x="535" y="205" textAnchor="middle">eBay APIs</text>
      <rect className="dg-box" x="600" y="170" width="110" height="60" rx="10" />
      <text className="dg-text" x="655" y="196" textAnchor="middle">WhatsApp</text>
      <text className="dg-sub" x="655" y="216" textAnchor="middle">Cloud API</text>
    </Figure>
  )
}
