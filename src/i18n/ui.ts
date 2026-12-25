export type Locale = 'es' | 'en';

export const LOCALES: Locale[] = ['es', 'en'];
export const DEFAULT_LOCALE: Locale = 'es';

export const ui = {
  es: {
    siteDescription:
      'Blog personal sobre tecnología, inteligencia artificial y filosofía: herramientas, ideas y preguntas que merece la pena pensar despacio.',
    tagline: 'Tecnología, IA y filosofía',
    skipToContent: 'Saltar al contenido',
    navArticles: 'Artículos',
    navAbout: 'Sobre mí',
    theme: 'Tema',
    themeLabel: 'Cambiar tema claro u oscuro',
    languageLabel: 'Idioma',
    homeKicker: 'Tecnología · IA · Filosofía',
    homeTitle: 'Pensar despacio en un mundo que acelera.',
    homeLead:
      'Soy Eric. Aquí escribo sobre las herramientas que construimos, las inteligencias que estamos creando y las preguntas de fondo que ambas cosas nos obligan a hacernos.',
    topics: 'Temas',
    latest: 'Últimos artículos',
    viewAll: 'Ver todos los artículos →',
    noPosts: 'Todavía no hay artículos publicados.',
    articlesTitle: 'Artículos',
    articlesDescription:
      'Todos los artículos del blog: tecnología, inteligencia artificial y filosofía.',
    articlesLeadBefore: 'Todo lo publicado, del más reciente al más antiguo. También puedes seguir el blog por ',
    articlesLeadAfter: '.',
    minRead: 'min de lectura',
    updatedOn: 'Actualizado el',
    alsoIn: 'También en',
    shareBefore: '¿Te ha hecho pensar? Compártelo o sigue leyendo sobre ',
    shareAfter: '.',
    tagsLabel: 'Etiquetas',
    tagDescription: (tag: string) => `Artículos etiquetados con «${tag}».`,
    tagCount: (n: number) => `${n} ${n === 1 ? 'artículo' : 'artículos'} con esta etiqueta.`,
    emptyCategory: 'Todavía no hay artículos en esta categoría.',
    aboutTitle: 'Sobre mí',
    aboutDescription: 'Quién es Eric y por qué escribe sobre tecnología, IA y filosofía.',
    notFoundTitle: 'Página no encontrada',
    notFoundDescription: 'La página que buscas no existe o se ha movido.',
    notFoundHeading: '404 — Aquí no hay nada',
    notFoundLead:
      'Como diría un filósofo: la nada también es algo. Pero probablemente buscabas otra cosa.',
    backHome: 'Volver a la portada',
    viewArticles: 'Ver los artículos',
  },
  en: {
    siteDescription:
      'A personal blog about technology, artificial intelligence and philosophy: tools, ideas and questions worth thinking about slowly.',
    tagline: 'Technology, AI and philosophy',
    skipToContent: 'Skip to content',
    navArticles: 'Articles',
    navAbout: 'About',
    theme: 'Theme',
    themeLabel: 'Toggle light or dark theme',
    languageLabel: 'Language',
    homeKicker: 'Technology · AI · Philosophy',
    homeTitle: 'Thinking slowly in a world that speeds up.',
    homeLead:
      "I'm Eric. Here I write about the tools we build, the intelligences we are creating, and the deeper questions both force us to ask ourselves.",
    topics: 'Topics',
    latest: 'Latest articles',
    viewAll: 'View all articles →',
    noPosts: 'No articles published yet.',
    articlesTitle: 'Articles',
    articlesDescription:
      'All articles on the blog: technology, artificial intelligence and philosophy.',
    articlesLeadBefore: 'Everything published, newest first. You can also follow the blog via ',
    articlesLeadAfter: '.',
    minRead: 'min read',
    updatedOn: 'Updated on',
    alsoIn: 'Also in',
    shareBefore: 'Did it make you think? Share it or keep reading about ',
    shareAfter: '.',
    tagsLabel: 'Tags',
    tagDescription: (tag: string) => `Articles tagged “${tag}”.`,
    tagCount: (n: number) => `${n} ${n === 1 ? 'article' : 'articles'} with this tag.`,
    emptyCategory: 'No articles in this category yet.',
    aboutTitle: 'About',
    aboutDescription: 'Who Eric is and why he writes about technology, AI and philosophy.',
    notFoundTitle: 'Page not found',
    notFoundDescription: 'The page you are looking for does not exist or has moved.',
    notFoundHeading: '404 — Nothing here',
    notFoundLead:
      'As a philosopher might say: nothing is also something. But you were probably looking for something else.',
    backHome: 'Back to the homepage',
    viewArticles: 'View the articles',
  },
} as const;

export function t(lang: Locale) {
  return ui[lang];
}

export function otherLocale(lang: Locale): Locale {
  return lang === 'es' ? 'en' : 'es';
}
