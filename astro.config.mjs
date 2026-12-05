import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.wernig-lab.com',
  redirects: { '/research': '/' },
});
