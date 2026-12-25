# Offline reading (PWA)

Added 2026-12-08. 站长: 「我希望有办法让它可以有 offline access」.
Progressive download added 2026-12-10. 站长: 「我希望它可以渐进式地让用户下载，并且支持一些离线网页，在离线时就能把具体内容存进去。
最开始存的是比较基本的资源，随着用户使用，如果是在联网状态下，它可以动态地加载那些更加进阶的资源。」

## Tiers (2026-12-10)

| Tier | What | When | Size |
| --- | --- | --- | --- |
| 0 | App shell: `/`, `/offline/`, manifest, icons, shared runtime (`site-nav.*`, `lesson-shell.*`, `site-nav-data.js`, …), the home's data (`pages.config.js`, `home-data.js`, `home-map.svg`), `offline-pages.json` (pages manifest + graph) and `offline-sync.mjs` | worker install, every release | measured at publication: `shellBytes` in the step's output (about 1.2 MB raw on 2026-12-10, see "Numbers") |
| 1 | Every page the reader opens, **with its whole file list** from `offline-pages.json` (scripts, models, figures, other-language copy, images, the page's search fragment), not only what the first view loaded | on every visit, at once (no idle wait); pages over 3 MB in total (the atlas) keep only what the visit loaded and leave the rest to tier 2 | median page 0.1 MB |
| 2 | Progressive prefetch driven by use: neighbours of read pages in the link graph, the offline search pack, then the rest of the categories the reader reads | idle time, online, not Save-Data, not 2g / cellular, under budget, one tab at a time | budget, default 200 MB and never above 50 % of the quota |
| manual | `/offline/`: one button, everything ("The pack") | button | see "The pack" |

Tiers 1 and 2 run in `offline-sync.mjs` (page side). The worker keeps its job: route,
store, revalidate. Everything is fetched **through** the worker, which stores what passes, so there is one storage
path and one cache layout.

### `offline-pages.json` (schema 2)

Written by `scripts/inject-offline.cjs`, precached in the release shell, served by the worker from the shell
first (so pages never revalidate 0.5 MB on each view and a page always sees the manifest of its worker's release).
`offline-sync.mjs` checks `schema === 2` and does nothing otherwise (a stale script meeting a newer manifest).

```
{schema: 2, release, maxFileBytes, autoPageMaxBytes, skipped,
 cats: {id: {zh, en}},                       // labels from site-nav-data.js, fallbacks for variants/atlas/new folders
 search: {core: [[url, bytes]…], index: [[url, bytes]…]},   // Pagefind runtime + every index shard (both languages)
 pages: [{p, t, b, c, f: [[url, bytes]…], n: [page indexes], s: [zh fragment, en fragment]}]}
```

- `c` category: the first path segment. `variants/<edition>/<slug>/` takes the category of the page with that slug
  (the default edition is what the home links to). A new top-level folder (e.g. `childhood/`) is a category of its
  own with no further work; its label falls back to `site-nav-data.js` or the folder name.
- `n` neighbours, at most 12, in this order: same-site page links found in the page's HTML and its own scripts
  (`copy.zh.js` etc. hold the essay text), then `site-registry.json` edges and backlinks (concept ids resolved to
  their page). Redirect pages and `/` are never neighbours. Built generically from the files, so new pages are in
  the graph as soon as they link or are linked.
- `s` the page's Pagefind fragments (`pagefind/fragment/*.pf_fragment`, matched by the `url` inside each gzip).

## Tier 2 rules (automatic prefetch)

- **Only when** the page is controlled by the worker, `navigator.onLine`, `navigator.connection.saveData` is not
  set, `effectiveType` is not `slow-2g`/`2g`, and `connection.type` is not `cellular` (where the browser tells;
  iOS Safari and Firefox expose no `connection`, so there only Save-Data-free online state counts).
- **Budget**: stop when `navigator.storage.estimate().usage` reaches min(limit, 50 % of `quota`). The limit is
  200 MB; a limit chosen earlier, when `/offline/` had that setting, still counts. Checked before each page.
- **Order** (each step only pages not yet complete; read pages most recent first; at most 60 recent reads):
  1. files of read pages that were deferred (pages over 3 MB);
  2. neighbours of read pages;
  3. after engagement (3 or more pages read): the search pack (Pagefind runtime + index, about 12 MB);
  4. after engagement: the rest of each category the reader has read **at least twice**, most-read first.
  Each page view adds at most **40 new items** (a page, or the search pack; items already stored do not count, so
  after a release the re-stamping of stored pages does not use up the share), so the offline set grows with reading
  instead of jumping by a whole category: with no cap, the third read pulled 216 pages / 46 MB in the first test.
  Pages over 3 MB in total (`/atlas/`, 11 MB) are never prefetched automatically, only on a visit or a button.
- **Rate**: 2 requests at a time; each waits for `requestIdleCallback` (2 s timeout); any scroll, key, pointer or
  touch pauses the queue for 4 s. `navigator.locks` (`kg-offline-auto`) keeps it to one tab.
- **Language**: a reader on `/en/…` gets `/en/<route>` pages; shared files are the same either way (below).
- **Persistent storage**: `navigator.storage.persist()` once the reader has read 3 pages.
- **Bookkeeping** in `localStorage['kg-offline']`: read pages (route, language, time), completed pages per release,
  the limit, whether persist was asked. "Clear offline data" clears it with the caches.

## English URLs share files

`/en/` holds only generated HTML; every other file under it is a symlink to the same path in the root tree
(`build-lang-pages.cjs`). The worker therefore stores non-page assets under `/en/…` with the `/en` removed (and
looks them up both ways), so `/en/site-nav.js` and `/site-nav.js` are one entry and an English reader's offline
copies are not stored twice. Pages (HTML, including figure HTML) keep their own `/en/` key.

## "Already stored"

Each job reads the cache keys once into a set of paths (a per-file `caches.match` with `ignoreSearch` scans the
whole cache: slow for a reader who saved everything).

A file counts as stored when any cache has the same path, **ignoring the query**: pages request shared files with
different `?v=` tags (home `pages.config.js?v=20261209-wheel`, lessons `?v=20261108-…`, 345 KB each), and the worker
keeps one copy per path anyway. Byte counts are deduplicated by path.

## UI

- `/offline/` (zh + en, also at `/en/offline/`; reduced to one choice on 2026-12-24, because several download buttons
  confused the owner): one sentence that neither login nor installing is needed, online state and release, the panel of
  "The pack" (save everything, progress, pause, fill gaps, check again), the storage figure, one sentence on the quiet
  saving of opened pages, the saved-page list (collapsed), 「清除离线数据 / Clear offline data」. No other download
  button and no setting. Nothing a reader has stored was deleted by this.
- **Ways in** (2026-12-24): the home page has a line under the search box, 「存到本机，没网也能看 / Save for offline」,
  of fixed height, whose words `offline-pack.mjs` changes to the state (percent, 「已全部存好 ✓」); every page has the
  same line in the site menu (behind the logo, `family-bar.js`), with and without a login; the account menu has 「离线阅读」.
  No pop-up.
- Essay pages: a small pill 「已可离线阅读 / Available offline」 bottom-left (72 px up, above the chapter rail button) for 4 s, only when the page has just
  become complete offline (never again for the same page, nothing when it was already stored).
- Search: the home and the site-nav search modal drop a result whose Pagefind fragment cannot load instead of
  dropping the whole list, and offline they try the top 40 results instead of 10 (to find stored pages). Offline, with the search pack stored, search works over every stored page.
- Hooks for tests: `window.KGOffline` (`stats()`, `idle()`, `state()`).

## What a reader gets

- **Open once, works offline.** Every page opened on knowledge.integ.life is kept in that browser (page, scripts,
  styles, figures), so it opens and stays interactive without a network. The very first visit counts too.
- **Grows with reading** (2026-12-10): related pages download in idle time, see "Tiers".
- **Save everything.** One button on `/offline/`, see "The pack".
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
| `offline-sync.mjs` | Page side: tier 1 and 2, storage figure, clearing, the pill (`window.KGOffline`). Classic script, `.mjs` for the same Cloudflare reason as the worker. |
| `scripts/inject-offline.cjs` | Publication step, below. |
| `tests/offline.cjs` | Manifest, publication step (graph, categories, fragments, search pack), worker routing in a VM with fake caches, `offline-sync.mjs` rules (connection, budget, plan order). Run by `deploy-pi.py`. |
| `tests/offline-browser.cjs` | Real Chrome: home, two essays, tier 2, a third (English) and fourth read, then offline: essays and their labs, a prefetched neighbour, `/offline/`, offline search, fallback; update flow. Prints the numbers. |

## Publication step

`scripts/inject-offline.cjs <package> <revision>` runs in `deploy-pi.py` after `build-sitemap.cjs`, and in the
Pages workflow after `inject-site-meta.cjs`. Like the GA and site-meta steps it only touches the disposable
package, never source pages.

1. **Head block** `<!-- offline -->` … `<!-- /offline -->` before `</head>` of every HTML page with a `<head>`
   except meta-refresh redirects. It contains `<link rel="manifest">`, `<meta name="theme-color">`, and an
   inline loader. A second run replaces the block. The loader:
   - runs only on top-level https or localhost pages;
   - registers `/sw.mjs` (scope `/`) after `load`, then loads `/offline-sync.mjs` (tiers 1 and 2);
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
3. **`offline-pages.json`** (schema 2, fields above; the base is `{release, maxFileBytes, skipped, pages: [{p, t, b, f: [[url, bytes]…]}]}`). One
   entry per `index.html` route except `noindex` pages and templates. Redirect index pages such as `/economics/`
   are included with no files: offline they still lead to the cached index.
   Directories skipped: `scripts/lib/publish-omit.cjs` (site-meta.md "Which directories the steps enter").
   - Files are relative to `p` unless they start with `/`. They are the page's same-origin `<script>`, stylesheet,
     icon, `<img>`/`<source>`/`<iframe>` references (with their `?v=`), plus every file in its directory tree
     that no deeper page owns.
   - Excluded: `.md`, `.py`, `.cjs`, `page.json`, `REGISTRY.json`, `layout.html`, and every file over 5 MB
     (listed in `skipped`; none on 2026-12-08).
   - The root page owns only its references: root-level folders such as `pagefind/` are shared data, cached when
     used.

A page inside a route's directory without a route of its own (`atlas/galaxy.html`) travels with that route: its own
references are added, plus the files named in its `<meta name="offline-files">` (what it loads at run time from
elsewhere, here Three.js; a missing file stops the publication). `atlas/data.js` and `atlas/questions.js` are left
out of the list since 2026-12-23: no page loads them.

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
- **`/offline-pages.json`** is answered from the release shell (network only if missing) and never stored in
  ASSETS; activate deletes a copy the old `/offline/` page left there.
- **`/en/` assets** are keyed under the root path (`assetKey`), see "English URLs share files".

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

## Numbers (2026-12-10, `tests/offline-browser.cjs` in Chrome; live = knowledge.integ.life at 75811392)

- **Tier 0**: 21 files, 1.20 MB raw, about 0.37 MB gzipped on the wire (Cloudflare gzips `.json`/`.mjs`). The
  largest are `offline-pages.json` (0.49 MB raw, 0.10 MB gzip) and `pages.config.js` (0.35 MB, which the home loads
  anyway). Returning readers download it again after every release.
- **Tier 2 after two essays** (neighbours only, live): 24 pages, 390 requests, 5.6 MB.
- **Third read** (engaged, live): search pack + neighbours, 13 items, 519 requests, 14.8 MB (search pack 11.5 MB).
- **Fourth read** (second in `computing`, live): stopped at the cap, 41 new items, 648 requests, 8.5 MB;
  computing went from 11 to 52 of 90 pages stored. Storage after the whole flow: 37 MB.
- **After a release** (local): 120 items checked, 79 already stored and re-stamped, 41 new, 575 requests, 7.3 MB.
- **Save all** (local server): 811 items, 8,680 files, 111 MB in 11 s. Afterwards an essay view reaches
  `KGOffline.idle()` in 3.2 s, 3 s of which is the deliberate start delay.
- **Upgrade from the previous build** (local, persistent Chrome profile): pages and `/en/` pages saved by the old
  worker open offline after one online navigation, with no failed requests.

## Limits

- **iOS / Safari.** No `navigator.connection` (so no Save-Data or cellular check: only "online" counts), no
  `requestIdleCallback` (a 50 ms timer instead). Safari may evict script-written storage of a site not opened for
  7 days unless it is installed to the home screen; `persist()` is honoured only for home-screen apps. Quota is
  about 60 % of the disk in Safari 17+, smaller before.
- **Firefox** shows a permission prompt for `persist()` (asked once, after the third page read or a download).
- **Cloudflare** edge-caches `.js`/`.css` for 4 h: a changed `site-nav.js` (search tolerance) reaches readers within
  4 h unless its `?v=` is bumped. `.mjs` and `.json` are not edge-cached (checked at deploy).
- Pages deleted from the site stay cached until 「清除离线数据」; stale Pagefind shards are pruned when the search
  pack is downloaded again. Asset copies the old worker keyed under `/en/` stay until clearing (still used offline).
- A background tab holding the `kg-offline-auto` lock is throttled by the browser and keeps the visible tab from
  prefetching until it finishes or closes.
- `/site-nav.js?v=sn-20261223d` is edge-cached by Cloudflare (`max-age=14400`, HIT): the search-modal change reaches
  readers within up to 4 h edge + 4 h browser cache unless the `?v=` is bumped site-wide.

## Not done / later

- Automatic download has a budget; visits and manual downloads do not (they hold at most one copy per page and
  per asset path, so below the site's size, about 110 MB).
- The site has no content-hashed asset names. With them, assets could be cache-first; today a stale `?v=` would
  freeze a file.
- Offline search needs the search pack (automatic after 3 reads, or any download button); results are the stored
  pages. The concept atlas works offline only for detail shards already opened or saved with a download.

## The pack: "save everything" (2026-12-23)

For reading on a plane: the whole site on the device, on purpose, checked file by file. It sits above the tiers; once a
pack exists or is wanted, tier 1 and 2 collect nothing more.

- **List**: `/offline-pack.json` (`scripts/build-offline-pack.cjs`, the last step of `build_package`, after the internal
  files are pruned): path, size and the first 16 hex digits of SHA-256 of every published file a browser can use. New
  essays and new folders are in it without extra steps. Nothing may change a file of the package after this step. The deploy copies `sw.mjs` and
  this list in a third pass, when all files they describe are live.
- **Same bytes**: hashes hold only if nothing on the way changes a file. Cloudflare does so in two cases. E-mail hiding
  rewrites `name@version` in page text, so `inject-offline.cjs` writes `@` there as `&#64;`. The analytics beacon is added
  to HTML asked for with `Accept: text/html`, so the download asks for `*/*`. Do not switch on other rewriting
  (minifying, Rocket Loader) for this host.
- **Store**: cache `visual-pack-v1`, one entry `/__pack/<hash>` per file, plus `active` (the complete, checked version:
  release, time of the check, path → hash) and `draft` (a download under way). A file is stored only if its bytes have
  the listed hash, so a Wi-Fi login page can never take its place. Requests carry `?kgpack=<hash>` and pass the worker by.
- **Switch**: `active` is written once, when every file of the new version is there. Until then the last complete
  version answers. With no complete version yet, the draft answers whenever the network does not. Unused hashes are
  deleted after the switch. A missing file never blocks the others.
- **Moving target**: a download stays with its list. It takes a newer one only if a file of its own version no longer
  exists on the server, or at the next start of the app. An update fetches only hashes that are not stored.
- **Worker**: a saved file answers first, online too, so pages and scripts of two versions never meet. Consequence: with
  a pack, a new essay appears after the pack has updated (automatic when the app opens online, usually seconds).
- **Install** asks for one page (none with a pack); the shell follows with the first requests. Browsers can leave a new
  worker waiting for good when the reader leaves a page during a long install, and then that tab may hang.
- **When it runs** (`offline-pack.mjs`): by itself in the installed app; elsewhere after the button on `/offline/`. On
  mobile data or with Save-Data it asks first. Six requests at a time, 25 s each; without a connection it waits and goes
  on. Pausable. The page must stay open: Android stops background pages, so `/offline/` keeps the screen on.
- **"Everything is saved"** appears only after a check against the list: every byte is read back after the first download
  and with "Check again"; at each start and after updates the names (= hashes) are compared.
- **Not done**: updating while the app is closed; choosing parts of the site; resuming inside a single file.

Tests: `tests/offline.cjs` (rules), `tests/publish-package.py` (hashes, completeness, copy order),
`tests/offline-pack-browser.cjs` (interruptions, login page, new version half way, restart without network, notes).

## The source pack (2026-12-25, behind a switch)

The second form of "save everything": the device stores the Markdown and makes the pages itself. One language is about 46 MB
in Chromium instead of 262. **Switch**: `?pack=2` on any page turns it on for this browser (`localStorage['kg-pack'].form`),
`?pack=1` off. It needs `CompressionStream`; without it the pack of finished files stays.

**Size** (478 essays, 2026-12-25; files, compressed, 1 MB = 10^6 bytes): 42.1 MB in Chinese, 41.9 in English. Text 11.3, labs 7.5,
knowledge map 6.6, thumbnails 5.7, parallel editions 4.7, LeetCode 4.6, shared and search code 1.7. **One more essay adds about 50 kB
per language**: text 22, its labs 16, thumbnail 12; so 100 essays add 5 MB. Nine in ten essays stay below 60 kB for text and
labs together; the largest has 430 kB. `build-offline-pack.cjs` prints the total (`stored`) at every deploy. If it has to shrink:
the parallel editions first, then smaller thumbnails; never the text.

- **Published for it** (`scripts/build-offline-src.cjs`): `offline-src/renderer.js`, `offline-src/site.json`,
  `offline-src/<lang>/<page>.json.gz` (specs/page-renderer.md). `offline-pack.<lang>.json` (schema 2, `build-offline-pack.cjs`)
  lists them with everything a page loads: `[path, size, hash, size as stored]`. Left out: generated pages and string tables,
  figure files (they are in the sources), Pagefind, the other language's pages and thumbnails, files no page loads.
- **Stored** in the same cache, under hashes of the published bytes. Text is compressed on the device (`X-Gz: 1`) into a cache of its
  own, `visual-pack-gz-v1`: a worker from before the source pack never answers with compressed bytes, and removes that cache. A
  check unpacks before it hashes. Renderer, facts and sources stand in one list, so versions never mix.
- **The worker** (`rendered` in `sw.mjs`) makes a page, `copy.*.js` or `i18n.js` when it is asked for, a few milliseconds
  each, and keeps nothing. The bytes are the published ones, so notes stay on their words.
- **The other language**: online it comes from the network, together with its files (never mixed with the pack's version);
  offline the worker says that the page isn't saved in that language and links the stored one. `/offline/` offers to save both.
- **Moving** from the pack of finished files: what both lists have is kept, the rest is fetched, and the old pack answers until
  the new one is complete and checked. Then its files go. Notes and progress are in IndexedDB and are not touched. `?pack=1`
  goes back the same way (files that both have stay, compressed or not).
- **Chromium lists at most about 19,000 entries of a cache** (`keys()`: "Operation too large"). The full copy has 15,100, so an
  update that changes most pages goes over it while old and new files stand side by side; `storedHashes` then looks each name
  up. At every page the worker also fetches `offline-pack.mjs` in the background (`/__pack/updater`) and answers with it from the
  next page on, so a fault in the updater can be repaired on every device; it therefore has to work with the `/offline/` page of any saved version.
- **Closed or reloaded during an update**: the finished copy answers until the new one is complete; the new list and its clearing
  away are two steps, and the draft is deleted last. At every start the page compares what is stored with the finished copy's
  list and clears the rest (`tidy`), also what older code left. Only then it says that everything is saved.
- **A rollback of the site** to a version before the source pack: its worker finds its list out of date and saves the finished files
  again; until that is done, a device with the source pack has no pages offline. A device that never used the switch keeps its copy.

### Search without an index

The list's `alias` lets the worker answer `/pagefind/pagefind.js` with `search/offline-search.mjs`: same calls, results from
`search/text-search.mjs` over the text of the stored content files. 26 of 30 test queries give the same first page as Pagefind.

Check: `PACK_DIR=<package> PACK_PROFILE=<empty dir> node tests/offline-source-browser.cjs` (`PACK_LANG=en`, `PACK_FROM=old` for the
move with notes in it, `PACK_MBIT=10` for a slow line, `PACK_ALL=1` opens every essay). `tests/offline-switch-browser.cjs` takes one
reader with unsent notes through the update, the switch, the way back and a rollback.
