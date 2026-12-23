/* How negotiation works: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.NegotiationModels;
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 32); }
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
}

function grid(c, f, xs, ys, xl, yl) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yl(y), f.L - 8, yy); }
  for (const x of xs) { const xx = f.X(x); c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke(); c.textAlign = 'center'; c.fillText(xl(x), xx, f.B + 14); }
}
function curve(c, f, pts, x, y, col, w, dash) {
  c.strokeStyle = col; c.lineWidth = w || 2.4; if (dash) c.setLineDash(dash); c.beginPath(); let on = false;
  for (const p of pts) { const v = y(p); if (v == null) { on = false; continue; } const xx = f.X(x(p)), yy = f.Y(M.clamp(v, f.y0, f.y1)); on ? c.lineTo(xx, yy) : c.moveTo(xx, yy); on = true; }
  c.stroke(); c.setLineDash([]);
}
const pct = (x, d) => fmt(x * 100, d) + '%';
// legend above the plot (up to two lines)
function key(c, f, items) { let x = 12, y = 12; c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) { const w = c.measureText(label).width + 34; if (x + w > f.R + 26 && x > 12) { x = 12; y += 18; } c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w; } }

const nice = v => (v <= 1 ? 0.25 : v <= 2.5 ? 0.5 : v <= 6 ? 1 : v <= 12 ? 2 : v <= 30 ? 5 : v <= 60 ? 10 : v <= 120 ? 20 : v <= 300 ? 50 : v <= 700 ? 100 : v <= 1500 ? 200 : 500);
const ticks = (hi, max) => { let s = nice(hi); while (hi / s > (max || 6)) s *= 2; const o = []; for (let v = 0; v <= hi + 1e-9; v += s) o.push(v); return o; };
const tick = v => fmt(v, Number.isInteger(+v.toFixed(6)) ? 0 : Number.isInteger(+(v * 2).toFixed(6)) ? 1 : 2);
const vline = (c, f, x, col, dash) => { if (x > f.x1) return; c.strokeStyle = col; c.lineWidth = 2; if (dash) c.setLineDash(dash); c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); c.setLineDash([]); };
const disc = (c, x, y, r, col, ring) => { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = col; c.fill(); if (ring) { c.strokeStyle = ring; c.lineWidth = 2; c.stroke(); } };

/* ───────── ch3: two theories of the split ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return; let R;
  function sync() {
    const P = { a: num('c3A'), b: num('c3B'), d: num('c3D'), r: num('c3R') }; R = M.split(P); put('#c3Ao', fmt(P.a, 0)); put('#c3Bo', fmt(P.b, 0)); put('#c3Do', fmt(P.d, 2)); put('#c3Ro', fmt(P.r, 1));
    const no = R.surplus < 0; put('#c3Sur', fmt(R.surplus, 0).replace('-', '\u2212')); put('#c3Nash', no ? '\u2013' : fmt(R.nash, 0)); put('#c3Turns', no ? '\u2013' : fmt(R.turns, 0));
    putHTML('#c3Say', t('ch3.say.' + (no ? 'none' : Math.abs(R.nash - R.turns) < 3 ? 'same' : 'apart'), { a: fmt(P.a, 0), nash: no ? '' : fmt(R.nash, 0), turns: no ? '' : fmt(R.turns, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [48, 18, 46, 44], 0, 100, 0, 100), P = R.P, xs = []; for (let x = 0; x <= 100 - P.b; x++) xs.push(x);
    grid(c, f, [0, 25, 50, 75, 100], [0, 25, 50, 75, 100], tick, tick); axes(c, f, t('ch3.cv.x')); curve(c, f, xs, x => x, x => x, C.mute, 1.4, [4, 4]);
    curve(c, f, xs, x => x, x => M.nash(x, P.b, P.r), C.gold, 2.6); curve(c, f, xs, x => x, x => M.turns(x, P.b, P.d), C.cyan, 2.6);
    if (R.surplus >= 0) { vline(c, f, P.a, C.dimfill); disc(c, f.X(P.a), f.Y(R.nash), 6, C.gold); disc(c, f.X(P.a), f.Y(R.turns), 6, C.cyan); }
    key(c, f, [[C.gold, t('ch3.cv.nash')], [C.cyan, t('ch3.cv.turns')], [C.mute, t('ch3.cv.alone')]]);
  } });
  onIn(['c3A', 'c3B', 'c3D', 'c3R'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch4: an offer that can be refused ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return; let R;
  function sync() {
    const P = { x: num('c4X'), m: num('c4M'), s: num('c4S') }; R = M.ultimatum(P); put('#c4Xo', pct(P.x / 100, 0)); put('#c4Mo', pct(P.m / 100, 0)); put('#c4So', fmt(P.s, 0));
    put('#c4No', pct(1 - R.yes, 0)); put('#c4Take', fmt(R.take, 0)); put('#c4Best', pct(R.best / 100, 0)); put('#c4Top', fmt(R.bestTake, 0));
    putHTML('#c4Say', t('ch4.say.' + (P.x < R.best - 4 ? 'low' : P.x > R.best + 4 ? 'high' : 'near'), { keep: fmt(100 - P.x, 0), no: pct(1 - R.yes, 0), take: fmt(R.take, 0), best: pct(R.best / 100, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [48, 18, 46, 44], 0, 60, 0, 100), xs = Array.from({ length: 121 }, (_, i) => i / 2);
    grid(c, f, [0, 10, 20, 30, 40, 50, 60], [0, 25, 50, 75, 100], v => v + '%', tick); axes(c, f, t('ch4.cv.x')); curve(c, f, xs, x => x, x => 100 * M.accept(x, R.P.m, R.P.s), C.red, 2.2, [6, 4]); curve(c, f, xs, x => x, R.curve, C.cyan, 2.8);
    vline(c, f, R.P.x, C.dimfill); disc(c, f.X(R.P.x), f.Y(R.take), 6, C.cyan); disc(c, f.X(R.best), f.Y(R.bestTake), 5, C.gold); key(c, f, [[C.red, t('ch4.cv.yes')], [C.cyan, t('ch4.cv.take')], [C.gold, t('ch4.cv.best')]]);
  } });
  onIn(['c4X', 'c4M', 'c4S'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch5: who opens, and how high ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return; let R, B;
  function sync() {
    const P = { A: num('c5A'), O: num('c5O'), w: num('c5W'), h: num('c5H'), c: num('c5C') }; R = M.opening(P); B = M.bestAsk(P); put('#c5Ao', fmt(P.A, 0)); put('#c5Oo', fmt(P.O, 0)); put('#c5Wo', pct(P.w, 0)); put('#c5Ho', pct(P.h, 0)); put('#c5Co', fmt(P.c, 0));
    put('#c5Mine', fmt(R.mine.price, 0)); put('#c5Theirs', fmt(R.theirs.price, 0)); put('#c5Deal', pct(R.mine.deal, 0)); put('#c5Gain', fmt(R.mine.gain, 1)); put('#c5Gain2', fmt(R.theirs.gain, 1)); put('#c5Best', fmt(B.A, 0));
    const k = R.mine.deal < 0.02 ? 'none' : R.mine.price < R.theirs.price ? 'wait' : P.A > B.A + 15 ? 'steep' : 'first'; putHTML('#c5Say', t('ch5.say.' + k, { mine: fmt(R.mine.price, 0), theirs: fmt(R.theirs.price, 0), deal: pct(R.mine.deal, 0), best: fmt(B.A, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [64, 18, 46, 44], 80, 200, 0, 100), xs = Array.from({ length: 121 }, (_, i) => 80 + i), P = R.P, at = A => M.opening(Object.assign({}, P, { A }));
    grid(c, f, [80, 110, 140, 170, 200], [0, 25, 50, 75, 100], tick, tick); axes(c, f, t('ch5.cv.x')); curve(c, f, xs, x => x, x => 100 * at(x).mine.deal, C.red, 2.2, [6, 4]); curve(c, f, xs, x => x, x => at(x).theirs.gain, C.cyan, 2.4); curve(c, f, xs, x => x, x => at(x).mine.gain, C.green, 2.8);
    vline(c, f, P.A, C.dimfill); disc(c, f.X(P.A), f.Y(R.mine.gain), 6, C.green); disc(c, f.X(P.A), f.Y(R.theirs.gain), 5, C.cyan); key(c, f, [[C.red, t('ch5.cv.deal')], [C.green, t('ch5.cv.mine')], [C.cyan, t('ch5.cv.theirs')]]);
  } });
  onIn(['c5A', 'c5O', 'c5W', 'c5H', 'c5C'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch6: four issues, 625 packages ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return; let R; const ids = M.ISSUES.map((q, i) => 'c6L' + i);
  function sync() {
    const L = ids.map(num); R = M.pack(L); M.ISSUES.forEach((q, i) => put(`#c6L${i}o`, `${q.me[L[i]]} / ${q.you[L[i]]}`)); put('#c6Me', String(R.me)); put('#c6You', String(R.you)); put('#c6Sum', String(R.me + R.you)); put('#c6Up', String(R.up));
    putHTML('#c6Say', t('ch6.say.' + (!R.ok ? 'floor' : R.edge ? 'edge' : 'room'), { me: R.me, you: R.you, up: R.up, floor: M.FLOOR })); $('#c6Swap').disabled = !M.swap(L);
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [48, 18, 46, 44], 0, 104, 0, 104); grid(c, f, [0, 25, 50, 75, 100], [0, 25, 50, 75, 100], tick, tick); axes(c, f, t('ch6.cv.x'));
    c.fillStyle = 'rgba(122,214,160,.13)'; c.fillRect(f.X(R.me), f.T, f.R - f.X(R.me), f.Y(R.you) - f.T);
    c.strokeStyle = C.red; c.lineWidth = 1.3; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(f.X(M.FLOOR), f.B); c.lineTo(f.X(M.FLOOR), f.T); c.moveTo(f.L, f.Y(M.FLOOR)); c.lineTo(f.R, f.Y(M.FLOOR)); c.stroke(); c.setLineDash([]);
    M.PACK.forEach(p => { if (!p.edge) disc(c, f.X(p.me), f.Y(p.you), 1.8, '#5a6478'); }); M.PACK.forEach(p => { if (p.edge) disc(c, f.X(p.me), f.Y(p.you), 3.6, C.gold); }); disc(c, f.X(R.me), f.Y(R.you), 8, C.cyan, C.ink);
    key(c, f, [[C.cyan, t('ch6.cv.now')], [C.gold, t('ch6.cv.edge')], [C.red, t('ch6.cv.floor')]]);
  } });
  const go = () => { sync(); S.dirty = true; }, set = L => { ids.forEach((id, i) => { document.getElementById(id).value = L[i]; }); go(); };
  onIn(ids, go); $('#c6Mid').addEventListener('click', () => set([2, 2, 2, 2])); $('#c6Best').addEventListener('click', () => set(M.nashPack.L)); $('#c6Swap').addEventListener('click', () => { const s = M.swap(ids.map(num)); if (s) set(s.L); }); langHooks.push(sync); sync();
})();

/* ───────── ch7: good deals lost to hidden limits ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return; let R, best;
  function sync() {
    const P = { kb: num('c7B'), ks: num('c7S') }; R = M.hidden(P); best = M.reply(P.ks); put('#c7Bo', fmt(P.kb, 1)); put('#c7So', fmt(P.ks, 1)); put('#c7Done', pct(R.done, 0)); put('#c7Kept', pct(R.kept, 0)); put('#c7Buy', fmt(R.buy * 100, 1)); put('#c7Sell', fmt(R.sell * 100, 1));
    const k = R.done < 0.005 ? 'dead' : !P.kb && !P.ks ? 'open' : Math.abs(P.kb - P.ks) > 0.35 ? 'one' : 'both'; putHTML('#c7Say', t('ch7.say.' + k, { lost: pct(1 - R.done, 0), kept: pct(R.kept, 0), buy: fmt(R.buy * 100, 1), sell: fmt(R.sell * 100, 1), best: fmt(best.k, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), side = Math.min(w - 70, h - 94), l = Math.max(44, (w - side) / 2), f = frame(w, h, [h - 46 - side, w - l - side, 46, l], 0, 1, 0, 1), N = 80, q = side / N;
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const v = (i + 0.5) / N, k = (j + 0.5) / N, deal = M.bid(v, R.P.kb) >= M.ask(k, R.P.ks) - 1e-12; if (!deal && v <= k) continue; c.fillStyle = deal ? '#5fa681' : '#b9625a'; c.fillRect(f.X(i / N), f.Y((j + 1) / N), q + 0.4, q + 0.4); }
    axes(c, f, t('ch7.cv.x')); c.font = FONT; c.fillStyle = C.mute; c.textAlign = 'center'; [0, 50, 100].forEach(v => c.fillText(String(v), f.X(v / 100), f.B + 14)); c.textAlign = 'right'; [50, 100].forEach(v => c.fillText(String(v), f.L - 6, f.Y(v / 100))); c.textAlign = 'left'; c.fillText(t('ch7.cv.y'), f.L, f.T - 12); c.strokeStyle = C.mute; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(f.L, f.B); c.lineTo(f.R, f.T); c.stroke(); c.setLineDash([]);
    key(c, { R: w - 38 }, [[C.green, t('ch7.cv.deal')], [C.red, t('ch7.cv.lost')]]);
  } });
  const go = () => { sync(); S.dirty = true; }, set = k => { $('#c7B').value = k; $('#c7S').value = k; go(); }; onIn(['c7B', 'c7S'], go); $('#c7Open').addEventListener('click', () => set(0)); $('#c7Eq').addEventListener('click', () => set(1)); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
