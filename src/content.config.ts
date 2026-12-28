import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    board: z.string(),
    boardSlug: z.string(),
    pubDate: z.coerce.date(),
    hero: z.string(),
    heroAlt: z.string(),
    heroWidth: z.number(),
    heroHeight: z.number(),
    keywords: z.array(z.string()),
    shop: z.array(z.string()),
    pinUrl: z.string().url().optional(),
  }),
});

export const collections = { posts };
