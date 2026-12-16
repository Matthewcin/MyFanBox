import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://store.myfanbox.co',
  output: 'static',

  build: {
    assets: '_astro'
  },

  integrations: [sitemap()]
});