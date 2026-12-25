import rss from '@astrojs/rss';
import { SITE, CATEGORIES } from '../consts';
import { t, type Locale } from '../i18n/ui';
import { getPublishedPosts } from './posts';

/** Un feed por idioma de interfaz; los artículos son los mismos en ambos. */
export async function makeRss(lang: Locale, site: URL | undefined) {
  const posts = await getPublishedPosts();
  return rss({
    title: SITE.title,
    description: t(lang).siteDescription,
    site: site ?? SITE.url,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.id}/`,
      categories: [CATEGORIES[post.data.category].label[lang], ...post.data.tags],
    })),
    customData: `<language>${lang === 'es' ? 'es-ES' : 'en-GB'}</language>`,
  });
}
