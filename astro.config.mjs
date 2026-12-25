// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Dominio final. Mientras no esté comprado, el sitio se sirve en la subruta
// de GitHub Pages ekros.github.io/ericrosbh.com/, así que `base` apunta ahí
// para que CSS y enlaces carguen. Al conectar ericrosbh.com, borra la línea
// de `base` (con dominio propio el sitio vive en la raíz).
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://ericrosbh.com',
  base: '/ericrosbh.com',
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
