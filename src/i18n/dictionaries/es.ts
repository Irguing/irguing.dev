export const es = {
  meta: {
    homeTitle: 'Irguing Frautes · Lead Full Stack Developer',
    homeDescription:
      'Desarrollador full stack con más de 10 años de experiencia en desarrollo web. Next.js, React y Node en producción, con agentes de IA.',
    aiTitle: 'Cómo trabajo con IA · Irguing Frautes',
    aiDescription: 'Especificación, plan, handoff, construcción, revisión y verificación: mi forma de trabajar con agentes de IA.',
    experienceTitle: 'Experiencia · Irguing Frautes',
    experienceDescription: 'Más de 10 años de experiencia en desarrollo web, de 2013 a hoy.',
    cvTitle: 'CV · Irguing Frautes',
    cvDescription: 'Descarga mi CV de Lead Full Stack Developer en PDF, en español o en inglés.',
  },
  a11y: {
    skip: 'Saltar al contenido',
    mainNav: 'Navegación principal',
    switchLang: 'Read in English',
  },
  nav: { work: 'Casos', ai: 'IA', experience: 'Experiencia', cv: 'CV' },
  theme: { toDark: 'Cambiar a tema oscuro', toLight: 'Cambiar a tema claro' },
  hero: {
    // Legacy (old home page), removed in Task 14.
    eyebrow: 'Lead Full Stack Developer · React / Next.js / Node',
    titleAccent: 'todos los días.',
    lead: 'Soy el único desarrollador y responsable técnico de Compro Tus Juegos: diseñé y mantengo en producción su web app, su CRM y sus integraciones con eBay y WhatsApp. Trabajo con agentes de IA siguiendo un flujo de especificación, plan, tests y revisión.',
    ctaWork: 'Ver casos',
    // Redesign.
    role: 'Lead Full Stack Developer en Madrid',
    title: 'Construyo el software con el que un negocio trabaja cada día.',
    leadBefore: 'Soy el único desarrollador y responsable técnico de Compro Tus Juegos: su web app, su CRM y sus integraciones con eBay y WhatsApp, ',
    leadMark: 'en producción',
    leadAfter: '.',
    stackLabel: 'Stack',
    remote: 'Madrid o remoto',
    ctaCv: 'Descargar CV',
    photoAlt: 'Irguing Frautes sonriendo en casa',
  },
  home: {
    workTitle: 'Casos',
    aiTitle: 'Cómo trabajo con IA',
    // Legacy (old home page), removed in Task 14.
    aiBody:
      'Un agente construye y otro revisa cada entrega, a través de archivos escritos. Cada cambio pasa por especificación, plan, tests y revisión, con un contrato de agentes por proyecto y memoria persistente entre sesiones.',
    aiIntro:
      'Trabajo con agentes de IA como con un equipo pequeño: yo decido qué se construye y cuándo se publica; los agentes ejecutan, y el que escribe el código nunca es el que lo aprueba.',
    aiSteps: [
      { name: 'Especificación', line: 'Qué, por qué y qué queda fuera' },
      { name: 'Plan', line: 'Tareas pequeñas con su comando de prueba' },
      { name: 'Handoff', line: 'Encargo escrito para el agente' },
      { name: 'Construir', line: 'Tests primero donde hay lógica' },
      { name: 'Revisar', line: 'Otro agente, contra el plan' },
      { name: 'Verificar', line: 'Ejecutar y leer la salida' },
    ],
    aiLink: 'Ver el método completo',
    experienceTitle: 'Experiencia reciente',
    experienceLink: 'Ver toda la experiencia, desde 2013',
  },
  work: {
    role: 'Mi rol',
    period: 'Periodo',
    stack: 'Stack',
    live: 'Ver el sitio en vivo',
    back: 'Casos',
    next: 'Siguiente caso',
    peek: 'ver el caso',
  },
  ai: { title: 'Cómo trabajo con IA' },
  experience: {
    title: 'Experiencia',
    intro: 'Más de 10 años de experiencia en desarrollo web: de agencias de WordPress a la plataforma completa de un negocio en producción.',
    more: 'Ver logros',
  },
  cv: {
    title: 'CV',
    intro: 'Descarga mi CV de desarrollo en PDF.',
    es: 'CV en español (PDF)',
    en: 'CV en inglés (PDF)',
  },
  contact: {
    title: '¿Hablamos?',
    body: 'Si buscas un Lead o Full Stack Developer, en remoto o en Madrid, escríbeme.',
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    cv: 'Descargar CV',
    catAlt: 'Irguing Frautes abrazando a un gato color crema de ojos azules',
  },
  footer: { source: 'Código de esta web' },
}

export type Dictionary = typeof es
