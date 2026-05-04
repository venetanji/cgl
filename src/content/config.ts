import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    eyebrow: z.string().optional(),
    summary: z.string().optional(),
    heroImage: z.string().optional(),
    band: z.enum(['cream', 'mint', 'salmon', 'yellow']).optional(),
    updated: z.coerce.date().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    persona: z.enum(['founder', 'dog']).default('dog'),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    category: z.enum(['Dog Blog', 'Bad Homework', 'A-Z Videos']).default('Dog Blog'),
    draft: z.boolean().default(false),
  }),
});

const programs = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/programs' }),
  schema: z.object({
    name: z.string(),
    age: z.string(),
    sign: z.enum(['orange', 'green', 'teal', 'white']),
    levelTag: z.string(),
    stages: z.string(),
    summary: z.string(),
    order: z.number(),
  }),
});

export const collections = { pages, blog, programs };
