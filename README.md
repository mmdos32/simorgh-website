# Simorgh website

The website for [Simorgh](https://github.com/mmdos32/simorgh), an Arch
Linux remaster with KDE Plasma on Wayland and Btrfs snapshots.

Built with [Astro](https://astro.build) as a fully static site. No CSS
framework — hand-written styles with theme tokens in `src/styles/`.

## Develop

```bash
npm install
npm run dev       # local dev server
npm run build     # production build into dist/
npm run preview   # preview the production build
npm run check-links   # verify internal links in dist/ (after a build)
```

Site-wide values (system version, ISO version, release URL, activation
command) live in `src/data/site.json`. Documentation pages are Markdown
files in `src/content/docs/`.

## Deploy

GitHub Pages serves this site from the **`gh-pages` branch** (Settings →
Pages → Source: *Deploy from a branch*, branch `gh-pages`, folder `/`).

That choice is deliberate: the main site and pull-request previews share
one Pages site, which the artifact-based `actions/deploy-pages` flow
cannot do. So:

- `deploy.yml` builds `main` and publishes `dist/` to the **root** of
  `gh-pages` with `keep_files: true`, preserving preview folders.
- `preview.yml` builds each PR with `SITE_BASE=/simorgh-website/pr-<n>`
  and publishes it to the `pr-<n>/` folder of the same branch, comments
  the preview URL on the PR, and deletes the folder when the PR closes.
- `checks.yml` (build + internal link/HTML check) runs on pushes and PRs,
  and is reused by `deploy.yml` as a gate.
- `lighthouse.yml` audits home, docs, and download on pushes to `main`
  and PRs. It reports, it does not block deploys.
- `update-version.yml` runs daily: it asks the GitHub API for the latest
  `mmdos32/simorgh` release and updates `isoVersion` / `releaseUrl` in
  `src/data/site.json` if they changed, then triggers a deploy.
  `systemVersion` stays manual on purpose — it tracks the installed
  system, which rises with in-place updates, not with ISO releases.

### Base path and custom domain

The site is built for the GitHub Pages project subpath by default
(`base: /simorgh-website`). Every internal link and asset goes through
`src/lib/url.ts`, which prefixes `import.meta.env.BASE_URL`, so moving to
a custom domain root is a one-line change in the build environment:

```bash
SITE_BASE=/ SITE_URL=https://simorghlinux.ir npm run build
```

Set those two variables in `deploy.yml` (and drop the `pr-<n>` prefix in
`preview.yml`) when the domain is ready.

## License

MIT © 2026 Mohammad Fathian

<!-- preview test -->
