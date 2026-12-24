// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Dominio final. Sin `base`: con dominio propio el sitio vive en la raíz.
// Para previsualizar en una URL github.io/<repo> antes de comprar el dominio,
// define SITE_URL=https://<usuario>.github.io y añade base: '/<repo>'.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://ericrosbh.com',
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
