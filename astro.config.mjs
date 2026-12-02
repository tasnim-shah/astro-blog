import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  site: 'https://www.beacleaner.com',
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
