import type { Dictionary } from './es'

export const en: Dictionary = {
  meta: {
    homeTitle: 'Irguing Frautes · Lead Full Stack Developer',
    homeDescription:
      'Full stack developer with 10+ years of web development experience. Next.js, React and Node in production, built with AI agents.',
    aiTitle: 'How I work with AI · Irguing Frautes',
    aiDescription: 'Spec, plan, handoff, build, review and verify: how I work with AI coding agents.',
    experienceTitle: 'Experience · Irguing Frautes',
    experienceDescription: '10+ years of web development experience, from 2013 to today.',
    cvTitle: 'CV · Irguing Frautes',
    cvDescription: 'Download my Lead Full Stack Developer CV as a PDF, in English or Spanish.',
  },
  a11y: {
    skip: 'Skip to content',
    mainNav: 'Main navigation',
    switchLang: 'Leer en español',
  },
  nav: { work: 'Work', ai: 'AI', experience: 'Experience', cv: 'CV' },
  theme: { toDark: 'Switch to dark theme', toLight: 'Switch to light theme' },
  hero: {
    // Legacy (old home page), removed in Task 14.
    eyebrow: 'Lead Full Stack Developer · React / Next.js / Node',
    titleAccent: 'every single day.',
    lead: "I'm the sole developer and technical lead at Compro Tus Juegos: I designed and run its web app, its CRM and its eBay and WhatsApp integrations in production. I build with AI agents through a spec, plan, tests and review workflow.",
    ctaWork: 'See the work',
    // Redesign.
    role: 'Lead Full Stack Developer in Madrid',
    title: 'I build the software a business runs on every day.',
    leadBefore: "I'm the sole developer and technical lead at Compro Tus Juegos: its web app, its CRM and its eBay and WhatsApp integrations, ",
    leadMark: 'in production',
    leadAfter: '.',
    stackLabel: 'Stack',
    remote: 'Madrid or remote',
    ctaCv: 'Download CV',
    photoAlt: 'Irguing Frautes smiling at home',
  },
  home: {
    workTitle: 'Work',
    aiTitle: 'How I work with AI',
    // Legacy (old home page), removed in Task 14.
    aiBody:
      'One agent builds, another reviews each delivery through written handoff files. Every change goes through spec, plan, tests and review, with an agent contract per project and persistent memory between sessions.',
    aiIntro:
      'I work with AI agents like a small team: I decide what gets built and when it ships; the agents execute, and the one that writes the code is never the one that approves it.',
    aiSteps: [
      { name: 'Spec', line: "What, why and what's out of scope" },
      { name: 'Plan', line: 'Small tasks, each with its test command' },
      { name: 'Handoff', line: 'A written brief for the agent' },
      { name: 'Build', line: "Test-first wherever there's logic" },
      { name: 'Review', line: 'Another agent, against the plan' },
      { name: 'Verify', line: 'Run it and read the output' },
    ],
    aiLink: 'See the full method',
    experienceTitle: 'Recent experience',
    experienceLink: 'See all experience, since 2013',
  },
  work: {
    role: 'My role',
    period: 'Period',
    stack: 'Stack',
    live: 'Visit the live site',
    back: 'Work',
    next: 'Next case',
    peek: 'see the case',
  },
  ai: { title: 'How I work with AI' },
  experience: {
    title: 'Experience',
    intro: '10+ years of web development experience: from WordPress agencies to running a business’s whole platform in production.',
    more: 'See highlights',
  },
  cv: {
    title: 'CV',
    intro: 'Download my developer CV as a PDF.',
    es: 'CV in Spanish (PDF)',
    en: 'CV in English (PDF)',
  },
  contact: {
    title: "Let's talk",
    body: "If you're hiring a Lead or Full Stack Developer, remote or in Madrid, get in touch.",
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    cv: 'Download CV',
    catAlt: 'Irguing Frautes holding a cream-coloured cat with blue eyes',
  },
  footer: { source: 'Source code of this site' },
}
