// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import vue from "@astrojs/vue";
import tailwindcss from "@tailwindcss/vite";
import { readdirSync, readFileSync } from "node:fs";
import { loadEnv } from "vite";

const { SITE_URL = "https://ericrosbh.com" } = loadEnv(
  process.env.NODE_ENV ?? "production",
  process.cwd(),
  "SITE_URL",
);
const site = new URL(SITE_URL);
if (
  !["http:", "https:"].includes(site.protocol) ||
  site.pathname !== "/" ||
  site.search ||
  site.hash ||
  site.username ||
  site.password
) {
  throw new Error(
    "SITE_URL must be an HTTP(S) origin, such as https://example.com, without a path, credentials, query, or fragment.",
  );
}

// Last modification date of each post URL, read from its frontmatter, so the
// sitemap can tell search engines which pages changed. Posts live flat in
// src/content/posts/ and are published once, in their own language:
// Spanish at /posts/<id>/, English at /en/posts/<id>/.
/** @type {Map<string, Date>} */
const lastModified = new Map();
for (const file of readdirSync("./src/content/posts").filter((name) =>
  name.endsWith(".md"),
)) {
  const frontmatter = readFileSync(
    `./src/content/posts/${file}`,
    "utf8",
  ).split("---")[1];
  if (/^draft:\s*true/m.test(frontmatter)) continue;
  const date =
    /^updated:\s*(\S+)/m.exec(frontmatter)?.[1] ??
    /^date:\s*(\S+)/m.exec(frontmatter)?.[1];
  if (!date) continue;
  const lang = /^lang:\s*['"]?(\w+)/m.exec(frontmatter)?.[1] ?? "es";
  const prefix = lang === "es" ? "" : `/${lang}`;
  lastModified.set(
    `${prefix}/posts/${file.replace(/\.md$/, "")}/`,
    new Date(date),
  );
}
const newest = () =>
  [...lastModified.values()].sort((a, b) => b.valueOf() - a.valueOf())[0];

// https://astro.build/config
export default defineConfig({
  site: site.href,
  // Provisional: the site is served from the GitHub Pages subpath
  // ekros.github.io/ericrosbh.com/ until ericrosbh.com is bought and
  // connected. Remove this line then (custom domain = site root).
  base: "/ericrosbh.com",
  output: "static",
  trailingSlash: "always",
  // Preserve the spacing between inline elements when migrating from Astro 5.
  compressHTML: true,
  // Inline the small stylesheet to avoid a render-blocking request.
  build: { inlineStylesheets: "always" },
  // Fetch pages on hover so navigation feels instant.
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  // Prerender prefetched pages with the Speculation Rules API where supported.
  experimental: { clientPrerender: true },
  integrations: [
    vue(),
    sitemap({
      // No sitemap i18n alternates: posts exist in one language only, so
      // pairing URLs would invent translations. Fixed pages carry hreflang
      // in their HTML instead.
      filter: (page) =>
        !["/404/", "/404.html"].includes(
          new URL(page).pathname.replace(/^\/ericrosbh\.com/, ""),
        ),
      serialize(item) {
        const path = new URL(item.url).pathname.replace(
          /^\/ericrosbh\.com/,
          "",
        );
        const listing = /^\/(en\/)?(posts\/)?$/.test(path);
        const date = listing ? newest() : lastModified.get(path);
        return date ? { ...item, lastmod: date.toISOString() } : item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
