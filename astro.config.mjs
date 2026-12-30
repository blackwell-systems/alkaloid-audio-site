// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://alkaloidaudio.com',
  output: 'static',
  integrations: [sitemap()],
  build: {
    format: 'directory',
  },
  vite: {
    build: {
      // Ship the stylesheet unminified (same weight as the approved design). Lightning CSS minification folds
      // `animation-timeline: scroll(root)` into the `animation` shorthand, which is not reliably
      // supported, and the scroll rail could stop tracking.
      cssMinify: false,
    },
  },
});
