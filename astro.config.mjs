import { defineConfig } from 'astro/config';

// Static site for Cloudflare. Styles go to external files so the CSP needs no 'unsafe-inline'.
// Link previews need the absolute host: SITE_URL=https://… npm run build
// A preview under a sub-path (GitHub Pages) also needs BASE_PATH=/repo-name/
const site = process.env.SITE_URL;
if (!site) console.warn('[arspulse] SITE_URL is not set: og:image will point at the build host. See README, Deploy.');

export default defineConfig({
  site,
  base: process.env.BASE_PATH || '/',
  output: 'static',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'never', format: 'directory' },
  devToolbar: { enabled: false },
});
