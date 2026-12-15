import process from 'node:process';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL and BASE_PATH are set by the GitHub Pages workflow. Locally and on the real domain the site lives at the root.
const site = process.env.SITE_URL || 'https://www.texomasolar.com';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  integrations: [sitemap()],
  redirects: {
    // Page from the old Wix site that is still in search indexes
    '/inquiry-services-page': `${base.replace(/\/$/, '')}/contact/`,
  },
});
