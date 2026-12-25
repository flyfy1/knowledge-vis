/* Why does jam set: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.JamModels;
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 30); }
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L - 34, f.T - 14); }
}
function grid(c, f, xs, ys, fx = String, fy = String) {
  c.font = FONT; c.lineWidth = 1; c.fillStyle = C.mute; c.strokeStyle = C.grid;
  for (const y of ys) { c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.textAlign = 'right'; c.fillText(fy(y), f.L - 6, f.Y(y)); }
  for (const x of xs) { c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); c.textAlign = 'center'; c.fillText(fx(x), f.X(x), f.B + 13); }
}
/* legend rows sit above the plot; returns how many rows it used, so the plot can start below them */
function legend(c, x0, x1, y, items) {
  let x = x0, rows = 1; c.font = FONT; c.textAlign = 'left';
  for (const [col, label, sq] of items) {
    const w = c.measureText(label).width + 34;
    if (x + w > x1 && x > x0) { x = x0; y += 18; rows++; }
    if (sq) { c.fillStyle = col; c.fillRect(x, y - 5, 12, 10); } else { c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); }
    c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w;
  }
  return rows;
}
function path(c, pts, col, w = 2.4, dash) {
  c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]);
}
const dot = (c, x, y, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, 5, 0, Math.PI * 2); c.fill(); };
const GREY = '#7b8598';

const pct = (x, d = 0) => u('pct', fmt(x, d));
const wire = (ids, radios, sync, S) => { const go = () => { sync(); S.dirty = true; }; onIn(ids, go); radios.forEach(n => onRadio(n, go)); langHooks.push(sync); sync(); };
/* plots share these margins; the legend may take a second row on a phone */
const plot = (cv, items, x0, x1, y0, y1) => { const { c, w, h } = fit(cv), rows = legend(c, 14, w - 10, 14, items); return { c, w, h, f: frame(w, h, [32 + rows * 18, 18, 42, 46], x0, x1, y0, y1) }; };
const range = (a, b, n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(a + (b - a) * i / n));

/* a net drawn from its links: held pieces gold, loose pieces grey */
function drawNet(cv, res) {
  const { c, w, h } = fit(cv), s = Math.min((w - 40) / (M.COLS - 1), (h - 36) / (M.ROWS - 1)), x0 = (w - s * (M.COLS - 1)) / 2, y0 = (h - s * (M.ROWS - 1)) / 2;
  const X = i => x0 + s * (i % M.COLS), Y = i => y0 + s * Math.floor(i / M.COLS);
  c.fillStyle = C.dimfill; c.fillRect(x0 - 8, y0 - 9, s * (M.COLS - 1) + 16, 4); c.fillRect(x0 - 8, y0 + s * (M.ROWS - 1) + 5, s * (M.COLS - 1) + 16, 4);
  c.lineCap = 'round';
  for (const [held, col, lw] of [[false, GREY, 1.4], [true, C.gold, 2.4]]) { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); res.links.forEach(l => { if (l.held === held) { c.moveTo(X(l.a), Y(l.a)); c.lineTo(X(l.b), Y(l.b)); } }); c.stroke(); }
  c.lineCap = 'butt';
}

/* ───────── ch1: a net from threads ───────── */
(() => {
  const cv = $('#c1Cv'); let seed = 2, links = M.grid(seed), first = M.firstSpan(links);
  const cur = () => M.net(links, num('c1p') / 100);
  function sync() {
    const p = num('c1p'), r = cur();
    put('#c1po', pct(p)); put('#c1B', pct(r.big * 100)); put('#c1T', t(r.spans ? 'ch1.yes' : 'ch1.no'));
    putHTML('#c1Say', t('ch1.say.' + (p === 0 ? 'none' : r.spans ? 'holds' : 'loose'), { p, b: fmt(r.big * 100), f: Math.floor(first * 100) + 1 }));
  }
  const S = reg(cv, { draw() { drawNet(cv, cur()); } });
  wire(['c1p'], [], sync, S);
  $('#c1new').addEventListener('click', () => { seed = seed % 40 + 1; links = M.grid(seed); first = M.firstSpan(links); sync(); S.dirty = true; });
})();

/* ───────── ch4: published statements, cell by cell ───────── */
(() => {
  const cv = $('#c4Cv'), cur = () => ({ k: radio('c4k'), s: Number(radio('c4s')), h: Number(radio('c4h')) });
  const COL = { no: C.red, split: C.violet, weak: C.cyan, hard: C.gold, good: C.green };
  function mark(c, r, x, y, q) {
    c.strokeStyle = '#0c0e13'; c.fillStyle = '#0c0e13'; c.lineWidth = 2.6; c.beginPath();
    if (r === 'no') { c.moveTo(x - q, y - q); c.lineTo(x + q, y + q); c.moveTo(x + q, y - q); c.lineTo(x - q, y + q); }
    if (r === 'good') { c.moveTo(x - q, y); c.lineTo(x - q / 3, y + q * 0.8); c.lineTo(x + q, y - q * 0.8); }
    if (r === 'weak') { c.moveTo(x - q, y + 2); c.quadraticCurveTo(x - q / 2, y - q, x, y); c.quadraticCurveTo(x + q / 2, y + q, x + q, y - 2); }
    if (r === 'hard') c.rect(x - q * 0.8, y - q * 0.8, q * 1.6, q * 1.6);
    if (r === 'split') { c.moveTo(x, y - q); c.lineTo(x, y + q); c.moveTo(x - q, y); c.lineTo(x + q, y); }
    c.stroke();
  }
  function sync() {
    const { k, s, h } = cur(), q = M.sets(k, s, h);
    put('#c4R', t('ch4.res.' + q.r)); put('#c4W', t('ch4.why.' + q.why));
    putHTML('#c4Say', t('ch4.say.' + (k === 'hm' ? q.r : q.why), { s, h: fmt(h, 1), w: t('ch4.why.' + q.why) }));
  }
  const S = reg(cv, { draw() {
    const { k, s, h } = cur(), { c, w, h: H } = fit(cv);
    const items = ['good', 'weak', 'hard', 'split', 'no'].filter(r => M.SUGARS.some(a => M.PHS.some(b => M.sets(k, a, b).r === r)));
    const rows = legend(c, 14, w - 10, 14, items.map(r => [COL[r], t('ch4.cv.' + r), 1]));
    const L = 46, R = w - 14, T = 24 + rows * 18, B = H - 44, cw = (R - L) / 6, ch = (B - T) / 4;
    M.SUGARS.forEach((a, i) => M.PHS.forEach((b, j) => {
      const r = M.sets(k, a, b).r, x = L + i * cw, y = T + j * ch;
      c.globalAlpha = 0.86; c.fillStyle = COL[r]; c.fillRect(x + 2, y + 2, cw - 4, ch - 4); c.globalAlpha = 1; mark(c, r, x + cw / 2, y + ch / 2, 7);
      if (a === s && b === h) { c.strokeStyle = C.ink; c.lineWidth = 3; c.strokeRect(x + 1.5, y + 1.5, cw - 3, ch - 3); }
    }));
    c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'center'; M.SUGARS.forEach((a, i) => c.fillText(String(a), L + (i + 0.5) * cw, B + 13));
    c.textAlign = 'right'; M.PHS.forEach((b, j) => c.fillText(fmt(b, 1), L - 6, T + (j + 0.5) * ch)); c.fillText(t('ch4.cv.x'), R, B + 31); c.textAlign = 'left'; c.fillText('pH', 14, B + 13);
  } });
  wire([], ['c4k', 'c4s', 'c4h'], sync, S);
})();

/* ───────── ch5: the thermometer ───────── */
(() => {
  const cv = $('#c5Cv'), cur = () => ({ W: num('c5w'), a: num('c5a') });
  function sync() {
    const { W, a } = cur(), q = M.pot(W), T = M.boil(q.w, a), w0 = M.boilKPa(M.air(a)), rule = w0 + M.RULE;
    put('#c5wo', u('part', W)); put('#c5ao', u('m', fmt(a))); put('#c5T', u('c', fmt(T, 1))); put('#c5R', u('c', fmt(w0, 1))); put('#c5U', u('c', fmt(rule, 1))); put('#c5S', pct(q.w));
    putHTML('#c5Say', t('ch5.say.' + q.kind, { s: fmt(q.w), t: fmt(T, 1), d: fmt(M.rise(q.w, a), 1), i: fmt(M.simpleRise(q.w), 1), l: W }));
  }
  const S = reg(cv, { draw() {
    const { W, a } = cur(), q = M.pot(W), { c, f } = plot(cv, [[C.gold, t('ch5.cv.model')], [GREY, t('ch5.cv.law')], [C.cyan, t('ch5.cv.table'), 1], [C.green, t('ch5.cv.rule')]], 40, 75, 0, 10);
    grid(c, f, [40, 50, 60, 70], [0, 2, 4, 6, 8, 10]); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
    path(c, [[f.L, f.Y(M.RULE)], [f.R, f.Y(M.RULE)]], C.green, 1.8, [6, 4]);
    path(c, range(40, 75, 40, x => [f.X(x), f.Y(M.simpleRise(x))]), GREY, 1.8, [5, 4]); path(c, range(40, 75, 80, x => [f.X(x), f.Y(M.rise(x, a))]), C.gold, 2.8);
    c.fillStyle = C.cyan; M.GERLACH.filter(g => g[0] >= 40 && g[0] <= 75).forEach(([x, y]) => c.fillRect(f.X(x) - 5, f.Y(y - 100) - 5, 10, 10));
    dot(c, f.X(q.w), f.Y(M.rise(q.w, a)), C.ink);
  } });
  wire(['c5w', 'c5a'], [], sync, S);
})();

/* ───────── ch7: melt and set again ───────── */
(() => {
  const cv = $('#c7Cv'), KS = ['mammal', 'fish', 'agar'], COL = { mammal: C.gold, fish: C.violet, agar: C.green };
  let at = 95, state = { mammal: 'liquid', fish: 'liquid', agar: 'liquid' };
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), rows = legend(c, 14, w - 10, 14, [[C.cyan, t('ch7.cv.set'), 1], [C.red, t('ch7.cv.melt'), 1]]), L = 16, R = w - 18, T = 26 + rows * 18, B = h - 44, X = v => L + (R - L) * v / 100, rh = (B - T) / 3;
    c.font = FONT; c.strokeStyle = C.grid; c.lineWidth = 1; for (const v of [0, 20, 40, 60, 80, 100]) { c.beginPath(); c.moveTo(X(v), T); c.lineTo(X(v), B); c.stroke(); c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(String(v), X(v), B + 13); }
    KS.forEach((k, i) => { const g = M.GELS[k], y = T + i * rh; c.fillStyle = COL[k]; c.textAlign = 'left'; c.fillText(t('ch7.read.' + k), L + 4, y + 11); c.fillStyle = C.dimfill; c.fillRect(L, y + 22, R - L, rh - 32); c.globalAlpha = .85; c.fillStyle = C.cyan; c.fillRect(X(g.set[0]), y + 22, X(g.set[1]) - X(g.set[0]), rh - 32); c.fillStyle = C.red; c.fillRect(X(g.melt[0]), y + 22, X(g.melt[1]) - X(g.melt[0]), rh - 32); c.globalAlpha = 1; });
    path(c, [[X(at), T], [X(at), B]], C.ink, 2); c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch7.cv.x'), R, B + 31);
  } });
  function show() {
    put('#c7to', u('c', at)); put('#c7M', t('ch7.st.' + state.mammal)); put('#c7F', t('ch7.st.' + state.fish)); put('#c7G', t('ch7.st.' + state.agar));
    const g = KS.filter(k => state[k] === 'gel'), key = g.length === 3 ? 'all' : KS.every(k => state[k] === 'liquid') ? 'none' : state.agar === 'gel' && state.mammal === 'liquid' ? 'agar' : 'mixed';
    putHTML('#c7Say', t('ch7.say.' + key, { t: at }));
  }
  const go = T => { KS.forEach(k => { state[k] = M.gelMove(k, state[k], at, T); }); at = T; $('#c7t').value = T; show(); S.dirty = true; };
  $('#c7t').addEventListener('input', () => go(num('c7t')));
  for (const [id, T] of [['c7a', 3], ['c7b', 37], ['c7c', 60], ['c7d', 100]]) $('#' + id).addEventListener('click', () => go(T));
  langHooks.push(show); show();
})();

/* ───────── ch8: scissors from a pineapple ───────── */
(() => {
  const cv = $('#c8Cv'), links = M.grid(3), first = M.firstSpan(links), cur = () => M.pineapple(radio('c8g'), num('c8T'), num('c8m'), num('c8h'), links);
  const few = x => (x > 0 && x < 0.5 ? '<1' : x > 99.5 && x < 100 ? '>99' : fmt(x));
  function sync() {
    const r = cur(), T = num('c8T'), m = num('c8m'), h = num('c8h'), f = M.hoursToFall(r.a, first), plant = r.kind === 'plant';
    const fall = plant || f === Infinity ? t('ch8.never') : f > 48 ? t('ch8.long') : u('h', fmt(f, 1));
    put('#c8To', u('c', T)); put('#c8mo', u('min', m)); put('#c8ho', u('h', fmt(h, h % 1 ? 1 : 0)));
    put('#c8A', pct2(few(r.a * 100))); put('#c8P', pct(r.p * 100)); put('#c8F', fall);
    putHTML('#c8Say', t('ch8.say.' + r.kind, { a: few(r.a * 100).replace('<', '&lt;').replace('>', '&gt;'), p: fmt(r.p * 100), h: fmt(h, h % 1 ? 1 : 0), f: fall }));
  }
  const pct2 = s => u('pct', s);
  const S = reg(cv, { draw() { drawNet(cv, cur().net); } });
  wire(['c8T', 'c8m', 'c8h'], ['c8g'], sync, S);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
