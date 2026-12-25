import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['tecnologia', 'ia', 'filosofia']),
    // Idioma en el que está escrito el artículo. La interfaz del blog es
    // bilingüe (ES/EN), pero cada post se publica una sola vez, en su idioma.
    lang: z.enum(['es', 'en']).default('es'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    // Ruta pública opcional, p. ej. '/images/mi-articulo.jpg'
    ogImage: z.string().optional(),
  }),
});

export const collections = { blog };
