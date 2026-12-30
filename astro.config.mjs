// @ts-check
import { defineConfig } from 'astro/config';

// The site is served from the custom domain root by default.
// PR previews override the base (SITE_BASE=/pr-<n>).
// Every internal link and asset goes through src/lib/url.ts, which is
// aware of import.meta.env.BASE_URL, so both layouts just work.
const base = process.env.SITE_BASE ?? '/';
const site = process.env.SITE_URL ?? 'https://simorghlinux.ir';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
});
