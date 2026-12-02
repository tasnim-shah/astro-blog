import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// All 1,750 posts in ~/workspace/Post/mdx share the same frontmatter keys:
// publishDate, author, title, excerpt, image, category, tags, metadata.canonical
const posts = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/posts' }),
  schema: z.object({
    publishDate: z.coerce.date(),
    author: z.string(),
    title: z.string(),
    excerpt: z.string(),
    image: z.string(),
    category: z.string(),
    tags: z.array(z.string()),
    metadata: z.object({
      canonical: z.string(),
    }),
  }),
});

export const collections = { posts };
