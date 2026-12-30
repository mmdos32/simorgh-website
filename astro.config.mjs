// @ts-check
import { defineConfig } from 'astro/config';

// The site is served from a GitHub Pages project subpath by default.
// Moving to a custom domain root is a one-line change:
//   SITE_BASE=/ npm run build
// (and set SITE_URL=https://simorghlinux.ir for canonical/OG URLs).
// Every internal link and asset goes through src/lib/url.ts, which is
// aware of import.meta.env.BASE_URL, so both layouts just work.
const base = process.env.SITE_BASE ?? '/simorgh-website';
const site = process.env.SITE_URL ?? 'https://mmdos32.github.io';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
});
