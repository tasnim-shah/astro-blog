import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  // GitHub Pages project site: https://tasnim-shah.github.io/astro-blog/
  // (base is the /astro-blog subpath; post canonical links in frontmatter
  // still point to beacleaner.com, so SEO is unaffected.)
  site: 'https://tasnim-shah.github.io',
  base: '/astro-blog',
  integrations: [mdx()],
  vite: {
    resolve: {
      // The 1,750 .mdx posts import '~/components/ui/...' — point ~ at ./src
      // so the posts work untouched.
      alias: {
        '~': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  },
});
