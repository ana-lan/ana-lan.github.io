import { defineConfig } from 'astro/config';

// User site: served from the root of https://ana-lan.github.io
export default defineConfig({
  site: 'https://ana-lan.github.io',
  trailingSlash: 'ignore',
});
