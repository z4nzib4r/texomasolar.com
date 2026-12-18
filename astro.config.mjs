import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.texomasolar.com',
  integrations: [sitemap()],
  redirects: {
    // Page from the old Wix site that is still in search indexes
    '/inquiry-services-page': '/contact/',
  },
});
