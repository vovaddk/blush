// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://vovaddk.github.io',
  base: '/blush/',
  integrations: [sitemap()],
});
