import { getPublishedPosts, slugify, type Post } from './posts';

export async function getTagPaths() {
  const posts = await getPublishedPosts();
  const byTag = new Map<string, { label: string; posts: Post[] }>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      const slug = slugify(tag);
      const entry = byTag.get(slug) ?? { label: tag, posts: [] };
      entry.posts.push(post);
      byTag.set(slug, entry);
    }
  }
  return [...byTag.entries()].map(([tag, { label, posts }]) => ({
    params: { tag },
    props: { label, posts },
  }));
}
