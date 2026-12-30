/**
 * Prefix an internal path with the configured base path.
 *
 * Astro exposes the base as import.meta.env.BASE_URL (e.g.
 * "/simorgh-website/" on GitHub Pages, "/" on a custom domain).
 * Always route internal links and public assets through this helper
 * so the site works unchanged in both layouts.
 *
 *   withBase('/')            -> "/simorgh-website/"
 *   withBase('/docs/')       -> "/simorgh-website/docs/"
 *   withBase('favicon.svg')  -> "/simorgh-website/favicon.svg"
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}
