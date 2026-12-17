import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog posts: one Markdown file per post per language in src/content/insights/<lang>/<slug>.md
const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    /** Shorter title for search results (about 60 characters); falls back to title. */
    seoTitle: z.string().optional(),
    description: z.string(),
    date: z.coerce.date(),
    lang: z.enum(['en', 'vi', 'zh']),
    /** Same value on every translation of one post, so the language switcher and hreflang can link them. */
    key: z.string().optional(),
    updated: z.coerce.date().optional(),
    cover: z.string().optional(),
    sample: z.boolean().default(false),
    author: z.string().default('Spark'),
    category: z.string().optional(),
    /** Pinned posts (the Dola articles) are listed first, newest pinned first, then the rest by date. */
    pinned: z.boolean().default(false),
  }),
});

export const collections = { insights };
