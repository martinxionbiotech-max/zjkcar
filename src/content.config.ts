import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    slug: z.string(),
    type: z.string().default('guide'),
    date: z.string().optional(),
  }).passthrough(),
});

const articleSchema = z.object({
  title: z.string(),
  description: z.string(),
  slug: z.string(),
  type: z.string().default('guide'),
  date: z.string().optional(),
  lang: z.string().optional(),
}).passthrough();

const articlesEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles-en' }),
  schema: articleSchema,
});

export const collections = { articles, articlesEn };
