# ericrosbh.com — Blog personal

Blog sobre **tecnología, inteligencia artificial y filosofía**, construido con
[Astro](https://astro.build) y desplegado en **GitHub Pages**.

- Sin base de datos ni servidor: HTML estático generado desde Markdown.
- Artículos en `src/content/blog/` (`.md` o `.mdx`), con esquema validado.
- Categorías: `tecnologia`, `ia`, `filosofia` · Etiquetas libres.
- Interfaz bilingüe ES/EN (español sin prefijo, inglés en `/en/`); cada
  artículo se publica una sola vez, en el idioma de su campo `lang`.
- RSS (`/rss.xml`), sitemap, SEO/Open Graph, tema claro/oscuro, 404 propia.
- Despliegue automático con GitHub Actions en cada push a `main`.

## Desarrollo local

Requiere Node ≥ 22.23.4 (recomendado: 24, ver `.nvmrc`).

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # comprobación de tipos
npm run build    # genera dist/
npm run preview  # sirve dist/ en local
```

## Escribir un artículo

1. Copia `docs/plantilla-articulo.md` a `src/content/blog/mi-articulo.md`.
   El nombre del archivo será la URL: `/blog/mi-articulo/`.
2. Rellena el frontmatter (`title`, `description`, `pubDate`, `category`,
   `tags`). Con `draft: true` no se publica; con fecha futura, tampoco.
3. `git push` a `main` y GitHub Actions despliega solo.

Los tres artículos que trae el esqueleto son de ejemplo: bórralos o
reescríbelos.

## Idiomas

La interfaz (menús, portada, listados, «Sobre mí», RSS) está en español e
inglés: español en la raíz e inglés bajo `/en/`, con selector ES/EN en la
cabecera. Los artículos **no** se traducen ni se duplican: cada post se
publica una sola vez, en el idioma que indiques en su frontmatter
(`lang: 'es'` o `lang: 'en'`), y aparece en los listados de ambos idiomas
con un distintivo ES/EN. La página del artículo usa la interfaz en el
idioma del propio artículo.

## Publicar en GitHub Pages (primera vez)

1. Crea un repositorio en GitHub, por ejemplo `ericrosbh.com` (público).
2. Sube este proyecto:

   ```bash
   git init -b main
   git add .
   git commit -m "Esqueleto del blog con Astro"
   git remote add origin https://github.com/<tu-usuario>/ericrosbh.com.git
   git push -u origin main
   ```

3. En el repo: **Settings → Pages → Build and deployment → Source:
   GitHub Actions**.
4. El workflow `.github/workflows/deploy.yml` compila y publica. La URL
   provisional será `https://<tu-usuario>.github.io/ericrosbh.com/`.

> Nota: `astro.config.mjs` apunta a `https://ericrosbh.com` (dominio final)
> pero lleva `base: '/ericrosbh.com'` provisional, para que CSS y enlaces
> carguen en la URL `ekros.github.io/ericrosbh.com/` mientras el dominio no
> esté conectado. Al conectar el dominio, borra la línea de `base`.

## Conectar el dominio ericrosbh.com (cuando lo compres)

1. En el repo: **Settings → Pages → Custom domain**: escribe
   `ericrosbh.com` y guarda. (El archivo `public/CNAME` ya lo declara;
   con despliegue por Actions, el ajuste de Settings es el que manda.)
2. En tu registrador, crea estos registros DNS:

   | Tipo  | Nombre | Valor |
   |-------|--------|-------|
   | A     | `@`    | `185.199.108.153` |
   | A     | `@`    | `185.199.109.153` |
   | A     | `@`    | `185.199.110.153` |
   | A     | `@`    | `185.199.111.153` |
   | AAAA  | `@`    | `2606:50c0:8000::153` |
   | AAAA  | `@`    | `2606:50c0:8001::153` |
   | AAAA  | `@`    | `2606:50c0:8002::153` |
   | AAAA  | `@`    | `2606:50c0:8003::153` |
   | CNAME | `www`  | `<tu-usuario>.github.io` |

3. Espera a que el DNS propague y GitHub verifique el dominio. Después,
   activa **Enforce HTTPS** en Settings → Pages.
4. Opcional pero recomendado: verifica el dominio en tu cuenta
   (**Settings de tu perfil → Pages → Add a domain**) para evitar que otra
   persona pueda reclamarlo en GitHub Pages.

## Estructura

```
src/
  consts.ts               Título, descripción y categorías del sitio
  content.config.ts       Esquema de los artículos (Zod)
  content/blog/           Artículos en Markdown/MDX
  layouts/BaseLayout.astro  HTML base, SEO, cabecera y pie
  components/PostCard.astro Tarjeta de artículo en listados
  lib/posts.ts            Utilidades: publicados, fechas, lectura, slugs
  pages/                  Portada, /blog, /categoria, /etiquetas, /sobre, RSS, 404
  styles/global.css       Estilos (tema claro/oscuro)
public/                   CNAME, robots.txt, favicon, imagen social
.github/workflows/        Despliegue a GitHub Pages
docs/                     Plantilla de artículo
```

## Personalizar

- Nombre, descripción y categorías: `src/consts.ts`.
- Portada: `src/pages/index.astro` · Página «Sobre mí»: `src/pages/sobre.astro`.
- Colores y tipografía: variables CSS al inicio de `src/styles/global.css`.
- Favicon e imagen social: `public/favicon.svg` y `public/og-default.svg`
  (para redes sociales, una imagen PNG/JPG de 1200×630 funciona mejor que SVG;
  sustitúyela y actualiza la referencia en `BaseLayout.astro`).
