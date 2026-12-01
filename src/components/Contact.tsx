import type { Dictionary } from '@/i18n/dictionaries/es'
import contact from '@/data/contact.json'

export function Contact({ dict }: { dict: Dictionary }) {
  const links = [
    { href: `mailto:${contact.email}`, label: dict.contact.email },
    { href: contact.linkedin, label: dict.contact.linkedin },
    { href: contact.github, label: dict.contact.github },
  ]
  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="font-display text-4xl">{dict.contact.title}</h2>
      <p className="mt-3 max-w-xl text-muted">{dict.contact.body}</p>
      <ul className="mt-6 flex flex-wrap gap-3">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="inline-block rounded-full border border-line px-5 py-2.5 font-semibold hover:border-fg">{l.label}</a>
          </li>
        ))}
      </ul>
    </section>
  )
}
