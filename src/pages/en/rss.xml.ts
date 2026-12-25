import type { APIContext } from 'astro';
import { makeRss } from '../../lib/rss';

export async function GET(context: APIContext) {
  return makeRss('en', context.site);
}
