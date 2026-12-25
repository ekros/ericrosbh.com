import type { Locale } from './i18n/ui';

export const SITE = {
  title: 'Eric Ros',
  author: 'Eric Ros',
  url: 'https://ericrosbh.com',
} as const;

export const CATEGORIES = {
  tecnologia: {
    label: { es: 'Tecnología', en: 'Technology' },
    navLabel: { es: 'Tecnología', en: 'Technology' },
    description: {
      es: 'Software, herramientas y la forma en que construimos cosas.',
      en: 'Software, tools and the way we build things.',
    },
  },
  ia: {
    label: { es: 'Inteligencia artificial', en: 'Artificial intelligence' },
    navLabel: { es: 'IA', en: 'AI' },
    description: {
      es: 'Modelos, agentes y lo que cambia cuando las máquinas aprenden.',
      en: 'Models, agents and what changes when machines learn.',
    },
  },
  filosofia: {
    label: { es: 'Filosofía', en: 'Philosophy' },
    navLabel: { es: 'Filosofía', en: 'Philosophy' },
    description: {
      es: 'Preguntas de fondo: conocimiento, mente, ética y sentido.',
      en: 'Deeper questions: knowledge, mind, ethics and meaning.',
    },
  },
} as const satisfies Record<
  string,
  { label: Record<Locale, string>; navLabel: Record<Locale, string>; description: Record<Locale, string> }
>;

export type Category = keyof typeof CATEGORIES;
