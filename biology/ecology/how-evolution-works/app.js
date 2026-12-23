/* How evolution works: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.EvolutionModels;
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

/* chart helpers */
function frame(w, h, m, x0, x1, y0, y1) {
  const L = m[3], R = w - m[1], T = m[0], B = h - m[2];
  const f = { L, R, T, B, x0, x1, y0, y1 };
  f.X = x => L + (R - L) * (x - f.x0) / (f.x1 - f.x0); f.Y = y => B - (B - T) * (y - f.y0) / (f.y1 - f.y0);
  return f;
}
function axes(c, f, xLab, yLab) {
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.fillStyle = C.mute; c.font = FONT;
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 26); }
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
}
function legend(c, f, items) {
  let x = f.L + 8, y = f.T + 10;
  c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) {
    const w = c.measureText(label).width + 26;
    if (x + w > f.R && x > f.L + 8) { x = f.L + 8; y += 18; }
    c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke();
    c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w;
  }
}

const chk = id => document.getElementById(id).checked;
const onChk = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('change', fn));
const click = (id, fn) => document.getElementById(id).addEventListener('click', fn);
const pct = (x, d) => u('pct', fmt(x * 100, d));
function grid(c, f, xs, ys, xf, yf) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yf(y), f.L - 8, yy); }
  for (const x of xs) { const xx = f.X(x); c.textAlign = 'center'; c.fillText(xf(x), xx, f.B + 13); }
}
function line(c, pts, col, w, dash) {
  c.strokeStyle = col; c.lineWidth = w || 2.4; c.setLineDash(dash || []); c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]);
}
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };

/* ───────── ch1: four ingredients ───────── */
(() => {
  const cv = $('#c1Cv'); if (!cv) return;
  const read = () => ({ vary: chk('c1V'), inherit: chk('c1H'), select: chk('c1S'), i: num('c1I'), h2: num('c1A') });
  let st, first, means;
  const reset = () => { st = M.flock(read(), 11); first = st; means = [M.mean(st.z)]; };
  const step = n => { for (let k = 0; k < n; k++) { st = M.breed(read(), st); means.push(M.mean(st.z)); } };
  reset();
  function sync() {
    const P = read(), F = M.four(P);
    put('#c1Io', fmt(P.i, 2)); put('#c1Ao', pct(P.h2, 0));
    put('#c1Gen', fmt(st.gen)); put('#c1Mean', fmt(M.mean(st.z), 1));
    put('#c1Kept', st.kept == null ? t('na') : fmt(st.kept, 1) + ' / ' + fmt(st.prev, 1));
    put('#c1Line', fmt(F.mean(st.gen), 1));
    const off = !P.vary ? 'novary' : !P.inherit ? 'noinherit' : !P.select ? 'noselect' : P.i === 0 ? 'noselect' : P.h2 === 0 ? 'noinherit' : 'on';
    putHTML('#c1Say', t('ch1.say.' + (off === 'on' && st.gen === 0 ? 'start' : off), { g: fmt(st.gen), m: fmt(M.mean(st.z), 1), r: fmt(F.R, 2), s: fmt(F.S, 2) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), hi = Math.max(160, M.mean(st.z) + 30), f = frame(w, h, [30, 16, 40, 16], 70, hi, 0, 1);
    const bin = Math.max(1.5, (hi - 70) / 60), hist = z => { const o = new Map(); z.forEach(v => { const k = Math.floor((v - 70) / bin); o.set(k, (o.get(k) || 0) + 1); }); return o; };
    const a = hist(first.z), b = hist(st.z), top = Math.max(...a.values(), ...b.values(), 40) * 1.25;
    c.font = FONT; c.fillStyle = C.mute; c.textAlign = 'center';
    const st10 = hi > 260 ? 50 : 20; for (let x = 80; x <= hi; x += st10) c.fillText(String(x), f.X(x), f.B + 13);
    axes(c, f, t('ch1.cv.x'), '');
    const bars = (m, col, fill) => m.forEach((n, k) => { const x = f.X(70 + k * bin), x2 = f.X(70 + (k + 1) * bin), y = f.Y(n / top); if (fill) { c.fillStyle = col; c.fillRect(x, y, x2 - x - 1, f.B - y); } else { c.strokeStyle = col; c.lineWidth = 1.3; c.strokeRect(x + .5, y, x2 - x - 1, f.B - y); } });
    bars(b, 'rgba(233,185,73,.62)', true); bars(a, C.mute, false);
    const mx = f.X(M.mean(st.z)); line(c, [[mx, f.T + 34], [mx, f.B]], C.gold, 2, [5, 4]);
    legend(c, f, [[C.mute, t('ch1.cv.first')], [C.gold, t('ch1.cv.now')]]);
  } });
  const go = () => { sync(); S.dirty = true; };
  click('c1Next', () => { step(1); go(); }); click('c1Ten', () => { step(10); go(); }); click('c1Reset', () => { reset(); go(); });
  onIn(['c1I', 'c1A'], () => { reset(); go(); }); onChk(['c1V', 'c1H', 'c1S'], () => { reset(); go(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch3: one new variant ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return;
  const read = () => ({ N: Number(radio('c3n')), s: num('c3S') });
  let seed = 1, runs = [], lost = 0, won = 0;
  const more = () => { const P = read(), R = M.rng(seed++ * 9973); runs = []; for (let k = 0; k < 100; k++) { const p = M.run(P.N, P.s, R); runs.push(p); if (p[p.length - 1]) won++; else lost++; } };
  const clear = () => { seed = 1; lost = won = 0; more(); };
  clear();
  function sync() {
    const P = read(), F = M.fix(P.N, P.s), n = 1 / P.N;
    const ex = F.u * 100 >= 0.1 ? pct(F.u, 1) : F.u * 100 >= 0.001 ? pct(F.u, 3) : t('tiny');
    put('#c3So', (P.s > 0 ? '+' : '') + pct(P.s, 1)); put('#c3U', ex); put('#c3N0', pct(n, 1));
    put('#c3T', u('gens', fmt(F.t))); put('#c3L', fmt(lost)); put('#c3W', fmt(won));
    const e = Math.abs(P.N * P.s), k = P.s === 0 ? 'neutral' : e < 1 ? 'weak' : P.s > 0 ? 'good' : 'bad';
    putHTML('#c3Say', t('ch3.say.' + k, { u: ex, n: pct(n, 1), x: fmt(F.u / n, 1), ns: fmt(e, 1), lost: pct(1 - F.u, F.u < 0.01 ? 1 : 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), max = Math.max(20, ...runs.map(r => r.length - 1));
    const f = frame(w, h, [34, 16, 40, 48], 0, max, 0, 1), stp = Math.pow(10, Math.floor(Math.log10(max))), sx = max / stp > 5 ? stp * 2 : max / stp > 2 ? stp : stp / 2, xs = [];
    for (let x = 0; x <= max; x += sx) xs.push(x);
    grid(c, f, xs, [0, .25, .5, .75, 1], x => fmt(x), y => Math.round(y * 100) + '%'); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
    for (const win of [false, true]) runs.forEach(r => { if (!!r[r.length - 1] !== win) return; line(c, r.map((k, g) => [f.X(g), f.Y(k / P.N)]), win ? C.gold : 'rgba(163,170,184,.45)', win ? 2 : 1); });
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c3S'], () => { clear(); go(); }); onRadio('c3n', () => { clear(); go(); }); click('c3Run', () => { more(); go(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch4: Buri's flies ───────── */
(() => {
  const cv = $('#c4Cv'), ch = $('#c4H'); if (!cv) return;
  const read = () => ({ g: num('c4G'), m: num('c4M') });
  function sync() {
    const P = read(), B = M.buri(P.g), v = M.drift(P.m, P.g), n = B.total, e = M.misfit(P.m);
    put('#c4Go', fmt(P.g)); put('#c4Mo', fmt(P.m));
    put('#c4Fix', fmt(B.lo) + ' + ' + fmt(B.hi)); put('#c4Fm', fmt((v[0] + v[P.m]) * n, 0));
    put('#c4Ho', fmt(B.het, 3)); put('#c4Hm', fmt(M.hetTheory(P.m, P.g), 3)); put('#c4E', fmt(e, 3));
    putHTML('#c4Say', t('ch4.say.' + (e < 0.013 ? 'fit' : P.m > M.bestM().M ? 'slow' : 'fast'), { m: fmt(P.m), f: fmt((v[0] + v[P.m]) * n, 0), o: fmt(B.lo + B.hi), g: fmt(P.g) }));
  }
  const S = reg([cv, ch], { draw() {
    const P = read(), B = M.buri(P.g), v = M.regrid(M.drift(P.m, P.g)).map(x => x * B.total);
    { const { c, w, h } = fit(cv), top = Math.max(12, ...B.n, ...v) * 1.22, f = frame(w, h, [30, 14, 40, 40], -0.7, 32.7, 0, top), stp = top > 60 ? 25 : top > 25 ? 10 : 5, ys = [];
      for (let y = 0; y <= top; y += stp) ys.push(y);
      grid(c, f, [0, 8, 16, 24, 32], ys, x => String(x), y => String(y)); axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      B.n.forEach((n, k) => { const x = f.X(k - .38), x2 = f.X(k + .38), y = f.Y(n); c.fillStyle = k === 0 || k === 32 ? C.gold : 'rgba(99,199,230,.75)'; c.fillRect(x, y, x2 - x, f.B - y); });
      v.forEach((n, k) => dot(c, f.X(k), f.Y(n), 2.6, C.red)); legend(c, f, [[C.cyan, t('ch4.cv.obs')], [C.red, t('ch4.cv.mod')]]); }
    { const { c, w, h } = fit(ch), f = frame(w, h, [30, 14, 40, 44], 0, 19, 0, .6);
      grid(c, f, [0, 5, 10, 15, 19], [0, .2, .4, .6], x => String(x), y => fmt(y, 1)); axes(c, f, t('ch4.cv.x2'), t('ch4.cv.y2'));
      line(c, [...Array(20).keys()].map(g => [f.X(g), f.Y(M.hetTheory(P.m, g))]), C.red, 2.2);
      for (let g = 0; g <= 19; g++) dot(c, f.X(g), f.Y(M.buri(g).het), g === P.g ? 5.5 : 3.2, g === P.g ? C.gold : C.cyan); }
  } });
  onIn(['c4G', 'c4M'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch5: two populations ───────── */
(() => {
  const cv = $('#c5Cv'), ch = $('#c5H'); if (!cv) return;
  const MIG = [0, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5]; let seed = 4, key = '', sim = null;
  const read = () => ({ mig: MIG[num('c5M')], q: num('c5Q') });
  function sync() {
    const P = read(), X = M.split(P), K = X.hb[X.p.T], half = M.halfK(P.q, X.p.c), at = X.hb.findIndex(k => k >= half);
    if (key !== P.mig + '|' + P.q + '|' + seed) { key = P.mig + '|' + P.q + '|' + seed; sim = M.splitSim(P, seed); }
    put('#c5Mo', P.mig === 0 ? '0' : P.mig < 1 ? t('ch5.every', { v: fmt(1 / P.mig) }) : t('ch5.per', { v: fmt(P.mig) }));
    put('#c5Qo', pct(P.q, 1)); put('#c5K', fmt(K, 1)); put('#c5W', fmt(X.hw[X.p.T], 1));
    put('#c5S', pct(M.hybrid(K, P.q, X.p.c), 0)); put('#c5T', at < 0 ? t('never') : u('gen', fmt(at)));
    putHTML('#c5Say', t('ch5.say.' + (P.mig === 0 ? 'apart' : at < 0 ? 'held' : 'slow'), { t: fmt(at), k: fmt(K, 1), s: pct(M.hybrid(K, P.q, X.p.c), 0), h: fmt(half, 0) }));
  }
  const S = reg([cv, ch], { draw() {
    const P = read(), X = M.split(P), T = X.p.T, xs = [0, 1000, 2000, 3000], pick = g => [...Array(121).keys()].map(i => g(i * T / 120, i * T / 120));
    { const { c, w, h } = fit(cv), f = frame(w, h, [30, 20, 40, 44], 0, T, 0, 130);
      grid(c, f, xs, [0, 40, 80, 120], x => fmt(x), y => String(y)); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
      sim.forEach(o => { if (o.K <= 130) dot(c, f.X(o.t), f.Y(o.K), 2.4, 'rgba(233,185,73,.75)'); });
      line(c, pick(t0 => [f.X(t0), f.Y(X.hb[t0])]), C.gold, 2.4); line(c, pick(t0 => [f.X(t0), f.Y(X.hw[t0])]), C.cyan, 2);
      legend(c, f, [[C.gold, t('ch5.cv.b')], [C.cyan, t('ch5.cv.w')]]); }
    { const { c, w, h } = fit(ch), f = frame(w, h, [30, 20, 40, 44], 0, T, 0, 1);
      grid(c, f, xs, [0, .5, 1], x => fmt(x), y => Math.round(y * 100) + '%'); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y2'));
      sim.forEach(o => dot(c, f.X(o.t), f.Y(o.S), 2.4, 'rgba(240,122,109,.75)'));
      line(c, pick(t0 => [f.X(t0), f.Y(M.hybrid(X.hb[t0], P.q, X.p.c))]), C.red, 2.4); }
  } });
  onIn(['c5M', 'c5Q'], () => { sync(); S.dirty = true; }); click('c5Run', () => { seed++; sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch6: a tree from your own sequences ───────── */
(() => {
  const cv = $('#c6Cv'), cs = $('#c6Str'); if (!cv) return;
  const LS6 = [20, 50, 100, 200, 500, 1000], MAX = 8, nm = k => (k === 0 ? 'O' : String.fromCharCode(64 + k));
  let ev = M.TREE0.slice(), seed = 5, B, avg;
  const read = () => ({ L: LS6[num('c6L')], mu: num('c6Mu'), method: radio('c6m'), fast: chk('c6F') ? 1 : null, seed });
  const cols = [C.gold, C.cyan, C.violet, C.green];
  function sync() {
    const P = read(); B = M.rebuild(ev, P); avg = B.total ? M.score(ev, P, 100, 1000).share : null;
    put('#c6Lo', fmt(P.L)); put('#c6Muo', pct(P.mu, 0));
    put('#c6R', B.total ? fmt(B.right) + ' / ' + fmt(B.total) : t('na')); put('#c6A', avg == null ? t('na') : pct(avg, 0)); put('#c6T', u('units', fmt(B.H.clock)));
    const box = $('#c6Split'), n = B.H.n;
    if (box.children.length !== n - 1) { box.textContent = ''; for (let k = 1; k < n; k++) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.dataset.k = k; b.addEventListener('click', () => { if (B.H.n < MAX) { ev.push({ split: k }); go(); $$('#c6Split button')[k - 1].focus({ preventScroll: true }); } }); box.appendChild(b); } }
    [...box.children].forEach(b => { b.textContent = t('ch6.split', { v: nm(Number(b.dataset.k)) }); b.disabled = n >= MAX; });
    putHTML('#c6Say', t('ch6.say.' + (!B.total ? 'none' : B.right === B.total ? 'all' : 'some'), { a: avg == null ? '' : pct(avg, 0), r: fmt(B.right), n: fmt(B.total), miss: [...B.want].filter(g => !B.got.has(g)).map(g => g.split(',').map(x => nm(+x)).join('')).join(t('ch6.sep') + (effLang() === 'en' ? ' ' : '')) }));
  }
  // draw a tree inside a box; good: set of groups counted as right
  function tree(c, root, x0, y0, w, h, title, timed, clock, other) {
    c.font = FONT; c.fillStyle = C.ink; c.textAlign = 'left'; c.fillText(title, x0, y0 + 8);
    const T = y0 + 26, order = []; const walk = v => { if (!v.kids.length) order.push(v.id); v.kids.forEach(walk); };
    const small = v => Math.min(...M.tips(v)); const sort = v => { v.kids.sort((a, b) => small(a) - small(b)); v.kids.forEach(sort); }; sort(root); walk(root);
    const dy = (h - 34) / Math.max(1, order.length - 1), R = x0 + w - 18, yOf = new Map(order.map((id, i) => [id, T + i * dy]));
    const lev = v => (v.kids.length ? 1 + Math.max(...v.kids.map(lev)) : 0), top = lev(root);
    const X = v => (timed ? x0 + 8 + (R - x0 - 8) * (v.t1 == null ? 0 : v.t1) / clock : x0 + 8 + (R - x0 - 8) * (top - lev(v)) / top);
    const go2 = v => {
      if (!v.kids.length) { const y = yOf.get(v.id); c.fillStyle = C.ink; c.textAlign = 'left'; c.fillText(nm(v.id), R + 6, y); return { x: X(v), y }; }
      const ks = v.kids.map(go2), x = v === root ? x0 + 8 : X(v), y = (ks[0].y + ks[ks.length - 1].y) / 2, s = M.tips(v), g = s.length > 1 && s.length < order.length - 1 && !s.includes(0), bad = g && !other.has(s.join());
      ks.forEach(k => line(c, [[x, y], [x, k.y], [k.x, k.y]], bad ? C.red : g ? C.green : C.mute, g ? 2.6 : 1.8)); if (g) dot(c, x, y, 3.6, bad ? C.red : C.green);
      return { x, y };
    }; go2(root);
  }
  const S = reg([cv, cs], { draw() {
    { const { c, w, h } = fit(cv), wide = w > 560, bw = wide ? (w - 60) / 2 : w - 28, bh = wide ? h - 28 : (h - 52) / 2;
      tree(c, B.H.root, 14, 14, bw, bh, t('ch6.cv.true'), true, Math.max(B.H.clock, .001), B.got);
      tree(c, B.tree, wide ? 46 + bw : 14, wide ? 14 : 38 + bh, bw, bh, t('ch6.cv.built'), false, 1, B.want); }
    { const { c, w, h } = fit(cs), n = B.H.n, top = 26, rh = (h - top - 8) / n, cell = 9, m = Math.min(B.o.L, Math.floor((w - 44) / cell));
      c.font = FONT; c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch6.cv.letters', { v: fmt(m) }), 14, 13);
      for (let k = 0; k < n; k++) { c.globalAlpha = 1; c.fillStyle = C.ink; c.textAlign = 'left'; c.fillText(nm(k), 14, top + rh * (k + .5)); for (let i = 0; i < m; i++) { c.globalAlpha = B.seq[k][i] === B.seq[0][i] ? .28 : 1; c.fillStyle = cols[B.seq[k][i]]; c.fillRect(32 + i * cell, top + rh * k + 1.5, cell - 1, rh - 3); } } c.globalAlpha = 1; }
  } });
  const go = () => { sync(); S.dirty = true; };
  click('c6Pass', () => { if (ev.reduce((s, e) => s + (e.pass || 0), 0) < 30) ev.push({ pass: 1 }); go(); });
  click('c6Reset', () => { ev = [{ pass: 1 }]; go(); }); click('c6Demo', () => { ev = M.TREE0.slice(); go(); }); click('c6Seed', () => { seed++; go(); });
  onIn(['c6L', 'c6Mu'], go); onRadio('c6m', go); onChk(['c6F'], go); langHooks.push(sync); sync();
})();

/* ───────── ch7: from a patch to an eye ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return;
  const pace = () => ({ h2: num('c7H'), i: num('c7I'), cv: num('c7V') });
  function sync() {
    const x = num('c7X'), E = M.eye(x), n = num('c7N'), P = pace(), k = x < 1 ? 'cup' : x < 2 ? 'hole' : 'lens';
    put('#c7Xo', t('ch7.stage.' + (x === 0 ? 'flat' : k))); put('#c7A', u('deg', fmt(E.angle, E.angle < 10 ? 1 : 0))); put('#c7L', pct(E.light, 0));
    put('#c7No', fmt(n)); put('#c7Ho', pct(P.h2, 0)); put('#c7Io', pct(P.i, 1)); put('#c7Vo', pct(P.cv, 1));
    put('#c7P', pct(M.perGen(P), 4)); put('#c7G', fmt(M.gensFor(n, P)));
    putHTML('#c7Say', t('ch7.say.' + (x === 0 ? 'flat' : k), { a: u('deg', fmt(E.angle, E.angle < 10 ? 1 : 0)), l: pct(E.light, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), x = num('c7X'), E = M.eye(x), wide = w > 560, bw = wide ? w * .46 : w, bh = wide ? h : h * .52;
    // cross-section: skin at height ys, cup below it
    const sc = Math.min(bw * .42, bh * .52), cx = bw / 2, ys = bh * .3, R = E.depth <= 0 ? Infinity : x <= 1 ? (0.25 + E.depth * E.depth) / 2 / E.depth : .5, mid = ys + (E.depth - R) * sc, half = E.mouth / 2;
    c.lineCap = 'butt'; line(c, [[10, ys], [cx - half * sc, ys]], C.mute, 5); line(c, [[cx + half * sc, ys], [bw - 10, ys]], C.mute, 5);
    c.lineWidth = 7; c.strokeStyle = C.gold; c.beginPath();
    if (R === Infinity) { c.moveTo(cx - half * sc, ys); c.lineTo(cx + half * sc, ys); } else { const a = Math.atan2(ys - mid, half * sc); c.arc(cx, mid, R * sc, a, Math.PI - a, false); } c.stroke();
    const by = ys + E.depth * sc, lim = Math.min(89.9, E.angle / 2) * Math.PI / 180, len = ys - 12 + E.depth * sc, dx = Math.min(bw / 2 - 12, Math.tan(lim) * len);
    c.fillStyle = 'rgba(99,199,230,.22)'; c.beginPath();
    if (E.depth > 0) { const tx = Math.tan(lim) * len, cut = tx > dx ? dx / Math.tan(lim) : len; c.moveTo(cx, by); c.lineTo(cx - dx, by - cut); if (tx > dx) { c.lineTo(cx - dx, 12); c.lineTo(cx + dx, 12); } c.lineTo(cx + dx, by - cut); } else c.rect(cx - bw / 2 + 12, 12, bw - 24, ys - 14); c.fill();
    if (E.lens > 0) { c.fillStyle = 'rgba(122,214,160,' + (.25 + .6 * E.lens) + ')'; c.beginPath(); c.ellipse(cx, ys, half * sc * .95, 4 + 10 * E.lens, 0, 0, Math.PI * 2); c.fill(); }
    dot(c, cx, by, 4, C.red);
    // the angle along the way, log scale
    const ox = wide ? bw : 0, oy = wide ? 0 : bh, c2 = frame(w - ox, h - oy, [34, 20, 40, 48], 0, 3, Math.log10(.4), Math.log10(250)), X = v => ox + c2.X(v), Y = v => oy + c2.Y(Math.log10(v));
    c.font = FONT; c.lineWidth = 1; for (const v of [1, 10, 100]) { c.strokeStyle = C.grid; c.beginPath(); c.moveTo(X(0), Y(v)); c.lineTo(X(3), Y(v)); c.stroke(); c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(v + '°', X(0) - 8, Y(v)); }
    c.textAlign = 'center'; ['cup', 'hole', 'lens'].forEach((k, i) => c.fillText(t('ch7.stage.' + k), X(i + .5), oy + c2.B + 14));
    for (let i = 1; i < 3; i++) line(c, [[X(i), oy + c2.T], [X(i), oy + c2.B]], C.grid, 1);
    c.strokeStyle = C.line; c.beginPath(); c.moveTo(X(0), oy + c2.T); c.lineTo(X(0), oy + c2.B); c.lineTo(X(3), oy + c2.B); c.stroke();
    c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch7.cv.y'), X(0) - 34, oy + 14);
    line(c, [...Array(151).keys()].map(i => [X(i / 50), Y(M.eye(i / 50).angle)]), C.cyan, 2.4); dot(c, X(x), Y(E.angle), 5, C.gold);
  } });
  onIn(['c7X', 'c7N', 'c7H', 'c7I', 'c7V'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
