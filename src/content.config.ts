import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { githubReleasesLoader } from './lib/github-releases';

const docs = defineCollection({
  loader: docsLoader(),
  schema: docsSchema(),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const releases = defineCollection({
  loader: githubReleasesLoader({ owner: 'acasaorg', repo: 'acasa' }),
  schema: z.object({
    tag: z.string(),
    title: z.string(),
    publishedAt: z.coerce.date(),
    prerelease: z.boolean().default(false),
    htmlUrl: z.url(),
    summary: z.string(),
  }),
});

const roadmap = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/roadmap' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    status: z.enum(['in-progress', 'planned', 'completed']),
    dateLabel: z.string().optional(),
    icon: z.enum(['globe', 'download', 'hard-drive', 'folder', 'grid', 'shield', 'network']).default('grid'),
    order: z.number().int().default(100),
    linkLabel: z.string().optional(),
    linkUrl: z.url().optional(),
  }),
});

export const collections = {
  docs,
  blog,
  releases,
  roadmap,
};
