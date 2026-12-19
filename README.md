# Williez Group — Work & Brand Tree

The Williez Group page, converted to Next.js 15 (App Router) **as-is**. Same
markup, same stylesheets, same scripts — nothing redesigned, nothing renamed.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build

```bash
npm run build      # static export into ./out — upload that folder anywhere
```

`next.config.mjs` sets `output: 'export'` with a relative `assetPrefix`, so the
`out/` folder works at a domain root *and* under a sub-path — Vercel, Netlify,
GitHub Pages, cPanel, S3. Drop `output: 'export'` to run it as a Node app.

## How the conversion works

The original was one 2.1 MB HTML file with everything inline. It was split
apart, not rewritten:

| Original | Now |
|---|---|
| 9 inline `<style>` blocks | `app/styles/*.css`, imported in order by `app/globals.css` |
| 6 inline `<script>` blocks | `public/js/*.js`, loaded in order by `components/LegacyScripts.tsx` |
| 16 base64 images (in the HTML *and* inside the scripts) | real files in `public/images/` |
| `<body>` markup | `content/body.html`, inlined at build time by `app/page.tsx` |
| `<title>` / `<meta description>` | `metadata` in `app/layout.tsx` |

Nothing was reordered. The CSS files are concatenated in their original
document order, and the scripts run in their original order — which matters,
because they share one global scope (`05-block-05.js` calls `renderBiz`, which
`00-block-00.js` defines).

### Why the markup is still HTML

`content/body.html` is read at build time and inlined by the page component.
Keeping it as HTML means the ids and classes the stylesheets and scripts depend
on are exactly what they were — no JSX translation, no risk of drift. Edit it
as plain HTML.

### Why the scripts load the way they do

They are classic scripts, not modules: they share globals and expect the markup
to already be in the DOM. `LegacyScripts` appends each one and waits for it to
load before the next, which guarantees order.

## Size

The original single file was 2.1 MB. After pulling the images and scripts out:

- markup: 1.13 MB → 25 KB
- scripts: 975 KB → 24 KB
- images: 16 files, ~920 KB, now cached separately by the browser

## Where to change things

| What | File |
|---|---|
| Page content | `content/body.html` |
| Styling | `app/styles/*.css` |
| Behaviour | `public/js/*.js` |
| Images | `public/images/` |
| Title, description, social preview | `app/layout.tsx` |

## Deploying to Hostinger from Git

Hostinger's Git integration **pulls files from a branch — it does not run a
build**. So `main` (the source) is not what gets deployed; the `deploy` branch
is, and it holds the built static site.

```
push to main  ->  GitHub Actions builds  ->  force-pushes out/ to deploy  ->  Hostinger pulls
```

`.github/workflows/deploy.yml` does the middle two steps. Nothing to run by hand.

### One-time setup in hPanel

1. **Websites → Add website → Free subdomain** (no domain needed; Hostinger
   generates one and it supports SSL).
2. Open that website's **Dashboard → Advanced → Git**.
3. **Continue with GitHub**, authorise, pick this repository.
4. Set the branch to **`deploy`** — not `main`.
5. Set the directory to **`public_html`**.
6. Leave auto-deployment on.

Empty `public_html` first if Hostinger put a placeholder `index.html` or
`default.php` there.

### After that

Push to `main`. The Action builds, updates `deploy`, and Hostinger pulls it.
Watch a run under the repo's **Actions** tab.

To deploy without changing code, run the workflow by hand: **Actions → Build
and publish to the deploy branch → Run workflow**.

### Connecting a real domain later

**Websites → Connect domain** replaces the free subdomain. Nothing needs
redeploying.

### `deploy/.htaccess`

Copied into the build output by the workflow. It sets `index.html` as the
directory index, makes sure the `_next` folder is served (some Apache setups
hide underscore paths), caches the fingerprinted assets for a year and the HTML
not at all, and enables gzip.

## Suvvidha Kannan landing page

A standalone page at `/suvvidha-kannan` (built as `suvvidha-kannan.html`), with its own
layout and styles in `app/(landing)/suvvidha-kannan/`, so the main page's stylesheets don't
touch it. Photos are in `public/images/suvvidha/`, fonts in `public/fonts/`.

To embed it in another site:

```html
<iframe src="https://YOUR-DOMAIN/suvvidha-kannan" width="100%" height="900"
        style="border:0" title="Suvvidha Kannan"></iframe>
```
