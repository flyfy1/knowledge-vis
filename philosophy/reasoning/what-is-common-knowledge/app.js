/* What is common knowledge?: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.CommonModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254' };
const FONT = '12px -apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif';

/* ───────── language ───────── */
const LS = 'knowledge-lang';
let memLang = null;
function readLang() { try { return localStorage.getItem(LS); } catch (e) { return memLang; } }
function writeLang(v) { memLang = v; try { localStorage.setItem(LS, v); } catch (e) { /* in-memory fallback */ } }
let lang = readLang();
if (lang !== 'zh' && lang !== 'en') lang = /^zh/i.test(navigator.language || '') ? 'zh' : 'en';
const enStub = !COPY.en || document.documentElement.dataset.langEn === 'stub';
const hasLang = l => !!COPY[l] && !(l === 'en' && enStub);
const effLang = () => (hasLang(lang) ? lang : 'zh');
function t(key, vars) {
  const L = effLang();
  let s = (COPY[L] && COPY[L][key] != null) ? COPY[L][key] : (COPY.zh && COPY.zh[key] != null ? COPY.zh[key] : key);
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => vars[k] != null ? vars[k] : m);
  return s;
}
const fmt = (x, d) => M.fmt(x, d);
const u = (k, v) => t('u.' + k, { v });
const langHooks = [];
function applyLang() {
  document.documentElement.lang = effLang() === 'zh' ? 'zh-CN' : 'en';
  document.title = t('doc.title');
  const md = document.querySelector('meta[name=description]');
  if (md) md.content = t('doc.desc');
  $$('[data-i18n]').forEach(e => { e.textContent = t(e.dataset.i18n); });
  $$('[data-i18n-html]').forEach(e => { e.innerHTML = t(e.dataset.i18nHtml); });
  $$('[data-i18n-aria]').forEach(e => { e.setAttribute('aria-label', t(e.dataset.i18nAria)); });
  $$('#langToggle button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  langHooks.forEach(f => f());
  sims.forEach(s => { s.dirty = true; });
}
$$('#langToggle button').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; writeLang(lang); applyLang(); }));

/* ───────── canvas + on-screen registry ───────── */
function fit(cv) {
  const r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
  const W = Math.max(1, Math.round(r.width * d)), H = Math.max(1, Math.round(r.height * d));
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.font = FONT; c.textBaseline = 'middle';
  c.clearRect(0, 0, r.width, r.height);
  return { c, w: r.width, h: r.height };
}
const sims = [];
const io = new IntersectionObserver(es => es.forEach(e => { for (const s of sims) if (s.cvs.includes(e.target)) { e.target.__vis = e.isIntersecting; s.vis = s.cvs.some(cv => cv.__vis); s.dirty = true; } }), { rootMargin: '60px' });
function reg(cvs, o) { o.cvs = [].concat(cvs); o.vis = false; o.dirty = true; sims.push(o); o.cvs.forEach(cv => io.observe(cv)); return o; }
window.addEventListener('resize', () => sims.forEach(s => { s.dirty = true; }));
function loop() {
  for (const s of sims) { if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const setv = (id, v) => { document.getElementById(id).value = v; };
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));

const dot = (c, x, y, col, r = 4) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const ring = (c, x, y, col, r = 5, w = 2) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke(); };
const path = (c, pts, col, w = 2.4, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]); };
const range = (n, f = i => i) => [...Array(n).keys()].map(f);
const text = (c, s, x, y, col, al = 'center') => { c.textAlign = al; c.fillStyle = col; c.fillText(s, x, y); };
const eye = (c, x, y, blue, r = 9) => { c.fillStyle = '#e8e4da'; c.beginPath(); c.ellipse(x, y, r, r * 0.66, 0, 0, Math.PI * 2); c.fill(); dot(c, x, y, blue ? '#3f8fd6' : '#8a5a34', r * 0.5); dot(c, x, y, '#10131a', r * 0.2); };
/* sentences are joined with a space in English and without one in Chinese */
const join = L => L.filter(Boolean).join(effLang() === 'zh' ? '' : ' ');
const pc = x => (x > 0 && x < 0.0005 ? t('u.tiny') : u('pct', fmt(x * 100, x > 0 && x < 0.1 ? 1 : 0)));
const NAMES = 'ABCDEFGH';

/* ───────── ch2: the island as a set of possible worlds ───────── */
(() => {
  let nights = 0;
  const read = () => { const n = num('c2N'); return { n, k: Math.min(num('c2K'), n), said: radio('c2S') === 'yes', nights }; };
  function sync() {
    const n = num('c2N'), kk = $('#c2K'); if (Number(kk.max) !== n) { kk.max = n; if (Number(kk.value) > n) kk.value = n; }
    const o = read(), R = M.island(o);
    put('#c2No', String(o.n)); put('#c2Ko', String(o.k)); put('#c2D', String(nights)); put('#c2W', `${R.count} / ${R.total}`); put('#c2L', String(R.low));
    put('#c2G', R.left ? String(R.left) : t('ch2.nobody')); $('#c2Next').disabled = !!R.left || nights >= 12;
    const v = { k: o.k, d: nights, m: nights + 1, w: R.count, s: o.k - 1, l: R.low };
    const s = !o.said ? (nights ? 'dull' : 'hush') : R.left ? (o.k === 1 ? 'one' : 'left') : R.knows ? (o.k === 1 ? 'only' : 'know') : nights ? 'quiet' : 'start';
    putHTML('#c2Say', t('ch2.say.' + s, v));
  }
  const S = reg($('#c2Cv'), { draw() {
    const { c, w, h } = fit($('#c2Cv')), o = read(), R = M.island(o), eyes = Math.min(34, (w - 24) / o.n);
    range(o.n).forEach(i => { const x = w / 2 + (i - (o.n - 1) / 2) * eyes, out = R.left && i < o.k; c.globalAlpha = out ? 0.25 : 1; eye(c, x, 22, i < o.k, Math.min(12, eyes * 0.42)); c.globalAlpha = 1; });
    const cols = o.n + 1, cw = (w - 16) / cols, top = 52, bot = h - 66, by = range(cols).map(() => []);
    range(1 << o.n).forEach(m => by[M.bits(m)].push(m));
    const most = Math.max(...by.map(a => a.length)), per = Math.max(1, Math.min(Math.floor(cw / 7), Math.ceil(Math.sqrt(most * cw / (bot - top))) || 1)), rows = Math.ceil(most / per), step = Math.min(cw / per, (bot - top) / rows, 22), r = Math.max(1.8, Math.min(6, step * 0.36));
    by.forEach((L, j) => { const cx = 8 + cw * (j + 0.5);
      L.sort((a, b) => (b === R.real) - (a === R.real) || (b === (R.real ^ 1)) - (a === (R.real ^ 1)));
      L.forEach((m, x) => { const px = cx + (x % per - (Math.min(per, L.length) - 1) / 2) * step, py = bot - (Math.floor(x / per) + 0.5) * step, live = R.worlds.has(m);
        if (m === R.real) { dot(c, px, py, C.gold, r + 1); } else if (live) dot(c, px, py, m === (R.real ^ 1) ? C.cyan : C.violet, r); else ring(c, px, py, C.dimfill, Math.max(1.4, r - 0.8), 1); });
      text(c, String(j), cx, bot + 13, C.ink); const g = L.map(m => R.gone[m]).filter(x => x !== undefined); if (g.length === L.length) text(c, '✕', cx, bot + 30, C.red); });
    text(c, t('ch2.cv.x'), w / 2, h - 14, C.mute);
  } });
  const go = () => { sync(); S.dirty = true; }, fresh = () => { nights = 0; go(); };
  onIn(['c2K', 'c2N'], fresh); onRadio('c2S', fresh); $('#c2New').addEventListener('click', fresh); $('#c2Next').addEventListener('click', () => { nights++; go(); }); langHooks.push(sync);
})();

/* ───────── ch3: who heard it, and who knows who heard it ───────── */
(() => {
  const read = () => ({ n: 5, k: num('c3K'), mode: radio('c3M') });
  function sync() {
    const o = read(), R = M.telling(o);
    put('#c3Ko', String(o.k)); put('#c3F', R.first ? t('ch3.night', { v: R.first }) : t('ch3.never')); put('#c3L', R.last ? t('ch3.night', { v: R.last }) : t('ch3.never')); put('#c3D', R.depth === Infinity ? t('ch3.endless') : String(R.depth));
    putHTML('#c3Say', t('ch3.say.' + o.mode + (o.k === 1 ? '1' : ''), { k: o.k, d: R.depth, m: o.k + 1, e: o.k - 1 }));
  }
  const S = reg($('#c3Cv'), { draw() {
    const { c, w, h } = fit($('#c3Cv')), o = read(), R = M.telling(o), L = effLang() === 'zh' ? 62 : 66, cw = (w - L - 8) / 5, N = 6, top = 58, dy = (h - top - 18) / N;
    range(N).forEach(d => { const y = top + dy * (d + 1); path(c, [[L, y], [w - 8, y]], C.grid, 1); text(c, t('ch3.night', { v: d + 1 }), 10, y, C.mute, 'left'); });
    range(5).forEach(i => { const x = L + cw * (i + 0.5), g = R.left[i], blue = i < o.k; text(c, NAMES[i], x, 14, o.mode === 'doubt' && i === 0 ? C.cyan : C.ink); eye(c, x, 34, blue, 12);
      const y1 = g ? top + dy * g : h - 6; path(c, [[x, 50], [x, y1]], blue ? C.gold : C.dimfill, blue ? 2.6 : 1.6, g ? null : [4, 5]); if (g) { dot(c, x, y1, C.gold, 7); dot(c, x, y1, C.bg, 3); } });
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c3K'], go); onRadio('c3M', go); langHooks.push(sync);
})();

/* ───────── ch5: confirmations ───────── */
(() => {
  let seed = 18;
  const read = () => ({ p: num('c5P') / 100, c: num('c5C') / 10 });
  function sync() {
    const o = read(), n = M.exchange(o.p, seed), P = M.plan(o);
    put('#c5Po', u('pct', fmt(o.p * 100, 0))); put('#c5Co', fmt(o.c, 1)); put('#c5N', String(n)); put('#c5L', String(n)); put('#c5M', String(Number(M.mean(o.p).toFixed(1)))); put('#c5T', pc(M.through(o.p, 10)));
    const last = n % 2 ? 'a' : 'b';
    putHTML('#c5Say', join([t(n === 0 ? 'ch5.say.zero' : n === 1 ? 'ch5.say.onea' : 'ch5.say.' + last, { n }), t(Math.abs(o.c - 1 + o.p) < 1e-9 ? 'ch5.say.tie' : P.holds ? 'ch5.say.go' : 'ch5.say.stay', { v: u('pct', fmt(o.p * 100, 0)) })]));
  }
  const S = reg($('#c5Cv'), { draw() {
    const { c, w, h } = fit($('#c5Cv')), o = read(), n = M.exchange(o.p, seed), xa = Math.max(46, w * 0.16), xb = w - xa, top = 40, max = Math.floor((h - top - 10) / 26), all = range(n + 1, i => i + 1), list = all.length <= max ? all : [...all.slice(0, max - 4), 0, ...all.slice(-3)], dy = (h - top - 12) / Math.max(6, list.length);
    text(c, t('ch5.cv.a'), xa, 16, C.cyan); text(c, t('ch5.cv.b'), xb, 16, C.green); path(c, [[xa, 28], [xa, h - 6]], C.line, 2); path(c, [[xb, 28], [xb, h - 6]], C.line, 2);
    list.forEach((m, r) => { const y = top + dy * r; if (!m) { text(c, '⋮', w / 2, y + dy / 2, C.mute); return; }
      const right = m % 2 === 1, s = right ? xa : xb, e = right ? xb : xa, lost = m === n + 1, dir = right ? 1 : -1, yy = y + Math.min(14, dy * 0.6), ex = lost ? s + (e - s) * 0.55 : e - dir * 3, ey = lost ? y + (yy - y) * 0.55 : yy;
      path(c, [[s + dir * 3, y], [ex, ey]], lost ? C.red : C.gold, 2.2, lost ? [5, 4] : null);
      if (lost) { path(c, [[ex - 5, ey - 5], [ex + 5, ey + 5]], C.red, 2.4); path(c, [[ex - 5, ey + 5], [ex + 5, ey - 5]], C.red, 2.4); } else { c.fillStyle = C.gold; c.beginPath(); c.moveTo(ex, ey); c.lineTo(ex - dir * 8, ey - 5); c.lineTo(ex - dir * 8, ey + 4); c.closePath(); c.fill(); }
      text(c, String(m), right ? 14 : w - 14, y + 2, lost ? C.red : C.mute); });
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c5P', 'c5C'], go); $('#c5Go').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync);
})();

/* ───────── ch7: two people, one ticket ───────── */
(() => {
  let step = 0, seed = 1;
  const board = () => { const b = radio('c7B'); return b === 'made' ? M.invent(seed) : M.BOARDS[b]; };
  const gcd = (a, b) => (b ? gcd(b, a % b) : a), fr = f => { if (!f[0]) return '0'; if (f[0] === f[1]) return u('pct', 100); const g = gcd(f[0], f[1]); return `${f[0] / g}/${f[1] / g}`; };
  const cur = () => { const B = board(), W = $('#c7W'), n = B.row.length; if (Number(W.max) !== n) { W.max = n; if (Number(W.value) > n) W.value = n; } const real = num('c7W') - 1, T = M.talk(B, real); step = Math.min(step, T.said.length); return { B, real, T, open: step ? T.said[step - 1].open : range(n), a: step ? T.said[step - 1].a : T.startA, b: step ? T.said[step - 1].b : T.startB, end: step === T.said.length }; };
  function sync() {
    const { T, open, a, b, end, real } = cur(), one = f => fr(f), s = step ? T.said[step - 1] : null, before = step > 1 ? T.said[step - 2].open.length : board().row.length;
    put('#c7Wo', String(real + 1)); put('#c7A', one(a)); put('#c7Bo', one(b)); put('#c7O', String(open.length)); put('#c7P', one(T.pooled)); $('#c7Next').disabled = end; $('#c7Made').hidden = radio('c7B') !== 'made';
    const v = s ? { p: fr(s.f), n: before - open.length, w: open.length } : {}, cut = s ? before - open.length : 0;
    const same = T.end[0] * T.pooled[1] === T.end[1] * T.pooled[0];
    putHTML('#c7Say', join([!s ? t('ch7.say.start', { a: fr(a), b: fr(b) }) : t(s.who ? 'ch7.say.bo' : 'ch7.say.ann', v), s ? t(cut ? 'ch7.say.cut' : 'ch7.say.none', v) : '', end ? t('ch7.say.end', { p: fr(T.end) }) : '', end ? t(same ? 'ch7.say.same' : 'ch7.say.miss', { q: fr(T.pooled) }) : '']));
  }
  const S = reg($('#c7Cv'), { draw() {
    const { c, w, h } = fit($('#c7Cv')), { B, real, open } = cur(), nr = Math.max(...B.row) + 1, nc = Math.max(...B.col) + 1, ok = new Set(open), win = new Set(B.star), top = 34, lx = 10, cw = (Math.min(w, 640) - lx - 10) / nc, x0 = (w - cw * nc) / 2, ch = (h - top - 10) / nr;
    text(c, t('ch7.cv.b'), x0 + cw * (B.col[real] + 0.5) < w * 0.3 ? x0 : x0 + cw * nc, 14, C.gold, x0 + cw * (B.col[real] + 0.5) < w * 0.3 ? 'left' : 'right');
    range(nr).forEach(r => range(nc).forEach(k => { const x = x0 + k * cw, y = top + r * ch; c.fillStyle = '#141b2a'; c.fillRect(x + 3, y + 3, cw - 6, ch - 6);
      const L = range(B.row.length).filter(i => B.row[i] === r && B.col[i] === k), per = L.length > 1 ? (L.length === 3 && cw > 90 ? 3 : 2) : 1, rows = Math.ceil(L.length / per), bw = Math.min(58, (cw - 16) / Math.max(per, 2)), bh = Math.min(30, (ch - 14) / Math.max(rows, 1) - 2);
      L.forEach((i, q) => { const in_row = Math.min(per, L.length - Math.floor(q / per) * per), bx = x + cw / 2 + (q % per - in_row / 2) * bw + 1, by = y + ch / 2 + (Math.floor(q / per) - rows / 2) * (bh + 2) + 1, live = ok.has(i); c.globalAlpha = live ? 1 : 0.28; c.fillStyle = i === real ? C.ink : '#222a3b'; c.fillRect(bx, by, bw - 2, bh); text(c, (i + 1) + (win.has(i) ? '★' : ''), bx + (bw - 2) / 2, by + bh / 2 + 1, i === real ? '#10131a' : win.has(i) ? C.gold : C.ink); if (!live) path(c, [[bx + 3, by + bh - 3], [bx + bw - 5, by + 3]], C.red, 1.5); c.globalAlpha = 1; }); }));
    c.lineWidth = 2; c.strokeStyle = C.cyan; c.strokeRect(x0 + 1, top + B.row[real] * ch + 1, cw * nc - 2, ch - 2); c.strokeStyle = C.gold; c.strokeRect(x0 + B.col[real] * cw + 1, top - 3, cw - 2, ch * nr + 6);
    text(c, t('ch7.cv.a'), x0 + cw * (B.col[real] + 0.5) < w * 0.3 ? x0 + cw * nc : x0, 14, C.cyan, x0 + cw * (B.col[real] + 0.5) < w * 0.3 ? 'right' : 'left');
  } });
  const go = () => { sync(); S.dirty = true; }, fresh = () => { step = 0; go(); };
  onIn(['c7W'], fresh); onRadio('c7B', fresh); $('#c7New').addEventListener('click', fresh); $('#c7Next').addEventListener('click', () => { step++; go(); }); $('#c7Made').addEventListener('click', () => { seed = seed % 90 + 1; fresh(); }); langHooks.push(sync);
})();

/* ───────── ch8: people who stop at level m ───────── */
(() => {
  let seed = 4;
  const read = () => ({ n: 12, k: num('c8K'), m: num('c8M'), d: num('c8D') / 100, seed });
  function sync() {
    const o = read(), R = M.crowd(o), P = M.crowdOdds(o), v = { k: o.k, r: R.right, w: R.wrong, m: o.k + 1, s: o.k - 1 };
    put('#c8Ko', String(o.k)); put('#c8Mo', String(o.m)); put('#c8Do', u('pct', fmt(o.d * 100, 0))); put('#c8R', `${R.right} / ${o.k}`); put('#c8W', String(R.wrong)); const one = x => (x > 0 && x < 0.0005 ? u('tiny') : u('pct', Number((x * 100).toFixed(1)))); put('#c8A', one(P.all)); put('#c8E', one(P.wrong));
    putHTML('#c8Say', join([t(R.right === o.k ? 'ch8.say.all' : R.right ? 'ch8.say.part' : R.wrong ? 'ch8.say.wrong' : 'ch8.say.none', v), o.m >= o.k ? t('ch8.say.enough', v) : '']));
  }
  const S = reg($('#c8Cv'), { draw() {
    const { c, w, h } = fit($('#c8Cv')), o = read(), R = M.crowd(o), cw = Math.min(110, (w - 12) / 6), ch = (h - 34) / 2;
    range(12).forEach(i => { const x = w / 2 + (i % 6 - 2.5) * cw, y = 8 + ch * Math.floor(i / 6) + ch * 0.32, blue = i < o.k, g = R.left[i], col = g ? (blue ? C.gold : C.red) : C.mute; eye(c, x, y, blue, 14); if (R.full[i]) ring(c, x, y, C.violet, 20, 2); const lab = g ? t('ch8.cv.night', { v: g }) : t('ch8.cv.stay'); (w < 420 ? lab.split(' ') : [lab]).forEach((s, j) => text(c, s, x, y + 34 + 15 * j, col)); });
    ring(c, w / 2 - c.measureText(t('ch8.cv.full')).width / 2 - 12, h - 12, C.violet, 6, 2); text(c, t('ch8.cv.full'), w / 2 + 4, h - 12, C.mute);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c8K', 'c8M', 'c8D'], go); $('#c8New').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
