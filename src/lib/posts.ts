import { getCollection, type CollectionEntry } from "astro:content";
import { categoryNames } from "../data/post-options";
import type { Language } from "../i18n";

export type PostSummary = {
  id: string;
  title: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  featured: boolean;
  lang: Language;
  minutes: number;
  // The post's first image, shown on the list card. Empty when it has none.
  cover: string;
};
export const categories = categoryNames;

// Every post appears in both language listings; each post is published
// once, in its own language (data.lang), never duplicated or translated.
export async function getPosts() {
  return (await getCollection("posts", ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
}
export function summarize(post: CollectionEntry<"posts">): PostSummary {
  const id = getPostId(post);
  return {
    id,
    ...post.data,
    date: post.data.date.toISOString().slice(0, 10),
    minutes: readingMinutes(post.body ?? "", post.data.lang),
    cover: firstImage(post.body ?? "") ?? "",
  };
}
// First Markdown image in the body: ![alt](url).
function firstImage(body: string): string | undefined {
  return body.match(/!\[[^\]]*\]\(\s*(\S+?)\s*\)/)?.[1];
}
export function countWords(body: string): number {
  return body.trim().split(/\s+/).filter(Boolean).length;
}
function readingMinutes(body: string, lang: string): number {
  const rate = lang === "es" ? 180 : 200;
  return Math.max(1, Math.ceil(countWords(body) / rate));
}
export function getPostId(post: CollectionEntry<"posts">): string {
  return post.id;
}
export function getTags(posts: PostSummary[]) {
  return [...new Set(posts.flatMap((post) => post.tags))];
}
