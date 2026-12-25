'use strict';
/* Offline reading / PWA (specs/offline.md): publication step scripts/inject-offline.cjs, the manifest,
   and the service worker's routing rules (run in a VM with fake caches). Browser check: tests/offline-browser.cjs. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const zlib = require('node:zlib');
const {inject, references, BLOCK} = require('../scripts/inject-offline.cjs');
const REPO = path.join(__dirname, '..');

// --- every script of the offline copy parses (a name declared twice stops the whole file, and readers keep it for long) ---
for (const f of ['sw.mjs', 'offline-pack.mjs', 'offline-sync.mjs']) new vm.Script(fs.readFileSync(path.join(REPO, f), 'utf8'), {filename: f});

// --- manifest ---
const manifest = JSON.parse(fs.readFileSync(path.join(REPO, 'manifest.webmanifest'), 'utf8'));
for (const k of ['name', 'short_name', 'start_url', 'scope', 'display', 'background_color', 'theme_color', 'icons']) assert.ok(manifest[k], 'manifest.' + k);
assert.equal(manifest.display, 'standalone');
for (const size of ['192x192', '512x512']) {
  const icon = manifest.icons.find(i => i.sizes === size && i.type === 'image/png' && /any/.test(i.purpose || 'any'));
  assert.ok(icon, 'installable icon ' + size);
  const png = fs.readFileSync(path.join(REPO, icon.src));
  assert.equal(png.readUInt32BE(16) + 'x' + png.readUInt32BE(20), size, icon.src + ' real size');
}
assert.ok(manifest.icons.some(i => i.purpose === 'maskable'));
for (const i of manifest.icons) assert.ok(fs.existsSync(path.join(REPO, i.src)), i.src);

// --- references ---
assert.deepEqual(references('<script src="app.js?v=2"></script><link rel="stylesheet" href="../s.css"><link rel="canonical" href="/x/">' +
  '<img src="https://cdn.example/a.png"><img src="data:,"><script src="//x.com/a.js"></script><a href="other/">', '/a/b/'),
  ['/a/b/app.js?v=2', '/a/s.css']);

// --- publication step on a fixture package ---
fs.mkdirSync('/tmp/agent-tasks', {recursive: true});
const root = fs.mkdtempSync('/tmp/agent-tasks/visual-offline-test-');
const write = (file, text) => { fs.mkdirSync(path.dirname(path.join(root, file)), {recursive: true}); fs.writeFileSync(path.join(root, file), text); };
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
try {
  for (const f of ['sw.mjs', 'offline-sync.mjs', 'offline-pack.mjs', 'manifest.webmanifest', 'offline/index.html']) write(f, fs.readFileSync(path.join(REPO, f), 'utf8'));
  for (const f of ['icons/icon-192.png', 'icons/icon-512.png', 'favicon.svg']) write(f, 'png');
  write('index.html', '<html><head><title>Home</title><script src="pages.config.js?v=7"></script><script defer src="/google-analytics.js?v=1" data-page="/"></script></head><body></body></html>');
  write('pages.config.js', 'x');
  write('google-analytics.js', 'ga');
  write('site-nav.js', 'nav');
  write('README.md', 'notes');
  write('pagefind/big.pf', 'x'.repeat(50)); // root-level shared data: not owned by the root page
  write('physics/a/lesson/index.html', '<html><head><title>课 &amp; 题</title><script src="app.js?v=3"></script><script src="../../../site-nav.js?v=9"></script></head><body>x</body></html>');
  write('physics/a/lesson/app.js', 'app');
  write('physics/a/lesson/copy.en.js', 'copy');
  write('physics/a/lesson/BRIEF.md', 'brief');
  write('physics/a/lesson/page.json', '{}');
  write('physics/a/lesson/figures/f1.html', '<div>fig</div>');
  write('physics/a/lesson/tool.html', '<html><head><title>Tool</title><meta name="offline-files" content="../../../shared/engine.js"><link rel="stylesheet" href="../../../site-nav.css"></head><body>t</body></html>');
  write('shared/engine.js', 'engine');
  write('site-nav.css', 'css');
  write('physics/a/lesson/huge.bin', Buffer.alloc(5 * 1024 * 1024 + 1));
  write('physics/a/lesson/deeper/index.html', '<html><head><title>Deeper</title></head><body>d</body></html>');
  write('physics/a/lesson/deeper/d.js', 'd');
  write('physics/a/lesson/layout.html', '<html><head><title>{{title}}</title></head><body></body></html>');
  write('hidden/index.html', '<html><head><meta name="robots" content="noindex"><title>Hidden</title></head><body>x</body></html>');
  write('redirect.html', '<head><meta http-equiv="refresh" content="0;url=/"></head>');
  write('topic/index.html', '<html><head><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=../?category=topic"><title>Topic</title></head><body></body></html>');
  write('topic/loose.js', 'x');
  // Graph: a second lesson linking to the first from its copy script, a registry edge via a concept id, an edition.
  write('physics/a/two/index.html', '<html><head><title>Two</title><script src="copy.zh.js"></script></head><body><a href="../../../">home</a></body></html>');
  write('physics/a/two/copy.zh.js', 'var C = {t: "<a href=\\"../lesson/#ch2\\">see</a> <a href=\\"/en/physics/a/lesson/deeper/\\">en</a> <a href=\\"../../../topic/\\">r</a>"};');
  write('variants/cc/two/index.html', '<html><head><title>Two (cc)</title></head><body><a href="../../../physics/a/two/">orig</a></body></html>');
  write('site-registry.json', JSON.stringify({pages: {lesson: {path: 'physics/a/lesson/'}, two: {path: 'physics/a/two/', href: 'variants/cc/two/'}},
    concepts: {'lesson-idea': {page: 'lesson'}}, edges: [{type: 'seeAlso', from: 'lesson-idea', to: 'two#step1'}], backlinks: {}}));
  write('site-nav-data.js', 'window.SITE_NAV_DATA = {"cats":{"physics":{"zh":"物理","en":"Physics"}},"pages":[["","physics/a/two/","二","Two","physics","a",["cc"]]]};');
  write('pagefind/pagefind.js', 'pf'); write('pagefind/pagefind-entry.json', '{}'); write('pagefind/pagefind-ui.js', 'ui');
  write('pagefind/index/zh_1.pf_index', 'i1'); write('pagefind/filter/zh_1.pf_filter', 'f');
  fs.mkdirSync(path.join(root, 'pagefind/fragment'), {recursive: true});
  fs.writeFileSync(path.join(root, 'pagefind/fragment/zh_a.pf_fragment'), zlib.gzipSync('pagefind_dcd{"url":"/physics/a/lesson/","content":"x"}'));
  fs.writeFileSync(path.join(root, 'pagefind/fragment/en_a.pf_fragment'), zlib.gzipSync('pagefind_dcd{"url":"/en/physics/a/lesson/","content":"x"}'));

  assert.throws(() => inject(root), /Release id/);
  inject(root, 'rel-1');
  const stats = inject(root, 'rel-2'); // second run replaces, never repeats
  for (const f of ['index.html', 'physics/a/lesson/index.html', 'hidden/index.html', 'offline/index.html']) {
    assert.equal(read(f).split('<!-- offline -->').length, 2, f + ' has one block');
    assert.ok(read(f).includes(BLOCK + '</head>'), f);
  }
  assert.ok(!read('redirect.html').includes('offline') && !read('topic/index.html').includes('offline'), 'redirect pages untouched');
  assert.ok(BLOCK.includes("register('/sw.mjs'") && BLOCK.includes('rel="manifest"') && BLOCK.includes("'/offline-sync.mjs'"));

  const sw = read('sw.mjs');
  assert.ok(sw.includes('/*release*/"rel-2"/*/release*/'));
  const shell = JSON.parse(sw.match(/\/\*shell\*\/(.*?)\/\*\/shell\*\//)[1]);
  assert.ok(shell.includes('/') && shell.includes('/offline/') && shell.includes('/pages.config.js?v=7'));
  assert.ok(shell.includes('/offline-pages.json') && shell.includes('/offline-sync.mjs'), 'tier 0 has the manifest and the sync script');
  assert.ok(stats.shellBytes > 0);
  assert.equal(new Set(shell.map(u => u.split('?')[0])).size, shell.length, 'no file twice in tier 0');
  assert.ok(shell.includes('/site-nav.js') && shell.includes('/site-nav-data.js') && !shell.includes('/lesson-shell.js'), 'shared runtime files that exist');
  assert.ok(!shell.some(u => /google-analytics/.test(u)), 'GA loader never precached');

  require('../scripts/build-offline-pack.cjs').build(root);
  const {keepAt} = require('../scripts/inject-offline.cjs');
  assert.equal(keepAt('<head><meta content="a@b.c"></head><body title="x@y.z > 1"><p>react@19.3.1 <b>a</b>@b</p><script>"q@r.s"</script><!-- c@d.e --></body>'),
    '<head><meta content="a@b.c"></head><body title="x@y.z > 1"><p>react&#64;19.3.1 <b>a</b>&#64;b</p><script>"q@r.s"</script><!-- c@d.e --></body>', 'no e-mail hiding in text, the rest untouched');
  // The pack lists every file once, with the hash of what is really in the package.
  const packList = JSON.parse(read('offline-pack.json')), packed = new Map(packList.files.map(f => [f[0], f]));
  assert.equal(packList.schema, 1); assert.equal(packed.size, packList.files.length);
  for (const f of ['/', '/offline/', '/offline-pack.mjs', '/physics/a/lesson/', '/physics/a/lesson/app.js', '/physics/a/lesson/figures/f1.html', '/shared/engine.js', '/pagefind/index/zh_1.pf_index', '/pagefind/fragment/en_a.pf_fragment', '/topic/']) assert.ok(packed.has(f), 'pack: ' + f);
  assert.ok(![...packed.keys()].some(f => /google-analytics|sw\.mjs|BRIEF|\?/.test(f)));
  const sha = f => require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(root, f))).digest('hex').slice(0, 16);
  assert.equal(packed.get('/physics/a/lesson/')[2], sha('physics/a/lesson/index.html'), 'hash of the final file, after the head block');

  const list = JSON.parse(read('offline-pages.json'));
  assert.equal(list.release, 'rel-2');
  const routes = list.pages.map(p => p.p);
  // No noindex page, offline page or template; redirect index pages are kept (they lead to the cached index).
  assert.deepEqual(routes, ['/', '/physics/a/lesson/', '/physics/a/lesson/deeper/', '/physics/a/two/', '/topic/', '/variants/cc/two/']);
  assert.deepEqual(list.pages[4].f, [], 'a redirect page owns no files');
  // Schema 2: category, neighbours, fragments, labels, search pack.
  assert.equal(list.schema, 2);
  const at = p => list.pages.find(pg => pg.p === p), idx = p => list.pages.findIndex(pg => pg.p === p);
  assert.equal(at('/physics/a/two/').c, 'physics');
  assert.equal(at('/variants/cc/two/').c, 'physics', 'an edition takes the category of its page');
  assert.deepEqual(list.cats.physics, {zh: '物理', en: 'Physics'});
  assert.deepEqual(at('/physics/a/two/').n.map(i => list.pages[i].p), ['/physics/a/lesson/', '/physics/a/lesson/deeper/'],
    'links from the page script, /en/ mapped to the root route; home, redirects and other editions are never neighbours');
  assert.ok(at('/physics/a/lesson/').n.includes(idx('/variants/cc/two/')), 'registry edge: concept id → page, default edition href');
  assert.deepEqual(at('/variants/cc/two/').n, [idx('/physics/a/lesson/')], 'edition: no link to its own original');
  assert.deepEqual(at('/physics/a/lesson/').s, ['zh_a.pf_fragment', 'en_a.pf_fragment']);
  assert.deepEqual(list.search.core.map(f => f[0]), ['/pagefind/pagefind-entry.json', '/pagefind/pagefind.js', '/pagefind/filter/zh_1.pf_filter']);
  assert.deepEqual(list.search.index, [['/pagefind/index/zh_1.pf_index', 2]]);
  const home = list.pages[0];
  assert.deepEqual(home.f.map(f => f[0]), ['pages.config.js?v=7', 'manifest.webmanifest']); // root: only its references (relative to "/")
  const lesson = list.pages[1];
  assert.equal(lesson.t, '课 & 题');
  const files = lesson.f.map(f => f[0]);
  assert.ok(files.includes('app.js?v=3') && !files.includes('app.js'), 'versioned reference wins over the bare file');
  assert.ok(files.includes('/site-nav.js?v=9') && files.includes('copy.en.js') && files.includes('figures/f1.html'));
  assert.ok(files.includes('tool.html') && files.includes('/shared/engine.js') && files.includes('/site-nav.css'), 'a page without its own route brings its references and offline-files');
  assert.ok(!files.some(f => /BRIEF|page\.json|deeper|layout|huge/.test(f)), files.join());
  assert.deepEqual(list.skipped, ['/physics/a/lesson/huge.bin']);
  assert.ok(stats.bytes > 0 && stats.routes === 6);
} finally {
  fs.rmSync(root, {recursive: true, force: true});
}

// --- service worker routing (VM with fake caches/fetch) ---
function loadWorker(release) {
  const listeners = {}, stores = new Map(), fetched = [];
  const store = name => {
    if (!stores.has(name)) stores.set(name, new Map());
    const m = stores.get(name);
    const key = r => (typeof r === 'string' ? r : r.url);
    return {
      match: async (r, o) => m.get(key(r)) || (o && o.ignoreSearch ? [...m].find(([k]) => k.split('?')[0] === key(r).split('?')[0])?.[1] : undefined),
      put: async (r, res) => { m.set(key(r), res); },
      delete: async (r, o) => { for (const k of [...m.keys()]) if (k === key(r) || (o && o.ignoreSearch && k.split('?')[0] === key(r).split('?')[0])) m.delete(k); },
      keys: async () => [...m.keys()].map(url => ({url})),
    };
  };
  const caches = {
    open: async n => store(n), keys: async () => [...stores.keys()], delete: async n => stores.delete(n),
    match: async (r, o) => { if (o && o.cacheName) return stores.has(o.cacheName) ? store(o.cacheName).match(r, o) : undefined;
      for (const n of stores.keys()) { const hit = await store(n).match(r, o); if (hit) return hit; } },
  };
  // Pages of ours carry the offline block; `portal` plays a Wi-Fi that answers everything with its login page.
  let portal = false;
  const res = (body, type = 'text/javascript', text = String(body)) => ({status: 200, type: 'basic', redirected: false, body, headers: {get: () => type}, text: async () => text, json: async () => JSON.parse(text), clone() { return res(body, type, text); }});
  let online = true;
  const self = {
    location: {origin: 'https://knowledge.integ.life'}, addEventListener: (t, f) => { listeners[t] = f; },
    skipWaiting: async () => {}, clients: {claim: async () => { self.claimed = true; }},
  };
  const fetch = async (r) => { const u = typeof r === 'string' ? r : r.url; fetched.push(u); if (!online) throw new TypeError('offline'); if (portal) return res('LOGIN', 'text/html', '<html><head></head>Wi-Fi login'); return /\/$|\.html/.test(u.split('?')[0]) || /\/\?/.test(u) ? res('net:' + u, 'text/html', '<head><!-- offline --></head>') : res('net:' + u); };
  let code = fs.readFileSync(path.join(REPO, 'sw.mjs'), 'utf8');
  code = code.replace(/\/\*release\*\/[^\n]*?\/\*\/release\*\//, JSON.stringify(release));
  vm.runInNewContext(code, {self, caches, fetch, URL, Response: class { constructor(b, i) { this.body = b; this.status = i && i.status; } static error() { return {error: true}; } static redirect(u, s) { return {redirect: u, status: s}; } }, Promise, JSON, setTimeout, clearTimeout, AbortController});
  async function request(url, mode = 'no-cors') {
    let responded = null; const waits = [];
    listeners.fetch({request: {url, method: 'GET', mode, headers: {has: () => false}}, respondWith: p => { responded = p; }, waitUntil: p => waits.push(p)});
    const out = responded ? await responded : null;
    await Promise.all(waits);
    return out;
  }
  async function lifecycle(type) { let p; listeners[type]({waitUntil: x => { p = x; }}); await p; }
  return {stores, fetched, request, lifecycle, setOnline: v => { online = v; }, setPortal: v => { portal = v; }, res, message: data => { let p; listeners.message({data, ports: [], waitUntil: x => { p = x; }}); return p; }, self};
}
(async () => {
  const w = loadWorker('r1');
  w.stores.set('visual-shell-r0', new Map()); w.stores.set('other-app', new Map());
  await w.lifecycle('install');
  await w.lifecycle('activate');
  assert.deepEqual(w.fetched, ['/offline/'], 'installing asks for one page only');
  assert.ok(w.stores.has('visual-shell-r0'), 'the old shell stays until the new one is complete');
  await w.message({type: 'pack-changed'});
  assert.ok(!w.stores.has('visual-shell-r0'), 'then it goes');
  assert.ok(w.stores.has('visual-shell-r1') && w.stores.has('other-app') && w.self.claimed);
  // Never intercepted: cross-origin GA / APIs, the same-origin GA loader, Cloudflare beacon, the worker.
  for (const u of ['https://www.googletagmanager.com/gtag/js?id=G-LPRZ9XLGWX', 'https://www.google-analytics.com/g/collect?v=2',
    'https://api.integ.life/x', 'https://knowledge.integ.life/google-analytics.js?v=1', 'https://knowledge.integ.life/integ-gtm.js?v=1', 'https://knowledge.integ.life/cdn-cgi/rum?', 'https://knowledge.integ.life/sw.mjs']) {
    assert.equal(await w.request(u), null, u);
  }
  // Pages: keyed by path; a visited page answers offline, with any query.
  await w.request('https://knowledge.integ.life/physics/a/?utm_source=x', 'navigate');
  assert.ok(w.stores.get('visual-pages-v1').has('https://knowledge.integ.life/physics/a/'));
  w.setOnline(false);
  assert.equal((await w.request('https://knowledge.integ.life/physics/a/?category=y#ch2', 'navigate')).body, 'net:https://knowledge.integ.life/physics/a/?utm_source=x');
  assert.deepEqual(await w.request('https://knowledge.integ.life/physics/a?x=1', 'navigate'), {redirect: '/physics/a/?x=1', status: 301}, 'offline /a → saved /a/');
  // Unvisited page offline → the precached offline page.
  assert.equal((await w.request('https://knowledge.integ.life/never/', 'navigate')).body, 'net:/offline/');
  // Assets: stale-while-revalidate, ?v= or not (a stale ?v= tag must not freeze a file); offline falls back across ?v=.
  w.setOnline(true);
  await w.request('https://knowledge.integ.life/a/app.js?v=1');
  const again = await w.request('https://knowledge.integ.life/a/app.js?v=1');
  assert.equal(again.body, 'net:https://knowledge.integ.life/a/app.js?v=1');
  assert.equal(w.fetched.filter(u => u.endsWith('/a/app.js?v=1')).length, 2, 'versioned asset also revalidated');
  await w.request('https://knowledge.integ.life/page.css');
  await w.request('https://knowledge.integ.life/page.css');
  assert.equal(w.fetched.filter(u => u.endsWith('/page.css')).length, 2, 'unversioned asset revalidated');
  w.setOnline(false);
  assert.equal((await w.request('https://knowledge.integ.life/a/app.js?v=2')).body, 'net:https://knowledge.integ.life/a/app.js?v=1');
  // One copy per asset path: a new ?v= replaces the old entry (site-nav-data.js changes ?v= hourly).
  w.setOnline(true);
  await w.request('https://knowledge.integ.life/a/app.js?v=3');
  const kept = [...w.stores.get('visual-assets-v1').keys()].filter(k => k.includes('/a/app.js'));
  assert.deepEqual(kept, ['https://knowledge.integ.life/a/app.js?v=3']);
  w.setOnline(false);
  // /en/ assets are symlinks to the root tree: stored once under the root path, found from either URL.
  w.setOnline(true);
  await w.request('https://knowledge.integ.life/en/x/app.js?v=1');
  assert.ok(w.stores.get('visual-assets-v1').has('https://knowledge.integ.life/x/app.js?v=1') &&
    !w.stores.get('visual-assets-v1').has('https://knowledge.integ.life/en/x/app.js?v=1'));
  w.setOnline(false);
  assert.equal((await w.request('https://knowledge.integ.life/x/app.js?v=9')).body, 'net:https://knowledge.integ.life/en/x/app.js?v=1');
  assert.equal((await w.request('https://knowledge.integ.life/en/x/app.js?v=1')).body, 'net:https://knowledge.integ.life/en/x/app.js?v=1');
  await w.request('https://knowledge.integ.life/en/x/', 'navigate'); // pages keep their /en/ key (offline: fallback, not /x/)
  assert.ok(!w.stores.get('visual-pages-v1').has('https://knowledge.integ.life/x/'));
  // The pages manifest is answered from this release's shell, never stored in ASSETS.
  w.stores.get('visual-shell-r1').set('https://knowledge.integ.life/offline-pages.json', {body: 'shell-manifest'});
  w.stores.get('visual-assets-v1').set('https://knowledge.integ.life/offline-pages.json', {body: 'stale'});
  assert.equal((await w.request('https://knowledge.integ.life/offline-pages.json')).body, 'shell-manifest');
  // A new release replaces the shell cache but keeps the visited pages.
  const w2 = loadWorker('r2');
  for (const [k, v] of w.stores) w2.stores.set(k, v);
  await w2.lifecycle('install'); await w2.lifecycle('activate');
  assert.ok(w2.stores.has('visual-shell-r1') && w2.stores.has('visual-shell-r2') && w2.stores.get('visual-pages-v1').size > 0);
  assert.ok(!w2.stores.get('visual-assets-v1').has('https://knowledge.integ.life/offline-pages.json'), 'stale manifest copy dropped on activate');
  w2.setOnline(true);
  assert.equal((await w2.request('https://knowledge.integ.life/offline-pages.json')).body, 'net:https://knowledge.integ.life/offline-pages.json', 'no shell copy: network');

  // --- the pack in the worker ---
  const O = 'https://knowledge.integ.life', p = loadWorker('r3'), store = new Map();
  store.set(O + '/__pack/active', p.res('', 'application/json', JSON.stringify({release: 'old', files: {'/a/': 'h1', '/a/app.js': 'h2', '/en/a/': 'h3', '/fig/f.html': 'h4', '/lost.js': 'h9'}})));
  store.set(O + '/__pack/h1', {body: 'pack page'}); store.set(O + '/__pack/h2', {body: 'pack script'}); store.set(O + '/__pack/h3', {body: 'pack en'}); store.set(O + '/__pack/h4', {body: 'pack figure'});
  p.stores.set('visual-pack-v1', store);
  p.stores.set('visual-pages-v1', new Map([[O + '/a/', {body: 'other version'}]]));
  await p.lifecycle('install'); await p.lifecycle('activate');
  assert.ok(p.stores.has('visual-pack-v1'), 'a new release keeps the pack');
  for (const on of [true, false]) {
    p.setOnline(on); p.fetched.length = 0;
    assert.equal((await p.request(O + '/a/?utm=1', 'navigate')).body, 'pack page', 'the saved version answers, never a mix');
    assert.equal((await p.request(O + '/en/a/app.js?v=9')).body, 'pack script', 'any ?v=, and /en/ files as their original');
    assert.equal((await p.request(O + '/a/index.html')).body, 'pack page');
    assert.equal((await p.request(O + '/en/fig/f.html')).body, 'pack figure', 'a figure both languages share');
    assert.deepEqual(await p.request(O + '/en/a?x=1', 'navigate'), {redirect: '/en/a/?x=1', status: 301});
    assert.deepEqual(p.fetched, [], 'nothing asks the network');
  }
  assert.equal(await p.request(O + '/a/app.js?kgpack=h2'), null, 'the download itself passes the worker by');
  p.setOnline(true);
  assert.equal((await p.request(O + '/lost.js')).body, 'net:' + O + '/lost.js', 'one lost file comes from the network');
  // A draft is used only when nothing else answers, and only what it has.
  store.set(O + '/__pack/draft', p.res('', 'application/json', JSON.stringify({release: 'new', files: {'/a/': 'n1', '/b/': 'n2', '/c/': 'n3'}})));
  store.set(O + '/__pack/n1', {body: 'new page'}); store.set(O + '/__pack/n2', {body: 'draft b'});
  await p.message({type: 'pack-changed'});
  assert.equal((await p.request(O + '/a/', 'navigate')).body, 'pack page', 'the complete version stays until the next is complete');
  p.setOnline(false);
  assert.equal((await p.request(O + '/b/', 'navigate')).body, 'draft b');
  assert.equal((await p.request(O + '/c/', 'navigate')).body, 'net:/offline/');
  // A Wi-Fi login page is shown if it must be, but never stored as a file of ours.
  p.setOnline(true); p.setPortal(true);
  await p.request(O + '/x/', 'navigate'); await p.request(O + '/x/s.js');
  assert.ok(!p.stores.get('visual-pages-v1').has(O + '/x/') && !(p.stores.get('visual-assets-v1') || new Map()).has(O + '/x/s.js'));

  // --- offline-sync.mjs pure rules (tier 1/2) ---
  const win = {caches: {}, fetch: () => {}, localStorage: {getItem: () => null, setItem: () => {}}};
  vm.runInNewContext(fs.readFileSync(path.join(REPO, 'offline-sync.mjs'), 'utf8'), {window: win, URL, Promise, JSON, Math, Date, setTimeout});
  // Results cross the VM realm: compare them as plain data.
  const S = Object.fromEntries(Object.entries(win.KGOffline._).map(([k, f]) => [k, (...args) => {
    const r = f(...args); return r && typeof r === 'object' ? JSON.parse(JSON.stringify(r)) : r;
  }]));
  assert.deepEqual(S.baseRoute('/en/physics/a/'), {route: '/physics/a/', en: true});
  assert.deepEqual(S.baseRoute('/physics/a/index.html'), {route: '/physics/a/', en: false});
  assert.deepEqual(S.baseRoute('/en'), {route: '/', en: true});
  assert.equal(S.pathKey('/en/site-nav.js?v=3'), '/site-nav.js', 'en asset = root asset, query ignored');
  assert.equal(S.pathKey('/en/x/figures/f.html?a'), '/en/x/figures/f.html', 'HTML keeps its /en/ key');
  assert.deepEqual(S.fileList({p: '/a/', b: 5, f: [['app.js?v=1', 2], ['/site-nav.js?v=2', 3]], s: ['z.pf_fragment', 'e.pf_fragment']}, true).map(f => f.u),
    ['/en/a/', '/en/a/app.js?v=1', '/site-nav.js?v=2', '/pagefind/fragment/e.pf_fragment']);
  assert.equal(S.connectionOk({onLine: true}), true, 'no connection API (iOS, Firefox): online is enough');
  assert.equal(S.connectionOk({onLine: false}), false);
  assert.equal(S.connectionOk({onLine: true, connection: {saveData: true}}), false);
  assert.equal(S.connectionOk({onLine: true, connection: {effectiveType: '2g'}}), false);
  assert.equal(S.connectionOk({onLine: true, connection: {effectiveType: 'slow-2g'}}), false);
  assert.equal(S.connectionOk({onLine: true, connection: {type: 'cellular', effectiveType: '4g'}}), false);
  assert.equal(S.connectionOk({onLine: true, connection: {type: 'wifi', effectiveType: '4g'}}), true);
  assert.equal(S.budgetBytes(200, 1000 * 1048576), 200 * 1048576);
  assert.equal(S.budgetBytes(200, 100 * 1048576), 50 * 1048576, 'never above half the quota');
  assert.equal(S.budgetBytes(0, 1e12), 0);
  assert.equal(S.indexManifest({schema: 1, pages: []}), null, 'an older/newer schema is ignored');
  const m = S.indexManifest({schema: 2, release: 'r', autoPageMaxBytes: 100, search: {core: [['/pagefind/pagefind.js', 1]], index: []}, pages: [
    {p: '/a/', b: 10, c: 'x', n: [1, 3]}, {p: '/b/', b: 10, c: 'x', n: [0]}, {p: '/c/', b: 10, c: 'y', n: [0]},
    {p: '/atlas/', b: 500, c: 'atlas', n: []}, {p: '/d/', b: 10, c: 'x', n: []}, {p: '/e/', b: 10, c: 'y', n: []}]});
  const ids = list => list.map(it => it.search ? 'search' : (it.en ? 'en:' : '') + it.pg.p + ':' + it.why);
  assert.deepEqual(ids(S.plan(m, {reads: [['/a/', 0, 1]]})), ['/a/:read', '/b/:neighbour'],
    'one read: the page and its neighbours; hubs over the size cap are never automatic; no category fill yet');
  assert.deepEqual(ids(S.plan(m, {reads: [['/c/', 1, 3], ['/a/', 1, 2], ['/b/', 1, 1]]})),
    ['en:/c/:read', 'en:/a/:read', 'en:/b/:read', 'search', 'en:/d/:category'],
    'engaged (3 reads): search pack, then the rest of each category read at least twice (x, not y)');
  assert.deepEqual(ids(S.plan(m, {reads: [['/atlas/', 0, 1]]})), ['/atlas/:read'], 'a read hub is completed (deferred files) in tier 2');
  console.log('Offline: manifest, publication step (head block, shell, offline-pages.json) and worker routing passed.');
})().catch(err => { console.error(err); process.exit(1); });
