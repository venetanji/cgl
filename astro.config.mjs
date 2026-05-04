import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://cgl-8z9.pages.dev',
  output: 'static',
  trailingSlash: 'never',
  integrations: [sitemap(), mdx()],
  build: {
    format: 'directory',
  },
  vite: {
    css: { devSourcemap: true },
  },
});
