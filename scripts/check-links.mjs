#!/usr/bin/env node
// Internal link + basic HTML check for the built site in dist/.
//
// A generic link checker (lychee & friends) resolves "/simorgh-website/docs/"
// against the filesystem and fails, because dist/ itself is the site root —
// the base path only exists once GitHub Pages serves it. So this script
// strips the configured base prefix before checking that the target file
// exists. External links are skipped (no network flakiness in CI).
//
// Usage: node scripts/check-links.mjs [distDir] [basePath]

import { readdir, readFile, stat } from 'node:fs/promises';
import { join, dirname, resolve } from 'node:path';

const distDir = resolve(process.argv[2] ?? 'dist');
const base = (process.argv[3] ?? process.env.SITE_BASE ?? '/simorgh-website').replace(/\/+$/, '');

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(path)));
    else if (entry.name.endsWith('.html')) out.push(path);
  }
  return out;
}

async function exists(path) {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
}

// Map a site URL path (base already stripped) to a file in dist/.
async function targetExists(urlPath, fromFile) {
  let p = decodeURIComponent(urlPath.split('#')[0].split('?')[0]);
  if (!p) return true; // pure fragment/query
  let file;
  if (p.startsWith('/')) {
    file = join(distDir, p);
  } else {
    file = resolve(dirname(fromFile), p);
  }
  if (await exists(file)) return true;
  if (await exists(join(file, 'index.html'))) return true;
  if (await exists(`${file}.html`)) return true;
  return false;
}

const htmlFiles = await walk(distDir);
let failures = 0;
let checked = 0;

for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const rel = file.slice(distDir.length + 1);

  // Basic HTML sanity: doctype, title, lang.
  if (!/^\s*<!doctype html>/i.test(html)) {
    console.error(`${rel}: missing <!doctype html>`);
    failures++;
  }
  if (!/<title>[^<]+<\/title>/.test(html)) {
    console.error(`${rel}: missing <title>`);
    failures++;
  }
  if (!/<html[^>]+lang=/.test(html)) {
    console.error(`${rel}: <html> missing lang attribute`);
    failures++;
  }

  const attrs = html.matchAll(/(?:href|src)="([^"]+)"/g);
  for (const [, raw] of attrs) {
    if (/^(https?:)?\/\//.test(raw) || /^(mailto:|tel:|data:|javascript:)/.test(raw)) {
      continue; // external / non-file
    }
    let urlPath = raw;
    if (base && (urlPath === base || urlPath.startsWith(`${base}/`))) {
      urlPath = urlPath.slice(base.length) || '/';
    } else if (base && urlPath.startsWith('/') && !urlPath.startsWith(`${base}/`)) {
      console.error(`${rel}: link "${raw}" is missing the base path "${base}"`);
      failures++;
      continue;
    }
    checked++;
    if (!(await targetExists(urlPath, file))) {
      console.error(`${rel}: broken internal link "${raw}"`);
      failures++;
    }
  }
}

console.log(
  `check-links: ${htmlFiles.length} pages, ${checked} internal links checked, ${failures} failure(s)`,
);
process.exit(failures > 0 ? 1 : 0);
