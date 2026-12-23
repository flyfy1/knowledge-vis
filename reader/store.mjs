/* Reader accounts: the copy on this device and its sync (specs/reader-accounts.md "Device first").
   Every change is written to IndexedDB first, in a database of its own per account, and sent afterwards. A record
   that waits is marked `dirty`; `seq` grows with each local change, so an answer that arrives late never clears a
   newer change. The service worker and its caches never see any of this. */
const v = new URL(import.meta.url).search;
const {mergeProgress, newId} = await import('./core.mjs' + v);

const LOCAL = /^(127\.0\.0\.1|localhost)$/.test(globalThis.location ? location.hostname : '');
export const API = LOCAL ? 'http://' + location.hostname + ':18990' : 'https://knowledge-api.integ.life';
const HINT = 'kg-reader', LOGOUT_DUE = 'kg-reader-logout';
const PREFIX = 'kg-reader-';

/* ---------- who is on this device (localStorage: the pages must know without asking the network) ---------- */
export function hint() { try { return JSON.parse(localStorage.getItem(HINT) || 'null'); } catch (e) { return null; } }
function setHint(h) { try { if (h) localStorage.setItem(HINT, JSON.stringify(h)); else localStorage.removeItem(HINT); } catch (e) { /* private mode */ } }
export const logoutDue = () => { try { return !!localStorage.getItem(LOGOUT_DUE); } catch (e) { return false; } };

export class ApiError extends Error { constructor(status, code) { super(code); this.status = status; this.code = code; } }
export async function api(method, path, body) {
  let res;
  try {
    res = await fetch(API + path, {method, credentials: 'include', cache: 'no-store', signal: AbortSignal.timeout ? AbortSignal.timeout(12000) : undefined,
      headers: body === undefined ? {} : {'Content-Type': 'application/json'}, body: body === undefined ? undefined : JSON.stringify(body)});
  } catch (e) { throw new ApiError(0, 'offline'); }
  // An answer that is not ours (the login page of a Wi-Fi) counts as no connection.
  const data = await res.json().catch(() => null);
  if (!data || typeof data !== 'object') throw new ApiError(0, 'offline');
  if (!res.ok) throw new ApiError(res.status, data.error || 'server');
  return data;
}

/* ---------- IndexedDB ---------- */
const done = r => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
function openDb(uid) {
  const r = indexedDB.open(PREFIX + uid, 1);
  r.onupgradeneeded = () => {
    const db = r.result;
    db.createObjectStore('kv');
    db.createObjectStore('progress', {keyPath: 'page'});
    db.createObjectStore('notes', {keyPath: 'id'}).createIndex('page', 'page');
  };
  return done(r);
}
async function dropDb(uid) {
  await new Promise(ok => { const r = indexedDB.deleteDatabase(PREFIX + uid); r.onsuccess = r.onerror = r.onblocked = () => ok(); });
}

export class ReaderStore extends EventTarget {
  static async open(who) {
    const s = new ReaderStore();
    s.uid = who.id;
    s.db = await openDb(who.id);
    s.db.onversionchange = () => { s.closed = true; s.db.close(); };
    s.reader = (await s.kv('reader')) || who;
    s.device = await s.kv('device');
    if (!s.device) { s.device = newId(); await s.setKv('device', s.device); }
    s.lastSync = (await s.kv('lastSync')) || 0;
    s.mode = (await s.kv('mode')) || 'off';
    s.rating = !!(await s.kv('rating'));
    s.state = 'idle'; // idle, syncing, offline, expired, other (another account is signed in)
    if (globalThis.BroadcastChannel) {
      s.channel = new BroadcastChannel(PREFIX + 'tabs');
      s.channel.onmessage = e => { if (e.data.uid === s.uid) s.emit(e.data.type, true); };
    }
    return s;
  }
  emit(type, remote) {
    this.dispatchEvent(new CustomEvent(type, {detail: {remote: !!remote}}));
    if (!remote && this.channel && type !== 'state') this.channel.postMessage({uid: this.uid, type});
  }
  async tx(stores, mode, fn) {
    const t = this.db.transaction(stores, mode);
    const end = new Promise((ok, no) => { t.oncomplete = ok; t.onerror = () => no(t.error); t.onabort = () => no(t.error || new Error('aborted')); });
    const out = await fn(...stores.map(n => t.objectStore(n)));
    await end;
    return out;
  }
  kv(k) { return this.tx(['kv'], 'readonly', s => done(s.get(k))); }
  setKv(k, value) { return this.tx(['kv'], 'readwrite', s => done(s.put(value, k))); }

  /* progress */
  progress(page) { return this.tx(['progress'], 'readonly', s => done(s.get(page))); }
  allProgress() { return this.tx(['progress'], 'readonly', s => done(s.getAll())); }
  async addProgress(add) {
    const rec = await this.tx(['progress'], 'readwrite', async s => {
      const old = await done(s.get(add.page));
      const now = Date.now(), next = mergeProgress(old, add, now);
      next.dirty = 1; next.seq = ((old && old.seq) || 0) + 1; next.updated = now;
      await done(s.put(next));
      return next;
    });
    this.emit('change');
    return rec;
  }

  /* notes */
  notes(page) { return this.tx(['notes'], 'readonly', s => done(page ? s.index('page').getAll(page) : s.getAll())); }
  async write(id, fn) {
    const rec = await this.tx(['notes'], 'readwrite', async s => {
      const old = await done(s.get(id)), next = fn(old);
      if (!next) { if (old) await done(s.delete(id)); return null; }
      next.seq = ((old && old.seq) || 0) + 1;
      delete next.stuck;
      await done(s.put(next));
      return next;
    });
    this.emit('change');
    this.soon(400);
    return rec;
  }
  addNote(n) {
    const now = Date.now(), id = newId();
    return this.write(id, () => ({id, base: 0, mine: true, created: now, edited: now, authorId: this.reader.id, dirty: 'put', ...n}));
  }
  editNote(id, patch) { return this.write(id, old => old && ({...old, ...patch, edited: Date.now(), dirty: 'put'})); }
  // A note the server has never had just goes; any other is hidden here and deleted there. While a first sending may
  // be on its way (`sent`), the server might have it already.
  deleteNote(id) { return this.write(id, old => old && (old.base || old.sent ? {...old, dirty: 'del'} : null)); }
  settle(id) { return this.write(id, old => old && ({...old, other: undefined, dirty: old.dirty || 'settle'})); }

  /* ratings: one small map for all pages {page: {value, text, edited, dirty, seq}} */
  async ratings() { return (await this.kv('ratings')) || {}; }
  async helpful() { return (await this.kv('helpful')) || {}; }
  async rate(page, {value, text}) {
    await this.tx(['kv'], 'readwrite', async s => {
      const all = (await done(s.get('ratings'))) || {}, old = all[page];
      all[page] = {value, text: value ? text || '' : '', edited: Math.max(Date.now(), old ? old.edited + 1 : 0), dirty: 1, seq: ((old && old.seq) || 0) + 1};
      await done(s.put(all, 'ratings'));
    });
    this.emit('change');
    this.soon(400);
  }

  // Ratings count with the notes: to the reader both are "changes waiting".
  async waiting() {
    const [p, n, r] = await Promise.all([this.allProgress(), this.notes(), this.ratings()]);
    return {progress: p.filter(x => x.dirty).length, notes: n.filter(x => x.dirty).length + Object.values(r).filter(x => x.dirty).length, stuck: n.filter(x => x.stuck).length};
  }

  /* ---------- sync ---------- */
  setState(state) { if (state !== this.state) { this.state = state; this.emit('state'); } }
  soon(ms = 1500) { clearTimeout(this.timer); this.timer = setTimeout(() => this.sync(), ms); }
  // Safari and Firefox have no Background Sync: sync at start, when the network returns, when the page comes to the
  // front, after each change, and a little later after a failure.
  watch() {
    addEventListener('online', () => this.soon(200));
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') this.soon(200); else this.sync(); });
    this.soon(50);
  }
  sync() {
    if (this.running) { this.again = true; return this.running; }
    const run = async () => { do { this.again = false; await this.syncOnce(); } while (this.again); };
    const locked = navigator.locks ? navigator.locks.request(PREFIX + 'sync', run) : run();
    this.running = Promise.resolve(locked).catch(e => { console.warn('reader sync:', e && e.message); }).finally(() => { this.running = null; });
    return this.running;
  }
  async syncOnce() {
    if (this.closed) return;
    clearTimeout(this.timer);
    if (navigator.onLine === false) return this.setState('offline');
    let changed = false;
    this.setState('syncing');
    for (let round = 0; round < 200; round++) {
      const [progress, notes, epoch, since] = await Promise.all([this.allProgress(), this.notes(), this.kv('epoch'), this.kv('cursor')]);
      const sendP = progress.filter(p => p.dirty).slice(0, 100);
      // Notes before the replies to them.
      const sendN = notes.filter(n => n.dirty && !n.stuck).sort((a, b) => (a.parent ? 1 : 0) - (b.parent ? 1 : 0) || a.created - b.created).slice(0, 100);
      if (sendN.some(n => !n.sent)) await this.tx(['notes'], 'readwrite', async s => { for (const n of sendN) { const cur = await done(s.get(n.id)); if (cur && !cur.sent) await done(s.put({...cur, sent: 1})); } });
      const sendR = Object.entries(await this.ratings()).filter(([, r]) => r.dirty).slice(0, 100);
      let out;
      try {
        await this.sendProfile();
        out = await api('POST', '/v1/sync', {reader: this.uid, device: this.device, epoch: epoch || '', since: since || 0,
          ratings: sendR.map(([page, r]) => ({page, value: r.value, text: r.text, edited: r.edited})),
          progress: sendP.map(p => ({page: p.page, read: p.read, all: p.all, pos: p.pos})),
          notes: sendN.map(n => ({op: n.dirty, id: n.id, base: n.base || 0, parent: n.parent || '', page: n.page, lang: n.lang, sel: n.sel, body: n.body || '', visibility: n.visibility, created: n.created, edited: n.edited}))});
      } catch (e) {
        if (e.status === 401) return this.setState('expired');
        if (e.status === 409) return this.setState('other');
        this.setState('offline');
        clearTimeout(this.timer);
        this.timer = setTimeout(() => this.sync(), 60000);
        return;
      }
      Object.assign(out.reader, await this.kv('profile')); // a name chosen meanwhile is newer than the answer
      changed = (await this.absorb(out, sendP, sendN, sendR)) || changed;
      if (!out.more && sendP.length < 100 && sendN.length < 100 && sendR.length < 100) break;
    }
    this.lastSync = Date.now();
    await this.setKv('lastSync', this.lastSync);
    this.setState('idle');
    if (changed) this.emit('change');
  }
  absorb(out, sentP, sentN, sentR) {
    const seqP = new Map(sentP.map(p => [p.page, p.seq])), seqN = new Map(sentN.map(n => [n.id, n.seq]));
    this.reader = out.reader; this.mode = out.mode; this.rating = !!out.rating;
    setHint({id: out.reader.id, name: out.reader.name});
    return this.tx(['kv', 'progress', 'notes'], 'readwrite', async (kv, ps, ns) => {
      let changed = sentP.length + sentN.length + out.progress.length + out.notes.length > 0;
      await done(kv.put(out.epoch, 'epoch')); await done(kv.put(out.cursor, 'cursor'));
      await done(kv.put(out.reader, 'reader')); await done(kv.put(out.mode, 'mode'));
      await done(kv.put(this.rating, 'rating'));
      if (out.rating) {
        // The answer holds all of the reader's ratings; only one changed here meanwhile stays as it is.
        const was = (await done(kv.get('ratings'))) || {}, now = {}, seqR = new Map(sentR.map(([page, r]) => [page, r.seq]));
        for (const r of out.ratings || []) now[r.page] = {value: r.value, text: r.text, edited: r.edited, seq: (was[r.page] && was[r.page].seq) || 0};
        for (const [page, r] of Object.entries(was)) if (r.dirty && r.seq !== seqR.get(page)) now[page] = r;
        const helpful = out.helpful || {};
        if (JSON.stringify([was, await done(kv.get('helpful'))]) !== JSON.stringify([now, helpful])) changed = true;
        await done(kv.put(now, 'ratings')); await done(kv.put(helpful, 'helpful'));
      }
      if (out.reset) {
        // A new history: forget what came from the server, keep what waits here.
        for (const n of await done(ns.getAll())) if (!n.dirty) await done(ns.delete(n.id));
        for (const p of await done(ps.getAll())) if (!p.dirty) await done(ps.delete(p.page));
      }
      for (const p of sentP) {
        const cur = await done(ps.get(p.page));
        if (cur && cur.seq === p.seq) { cur.dirty = 0; await done(ps.put(cur)); }
      }
      for (const p of out.progress) {
        const cur = await done(ps.get(p.page));
        const next = mergeProgress(cur, p, p.updated);
        next.dirty = cur ? cur.dirty : 0; next.seq = cur ? cur.seq : 0;
        if (!next.dirty) next.updated = p.updated;
        await done(ps.put(next));
      }
      const take = async (n, answered) => {
        const cur = await done(ns.get(n.id));
        const mineWaits = cur && cur.dirty && !(answered && cur.seq === seqN.get(n.id));
        if (mineWaits) {
          // Changed again here meanwhile. Only an answer to our own sending moves the base; anything else stays a
          // conflict for the server to settle.
          if (answered && !n.gone) await done(ns.put({...cur, base: n.base}));
        } else if (n.gone) await done(ns.delete(n.id));
        else await done(ns.put({...n, seq: cur ? cur.seq : 0, kept: cur && answered && answered.status === 'kept' ? 1 : (cur && cur.kept)}));
      };
      for (const r of out.results) {
        if (r.status === 'error') {
          const cur = await done(ns.get(r.id));
          if (cur && cur.seq === seqN.get(r.id)) await done(ns.put({...cur, stuck: r.error}));
        } else if (r.note) await take(r.note, r);
        else if (r.status === 'ok') {
          // Deleted, and nothing comes back for a note the server never had: written and deleted without a network.
          const cur = await done(ns.get(r.id));
          if (cur && cur.dirty === 'del' && cur.seq === seqN.get(r.id)) await done(ns.delete(r.id));
        }
      }
      const answeredIds = new Set(out.results.filter(r => r.note).map(r => r.id));
      for (const n of out.notes) if (!answeredIds.has(n.id)) await take(n, null);
      return changed;
    });
  }
  async retryStuck(code) {
    for (const n of await this.notes()) if (n.stuck === code) await this.write(n.id, old => old && ({...old}));
  }

  // Name and default visibility chosen while writing, possibly without a network: sent before the notes.
  async profile(patch) {
    this.reader = {...this.reader, ...patch};
    await this.setKv('profile', {...((await this.kv('profile')) || {}), ...patch});
    await this.setKv('reader', this.reader);
    setHint({id: this.reader.id, name: this.reader.name});
    if (patch.name) await this.retryStuck('name_required');
    this.emit('change');
    this.soon(300);
  }
  async sendProfile() {
    const patch = await this.kv('profile');
    if (!patch) return;
    try { await api('PATCH', '/v1/me', patch); } catch (e) {
      if (e.status !== 400) throw e;
      this.reader = {...this.reader, name: ''};
      this.emit('badname');
    }
    if (JSON.stringify(await this.kv('profile')) === JSON.stringify(patch)) await this.setKv('profile', null);
  }

  async updateReader(patch) {
    const out = await api('PATCH', '/v1/me', patch);
    this.reader = out.reader;
    await this.setKv('reader', out.reader);
    setHint({id: out.reader.id, name: out.reader.name});
    if (patch.name) await this.retryStuck('name_required');
    this.emit('change');
  }
  // Forget this account on this device.
  async forget() {
    this.closed = true;
    clearTimeout(this.timer);
    setHint(null);
    if (this.channel) this.channel.postMessage({uid: this.uid, type: 'signout'});
    this.db.close();
    await dropDb(this.uid);
  }
}

/* ---------- login and logout ---------- */
const PENDING = 'kg-reader-login';
export function startLogin(lang, place) {
  try { sessionStorage.setItem(PENDING, JSON.stringify({at: Date.now(), y: Math.round(scrollY), path: location.pathname, ...place})); } catch (e) { /* the page opens at its top */ }
  location.href = API + '/auth/integ/start?lang=' + lang + '&return=' + encodeURIComponent(location.pathname + location.search + location.hash);
}
export function loginPending() {
  try {
    const p = JSON.parse(sessionStorage.getItem(PENDING) || 'null');
    sessionStorage.removeItem(PENDING);
    return p && Date.now() - p.at < 3600e3 ? p : null;
  } catch (e) { return null; }
}
// Asks who is signed in. Returns {reader, leftover}: leftover = another account's unsent data still on this device.
export async function whoAmI() {
  const {reader} = await api('GET', '/v1/me');
  const old = hint();
  let leftover = null;
  if (old && old.id !== reader.id) {
    const s = await ReaderStore.open(old), w = await s.waiting();
    if (w.progress + w.notes) { leftover = {id: old.id, name: old.name, ...w}; try { localStorage.setItem('kg-reader-left', JSON.stringify(leftover)); } catch (e) { /* shown now only */ } }
    s.db.close();
    if (!leftover) await dropDb(old.id);
  }
  setHint({id: reader.id, name: reader.name});
  try { localStorage.removeItem(LOGOUT_DUE); } catch (e) { /* none */ }
  return {reader, leftover: leftover || leftBehind(reader.id)};
}
export function leftBehind(uid) {
  try {
    const l = JSON.parse(localStorage.getItem('kg-reader-left') || 'null');
    if (l && l.id === uid) { localStorage.removeItem('kg-reader-left'); return null; }
    return l;
  } catch (e) { return null; }
}
export async function dropLeftover() {
  const l = leftBehind('');
  if (l) await dropDb(l.id);
  try { localStorage.removeItem('kg-reader-left'); } catch (e) { /* none */ }
}
// The device forgets at once. Without a network the server learns it at the next start.
export async function logout(store) {
  try { localStorage.setItem(LOGOUT_DUE, '1'); } catch (e) { /* online logout below still works */ }
  if (store) await store.forget();
  await finishLogout();
}
export async function finishLogout() {
  try { await api('POST', '/auth/logout', {}); localStorage.removeItem(LOGOUT_DUE); } catch (e) { /* next start */ }
}
