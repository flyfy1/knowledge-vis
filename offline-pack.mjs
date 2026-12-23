/* "Save everything" for knowledge.integ.life (specs/offline.md "The pack"). Classic script, .mjs only for caching, like
   offline-sync.mjs, which loads it in the installed app or once somebody has asked for it; /offline/ loads it directly.
   - /offline-pack.json lists every file with its hash. A file is stored only when its bytes have that hash, under the
     hash, so whatever a Wi-Fi login page answers is never kept, and a new version fetches only what changed.
   - The worker goes on answering from the last complete version ("active") until the next one is complete and checked.
   - Stopping at any point loses nothing: the next start asks only for what is missing. */
(function (global) {
  'use strict';
  if (global.KGPack || !global.caches || !global.crypto || !global.crypto.subtle || !navigator.serviceWorker) return;
  const PACK = 'visual-pack-v1', AT = location.origin + '/__pack/', LS = 'kg-pack', LIST = '/offline-pack.json';
  const LANES = 6, WAIT_MS = 25000, RETRY_MS = 8000, TRIES = 3;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const nap = ms => Promise.race([sleep(ms), new Promise(r => addEventListener('online', r, {once: true}))]);
  const prefs = () => { try { return JSON.parse(localStorage.getItem(LS) || '{}') || {}; } catch (e) { return {}; } };
  const setPrefs = p => { try { localStorage.setItem(LS, JSON.stringify({...prefs(), ...p})); } catch (e) { /* this visit only */ } };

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
  const readList = async name => { const r = await caches.match(AT + name, {cacheName: PACK}); return r ? r.json().catch(() => null) : null; };
  const summary = a => a && {release: a.release, checked: a.checked, count: Object.keys(a.files).length, bytes: a.bytes};
  const active = async () => summary(await readList('active'));
  const writeList = (cache, name, data) => cache.put(AT + name, new Response(JSON.stringify(data), {headers: {'Content-Type': 'application/json'}}));
  async function storedHashes(cache) {
    const out = new Set();
    for (const r of await cache.keys()) out.add(r.url.slice(AT.length));
    out.delete('active'); out.delete('draft');
    return out;
  }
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
    const {buf} = await get(LIST, 'l' + Date.now()).catch(e => { throw e.status ? {net: true} : e; });
    let list = null;
    try { list = JSON.parse(new TextDecoder().decode(buf)); } catch (e) { throw {net: true}; } // a login page
    if (!list || list.schema !== 1 || !Array.isArray(list.files) || !list.files.length) throw {net: true};
    return list;
  }

  let running = null, stopped = false;
  const halted = () => stopped;
  async function run() {
    const v = await askWorker({type: 'version'});
    if (!v || !v.pack) {
      // The page is still under the previous worker; the new one takes over by itself within moments.
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg && navigator.onLine) await reg.update().catch(() => {});
      await Promise.race([sleep(15000), new Promise(r => navigator.serviceWorker.addEventListener('controllerchange', r, {once: true}))]);
      const w = await askWorker({type: 'version'});
      if (!w || !w.pack) { set({phase: 'old'}); return; }
    }
    if (navigator.storage && navigator.storage.persist) set({persisted: await navigator.storage.persist().catch(() => false)});
    const cache = await caches.open(PACK);
    let release = '', failures = new Map(), first = !(await readList('active'));
    while (!halted()) {
      set({phase: 'list'});
      let list;
      try { list = await getList(); } catch (e) { set({phase: 'wait'}); await nap(RETRY_MS); continue; }
      if (list.release !== release) { release = list.release; failures = new Map(); }
      const files = {}, need = new Map(), have = await storedHashes(cache);
      let bytes = 0, there = 0;
      for (const [path, size, h] of list.files) {
        files[path] = h;
        if (need.has(h)) continue;
        need.set(h, {path, size, h}); bytes += size;
        if (have.has(h)) there += size;
      }
      const todo = [...need.values()].filter(f => !have.has(f.h));
      set({phase: 'load', total: need.size, files: need.size - todo.length, totalBytes: bytes, bytes: there, missing: []});
      const room = navigator.storage && navigator.storage.estimate ? await navigator.storage.estimate().catch(() => ({})) : {};
      if (room.quota && room.quota - room.usage < (bytes - there) * 1.15) { set({phase: 'space', needBytes: bytes - there, freeBytes: Math.max(0, room.quota - room.usage)}); return; }
      if (todo.length) { await writeList(cache, 'draft', {release, files}); await askWorker({type: 'pack-changed'}); }

      const result = await load(cache, todo, failures, release);
      if (result === 'space') { set({phase: 'space', needBytes: bytes - there, freeBytes: 0}); return; }
      if (result === 'again') continue; // a new version was published meanwhile: go on with its list
      if (halted()) return;

      // Every file against the list. The first time every byte is read back; for an update the names (= hashes) do,
      // because each file was checked before it was stored.
      const bad = await check(cache, need, first);
      if (halted()) return;
      if (bad.length) { set({phase: 'missing', missing: bad.map(f => f.path)}); return; }
      await writeList(cache, 'active', {release, files, bytes, checked: Date.now()});
      await cache.delete(AT + 'draft');
      await askWorker({type: 'pack-changed'});
      for (const h of await storedHashes(cache)) if (!need.has(h)) await cache.delete(AT + h);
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
          await cache.put(AT + f.h, new Response(buf, {headers: {'Content-Type': type}}));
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
  async function check(cache, need, whole) {
    const have = await storedHashes(cache), bad = [], list = [...need.values()];
    if (!whole) return list.filter(f => !have.has(f.h));
    let n = 0;
    set({phase: 'check', files: 0, total: list.length});
    const lane = async () => {
      while (list.length && !halted()) {
        const f = list.pop(), r = have.has(f.h) ? await cache.match(AT + f.h) : null;
        if (!r || (await hash(await r.arrayBuffer())) !== f.h) { bad.push(f); if (r) await cache.delete(AT + f.h); }
        set({files: ++n}, true);
      }
    };
    await Promise.all(Array.from({length: 4}, lane));
    return bad;
  }

  function start() {
    if (running) return running;
    stopped = false;
    setPrefs({want: 1, paused: 0});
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
      const have = await storedHashes(await caches.open(PACK)), gone = Object.entries(a.files).filter(([, h]) => !have.has(h)).map(([path]) => path);
      set(gone.length ? {phase: 'missing', missing: gone} : {phase: 'done'});
      if (!gone.length) {
        const v = await askWorker({type: 'version'});
        if (!v || v.release === a.release) return;
        set({newer: true});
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
    size: () => getList().then(l => ({files: l.files.length, bytes: l.bytes}), () => null),
    forget() { stopped = true; try { localStorage.removeItem(LS); } catch (e) { /* none */ } set({phase: 'idle', active: null, files: 0, bytes: 0}); }
  };
  dispatchEvent(new Event('kg-pack'));

  /* ---------- the line on the home page ---------- */
  const STR = {
    zh: {load: p => '正在把全部内容存到这台设备：' + p + '%', list: '正在准备离线内容…', wait: p => '等待网络，已存 ' + p + '%。有网时自动继续', check: p => '正在逐个核对文件：' + p + '%',
      done: '全部存好了，可以离线使用', missing: n => '离线内容缺 ' + n + ' 个文件', space: '空间不够，没有存完', paused: p => '离线下载已暂停，存了 ' + p + '%', ask: '把全部内容存到这台设备，离线也能看', open: '查看', close: '关闭'},
    en: {load: p => 'Saving everything on this device: ' + p + '%', list: 'Preparing the offline copy…', wait: p => 'Waiting for a connection, ' + p + '% saved. It continues by itself', check: p => 'Checking every file: ' + p + '%',
      done: 'Everything is saved, ready to use offline', missing: n => n + (n === 1 ? ' file is' : ' files are') + ' missing from the offline copy', space: 'Not enough space to save everything', paused: p => 'Offline download paused at ' + p + '%', ask: 'Save everything on this device to read offline', open: 'Open', close: 'Close'}
  };
  if (global.KGOfflinePage || !/^\/(en\/)?$/.test(location.pathname)) return;
  let line = null, announced = '';
  const DONE_SEEN = 'done';
  global.KGPack.on(s => {
    const t = STR[/^zh/i.test(document.documentElement.lang) ? 'zh' : 'en'];
    const part = s.phase === 'check' ? s.files / s.total : s.bytes / s.totalBytes, pct = Math.min(100, Math.floor(100 * (part || 0)));
    const update = s.active && s.phase !== 'missing' && s.phase !== 'space'; // an update runs quietly: the saved version works
    const seen = s.active && prefs()[DONE_SEEN] === 1;
    const text = s.phase === 'idle' || s.phase === 'old' || (update && seen) ? '' : update ? t.done : typeof t[s.phase] === 'function' ? t[s.phase](s.phase === 'missing' ? s.missing.length : pct) : t[s.phase];
    if (!text) { if (line) { line.remove(); line = null; } return; }
    if (!line) {
      line = document.createElement('aside');
      line.style.cssText = 'display:flex;align-items:center;gap:4px 12px;flex-wrap:wrap;margin:0;padding:6px 16px;background:#111826;color:#e6edf6;border-bottom:1px solid #1f2c42;font:15px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif';
      const label = document.createElement('span'), open = document.createElement('a'), close = document.createElement('button');
      label.style.cssText = 'flex:1 1 200px'; open.href = '/offline/';
      open.style.cssText = 'color:#67d7f9;min-height:44px;display:inline-flex;align-items:center';
      close.type = 'button'; close.textContent = '×'; close.style.cssText = 'min-width:44px;min-height:44px;border:0;background:none;color:inherit;font:inherit;cursor:pointer';
      close.onclick = () => { setPrefs({[DONE_SEEN]: 1}); line.remove(); line = null; };
      line.append(label, open, close);
      const bar = document.querySelector('integ-family-bar');
      if (bar) bar.after(line); else document.body.prepend(line);
    }
    const [label, open, close] = line.children, done = update;
    label.textContent = (done ? '✓ ' : '') + text; label.style.color = done ? '#4ade80' : ''; label.style.fontWeight = done ? '650' : '';
    open.textContent = t.open; close.setAttribute('aria-label', t.close); close.hidden = !done; close.style.display = done ? '' : 'none';
    // Screen readers hear the changes of phase, not every percent.
    if (announced !== s.phase) { announced = s.phase; line.setAttribute('role', 'status'); } else line.removeAttribute('role');
  });
})(window);
