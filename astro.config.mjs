import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://store.myfanbox.co',
  output: 'static',
  build: {
    assets: '_astro'
  }
});