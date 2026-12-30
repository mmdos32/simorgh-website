#!/usr/bin/env node
// Sync isoVersion / releaseUrl in src/data/site.json with the latest
// GitHub release of mmdos32/simorgh.
//
// systemVersion is deliberately NOT touched here: it is the version of
// the installed system, which rises with in-place updates and is bumped
// by hand when a new system release is published. Only the ISO download
// pointers follow GitHub releases automatically.
//
// Idempotent: exits 0 and writes nothing when already up to date.
// Prints "changed=true|false" for the workflow to consume.

import { readFile, writeFile } from 'node:fs/promises';

const SITE_JSON = new URL('../src/data/site.json', import.meta.url);
const API = 'https://api.github.com/repos/mmdos32/simorgh/releases/latest';

const headers = { Accept: 'application/vnd.github+json' };
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

const res = await fetch(API, { headers });
if (!res.ok) {
  console.error(`GitHub API returned ${res.status} ${res.statusText}`);
  process.exit(1);
}
const release = await res.json();
const isoVersion = release.tag_name;
const releaseUrl = release.html_url;
if (!isoVersion || !releaseUrl) {
  console.error('Latest release is missing tag_name or html_url');
  process.exit(1);
}

const site = JSON.parse(await readFile(SITE_JSON, 'utf8'));
if (site.isoVersion === isoVersion && site.releaseUrl === releaseUrl) {
  console.log(`Already up to date: ${isoVersion}`);
  console.log('changed=false');
  process.exit(0);
}

console.log(`Updating ISO pointer: ${site.isoVersion} -> ${isoVersion}`);
site.isoVersion = isoVersion;
site.releaseUrl = releaseUrl;
await writeFile(SITE_JSON, `${JSON.stringify(site, null, 2)}\n`);
console.log('changed=true');
