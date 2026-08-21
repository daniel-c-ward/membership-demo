import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * The posts collection. Every post carries a `level` in its frontmatter:
 * `free`, `pro`, or `premium`. That level drives which members can see it.
 */
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    level: z.enum(['free', 'pro', 'premium']),
    date: z.coerce.date(),
  }),
});

export const collections = { posts };