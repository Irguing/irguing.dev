import Image from 'next/image'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries/es'
import contact from '@/data/contact.json'
import { cvFile } from '@/content/cv'
import { getNote } from '@/content/notes'
import { MarginNote } from './MarginNote'

/** The email comes from contact.json (generated from the CV); it is never typed by hand. */
export function ContactBlock({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const catNote = getNote(lang, 'contact.cat')
  return (
    <div className="contact-block">
      <div>
        <h2 id="contact-title">{dict.contact.title}</h2>
        <p>{dict.contact.body}</p>
        <ul className="contact-links">
          <li><a href={`mailto:${contact.email}`} className="contact-link contact-link--primary">{dict.contact.email}</a></li>
          <li><a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link">{dict.contact.linkedin}</a></li>
          <li><a href={contact.github} target="_blank" rel="noopener noreferrer" className="contact-link">{dict.contact.github}</a></li>
          <li><a href={cvFile(lang)} download hrefLang={lang} className="contact-link">{dict.contact.cv}</a></li>
        </ul>
      </div>
      <figure className="contact-cat">
        <Image src="/images/me/irguing-cat.jpg" alt={dict.contact.catAlt} width={600} height={600} sizes="150px" />
        {catNote ? <MarginNote>{catNote}</MarginNote> : null}
      </figure>
    </div>
  )
}
