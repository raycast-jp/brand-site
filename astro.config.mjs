// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://raycast.jp',
  output: 'static',
  // About, Team and Events now live on the home page.
  redirects: {
    '/about': '/#about',
    '/team': '/#team',
    '/events': '/#events',
  },
});
