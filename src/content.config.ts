import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Blog posts: one Markdown file per article in src/content/blog/. The file name is the URL slug.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    /** <title> tag; keep it under ~60 characters. Defaults to the title. */
    seoTitle: z.string().optional(),
    /** Meta description; keep it under ~160 characters. */
    description: z.string(),
    /** Short summary shown on the blog index card. */
    excerpt: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: z.string().default('SellNexx Team'),
    category: z.string(),
    product: z.enum(['nettnexx', 'guardnexx', 'hrnexx', 'sellnexx']).default('sellnexx'),
    /** Cover image: provide a -1600.webp file; a matching -800.webp is used for smaller screens. */
    image: z.string(),
    imageAlt: z.string(),
    ogImage: z.string(),
    keywords: z.array(z.string()).default([]),
    takeaways: z.array(z.string()).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    /** Primary sources and further reading, shown at the end of the article and cited in JSON-LD. */
    sources: z.array(z.object({ title: z.string(), url: z.string().url(), publisher: z.string().optional() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
