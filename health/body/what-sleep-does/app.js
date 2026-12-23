/* What sleep does: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.SleepModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#77829a' };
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 31); }
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, 10, f.T - 13); }
}
// legend in the top margin, one or more rows above the axis title; every chart keeps a 70 px top margin for it
function legendAt(c, f, w, items) {
  let x = 10, y = 12; c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) {
    const W = c.measureText(label).width + 34;
    if (x + W > w - 4 && x > 10) { x = 10; y += 17; }
    c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke();
    c.fillStyle = C.mute; c.fillText(label, x + 19, y); x += W;
  }
}
/* gridlines, tick labels and a poly-line, shared by every chart */
function grid(c, f, xs, ys, yf) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const v of ys) { const y = f.Y(v); c.beginPath(); c.moveTo(f.L, y); c.lineTo(f.R, y); c.stroke(); c.textAlign = 'right'; c.fillText(yf ? yf(v) : String(v), f.L - 7, y); }
  for (const v of xs) { const x = f.X(v); c.beginPath(); c.moveTo(x, f.T); c.lineTo(x, f.B); c.stroke(); c.textAlign = 'center'; c.fillText(String(v), x, f.B + 14); }
}
function line(c, xs, ys, X, Y, col, w, dash) {
  c.strokeStyle = col; c.lineWidth = w; if (dash) c.setLineDash(dash);
  c.beginPath(); xs.forEach((x, i) => (i ? c.lineTo(X(x), Y(ys[i])) : c.moveTo(X(x), Y(ys[i])))); c.stroke(); c.setLineDash([]);
}
const pc = (x, d) => fmt(x * 100, d || 0) + '%';

const COL = { w: C.red, a: '#8d9ab3', b: C.cyan, c: C.violet, r: C.gold };
const hm = m => u('hm', Math.floor(Math.round(m) / 60)).replace('{m}', String(Math.round(m) % 60));

/* ───────── ch1: real nights and an earlier alarm ───────── */
(() => {
  const cv = $('#c1Cv'); if (!cv) return;
  const LEV = ['w', 'r', 'a', 'b', 'c'];
  let k, r;
  function sync() {
    k = num('c1N') - 1; const early = num('c1E'); r = M.cut(k, early);
    const n = M.NIGHTS[k], cy = M.CYC[k];
    put('#c1No', u('of', k + 1)); put('#c1Eo', u('min', early));
    put('#c1Age', String(n.age)); put('#c1Sl', hm(r.kept.sleep)); put('#c1D', u('min', fmt(r.kept.c))); put('#c1R', u('min', fmt(r.kept.r)));
    put('#c1C', cy.map(c => fmt(c.len)).join(' · '));
    putHTML('#c1Say', t('ch1.say.' + (early ? 'cut' : 'full'), { sleep: hm(r.full.sleep), deep: fmt(r.full.c), rem: fmt(r.full.r), e: early, s: fmt(r.lost.sleep * 100), d: fmt(r.lost.c * 100), r: fmt(r.lost.r * 100), n: cy.length }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), n = M.NIGHTS[k], end = Math.max(480, n.s.length / 2), f = frame(w, h, [34, 14, 42, 58], 0, end, 0, 5);
    const y = q => f.T + (f.B - f.T) * (LEV.indexOf(q) + 0.5) / 5, X = i => f.X(i / 2);
    c.font = FONT;
    LEV.forEach(q => { c.strokeStyle = C.grid; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, y(q)); c.lineTo(f.R, y(q)); c.stroke(); c.fillStyle = COL[q]; c.textAlign = 'right'; c.fillText(t('st.' + q), f.L - 7, y(q)); });
    c.textAlign = 'center'; c.fillStyle = C.mute;
    for (let m = 0; m <= end; m += 60) { c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.X(m), f.T); c.lineTo(f.X(m), f.B); c.stroke(); c.fillText(String(m / 60), f.X(m), f.B + 14); }
    axes(c, f, t('ch1.cv.x'), '');
    c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch1.cv.cyc'), 10, 14);
    c.strokeStyle = C.green; c.lineWidth = 1.5; c.setLineDash([4, 4]);
    for (const q of M.CYC[k]) { c.beginPath(); c.moveTo(f.X(q.end), f.T); c.lineTo(f.X(q.end), f.B); c.stroke(); }
    c.setLineDash([]);
    // vertical joins first, then one bar per run
    let i = 0, prev = null; const s = n.s, off = r.end;
    c.lineWidth = 1; c.strokeStyle = C.dimfill;
    const runs = [];
    while (i < s.length) { let j = i; while (j < s.length && s[j] === s[i]) j++; runs.push([i, j, s[i]]); if (prev) { c.beginPath(); c.moveTo(X(i), y(prev)); c.lineTo(X(i), y(s[i])); c.stroke(); } prev = s[i]; i = j; }
    for (const [a, b, q] of runs) { c.fillStyle = COL[q]; c.fillRect(X(a), y(q) - 5, Math.max(1.2, X(b) - X(a)), 10); }
    if (r.end < r.total) {
      c.fillStyle = 'rgba(15,18,25,.78)'; c.fillRect(f.X(off), f.T, f.X(r.total) - f.X(off) + 1, f.B - f.T);
      c.strokeStyle = C.ink; c.lineWidth = 2; c.beginPath(); c.moveTo(f.X(off), f.T - 4); c.lineTo(f.X(off), f.B); c.stroke();
    }
  } });
  onIn(['c1N', 'c1E'], () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch4: score real epochs ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return;
  const E = M.EPOCHS, mine = E.map(() => null), slow = E.map(e => M.slowTime(e.eeg));
  let i = 0;
  const pickEl = v => $(`input[name="c4st"][value="${v}"]`);
  function sync() {
    const e = E[i], done = mine.filter(x => x).length, right = mine.filter((x, j) => x === E[j].k).length;
    put('#c4No', t('ch4.of', { v: i + 1, n: E.length }));
    $$('input[name="c4st"]').forEach(x => { x.checked = x.value === mine[i]; });
    put('#c4Emg', u('uv', fmt(e.emg, 1))); put('#c4Slow', fmt(slow[i] * 100) + '%');
    put('#c4Score', done ? u('of12', right).replace('{n}', String(done)) : '—');
    const v = { a: t('stl.' + e.k), b: mine[i] ? t('stl.' + mine[i]) : '', why: t('ch4.why.' + e.k) };
    putHTML('#c4Say', t('ch4.say.' + (!mine[i] ? 'ask' : mine[i] === e.k ? 'yes' : 'no'), v) + (done === E.length ? ' ' + t('ch4.say.all', { p: fmt(right / E.length * 100) }) : ''));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), e = E[i], f = frame(w, h, [34, 12, 42, 12], 0, 30, 0, 1);
    c.font = FONT; c.strokeStyle = C.grid; c.fillStyle = C.mute; c.lineWidth = 1; c.textAlign = 'center';
    for (let s = 0; s <= 30; s += 5) { c.beginPath(); c.moveTo(f.X(s), f.T); c.lineTo(f.X(s), f.B); c.stroke(); c.fillText(String(s), f.X(s), f.B + 14); }
    const H = f.B - f.T, px = H / 560; // microvolts to pixels, the same for every stretch
    const wave = (x, y0, col, top, bot) => { c.strokeStyle = col; c.lineWidth = 1.1; c.beginPath(); x.forEach((v, j) => { const X = f.X(j / x.length * 30), Y = Math.max(top, Math.min(bot, y0 - v * px)); j ? c.lineTo(X, Y) : c.moveTo(X, Y); }); c.stroke(); };
    wave(e.eeg, f.T + H * 0.3, C.gold, f.T, f.T + H * 0.58); wave(e.eog, f.T + H * 0.8, C.cyan, f.T + H * 0.6, f.B);
    axes(c, f, t('ch4.cv.x'), '');
    c.strokeStyle = C.ink; c.lineWidth = 2; const bx = f.R - 6; c.beginPath(); c.moveTo(bx, f.T + 6); c.lineTo(bx, f.T + 6 + 75 * px); c.stroke();
    c.textAlign = 'right'; c.fillStyle = C.mute; c.fillText('75 µV', w - 10, 14);
    legendAt(c, f, w - 60, [[C.gold, t('ch4.cv.eeg')], [C.cyan, t('ch4.cv.eog')]]);
  } });
  const go = d => { i = (i + d + E.length) % E.length; sync(); S.dirty = true; };
  $('#c4Prev').addEventListener('click', () => go(-1)); $('#c4Next').addEventListener('click', () => go(1));
  onRadio('c4st', ev => { mine[i] = ev.target.value; sync(); });
  void pickEl; langHooks.push(sync); sync();
})();

/* ───────── ch4: a watch on your wrist ───────── */
(() => {
  const cv = $('#w4Cv'); if (!cv) return;
  const Q = [['c', 'c'], ['r', 'r'], ['light', 'b'], ['w', 'w']];
  let r, m;
  function sync() {
    const deep = num('w4D'); m = { w: 45, r: 95, c: deep, light: 340 - deep }; const dev = radio('w4dev'); r = M.watch(m, dev);
    put('#w4Do', u('min', deep)); put('#w4A', u('min', fmt(r.avg.c))); put('#w4R', t('u.range', { a: fmt(r.lo.c), b: fmt(r.hi.c) }));
    put('#w4F', pc(r.found)); put('#w4P', pc(r.precise));
    putHTML('#w4Say', t('ch4.x.say', { d: deep, a: fmt(r.avg.c), lo: fmt(r.lo.c), hi: fmt(r.hi.c), p: fmt(r.precise * 100) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [34, 16, 42, 58], 0, 360, 0, 4);
    c.font = FONT; c.textAlign = 'center';
    for (let v = 0; v <= 360; v += 60) { c.strokeStyle = C.grid; c.lineWidth = 1; c.beginPath(); c.moveTo(f.X(v), f.T); c.lineTo(f.X(v), f.B); c.stroke(); c.fillStyle = C.mute; c.fillText(String(v), f.X(v), f.B + 14); }
    axes(c, f, t('ch4.x.cv.x'), '');
    const rowH = (f.B - f.T) / 4;
    Q.forEach(([q, col], i) => {
      const y = f.T + rowH * i, b = Math.min(20, rowH * 0.32);
      c.fillStyle = COL[col]; c.textAlign = 'right'; c.fillText(t('ch4.x.st.' + q), f.L - 7, y + rowH / 2);
      c.globalAlpha = 0.4; c.fillRect(f.L, y + rowH / 2 - b - 1, f.X(m[q]) - f.L, b); c.globalAlpha = 1;
      c.fillRect(f.L, y + rowH / 2 + 1, f.X(r.avg[q]) - f.L, b);
      const Y = y + rowH / 2 + 1 + b / 2; c.strokeStyle = C.ink; c.lineWidth = 2; c.beginPath(); c.moveTo(f.X(r.lo[q]), Y); c.lineTo(f.X(r.hi[q]), Y);
      for (const e of [r.lo[q], r.hi[q]]) { c.moveTo(f.X(e), Y - 5); c.lineTo(f.X(e), Y + 5); } c.stroke();
    });
    legendAt(c, f, w, [['rgba(179,157,251,.4)', t('ch4.x.cv.true')], [C.violet, t('ch4.x.cv.watch')], [C.ink, t('ch4.x.cv.range')]]);
  } });
  const ch = () => { sync(); S.dirty = true; };
  onIn(['w4D'], ch); onRadio('w4dev', ch); langHooks.push(sync); sync();
})();

/* ───────── ch7: two weeks of short nights ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return;
  const cols = { 4: C.red, 6: C.gold, 8: C.green };
  let r, bed;
  function sync() {
    bed = num('c7B'); r = M.debt({ bed });
    put('#c7Bo', u('h', fmt(bed, 1))); put('#c7S', u('h', fmt(r.slept, 1))); put('#c7Sh', u('h', fmt(r.short, 1))); put('#c7T', u('h', fmt(r.total, 0)));
    put('#c7L7', '+' + fmt(r.day7, 1)); put('#c7L14', '+' + fmt(r.end, 1));
    putHTML('#c7Say', t('ch7.say', { b: fmt(bed, 1), s: fmt(r.slept, 1), t: fmt(r.total, 0), l: fmt(r.end, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [72, 16, 42, 40], 0, 14, 0, 18), d = Array.from({ length: 15 }, (_, i) => i);
    grid(c, f, [0, 2, 4, 6, 8, 10, 12, 14], [0, 5, 10, 15]); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
    if ($('#c7O').checked) for (const g of [4, 6, 8]) { c.fillStyle = cols[g]; M.VD.obs[g].forEach((v, i) => { c.beginPath(); c.arc(f.X(i + 1), f.Y(Math.max(0, v)), 3.2, 0, Math.PI * 2); c.fill(); }); }
    line(c, d, r.y, f.X, f.Y, C.ink, 2.8);
    legendAt(c, f, w, [[C.ink, t('ch7.cv.you')], [C.red, t('ch7.cv.g4')], [C.gold, t('ch7.cv.g6')], [C.green, t('ch7.cv.g8')]]);
  } });
  onIn(['c7B', 'c7O'], () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch9: a U-shaped curve out of nothing ───────── */
(() => {
  const cv = $('#c9Cv'); if (!cv) return;
  let r, P;
  function sync() {
    P = { q: num('c9Q') / 100, m: num('c9M'), beta: num('c9B') / 100, seen: num('c9S') / 100 }; r = M.ucurve(P);
    put('#c9Qo', pc(P.q)); put('#c9Mo', u('x', fmt(P.m, 1))); put('#c9Bo', pc(P.beta)); put('#c9So', pc(P.seen));
    put('#c9R5', u('x', fmt(r.at(5), 2))); put('#c9R9', u('x', fmt(r.at(9), 2))); put('#c9T5', u('x', fmt(r.real5, 2))); put('#c9I7', pc(r.ill7)); put('#c9I9', pc(r.ill9));
    putHTML('#c9Say', t('ch9.say.' + (P.beta > 0 ? 'some' : 'zero'), { a: fmt(r.at(5), 2), b: fmt(r.at(9), 2), t: fmt(r.real5, 2) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), hs = r.hs.filter(x => x >= 4 && x <= 10), top = Math.max(1.8, Math.ceil(Math.max(...r.rr, ...r.real) * 5) / 5 + 0.2);
    const f = frame(w, h, [w < 340 ? 86 : 72, 16, 42, 40], 4, 10, 0.8, top), ys = []; for (let v = 1; v <= top; v += top > 2.6 ? 0.5 : 0.2) ys.push(v);
    grid(c, f, [4, 5, 6, 7, 8, 9, 10], ys, v => v.toFixed(1)); axes(c, f, t('ch9.cv.x'), t('ch9.cv.y'));
    line(c, hs, r.real, f.X, f.Y, C.green, 2.2, [6, 4]);
    line(c, hs, r.rr, f.X, f.Y, C.gold, 2.8);
    c.fillStyle = C.cyan; for (const x of [5, 6, 7, 8, 9]) { c.beginPath(); c.arc(f.X(x), f.Y(M.yin(x)), 4.5, 0, Math.PI * 2); c.fill(); }
    legendAt(c, f, w, [[C.gold, t('ch9.cv.obs')], [C.green, t('ch9.cv.real')], [C.cyan, t('ch9.cv.yin')]]);
  } });
  onIn(['c9Q', 'c9M', 'c9B', 'c9S'], () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
