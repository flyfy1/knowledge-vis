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
// Everything, saved on purpose (offline-pack.mjs, specs/offline.md "The pack"): files under their hash, plus two lists
// {release, files: {path: hash}}. "active" is a complete, checked version of the whole site and answers first, online
// too, so a page never meets scripts of another version. "draft" is a download under way, used only when all else fails.
const PACK = PREFIX + 'pack-v1', PACK_AT = self.location.origin + '/__pack/';
const PACK_GZ = PREFIX + 'pack-gz-v1'; // its compressed text
const KEEP = [SHELL_CACHE, PAGES, ASSETS, PACK, PACK_GZ];
const PAGE_WAIT = 12000, FILE_WAIT = 20000; // in-flight Wi-Fi accepts a request and never answers it
const OFFLINE_URL = '/offline/';
// The pages manifest + graph (offline-sync.mjs, tier 2). Served from this release's shell first, never stored in
// ASSETS: a page sees the manifest of its worker's release, and views do not revalidate 0.5 MB each.
const MANIFEST = '/offline-pages.json';
// Same-origin paths that are never cached: the GA loader, the family GTM loader, Cloudflare's beacon, the worker itself.
const NEVER = /^\/(?:google-analytics\.js|integ-gtm\.js|cdn-cgi\/|sw\.mjs)/;

// Installing is kept to one page, or to nothing when everything is saved: a browser may leave the new worker waiting for
// good when a reader leaves a page while it installs. The rest of the shell follows with the first requests; until it is
// complete, the shell of the release before stays.
const FULL = self.location.origin + '/__shell-complete';
let shellP = null;
function shell() {
  return shellP || (shellP = (async () => {
    if ((await packs()).active) return dropOld();
    if (await caches.match(FULL, {cacheName: SHELL_CACHE})) return;
    await fillShell(SHELL);
    if (!(await caches.match(self.location.origin + OFFLINE_URL, {cacheName: SHELL_CACHE}))) { shellP = null; return; } // no network just now
    await (await caches.open(SHELL_CACHE)).put(FULL, new Response('1'));
    await dropOld();
  })().catch(() => { shellP = null; }));
}
async function dropOld() { for (const name of await caches.keys()) if (name.startsWith(PREFIX) && !KEEP.includes(name)) await caches.delete(name); }
async function fillShell(list) {
  const cache = await caches.open(SHELL_CACHE);
  // One missing file must not fail the rest (cache.addAll would).
  await Promise.all(list.map(url => fetchIn(FILE_WAIT, url, {cache: 'no-cache'})
    .then(async res => {
      const u = new URL(url, self.location.origin), asPage = isPageUrl(u);
      return (asPage ? await ourPage(res) : storable(res) && !isHtml(res)) ? cache.put(asPage ? pageKey(u) : u.href, res) : null;
    })
    .catch(() => null)));
}
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const offline = await fromPack('active', new URL(OFFLINE_URL, self.location.origin));
    if (offline) await (await caches.open(SHELL_CACHE)).put(self.location.origin + OFFLINE_URL, offline);
    else await fillShell([OFFLINE_URL]);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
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
// A login page of a hotel or airline must not be stored in place of a file of ours.
function isHtml(res) { return /^text\/html/i.test((res.headers && res.headers.get('content-type')) || ''); }
async function ourPage(res) {
  if (!storable(res) || !isHtml(res)) return false;
  const text = await res.clone().text();
  return !/<head\b/i.test(text) || text.includes('<!-- offline -->') || /http-equiv=["']?refresh/i.test(text);
}
function fetchIn(ms, req, init) {
  const stop = new AbortController(), timer = setTimeout(() => stop.abort(), ms);
  return fetch(req, {...init, signal: stop.signal}).finally(() => clearTimeout(timer));
}

let packP = null, packNow = null; // packNow: the same, for decisions that cannot wait
function packs(again) {
  if (!packP || again) {
    const read = async name => { // a damaged list counts as none, and doesn't take the other one with it
      const r = await caches.match(PACK_AT + name, {cacheName: PACK}), l = r ? await r.json().catch(() => null) : null;
      return l && l.files && typeof l.files === 'object' ? l : null;
    };
    packP = Promise.all([read('active'), read('draft')]).then(([active, draft]) => (packNow = {active, draft}), () => ({}));
  }
  return packP;
}
function packKey(url) { return isPageUrl(url) ? url.pathname.replace(/\/index\.html$/, '/') : url.pathname.replace(/^\/en\//, '/'); }
// A page or figure under /en/ without a file of its own is a link to the root original on the server.
const inPack = (p, key) => {
  if (!p) return undefined;
  const at = p.alias && p.alias[key] || key;
  // Of a source pack without English, an English page is not the Chinese one.
  return p.files[at] || (at.startsWith('/en/') && !(p.langs && !p.langs.includes('en') && at.endsWith('/')) ? p.files[at.slice(3)] : undefined);
};
async function wait(url, ms) { return (await fromPack('draft', url)) ? 4000 : ms; } // something to fall back on
async function fromPack(which, url, referrer) {
  for (const again of [false, true]) {
    const p = (await packs(again))[which], hash = inPack(p, packKey(url));
    if (!hash) return p && p.langs ? rendered(p, url, referrer).catch(() => null) : null;
    const hit = await inflate(await entry(hash));
    if (hit) return hit; // else: the list in memory may be older than the store
  }
  return null;
}
// Text of the source pack is stored compressed, in a cache of its own.
const entry = async hash => (await caches.match(PACK_AT + hash, {cacheName: PACK})) || caches.match(PACK_AT + hash, {cacheName: PACK_GZ});
function inflate(res) {
  if (!res || !res.headers || !res.headers.get('X-Gz')) return res;
  return new Response(res.body.pipeThrough(new DecompressionStream('gzip')), {headers: {'Content-Type': res.headers.get('Content-Type') || ''}});
}

// ---------- The source pack (specs/offline.md): pages are made here from their Markdown, by the site's own renderer ----------
// The renderer, its facts and the sources come from one list, so they always belong together.
let maker = null;
const stored = async hash => { const r = await inflate(await entry(hash)); if (!r) throw new Error('not stored'); return r; };
function makerOf(p) {
  const id = p.files['/offline-src/renderer.js'] + p.files['/offline-src/site.json'];
  if (!maker || maker.id !== id) {
    const ready = Promise.all([stored(p.files['/offline-src/renderer.js']).then(r => r.text()), stored(p.files['/offline-src/site.json']).then(r => r.json())])
      .then(([code, site]) => ({render: new Function(code + '\nreturn KGRender;')().render, site}));
    maker = {id, ready};
    ready.catch(() => { maker = null; });
  }
  return maker.ready;
}
const srcOf = (p, lang, page) => p.files['/offline-src/' + lang + '/' + page.slice(1, -1) + '.json.gz'];
const isEn = path => path.startsWith('/en/');
async function rendered(p, url, referrer) {
  const m = url.pathname.replace(/^\/en\//, '/').match(/^(\/.+\/)(index\.html|copy\.(?:zh|en)\.js|i18n\.js)?$/);
  if (!m) return null;
  const page = m[1], name = m[2] || 'index.html', has = l => srcOf(p, l, page);
  if (!has('zh') && !has('en')) return null;
  let lang = name === 'index.html' ? (isEn(url.pathname) ? 'en' : 'zh') : name.startsWith('copy.') ? name.slice(5, 7) : null;
  const both = !lang && has('zh') && has('en');
  if (!lang) lang = has('en') && (!has('zh') || isEn(url.pathname) || isEn(new URL(referrer || url.href).pathname)) ? 'en' : 'zh';
  // The other language's table: pages name both files and go on without the one that isn't there.
  if (!has(lang)) return name === 'index.html' ? null : new Response('', {headers: {'Content-Type': 'text/javascript; charset=utf-8'}});
  const {render, site} = await makerOf(p), src = async l => new Response((await stored(has(l))).body.pipeThrough(new DecompressionStream('gzip'))).json(); // a .gz file as published
  const out = render(page.slice(1), lang, both ? {...await src('zh'), ...await src('en')} : await src(lang), site, {oneLanguage: !both});
  if (!out || out.files[name] === undefined) return null;
  return new Response(out.files[name], {headers: {'Content-Type': (name === 'index.html' ? 'text/html' : 'text/javascript') + '; charset=utf-8'}});
}
// A page that is saved in the other language only. Online the network answers it, with files of its own version.
const otherOnly = (p, path) => {
  if (!p || !p.langs || p.langs.length > 1) return false;
  const lang = isEn(path) ? 'en' : 'zh';
  return !p.langs.includes(lang) && !p.files[path] && /\/$/.test(path);
};
function notSaved(url) {
  const en = isEn(url.pathname), there = (en ? url.pathname.slice(3) : '/en' + url.pathname) + url.hash;
  const t = en ? ['This page is not saved in English', 'This device holds the Chinese edition only. It opens in English again as soon as you are online.', 'Read it in Chinese', 'Save English too']
    : ['这一页没有存中文版', '这台设备只存了英文版。联网后就能打开中文版。', '看英文版', '把中文版也存下来'];
  return new Response('<!doctype html><html lang="' + (en ? 'en' : 'zh-CN') + '"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>' + t[0] +
    '</title><style>body{margin:0;background:#0a0e14;color:#e6edf6;font:17px/1.65 system-ui,sans-serif}main{max-width:34em;margin:0 auto;padding:56px 20px}h1{font-size:26px;line-height:1.3}a{display:inline-block;margin:8px 16px 0 0;padding:10px 0;color:#67d7f9}</style>' +
    '<main id="not-saved"><h1>' + t[0] + '</h1><p>' + t[1] + '</p><a href="' + there.replace(/[&"<>]/g, c => '&#' + c.charCodeAt(0) + ';') + '">' + t[2] + '</a><a href="/offline/">' + t[3] + '</a></main></html>', {headers: {'Content-Type': 'text/html; charset=utf-8'}});
}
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
  // Never stored, but a Wi-Fi that does not answer must not keep a saved page "loading" for minutes because of them.
  if (packNow && packNow.active && /^\/(google-analytics|integ-gtm)\.js$/.test(url.pathname) && url.origin === self.location.origin) {
    event.respondWith(fetchIn(3000, req).catch(() => Response.error()));
    return;
  }
  if (!cacheable(url)) return;
  if (url.searchParams.has('kgpack')) return; // the pack's own download, which checks and stores by itself
  event.waitUntil(shell());
  if (url.pathname === MANIFEST) event.respondWith(manifest(event));
  else event.respondWith(answer(event, url));
});
// What saves and updates the copy is refreshed from the network in the background, for the next page: from the copy itself, a
// device whose updater has a fault could never get the repaired one. The page never waits for it (Wi-Fi that does not answer).
async function updater(event) {
  const key = PACK_AT + 'updater';
  event.waitUntil(fetchIn(FILE_WAIT, '/offline-pack.mjs', {cache: 'no-cache', credentials: 'same-origin'}) // the server names no lifetime, so ask
    .then(async res => { if (storable(res) && !isHtml(res)) await (await caches.open(PACK)).put(key, res); }).catch(() => null));
  return caches.match(key, {cacheName: PACK});
}
async function answer(event, url) {
  if (url.pathname === '/offline-pack.mjs' && (await packs()).active) { const res = await updater(event); if (res) return res; }
  const asPage = event.request.mode === 'navigate' || isPageUrl(url), p = (await packs()).active, from = event.request.referrer;
  // The files of a page that came from the network come from there too, so versions don't mix; the pack is the way out.
  const foreign = !asPage && from && otherOnly(p, new URL(from).pathname);
  const hit = foreign ? null : await fromPack('active', url, from);
  if (hit) return hit;
  if (foreign) { const res = await asset(event, url); return res.type === 'error' ? (await fromPack('active', url, from)) || res : res; }
  if (asPage && !isPageUrl(url)) {
    if (inPack(p, url.pathname + '/') || (p && p.langs && ['zh', 'en'].some(l => srcOf(p, l, url.pathname.replace(/^\/en\//, '/') + '/')))) return Response.redirect(url.pathname + '/' + url.search, 301);
  }
  return asPage ? page(event, url) : asset(event, url);
}

async function matchPage(key) {
  // caches.match with cacheName never creates a cache (caches.open would, and an old worker finishing a
  // request after a deploy would then resurrect its deleted shell cache).
  return (await caches.match(key, {cacheName: PAGES})) || (await caches.match(key, {cacheName: SHELL_CACHE})) || null;
}

async function refreshPage(url) {
  const res = await fetchIn(FILE_WAIT, pageKey(url), {cache: 'no-cache', credentials: 'same-origin'});
  if (await ourPage(res)) await (await caches.open(PAGES)).put(pageKey(url), res.clone());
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
    const res = await fetchIn(await wait(url, PAGE_WAIT), event.request);
    if (storable(res)) {
      const copy = res.clone();
      event.waitUntil(ourPage(copy).then(ok => ok ? caches.open(PAGES).then(c => c.put(pageKey(url), copy)) : null).catch(() => null));
    }
    return res;
  } catch (err) {
    const draft = await fromPack('draft', url);
    if (draft) return draft;
    if (event.request.mode !== 'navigate') return Response.error();
    const p = (await packs()).active, twin = isEn(url.pathname) ? url.pathname.slice(3) : '/en' + url.pathname;
    if (otherOnly(p, packKey(url)) && (inPack(p, twin) || srcOf(p, p.langs[0], url.pathname.replace(/^\/en\//, '/')))) return notSaved(url);
    // Offline /a/b: redirect to a saved /a/b/ (as the server would), so its relative links resolve.
    if (!isPageUrl(url) && (await matchPage(url.origin + url.pathname + '/'))) return Response.redirect(url.pathname + '/' + url.search, 301);
    return (await caches.match(self.location.origin + OFFLINE_URL)) ||
      new Response('Offline', {status: 503, headers: {'Content-Type': 'text/plain; charset=utf-8'}});
  }
}

async function manifest(event) {
  const hit = await caches.match(self.location.origin + MANIFEST, {cacheName: SHELL_CACHE, ignoreSearch: true});
  if (hit) return hit;
  const saved = await fromPack('active', new URL(event.request.url));
  if (saved) return saved;
  try { return await fetchIn(FILE_WAIT, event.request); } catch (err) { return Response.error(); }
}

// Assets: stale-while-revalidate for all. The site has no content hashes: a ?v= tag is often left unchanged
// while the file changes (pages.config.js?v=20261125-lemons is regenerated at every registration), so
// cache-first on ?v= would freeze such files forever. The background fetch usually hits the browser's
// HTTP cache. Offline, a cached copy of the same file with a different ?v= is better than nothing.
async function asset(event, url) {
  const req = event.request, key = assetKey(url);
  const cache = await caches.open(ASSETS);
  const cached = (await cache.match(key)) || (await caches.match(key)) || (key !== url.href ? await caches.match(req) : null);
  const ms = cached ? FILE_WAIT : await wait(url, FILE_WAIT);
  const update = () => fetchIn(ms, req).then(res => {
    if (storable(res) && !isHtml(res)) return putAsset(cache, key, res.clone()).then(() => res);
    return res;
  });
  if (cached) {
    event.waitUntil(update().catch(() => null));
    return cached;
  }
  try {
    return await update();
  } catch (err) {
    return (await fromPack('draft', url)) || (await caches.match(key, {ignoreSearch: true})) || (await caches.match(req, {ignoreSearch: true})) || Response.error();
  }
}

// Messages from pages:
//   {type: 'cache-urls', urls}  the loader reports the page and its resources after load, so the very
//                               first (not yet controlled) visit is still kept for offline reading;
//   {type: 'version'}           replies {release} on the message port.
self.addEventListener('message', event => {
  const data = event.data || {};
  if (data.type === 'version' && event.ports[0]) event.ports[0].postMessage({release: RELEASE, pack: 2});
  if (data.type === 'skip') event.waitUntil(self.skipWaiting());
  // Without a pack (any more), the shell is needed again.
  if (data.type === 'pack-changed') event.waitUntil(packs(true).then(() => { shellP = null; return shell(); }).then(() => event.ports[0] && event.ports[0].postMessage({ok: 1})));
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
    if (await fromPack('active', url)) continue;
    if (await (asPage ? pages : assets).match(key)) continue;
    try {
      const res = await fetch(asPage ? key : url.href, {credentials: 'same-origin'});
      if (asPage ? await ourPage(res) : storable(res) && !isHtml(res)) await (asPage ? pages.put(key, res) : putAsset(assets, key, res));
    } catch (e) { /* offline or gone: skip */ }
  }
}
