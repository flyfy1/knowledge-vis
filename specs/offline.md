# Offline reading (PWA)

Added 2026-12-08. Yangyu: 「我希望有办法让它可以有 offline access」.

## What a reader gets

- **Open once, works offline.** Every page opened on knowledge.integ.life is kept in that browser (page, scripts,
  styles, figures), so it opens and stays interactive without a network. The very first visit counts too.
- **Save all.** `/offline/` (linked from the index header: 「离线阅读」) has an explicit button
  「保存全部 N 页（约 X MB）」 that downloads every page with its files: about 720 pages, about 90 MB on
  2026-12-08. Nothing downloads before the button is pressed; there is progress, a Stop button, and pressing again
  resumes (cached files are skipped). It asks for persistent storage and warns if the browser quota is too small.
- **Install.** The site has a web app manifest and icons, so Chrome/Edge/Android offer “Install app” and iOS
  “Add to Home Screen”. The installed app starts at `/?utm_source=pwa&utm_medium=installed` (GA sees installs).
- **Offline fallback.** An unsaved page opened offline shows `/offline/` with 「这一页还没有保存」 and the list
  of saved pages.
- `/offline/` also shows the online state, the active release (first 12 characters of the deployed revision),
  saved pages and storage used, and a 「清除离线数据」 button.

## Files

| File | Role |
| --- | --- |
| `sw.mjs` | The service worker (classic script; `.mjs` only for caching, see below). |
| `manifest.webmanifest` | Name, colours, `start_url`, icons (192, 512, maskable 512, SVG), `/offline/` shortcut. |
| `icons/icon-*.png` | Rendered from `favicon.svg` (maskable: logo at 72 % on the `#0a0e14` background). |
| `offline/index.html` | Offline page and fallback (`noindex`, so not in the sitemap and no site-meta tags). |
| `scripts/inject-offline.cjs` | Publication step, below. |
| `tests/offline.cjs` | Manifest, publication step, worker routing in a VM with fake caches. Run by `deploy-pi.py`. |
| `tests/offline-browser.cjs` | Real Chromium: visit, go offline, reload, fallback, update flow. |

## Publication step

`scripts/inject-offline.cjs <package> <revision>` runs in `deploy-pi.py` after `build-sitemap.cjs`, and in the
Pages workflow after `inject-site-meta.cjs`. Like the GA and site-meta steps it only touches the disposable
package, never source pages.

1. **Head block** `<!-- offline -->` … `<!-- /offline -->` before `</head>` of every HTML page with a `<head>`
   except meta-refresh redirects. It contains `<link rel="manifest">`, `<meta name="theme-color">`, and an
   inline loader. A second run replaces the block. The loader:
   - runs only on top-level https or localhost pages;
   - registers `/sw.mjs` (scope `/`) after `load`;
   - posts `{type: 'cache-urls', urls}` (this page plus `performance.getEntriesByType('resource')`) to the
     worker. The first visit is not yet controlled by the worker, so without this it would not be kept.
2. **`sw.mjs` is stamped** between its `/*release*/` and `/*shell*/` markers:
   - the release = the deployed revision, so every deploy changes the worker's bytes;
   - the app shell = `/`, `/offline/`, the manifest, the icons and favicons, plus the same-origin scripts and
     styles of `/` and `/offline/` (e.g. `pages.config.js?v=…`), never `google-analytics.js`;
   - also the shared runtime files without a query: `site-nav.js/.css`, `site-nav-data.js`,
     `page-provenance.css`, `lesson-shell.js/.css`, `canvas-label-guard.js`, `edition-compare.css`. Pages request
     them with their own `?v=`, and offline the worker falls back to these copies. `site-nav-data.js` is loaded
     lazily with an hourly `?v=…-<hour>`, so no page lists it; without the shell copy, saved pages missed it
     offline (found by the save-all sample check).
   The source `sw.mjs` keeps `'dev'` and a minimal shell, so it also works from a local checkout.
3. **`offline-pages.json`** = `{release, maxFileBytes, skipped, pages: [{p, t, b, f: [[url, bytes]…]}]}`. One
   entry per `index.html` route except `noindex` pages and templates. Redirect index pages such as `/economics/`
   are included with no files: offline they still lead to the cached index.
   - Files are relative to `p` unless they start with `/`. They are the page's same-origin `<script>`, stylesheet,
     icon, `<img>`/`<source>`/`<iframe>` references (with their `?v=`), plus every file in its directory tree
     that no deeper page owns.
   - Excluded: `.md`, `.py`, `.cjs`, `page.json`, `REGISTRY.json`, `layout.html`, and every file over 5 MB
     (listed in `skipped`; none on 2026-12-08).
   - The root page owns only its references: root-level folders such as `pagefind/` are shared data, cached when
     used.

## Worker rules (`sw.mjs`)

- **Caches.**
  - `visual-shell-<release>` (precached on install);
  - `visual-pages-v1` and `visual-assets-v1` (runtime, kept across deploys so offline copies survive updates).
  - On activate, every other `visual-*` cache is deleted, e.g. the previous release's shell. Bump `-v1` only if
    the cache layout changes.
- **Never touched.** The worker does not call `respondWith`, so the request goes to the network as if there were
  no worker, for:
  - non-GET and `Range` requests;
  - every cross-origin request: Google tag / GA collect, other integ.life sites, any API;
  - the same-origin `/google-analytics.js`, `/cdn-cgi/` (Cloudflare beacon) and `/sw.mjs` itself.
- **Pages** (navigations, `*/`, `*.html`): stale-while-revalidate, keyed by path only (`/?category=x`, `?utm_…`,
  `#ch3` share one copy; `/a/b` also finds `/a/b/`).
  - A cached copy answers at once; a `no-cache` network fetch replaces it in the background, so the visit after
    a deploy shows the new page.
  - With no copy, the network answers and is stored. When the network fails on a navigation, the fallback is
    `/offline/`.
- **Slashless URLs offline.** Offline, `/a/b` with a saved `/a/b/` gets a 301 to `/a/b/`, as the server would
  give, so relative links resolve.
- **Assets.** Stale-while-revalidate for every asset, with or without `?v=`.
  - The site has no content-hashed file names, and `?v=` tags are not reliably bumped: `index.html` still loads
    `pages.config.js?v=20261125-lemons` while `pages.config.js` has been regenerated at every registration
    since. Cache-first on `?v=` would freeze such files forever, so it is not used.
  - The background fetch usually hits the browser's HTTP cache (Cloudflare's 4 h `max-age`), so this is cheap.
  - Offline, a cached copy of the same file with a different `?v=` is used rather than failing.
  - One stored copy per asset path: storing a URL with a query first deletes the other entries for that path
    (`cache.delete(req, {ignoreSearch: true})`). Old versions, and the hourly `site-nav-data.js` URLs, do not
    pile up.
- Only `200`, same-origin (`type: basic`), non-redirected responses are stored.
- Messages: `{type: 'version'}` replies `{release}` on the port; `{type: 'cache-urls', urls}` (≤ 300) stores
  whatever is not cached yet.

## Updates reach users

- **The worker.** Each deploy changes `sw.mjs` (the release stamp).
  - Browsers check the worker on every navigation, bypassing the HTTP cache (`updateViaCache: 'imports'`
    default), and Cloudflare does not edge-cache `.mjs` (`cf-cache-status: DYNAMIC`, checked 2026-12-08;
    `.js` gets `max-age=14400` and HIT). That is why the file is `sw.mjs`, not `sw.js`.
  - The new worker calls `skipWaiting()` on install and `clients.claim()` on activate, so it takes over without
    an update prompt and deletes the old shell.
- **Pages.** They are stale-while-revalidate: the first visit after a deploy may show the previous copy while
  the new one downloads; the next visit shows the new one. HTML is not cached by Cloudflare (`DYNAMIC`).
- **Assets** are revalidated the same way, versioned or not.
- **Cloudflare edge caching.** Shared `.js`/`.css` are still edge-cached for up to 4 h after a deploy, exactly
  as before the worker. Bumping `?v=` avoids it, as before.
- **Server headers.** The origin is `python3 -m http.server` (no `Cache-Control`). If it moves to a server that
  sets headers, serve `/sw.mjs`, `/manifest.webmanifest`, `/offline-pages.json` and HTML with
  `Cache-Control: no-cache`.

## Checks

```sh
node tests/offline.cjs
# Browser (needs a built package; the head block and stamped worker exist only there):
python3 -m http.server 18871 --bind 127.0.0.1 --directory <package>
OFFLINE_BASE_URL=http://127.0.0.1:18871/ OFFLINE_PKG_DIR=<package> NODE_PATH=… node tests/offline-browser.cjs
# Live, after a deploy (no update rewrite):
OFFLINE_BASE_URL=https://knowledge.integ.life/ NODE_PATH=… node tests/offline-browser.cjs
```

## Not done / later

- No size cap on the runtime caches. They hold at most one copy per page and per asset path, so they stay below
  the site's size (about 90 MB). Pages deleted from the site stay cached until the reader presses
  「清除离线数据」.
- The site has no content-hashed asset names. With them, assets could be cache-first; today a stale `?v=` would
  freeze a file.
- Site search (Pagefind) works offline only for the index shards already fetched, and the concept atlas only
  for detail shards already opened or saved with “Save all”.
