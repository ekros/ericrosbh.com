---
title: 'Hola, mundo: por qué empiezo este blog'
description: 'Artículo de ejemplo. Un blog personal sobre tecnología, IA y filosofía, construido con Astro y publicado en GitHub Pages.'
date: 2026-12-24
lang: es
category: tecnologia
tags: ['meta', 'astro']
---


> Este es un artículo de ejemplo para comprobar que todo funciona. Bórralo o
> reescríbelo cuando publiques el primero de verdad.

Llevo tiempo pensando que escribir en público es una de las mejores formas de
pensar mejor. Este blog nace con tres temas que, en el fondo, son uno solo:

- **Tecnología**: las herramientas que construimos y cómo nos construyen.
- **Inteligencia artificial**: qué pasa cuando las máquinas aprenden a hacer
  cosas que creíamos exclusivamente humanas.
- **Filosofía**: las preguntas que quedan cuando la técnica ya ha hecho su
  parte.

## Cómo está hecho

El sitio es estático: [Astro](https://astro.build) genera HTML a partir de
archivos Markdown, y GitHub Pages lo sirve. Sin base de datos, sin rastreadores,
sin algoritmo. Solo texto y un feed [RSS](../../rss.xml).

```bash
npm run dev    # desarrollo local
npm run build  # genera el sitio en dist/
```

Publicar un artículo es crear un archivo `.md` en `src/content/blog/` y hacer
`git push`. El resto —compilar y desplegar— lo hace GitHub Actions.

Nos leemos.
