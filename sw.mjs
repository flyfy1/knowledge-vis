/* Offline service worker for knowledge.integ.life. See specs/offline.md.
   Served as .mjs on purpose: Cloudflare edge-caches *.js for 4 h, but not *.mjs, so a new deploy's
   worker reaches browsers on their next navigation. Loaded as a classic worker (no import/export).
   RELEASE and SHELL are stamped by scripts/inject-offline.cjs in the publication package only. */
'use strict';
const RELEASE = /*release*/'dev'/*/release*/;
const SHELL = /*shell*/['/', '/offline/']/*/shell*/;
const PREFIX = 'visual-';
const SHELL_CACHE = PREFIX + 'shell-' + RELEASE;
// Pages and assets survive deploys (that is what keeps visited pages offline); bump the -v suffix
// only if the cache layout changes. Freshness comes from stale-while-revalidate, not from renaming.
const PAGES = PREFIX + 'pages-v1';
const ASSETS = PREFIX + 'assets-v1';
const KEEP = [SHELL_CACHE, PAGES, ASSETS];
const OFFLINE_URL = '/offline/';
// The pages manifest + graph (offline-sync.mjs, tier 2). Served from this release's shell first, never stored in
// ASSETS: a page sees the manifest of its worker's release, and views do not revalidate 0.5 MB each.
const MANIFEST = '/offline-pages.json';
// Same-origin paths that are never cached: the GA loader, the family GTM loader, Cloudflare's beacon, the worker itself.
const NEVER = /^\/(?:google-analytics\.js|integ-gtm\.js|cdn-cgi\/|sw\.mjs)/;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    // One missing file must not fail the install (cache.addAll would).
    await Promise.all(SHELL.map(url => fetch(url, {cache: 'no-cache'})
      .then(res => {
        const u = new URL(url, self.location.origin);
        return storable(res) ? cache.put(isPageUrl(u) ? pageKey(u) : u.href, res) : null;
      })
      .catch(() => null)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) if (name.startsWith(PREFIX) && !KEEP.includes(name)) await caches.delete(name);
    // Copies the earlier /offline/ page left in ASSETS would otherwise shadow the shell's (caches.match order).
    if ((await caches.keys()).includes(ASSETS)) await (await caches.open(ASSETS)).delete(self.location.origin + MANIFEST, {ignoreSearch: true});
    await self.clients.claim();
  })());
});

// One stored copy per asset path: a new ?v= (or site-nav-data.js's hourly ?v=…-<hour>) replaces the old
// one instead of piling up. Offline lookups fall back with ignoreSearch, so any copy still serves.
async function putAsset(cache, req, res) {
  if (new URL(typeof req === 'string' ? req : req.url).search) await cache.delete(req, {ignoreSearch: true});
  return cache.put(req, res);
}
function storable(res) { return res && res.status === 200 && res.type === 'basic' && !res.redirected; }
function isPageUrl(url) { return /\/$|\.html$/.test(url.pathname); }
// Pages are keyed by path only: /?category=x, ?utm_… and #chapters all share one copy.
function pageKey(url) { return url.origin + url.pathname.replace(/\/index\.html$/, '/'); }
function cacheable(url) { return url.origin === self.location.origin && !NEVER.test(url.pathname); }
// Everything but HTML under /en/ is a symlink to the same path in the root tree (build-lang-pages.cjs), so an
// asset is stored once, under its root path: /en/site-nav.js and /site-nav.js are one entry.
function assetKey(url) { return url.origin + url.pathname.replace(/^\/en\//, '/') + url.search; }

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);
  // Cross-origin (Google tag, APIs, other integ.life sites): not touched at all.
  if (!cacheable(url)) return;
  if (url.pathname === MANIFEST) event.respondWith(manifest(event));
  else if (req.mode === 'navigate' || isPageUrl(url)) event.respondWith(page(event, url));
  else event.respondWith(asset(event, url));
});

async function matchPage(key) {
  // caches.match with cacheName never creates a cache (caches.open would, and an old worker finishing a
  // request after a deploy would then resurrect its deleted shell cache).
  return (await caches.match(key, {cacheName: PAGES})) || (await caches.match(key, {cacheName: SHELL_CACHE})) || null;
}

async function refreshPage(url) {
  const res = await fetch(pageKey(url), {cache: 'no-cache', credentials: 'same-origin'});
  if (storable(res)) await (await caches.open(PAGES)).put(pageKey(url), res.clone());
  return res;
}

// Pages: stale-while-revalidate. A cached copy answers at once (and offline); the network copy
// replaces it in the background, so the next visit shows the latest deploy.
async function page(event, url) {
  const cached = await matchPage(pageKey(url));
  if (cached) {
    event.waitUntil(refreshPage(url).catch(() => null));
    return cached;
  }
  try {
    const res = await fetch(event.request);
    if (storable(res)) {
      const copy = res.clone();
      event.waitUntil(caches.open(PAGES).then(c => c.put(pageKey(url), copy)));
    }
    return res;
  } catch (err) {
    if (event.request.mode !== 'navigate') return Response.error();
    // Offline /a/b: redirect to a saved /a/b/ (as the server would), so its relative links resolve.
    if (!isPageUrl(url) && (await matchPage(url.origin + url.pathname + '/'))) return Response.redirect(url.pathname + '/' + url.search, 301);
    return (await caches.match(self.location.origin + OFFLINE_URL)) ||
      new Response('Offline', {status: 503, headers: {'Content-Type': 'text/plain; charset=utf-8'}});
  }
}

async function manifest(event) {
  const hit = await caches.match(self.location.origin + MANIFEST, {cacheName: SHELL_CACHE, ignoreSearch: true});
  if (hit) return hit;
  try { return await fetch(event.request); } catch (err) { return Response.error(); }
}

// Assets: stale-while-revalidate for all. The site has no content hashes: a ?v= tag is often left unchanged
// while the file changes (pages.config.js?v=20261125-lemons is regenerated at every registration), so
// cache-first on ?v= would freeze such files forever. The background fetch usually hits the browser's
// HTTP cache. Offline, a cached copy of the same file with a different ?v= is better than nothing.
async function asset(event, url) {
  const req = event.request, key = assetKey(url);
  const cache = await caches.open(ASSETS);
  const cached = (await cache.match(key)) || (await caches.match(key)) || (key !== url.href ? await caches.match(req) : null);
  const update = () => fetch(req).then(res => {
    if (storable(res)) return putAsset(cache, key, res.clone()).then(() => res);
    return res;
  });
  if (cached) {
    event.waitUntil(update().catch(() => null));
    return cached;
  }
  try {
    return await update();
  } catch (err) {
    return (await caches.match(key, {ignoreSearch: true})) || (await caches.match(req, {ignoreSearch: true})) || Response.error();
  }
}

// Messages from pages:
//   {type: 'cache-urls', urls}  the loader reports the page and its resources after load, so the very
//                               first (not yet controlled) visit is still kept for offline reading;
//   {type: 'version'}           replies {release} on the message port.
self.addEventListener('message', event => {
  const data = event.data || {};
  if (data.type === 'version' && event.ports[0]) event.ports[0].postMessage({release: RELEASE});
  if (data.type === 'cache-urls' && Array.isArray(data.urls)) event.waitUntil(cacheUrls(data.urls.slice(0, 300)));
});

async function cacheUrls(list) {
  const pages = await caches.open(PAGES), assets = await caches.open(ASSETS);
  for (const raw of list) {
    let url;
    try { url = new URL(raw, self.location.origin); } catch (e) { continue; }
    if (!cacheable(url)) continue;
    url.hash = '';
    const asPage = isPageUrl(url);
    if (url.pathname === MANIFEST) continue;
    const key = asPage ? pageKey(url) : assetKey(url);
    if (await (asPage ? pages : assets).match(key)) continue;
    try {
      const res = await fetch(asPage ? key : url.href, {credentials: 'same-origin'});
      if (storable(res)) await (asPage ? pages.put(key, res) : putAsset(assets, key, res));
    } catch (e) { /* offline or gone: skip */ }
  }
}
