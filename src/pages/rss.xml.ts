import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE, CATEGORIES } from '../consts';
import { getPublishedPosts } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.id}/`,
      categories: [CATEGORIES[post.data.category].label, ...post.data.tags],
    })),
    customData: '<language>es-ES</language>',
  });
}
