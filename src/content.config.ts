import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// الخدمات: كل ملف .md يمثل قسماً أو مجالاً. اسم الملف يصبح الرابط.
const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ar/services' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number().default(0),
    sections: z.array(
      z.object({
        heading: z.string(),
        items: z.array(z.string()),
      })
    ),
  }),
});

// الأكاديمية: دروس ومحاضرات ولقاءات. ضع youtubeId لعرض الفيديو مباشرة.
const academy = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ar/academy' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    type: z.enum(['lesson', 'lecture', 'live', 'consultation']),
    youtubeId: z.string().optional(),
    order: z.number().default(0),
  }),
});

export const collections = { services, academy };
