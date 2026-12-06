// @ts-check
import { defineConfig } from 'astro/config';

// Netlify exposes the production URL as `URL` during builds; fall back to SITE_URL or a default.
const site = process.env.URL || process.env.SITE_URL || 'https://huurbaken.netlify.app';

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
