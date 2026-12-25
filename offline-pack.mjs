/* "Save everything" for knowledge.integ.life (specs/offline.md "The pack"). Classic script, .mjs only for caching, like
   offline-sync.mjs, which loads it in the installed app or once somebody has asked for it; /offline/ loads it directly.
   - /offline-pack.json lists every file with its hash. A file is stored only when its bytes have that hash, under the
     hash, so whatever a Wi-Fi login page answers is never kept, and a new version fetches only what changed.
   - The worker goes on answering from the last complete version ("active") until the next one is complete and checked.
   - Two forms: every finished file (offline-pack.json), or, behind the switch ?pack=2, the sources of one or two languages
     (offline-pack.<lang>.json), from which the worker makes the pages. Text is then stored compressed (header X-Gz). Going
     from the first form to the second keeps every file that both have and needs the network only for the rest.
   - Stopping at any point loses nothing: the next start asks only for what is missing. */
(function (global) {
  'use strict';
  if (global.KGPack || !global.caches || !global.crypto || !global.crypto.subtle || !navigator.serviceWorker) return;
  const PACK = 'visual-pack-v1', PACK_GZ = 'visual-pack-gz-v1', AT = location.origin + '/__pack/', LS = 'kg-pack', LIST = '/offline-pack.json';
  const TEXT = /^(?:text\/|application\/(?:json|javascript|manifest\+json)|image\/svg)/;
  const LANES = 6, WAIT_MS = 25000, RETRY_MS = 8000, TRIES = 3;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const nap = ms => Promise.race([sleep(ms), new Promise(r => addEventListener('online', r, {once: true}))]);
  const prefs = () => { try { return JSON.parse(localStorage.getItem(LS) || '{}') || {}; } catch (e) { return {}; } };
  const setPrefs = p => { try { localStorage.setItem(LS, JSON.stringify({...prefs(), ...p})); } catch (e) { /* this visit only */ } };

  // The switch, until the source pack is for everyone: ?pack=2 on any page turns it on for this browser, ?pack=1 off.
  const asked = new URLSearchParams(location.search).get('pack');
  if (asked === '2' || asked === '1') setPrefs({form: +asked});
  const small = () => prefs().form === 2 && !!global.CompressionStream && !!global.DecompressionStream;
  // The language chosen, else the reader's own: the address says it, on /offline/ (one page for both) the last choice.
  function langs() {
    const l = prefs().langs;
    if (Array.isArray(l) && l.length) return l;
    let last = null; try { last = localStorage.getItem('knowledge-lang'); } catch (e) { /* the browser's then */ }
    if (/^\/en\//.test(location.pathname)) return ['en'];
    return [location.pathname !== '/offline/' ? 'zh' : last === 'zh' || last === 'en' ? last : /^zh/i.test(navigator.language || '') ? 'zh' : 'en'];
  }
  const zip = async buf => new Response(new Blob([buf]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer();
  const bytesOf = r => r.headers.get('X-Gz') ? new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : r.arrayBuffer();
  const store = async (cache, h, buf, type) => {
    const z = small() && TEXT.test(type) ? await zip(buf) : null, gz = z && z.byteLength < buf.byteLength;
    await (gz ? await caches.open(PACK_GZ) : cache).put(AT + h, new Response(gz ? z : buf, {headers: {'Content-Type': type, ...(gz ? {'X-Gz': '1'} : {})}}));
    return gz;
  };
  // Compressed text has a cache of its own: a worker from before the source pack never takes it for the file itself.
  const inStore = async h => (await caches.match(AT + h, {cacheName: PACK})) || caches.match(AT + h, {cacheName: PACK_GZ});
  const drop = async h => { for (const n of [PACK, PACK_GZ]) if (await caches.has(n)) await (await caches.open(n)).delete(AT + h); };

  // phase: idle, ask (mobile data), list, load, wait (no network), check, done, missing, space, paused, old (unsupported
  // worker), elsewhere (another tab is at it)
  let state = {phase: 'idle', files: 0, total: 0, bytes: 0, totalBytes: 0, missing: [], active: null, newer: false, persisted: null};
  const listeners = new Set(), channel = global.BroadcastChannel ? new BroadcastChannel(LS) : null;
  let told = 0;
  function set(patch, quiet) {
    state = {...state, ...patch};
    if (quiet && Date.now() - told < 250) return;
    told = Date.now();
    for (const f of listeners) try { f(state); } catch (e) { console.error(e); }
    if (channel && running) channel.postMessage({...state, active: undefined});
  }
  if (channel) channel.onmessage = async e => { if (!running) set({...e.data, active: await active(), elsewhere: e.data.phase !== 'done'}); };

  async function hash(buf) {
    const d = new Uint8Array(await crypto.subtle.digest('SHA-256', buf));
    let s = ''; for (let i = 0; i < 8; i++) s += d[i].toString(16).padStart(2, '0');
    return s;
  }
  // A stored list, or null: also when it can't be read or names no file. An empty list would make every file a leftover.
  const readList = async name => {
    const r = await caches.match(AT + name, {cacheName: PACK}), l = r ? await r.json().catch(() => null) : null;
    return l && l.release && l.files && typeof l.files === 'object' && Object.keys(l.files).length ? l : null;
  };
  const summary = a => a && {release: a.release, checked: a.checked, count: Object.keys(a.files).length, bytes: a.stored || a.bytes, langs: a.langs || null};
  // Is what is saved what was asked for: the same form, the same languages?
  const asWanted = a => small() ? !!a.langs && a.langs.slice().sort().join() === langs().slice().sort().join() : !a.langs;
  const active = async () => summary(await readList('active'));
  const writeList = (cache, name, data) => cache.put(AT + name, new Response(JSON.stringify(data), {headers: {'Content-Type': 'application/json'}}));
  // Which files are stored. Chromium refuses to list a cache of more than about 19,000 entries ("Operation too large"), and
  // an update that touches most pages gets there, with the old and the new files side by side. Then each name is looked up.
  async function storedHashes(names) {
    const out = new Set();
    try {
      for (const n of [PACK, PACK_GZ]) if (await caches.has(n)) for (const r of await (await caches.open(n)).keys()) out.add(r.url.slice(AT.length));
      for (const n of ['active', 'draft', 'updater']) out.delete(n);
    } catch (e) {
      out.clear();
      const todo = [...new Set(names)];
      await Promise.all(Array.from({length: 32}, async () => { while (todo.length) { const h = todo.pop(); if (await inStore(h)) out.add(h); } }));
    }
    return out;
  }
  const namesIn = async (...lists) => (await Promise.all(lists.map(readList))).flatMap(l => l ? [...Object.values(l.files), ...(l.old || [])] : []);
  async function askWorker(message, ms = 4000) {
    const reg = await Promise.race([navigator.serviceWorker.ready, sleep(20000)]);
    const w = navigator.serviceWorker.controller || (reg && reg.active);
    if (!w) return null;
    return Promise.race([sleep(ms).then(() => null), new Promise(ok => { const c = new MessageChannel(); c.port1.onmessage = e => ok(e.data); w.postMessage(message, [c.port2]); })]);
  }

  // One request that never hangs and never follows a redirect. Returns the bytes, or throws {net: true} when there is no
  // answer of ours at all, or {status}.
  async function get(path, tag) {
    let res;
    try {
      res = await fetch(path + '?kgpack=' + tag, {cache: 'no-store', redirect: 'error', credentials: 'same-origin', headers: {Accept: '*/*'}, signal: AbortSignal.timeout(WAIT_MS)});
      if (res.ok) return {buf: await res.arrayBuffer(), type: res.headers.get('Content-Type') || ''};
    } catch (e) { throw {net: true}; }
    throw {status: res.status};
  }
  async function getList() {
    if (!small()) return oneList(LIST, 1);
    const all = await Promise.all(langs().map(l => oneList('/offline-pack.' + l + '.json', 2))), files = new Map();
    if (all.some(l => l.release !== all[0].release)) throw {net: true}; // a new version is just being published: ask again
    for (const l of all) for (const f of l.files) files.set(f[0], f);
    const once = new Map([...files.values()].map(f => [f[2], f]));
    return {...all[0], langs: all.map(l => l.lang), files: [...files.values()], bytes: [...once.values()].reduce((n, f) => n + f[1], 0), stored: [...once.values()].reduce((n, f) => n + f[3], 0)};
  }
  async function oneList(url, schema) {
    const {buf} = await get(url, 'l' + Date.now()).catch(e => { throw e.status ? {net: true} : e; });
    let list = null;
    try { list = JSON.parse(new TextDecoder().decode(buf)); } catch (e) { throw {net: true}; } // a login page
    if (!list || list.schema !== schema || !Array.isArray(list.files) || !list.files.length) throw {net: true};
    return list;
  }

  let running = null, stopped = false;
  const halted = () => stopped;
  async function run() {
    const v = await askWorker({type: 'version'});
    const able = w => w && w.pack >= (small() ? 2 : 1);
    if (!able(v)) {
      // The page is still under the previous worker; the new one takes over by itself within moments.
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg && navigator.onLine) await reg.update().catch(() => {});
      await Promise.race([sleep(15000), new Promise(r => navigator.serviceWorker.addEventListener('controllerchange', r, {once: true}))]);
      const w = await askWorker({type: 'version'});
      if (!able(w)) { set({phase: 'old'}); return; }
    }
    if (navigator.storage && navigator.storage.persist) set({persisted: await navigator.storage.persist().catch(() => false)});
    const cache = await caches.open(PACK);
    let release = '', failures = new Map(), first = !(await readList('active')), oncemore = true;
    while (!halted()) {
      set({phase: 'list'});
      let list;
      try { list = await getList(); } catch (e) { set({phase: 'wait'}); await nap(RETRY_MS); continue; }
      if (list.release !== release) { release = list.release; failures = new Map(); }
      const files = {}, need = new Map(), before = await namesIn('active', 'draft'), have = await storedHashes([...before, ...list.files.map(f => f[2])]);
      let bytes = 0, there = 0;
      const kept = list.langs ? {langs: list.langs, alias: list.alias, stored: list.stored} : {};
      for (const [path, size, h, less] of list.files) {
        files[path] = h;
        if (need.has(h)) continue;
        need.set(h, {path, size, h, room: less === undefined ? size : less}); bytes += size;
        if (have.has(h)) there += size;
      }
      const todo = [...need.values()].filter(f => !have.has(f.h));
      set({phase: 'load', total: need.size, files: need.size - todo.length, totalBytes: bytes, bytes: there, missing: []});
      const room = navigator.storage && navigator.storage.estimate ? await navigator.storage.estimate().catch(() => ({})) : {};
      const more = todo.reduce((n, f) => n + f.room, 0);
      if (room.quota && room.quota - room.usage < more * 1.15) { set({phase: 'space', needBytes: more, freeBytes: Math.max(0, room.quota - room.usage)}); return; }
      // old: what has to be cleared away at the end. The draft stays until that is done, so an interrupted end is noticed.
      await writeList(cache, 'draft', {release, files, ...kept, old: [...new Set(before)].filter(h => !need.has(h))});
      await askWorker({type: 'pack-changed'});

      const result = await load(cache, todo, failures, release);
      if (result === 'space') { set({phase: 'space', needBytes: more, freeBytes: 0}); return; }
      if (result === 'again') continue; // a new version was published meanwhile: go on with its list
      if (halted()) return;

      // Every file against the list. The first time every byte is read back; for an update the names (= hashes) do,
      // because each file was checked before it was stored.
      const bad = await check(cache, need, first);
      if (halted()) return;
      // Files that were stored and are gone (after a rollback the old worker deletes the compressed ones): fetched once more.
      if (oncemore && bad.some(f => !failures.has(f.h))) { oncemore = false; continue; }
      if (bad.length) { set({phase: 'missing', missing: bad.map(f => f.path)}); return; }
      await writeList(cache, 'active', {release, files, bytes, ...kept, checked: Date.now()});
      await cache.delete(AT + 'updater'); // the new version brings its own
      await askWorker({type: 'pack-changed'});
      await clearUp(cache, need, before, list.langs);
      // Copies collected page by page before are older now, and not needed.
      await Promise.all(['visual-pages-v1', 'visual-assets-v1'].map(n => caches.delete(n)));
      set({phase: 'done', files: need.size, bytes, active: await active(), newer: false});
      return;
    }
  }
  // Fetches with a few lanes at a time. Answers 'done', 'again' or 'space'; failures end up in the check's list.
  async function load(cache, todo, failures, release) {
    let answer = 'done', offline = null;
    const queue = todo.slice();
    const waitForNet = () => offline || (offline = (async () => {
      set({phase: 'wait'});
      while (!halted()) {
        await nap(RETRY_MS);
        try { await getList(); break; } catch (e) { /* still nothing of ours */ }
      }
      if (!halted()) set({phase: 'load'});
      offline = null;
    })());
    const lane = async () => {
      while (queue.length && !halted() && answer === 'done') {
        if (offline) { await offline; continue; }
        const f = queue.shift();
        try {
          const {buf, type} = await get(f.path, f.h + (failures.get(f.h) ? '-' + Date.now() : '')); // a retry must not meet an edge copy
          if ((await hash(buf)) !== f.h) throw {wrong: true};
          await store(cache, f.h, buf, type);
          set({files: state.files + 1, bytes: state.bytes + f.size}, true);
        } catch (e) {
          if (e && e.net) { queue.unshift(f); await waitForNet(); continue; }
          if (e && !e.wrong && !e.status) { answer = 'space'; return; } // the browser refused to store it
          const n = (failures.get(f.h) || 0) + 1; failures.set(f.h, n);
          // Wrong bytes or no such file: a new version was published, and this one can no longer be completed. Only then
          // does the download move to the new list (what is stored and unchanged counts there too).
          const l = await getList().catch(() => null);
          if (l && l.release !== release) { answer = 'again'; return; }
          if (n < TRIES) { queue.push(f); await sleep(1500 * n); }
        }
      }
    };
    await Promise.all(Array.from({length: LANES}, lane));
    return answer;
  }
  async function clearUp(cache, need, names, compress) {
    if (!need.size) return;
    for (const h of await storedHashes(names)) if (!need.has(h)) await drop(h);
    if (compress) await squeeze(cache, need);
    await cache.delete(AT + 'draft');
  }
  // The page was closed while an update cleared away: the rest of that, at the next start. Needs no network. False when
  // another tab is at it; that one says when it is done.
  async function tidy() {
    let mine = false;
    const work = async lock => {
      if (navigator.locks && !lock) return;
      mine = true;
      const a = await readList('active'), d = await readList('draft');
      if (a && (!d || d.release === a.release)) await clearUp(await caches.open(PACK), new Set(Object.values(a.files)), await namesIn('active', 'draft'), a.langs);
    };
    set({phase: 'list'});
    running = Promise.resolve(navigator.locks ? navigator.locks.request(LS, {ifAvailable: true}, work) : work(true)).finally(() => { running = null; });
    await running;
    return mine;
  }
  // Files taken over from the pack of finished files are not compressed yet.
  async function squeeze(cache, need) {
    for (const h of need.keys()) {
      const r = await cache.match(AT + h), type = r && r.headers.get('Content-Type') || '';
      if (r && TEXT.test(type) && await store(cache, h, await r.arrayBuffer(), type)) await cache.delete(AT + h);
    }
  }
  async function check(cache, need, whole) {
    const have = await storedHashes(need.keys()), bad = [], list = [...need.values()];
    if (!whole) return list.filter(f => !have.has(f.h));
    let n = 0;
    set({phase: 'check', files: 0, total: list.length});
    const lane = async () => {
      while (list.length && !halted()) {
        const f = list.pop(), r = have.has(f.h) ? await inStore(f.h) : null;
        if (!r || (await hash(await bytesOf(r).catch(() => new ArrayBuffer(0)))) !== f.h) { bad.push(f); if (r) await drop(f.h); }
        set({files: ++n}, true);
      }
    };
    await Promise.all(Array.from({length: 4}, lane));
    return bad;
  }

  function start() {
    if (running) return running;
    stopped = false;
    setPrefs({want: 1, paused: 0, ...(small() ? {langs: langs()} : {})}); // kept: a look at the other language must not change it
    const go = async lock => {
      if (navigator.locks && !lock) { set({elsewhere: true}); return; }
      set({elsewhere: false});
      try { await run(); } catch (e) { console.warn('offline pack:', e); set({phase: e && e.name === 'QuotaExceededError' ? 'space' : 'missing', missing: state.missing}); }
      if (stopped) set({phase: 'paused'});
    };
    running = Promise.resolve(navigator.locks ? navigator.locks.request(LS, {ifAvailable: true}, go) : go(true)).finally(() => { running = null; });
    return running;
  }
  function pause() { stopped = true; setPrefs({paused: 1}); set({phase: 'paused'}); }
  // Reads every saved file back and compares it with the list of the saved version. Needs no network.
  async function recheck() {
    if (running) return;
    const a = await readList('active');
    if (!a) return;
    running = (async () => {
      stopped = false;
      const cache = await caches.open(PACK), need = new Map();
      for (const [path, h] of Object.entries(a.files)) if (!need.has(h)) need.set(h, {path, h});
      const bad = await check(cache, need, true);
      if (stopped) return;
      if (bad.length) { set({phase: 'missing', missing: bad.map(f => f.path)}); return; }
      await writeList(cache, 'active', {...a, checked: Date.now()});
      set({phase: 'done', active: await active()});
    })().finally(() => { running = null; });
    return running;
  }
  const mobileData = () => { const c = navigator.connection; return !!c && (c.saveData || c.type === 'cellular' || /(^|-)2g$/.test(c.effectiveType || '')); };
  const installed = () => matchMedia('(display-mode: standalone)').matches || !!navigator.standalone;

  // At the start of a page: say what is there (a quick look at the names of all files), then fetch what is new.
  async function begin() {
    const a = await readList('active'), p = prefs(), wanted = installed() || p.want;
    set({active: summary(a), persisted: navigator.storage && navigator.storage.persisted ? await navigator.storage.persisted().catch(() => false) : false});
    if (a) {
      const d = await readList('draft'), have = await storedHashes(await namesIn('active', 'draft')), need = new Set(Object.values(a.files));
      const gone = Object.entries(a.files).filter(([, h]) => !have.has(h)).map(([path]) => path);
      if (gone.length) set({phase: 'missing', missing: gone});
      else {
        const v = await askWorker({type: 'version'});
        // Said to be done only without files of another version. A draft of another one: that update goes on below.
        if ((!v || v.release === a.release) && asWanted(a) && (!d || d.release === a.release)) {
          if ((d || [...have].some(h => !need.has(h))) && !(await tidy())) set({elsewhere: true});
          else set({phase: 'done', newer: false});
          return;
        }
        set({phase: 'done', newer: true});
      }
    }
    if (!wanted) return;
    if (p.paused) { if (!a) set({phase: 'paused'}); return; }
    if (mobileData()) { if (!a) set({phase: 'ask'}); return; }
    if (navigator.onLine || !a) start();
  }
  const ready = begin().catch(e => console.warn('offline pack:', e));
  // A new version is usually noticed only after the page has opened: its worker takes over then.
  navigator.serviceWorker.addEventListener('controllerchange', () => ready.then(() => running || begin()).catch(() => {}));

  global.KGPack = {
    start, pause, recheck, ready, state: () => state, mobileData, installed,
    on(f) { listeners.add(f); f(state); return () => listeners.delete(f); },
    // For /offline/ before anything is saved: how much it is. Null without a network.
    size: () => getList().then(l => ({files: l.files.length, bytes: l.stored || l.bytes}), () => null),
    small, langs,
    // One or two languages; what is stored already stays.
    setLangs(l) { setPrefs({langs: l.filter(x => x === 'zh' || x === 'en')}); return start(); },
    forget() { stopped = true; try { localStorage.removeItem(LS); } catch (e) { /* none */ } set({phase: 'idle', active: null, files: 0, bytes: 0}); }
  };
  dispatchEvent(new Event('kg-pack'));

  /* ---------- the line on the home page ---------- */
  // The link to /offline/ under the search box (index.html) says how things stand. Its height is fixed and the words are
  // short, so nothing on the page moves.
  const entry = document.querySelector('#offlineEntry span');
  if (!entry) return;
  const STR = {
    zh: {load: p => '正在存到本机：' + p + '%', list: '正在准备离线内容…', wait: p => '等待网络，已存 ' + p + '%', check: p => '正在核对文件：' + p + '%',
      done: '已全部存好 ✓', busy: '已存好，正在更新', later: '已存好，联网后更新', newer: '已存好，有新内容', missing: n => '离线内容缺 ' + n + ' 个文件', space: '空间不够，没有存完', paused: p => '已暂停，存了 ' + p + '%'},
    en: {load: p => 'Saving for offline: ' + p + '%', list: 'Preparing the offline copy…', wait: p => 'Waiting for a connection, ' + p + '% saved', check: p => 'Checking every file: ' + p + '%',
      done: 'Everything is saved ✓', busy: 'Saved, updating now', later: 'Saved, update waits for a connection', newer: 'Saved, something new is out', missing: n => n + (n === 1 ? ' offline file is' : ' offline files are') + ' missing', space: 'Not enough space to save it all', paused: p => 'Paused, ' + p + '% saved'}
  };
  const plain = entry.textContent;
  global.KGPack.on(s => {
    const t = STR[/^zh/i.test(document.documentElement.lang) ? 'zh' : 'en'];
    const part = s.phase === 'check' ? s.files / s.total : s.bytes / s.totalBytes, pct = Math.min(100, Math.floor(100 * (part || 0)));
    const saved = !!s.active && s.phase !== 'missing' && s.phase !== 'space'; // during an update the saved version works
    const word = !saved ? t[s.phase] : s.phase === 'done' ? (s.newer ? t.newer : t.done) : s.phase === 'wait' ? t.later : /^(list|load|check)$/.test(s.phase) ? t.busy : '';
    entry.textContent = !word ? plain : typeof word === 'function' ? word(s.phase === 'missing' ? s.missing.length : pct) : word;
    entry.parentElement.dataset.state = saved ? 'done' : s.phase;
  });
})(window);
