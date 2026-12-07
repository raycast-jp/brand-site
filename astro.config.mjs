// @ts-check
import { defineConfig } from 'astro/config';

// The member detail pages (/team/<id>) are gone. The addresses that existed lead to the Team section.
const formerMemberPages = [
  'hiroki-adake', 'kaita-nakamura', 'kento-ohgi', 'masaya-takizawa', 'michitoshi-yano',
  'munenori-koyasu', 'seiji-nakayama', 'taiki-yamaguchi', 'yuki-kobiyama',
];

// https://astro.build/config
export default defineConfig({
  site: 'https://raycast.jp',
  output: 'static',
  // About, Team and Events now live on the home page.
  redirects: {
    '/about': '/#about',
    '/team': '/#team',
    '/events': '/#events',
    ...Object.fromEntries(formerMemberPages.map((id) => [`/team/${id}`, '/#team'])),
  },
});
