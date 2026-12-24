export const SITE = {
  title: 'Eric Ros',
  description:
    'Blog personal sobre tecnología, inteligencia artificial y filosofía: herramientas, ideas y preguntas que merece la pena pensar despacio.',
  author: 'Eric Ros',
  lang: 'es',
  url: 'https://ericrosbh.com',
} as const;

export const CATEGORIES = {
  tecnologia: {
    label: 'Tecnología',
    description: 'Software, herramientas y la forma en que construimos cosas.',
  },
  ia: {
    label: 'Inteligencia artificial',
    description: 'Modelos, agentes y lo que cambia cuando las máquinas aprenden.',
  },
  filosofia: {
    label: 'Filosofía',
    description: 'Preguntas de fondo: conocimiento, mente, ética y sentido.',
  },
} as const;

export type Category = keyof typeof CATEGORIES;
