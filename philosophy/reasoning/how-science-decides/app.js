/* How science decides: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.ScienceModels;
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


const pct = x => u('pct', fmt(x * 100, 0));

/* percent grid shared by two charts */
function grid(c, f, ticks) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.fillStyle = C.mute; c.textAlign = 'right';
  for (const y of ticks) { c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.fillText(Math.round(y * 100) + '%', f.L - 8, f.Y(y)); }
}
const dot = (c, x, y, col, r = 4) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const path = (c, pts, col, w = 2.4, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]); };
const cls = (sel, k) => { const e = $(sel); if (e) e.className = k; };
const CHANCE = x => (x > 0 && x < 0.0005 ? t('u.tiny') : x < 1 && x > 0.9995 ? t('u.near') : u('pct', fmt(x * 100, x < 0.1 || x > 0.95 ? 1 : 0)));

/* ───────── ch1: how much does it forbid? ───────── */
(() => {
  const read = () => ({ lo: Math.min(num('c1L'), num('c1H')), hi: Math.max(num('c1L'), num('c1H')), n: num('c1N'), excuse: num('c1E') / 100 });
  function sync() {
    const o = read(), R = M.claim(o);
    put('#c1Lo', String(num('c1L'))); put('#c1Ho', String(num('c1H'))); put('#c1No', String(o.n)); put('#c1Eo', pct(o.excuse));
    put('#c1F', u('of', R.forbidden).replace('{n}', '36')); put('#c1P', CHANCE(R.each)); put('#c1C', CHANCE(R.caught));
    const k = !R.forbidden ? 'none' : o.excuse >= 1 ? 'excuse' : R.caught >= 0.8 ? 'bold' : 'weak';
    putHTML('#c1Say', t('ch1.say.' + k, { lo: o.lo, hi: o.hi, f: R.forbidden, n: o.n, c: CHANCE(R.caught) }));
    $$('#lab1 [data-pre]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.pre === `${o.lo},${o.hi}`)));
  }
  const S = reg($('#c1Cv'), { draw() {
    const { c, w, h } = fit($('#c1Cv')), o = read(), s = Math.min((h - 44) / 6, (w - 60) / 6), x0 = (w - 6 * s) / 2 + 10, y0 = 34;
    c.textAlign = 'center'; c.fillStyle = C.mute; c.fillText(t('ch1.cv.x'), x0 + 3 * s, 12);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) {
      const v = i + j + 2, ok = v >= o.lo && v <= o.hi, x = x0 + i * s, y = y0 + j * s;
      c.fillStyle = ok ? '#1f3a44' : '#3a1f22'; c.fillRect(x + 1.5, y + 1.5, s - 3, s - 3);
      if (!ok) { c.strokeStyle = C.red; c.lineWidth = 1; c.strokeRect(x + 2, y + 2, s - 4, s - 4); }
      c.fillStyle = ok ? C.cyan : C.red; c.font = '600 15px -apple-system,system-ui,sans-serif'; c.fillText(String(v), x + s / 2, y + s / 2);
    }
    c.font = FONT;
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c1L', 'c1H', 'c1N', 'c1E'], go); langHooks.push(sync);
  $$('#lab1 [data-pre]').forEach(b => b.addEventListener('click', () => { const [a, z] = b.dataset.pre.split(','); setv('c1L', a); setv('c1H', z); go(); }));
})();

/* ───────── ch3: Mercury's 43 seconds ───────── */
(() => {
  const PLANETS = ['mercury', 'venus', 'earth'];
  const read = () => ({ kind: radio('c3K'), s: num('c3S'), m: num('c3M'), d: num('c3D') * 1e-7 });
  const sec = x => u('sec', fmt(x, 1));
  function sync() {
    const o = read(), R = M.orbit(o);
    $('#c3Planet').hidden = o.kind !== 'planet'; $('#c3Law').hidden = o.kind !== 'law'; $('#c3Go').hidden = o.kind === 'gr';
    put('#c3So', u('au', fmt(o.s, 2))); put('#c3Mo', u('em', fmt(o.m, 4))); put('#c3Do', '2.' + fmt(o.d * 1e8, 0).padStart(8, '0'));
    PLANETS.forEach(k => { put('#c3' + k, sec(R[k].v)); cls('#c3' + k, R[k].fits ? 'n' : 'r'); });
    put('#c3Fit', u('of', R.fits).replace('{n}', '3'));
    putHTML('#c3Say', t('ch3.say.' + (o.kind === 'gr' ? 'gr' : R.mercury.fits ? o.kind + 'fit' : o.kind + 'miss'), { v: sec(R.mercury.v), ve: sec(R.venus.v), ea: sec(R.earth.v), me: u('sec', fmt(M.PL.earth.obs, 1) + ' ± ' + fmt(M.PL.earth.err, 1)) }));
  }
  const S = reg($('#c3Cv'), { draw() {
    const { c, w, h } = fit($('#c3Cv')), R = M.orbit(read()), f = frame(w, h, [48, 10, 30, 10], 0, 3, 0, 60), g = (f.R - f.L) / 3, bw = Math.min(46, g * 0.34);
    axes(c, f, '', ''); c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch3.cv.y'), f.L, 11);
    const lg = [[C.cyan, t('ch3.cv.obs')], [C.gold, t('ch3.cv.pred')]]; let x = f.L; lg.forEach(([col, s]) => { c.fillStyle = col; c.fillRect(x, 24, 11, 11); c.fillStyle = C.mute; c.fillText(s, x + 16, 30); x += c.measureText(s).width + 32; });
    PLANETS.forEach((k, i) => {
      const mid = f.L + g * (i + 0.5), ob = M.obs(M.PL[k]), er = M.PL[k].err, v = R[k].v, top = Math.min(v, 58);
      c.textAlign = 'center'; c.fillStyle = C.cyan; c.fillRect(mid - bw - 3, f.Y(ob), bw, f.B - f.Y(ob)); c.fillText(fmt(ob, 1), mid - bw / 2 - 3, f.Y(ob + er) - 9);
      for (const [col, lw] of [[C.bg, 5], [C.ink, 2]]) path(c, [[mid - bw / 2 - 3, f.Y(ob - er)], [mid - bw / 2 - 3, f.Y(ob + er)]], col, lw);
      c.fillStyle = C.gold; c.fillRect(mid + 3, f.Y(top), bw, f.B - f.Y(top)); c.fillText(fmt(v, 1) + (v > 58 ? '↑' : ''), mid + bw / 2 + 3, f.Y(top) - 9);
      c.fillStyle = C.ink; c.fillText(t('ch3.pl.' + k), mid, f.B + 15);
    });
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c3S', 'c3M', 'c3D'], go); onRadio('c3K', go);
  $('#c3Go').addEventListener('click', () => { const o = read(); if (o.kind === 'law') setv('c3D', 1.6); else setv('c3M', Math.round(M.massFor(o.s) / 0.0005) * 0.0005); go(); }); langHooks.push(sync);
})();

/* ───────── ch4: a risky prediction ───────── */
(() => {
  const read = () => ({ x: num('c4X'), sd: num('c4E'), W: num('c4W') });
  const odds = r => (r > 1e6 ? t('u.oddsbig') : r >= 1 ? u('odds', fmt(r, r < 10 ? 1 : 0)) : r < 1e-6 ? t('u.oddslow') : t('u.against', { v: fmt(1 / r, r > 0.1 ? 1 : 0) }));
  function sync() {
    const o = read(), R = M.light(o);
    put('#c4Xo', u('as', fmt(o.x, 2))); put('#c4Eo', u('as', fmt(o.sd, 2))); put('#c4Wo', u('as', fmt(o.W, 0)));
    put('#c4V', odds(R.overVague)); put('#c4H', odds(R.overHalf)); put('#c4S', CHANCE(R.share.full));
    const s = R.share, k = s.full >= s.half && s.full >= s.vague ? 'full' : s.half >= s.vague ? 'half' : 'vague';
    putHTML('#c4Say', t('ch4.say.' + k, { v: odds(R.overVague), h: odds(R.overHalf), p: CHANCE(s[k]) }));
    $$('#lab4 [data-pre]').forEach(b => { const p = M.PLATES[b.dataset.pre]; b.setAttribute('aria-pressed', String(Math.abs(p.x - o.x) < 1e-9 && Math.abs(p.sd - o.sd) < 1e-9)); });
  }
  const S = reg($('#c4Cv'), { draw() {
    const { c, w, h } = fit($('#c4Cv')), o = read(), top = M.gauss(0, 0, o.sd) * 1.12, f = frame(w, h, [w < 420 ? 72 : 52, 14, 42, 14], 0, 3.2, 0, top), P = g => [...Array(161).keys()].map(i => { const x = i * 0.02; return [f.X(x), f.Y(g(x))]; });
    axes(c, f, '', ''); c.textAlign = 'center'; [0, 1, 2, 3].forEach(v => c.fillText(String(v), f.X(v), f.B + 12)); c.textAlign = 'right'; c.fillText(t('ch4.cv.x'), f.R, f.B + 30);
    path(c, P(x => (M.Phi(x / o.sd) - M.Phi((x - o.W) / o.sd)) / o.W), C.violet, 2.4, [6, 4]); path(c, P(x => M.gauss(x, M.HALF, o.sd)), C.cyan); path(c, P(x => M.gauss(x, M.EINSTEIN, o.sd)), C.gold);
    path(c, [[f.X(o.x), f.T], [f.X(o.x), f.B]], C.red, 2);
    legend(c, { L: f.L - 8, R: f.R, T: 0 }, [[C.gold, t('ch4.cv.full')], [C.cyan, t('ch4.cv.half')], [C.violet, t('ch4.cv.vague')], [C.red, t('ch4.cv.meas')]]);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c4X', 'c4E', 'c4W'], go); langHooks.push(sync);
  $$('#lab4 [data-pre]').forEach(b => b.addEventListener('click', () => { const p = M.PLATES[b.dataset.pre]; setv('c4X', p.x); setv('c4E', p.sd); go(); }));
})();

/* ───────── ch5: fit the past, meet the future ───────── */
(() => {
  const rule = () => radio('c5R'), shown = () => $('#c5Show').checked, LATE = ['ceres', 'uranus', 'neptune'];
  const times = x => u('times', fmt(x + 1, 2));
  function sync() {
    const R = M.planets({ rule: rule() }), on = shown();
    put('#c5K', String(R.knobs)); put('#c5P', times(R.past));
    LATE.forEach(k => { put('#c5' + k, on ? times(R[k].off) : t('ch5.hide')); cls('#c5' + k, !on ? '' : R[k].off < 0.1 ? 'n' : 'r'); });
    putHTML('#c5Say', t('ch5.say.' + (!on ? 'wait' : rule() === 'bode' ? 'bode' : rule() === '5' ? 'five' : 'poly'), { k: R.knobs, p: times(R.past), u: times(R.uranus.off), n: times(R.neptune.off) }));
  }
  const S = reg($('#c5Cv'), { draw() {
    const { c, w, h } = fit($('#c5Cv')), R = M.planets({ rule: rule() }), L = Math.log10, f = frame(w, h, [w < 420 ? 62 : 44, 14, 40, 44], 0.6, 9.4, L(0.25), L(90)), cl = v => M.clamp(L(v), f.y0, f.y1);
    c.strokeStyle = C.grid; [1, 10].concat(0.3, 3, 30).forEach(v => { c.beginPath(); c.moveTo(f.L, f.Y(L(v))); c.lineTo(f.R, f.Y(L(v))); c.stroke(); c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(String(v), f.L - 7, f.Y(L(v))); });
    axes(c, f, t('ch5.cv.x'), ''); c.textAlign = 'center'; for (let k = 1; k <= 9; k++) c.fillText(String(k), f.X(k), f.B + 11);
    c.textAlign = 'left'; c.fillText(t('ch5.cv.y'), 6, 10); legend(c, { L: 0, R: f.R, T: 16 }, [[C.gold, t('ch5.cv.curve')], [C.cyan, t('ch5.cv.known')]].concat(shown() ? [[C.red, t('ch5.cv.later')]] : []));
    c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T); c.clip();
    if (rule() === 'bode') { const p = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => [f.X(k), f.Y(cl(R.f(k)))]); path(c, p, C.gold, 1.4, [3, 4]); p.forEach(q => { c.strokeStyle = C.gold; c.lineWidth = 2; c.strokeRect(q[0] - 6, q[1] - 6, 12, 12); }); }
    else path(c, [...Array(177).keys()].map(i => 0.6 + i * 0.05).map(k => [f.X(k), f.Y(M.clamp(L(R.f(k)), f.y0 - 1, f.y1 + 1))]), C.gold);
    c.restore();
    M.KNOWN.forEach(([k, a]) => dot(c, f.X(k), f.Y(L(a)), C.cyan, 4.5)); if (shown()) LATE.forEach(n => { const [k, a] = M.LATER[n]; dot(c, f.X(k), f.Y(L(a)), C.red, 5); });
  } });
  const go = () => { sync(); S.dirty = true; };
  onRadio('c5R', go); $('#c5Show').addEventListener('change', go); langHooks.push(sync);
})();

/* ───────── ch8: a community of scientists ───────── */
(() => {
  const read = () => ({ n: num('c8N'), eps: M.EDGES[num('c8E')] }), still = matchMedia('(prefers-reduced-motion: reduce)');
  let W = null, seed = 0, busy = false;
  function sync() {
    const o = read(), a = M.network('ring', o.n, o.eps), b = M.network('all', o.n, o.eps);
    put('#c8No', String(o.n)); put('#c8Eo', u('pct', fmt(50 + o.eps * 100, 1)));
    put('#c8Rr', u('pct', fmt(a.right * 100, 1))); put('#c8Ra', u('pct', fmt(b.right * 100, 1))); put('#c8Tr', u('rounds', fmt(a.rounds, 0))); put('#c8Ta', u('rounds', fmt(b.rounds, 0)));
    const gap = (a.right - b.right) * 100;
    putHTML('#c8Say', t('ch8.say.' + (o.n === 3 ? 'same' : gap < 1 ? 'easy' : 'hard'), { gap: fmt(gap, 1), n: o.n }));
    status();
  }
  function status() {
    const n = W ? W.S.L.length : 0, k = W ? W.S.L.filter(x => x > 0).length : 0;
    putHTML('#c8One', t('ch8.one.' + (!W ? 'idle' : W.S.done || 'run'), { r: W ? fmt(W.S.round, 0) : 0, k, n }));
  }
  const A = reg($('#c8Cv'), { draw() {
    const { c, w, h } = fit($('#c8Cv')), o = read(), f = frame(w, h, [w < 420 ? 62 : 44, 18, 40, 46], 3, 11, 0.6, 1);
    grid(c, f, [0.6, 0.7, 0.8, 0.9, 1]); axes(c, f, t('ch8.cv.x'), ''); c.textAlign = 'center'; M.SIZES.forEach(n => c.fillText(String(n), f.X(n), f.B + 11));
    c.textAlign = 'left'; c.fillText(t('ch8.cv.y'), 6, 10); legend(c, { L: 0, R: f.R, T: 16 }, [[C.cyan, t('ch8.net.ring')], [C.gold, t('ch8.net.all')]]);
    for (const [net, col] of [['ring', C.cyan], ['all', C.gold]]) { path(c, M.SIZES.map(n => [f.X(n), f.Y(M.network(net, n, o.eps).right)]), col); dot(c, f.X(o.n), f.Y(M.network(net, o.n, o.eps).right), col, 5.5); }
  } });
  const bel = x => 1 / (1 + Math.exp(-x));
  const B = reg($('#c8Run'), { draw() {
    const { c, w, h } = fit($('#c8Run')), side = w > 520, D = side ? { x: 0, y: 0, w: h, h } : { x: 0, y: 0, w, h: h * 0.48 }, o = read(), n = W ? W.S.L.length : o.n, net = W ? W.net : radio('c8K');
    const cx = D.x + D.w / 2, cy = D.y + D.h / 2, r = Math.min(D.w, D.h) / 2 - 20, at = i => [cx + r * Math.sin(2 * Math.PI * i / n), cy - r * Math.cos(2 * Math.PI * i / n)];
    c.strokeStyle = C.line; c.lineWidth = 1; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (net === 'all' || j === i + 1 || (i === 0 && j === n - 1)) { c.beginPath(); c.moveTo(...at(i)); c.lineTo(...at(j)); c.stroke(); }
    for (let i = 0; i < n; i++) dot(c, ...at(i), W ? (W.S.L[i] > 0 ? C.green : C.red) : C.dimfill, 9);
    const f = side ? frame(w - h, h, [30, 14, 34, 46], 0, 1, 0, 1) : frame(w, h, [h * 0.48 + 26, 14, 32, 46], 0, 1, 0, 1), ox = side ? h : 0;
    c.save(); c.translate(ox, 0); grid(c, f, [0, 0.5, 1]); axes(c, f, t('ch8.cv.round'), ''); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch8.cv.bel'), 6, f.T - 13);
    if (W) { const H = W.hist, m = Math.max(1, H[H.length - 1][0]); for (let i = 0; i < n; i++) path(c, H.map(([q, L]) => [f.L + (f.R - f.L) * q / m, f.Y(bel(L[i]))]), W.S.L[i] > 0 ? C.green : C.red, 1.4); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText('0', f.L, f.B + 11); }
    c.restore();
  } });
  function rec() { const H = W.hist; H.push([W.S.round, W.S.L.slice()]); if (H.length > 400) W.hist = H.filter((_, i) => i % 2 === 0 || i === H.length - 1); }
  function tick() {
    if (!W || W.S.done) { busy = false; status(); return; }
    for (let k = 0; k < W.per && !W.S.done; k++) W.S.step();
    rec(); B.dirty = true; requestAnimationFrame(tick);
  }
  function play() {
    const o = { ...read(), net: radio('c8K') };
    W = { S: M.community(o, M.rng(++seed)), net: o.net, hist: [], per: Math.max(1, Math.round(M.network(o.net, o.n, o.eps).rounds / 180)) }; rec();
    if (still.matches) { while (!W.S.done) { W.S.step(); if (W.S.round % W.per === 0) rec(); } rec(); status(); B.dirty = true; return; }
    status(); B.dirty = true; if (!busy) { busy = true; requestAnimationFrame(tick); }
  }
  const go = () => { W = null; sync(); A.dirty = B.dirty = true; };
  onIn(['c8N', 'c8E'], go); onRadio('c8K', go); $('#c8Go').addEventListener('click', play); langHooks.push(sync);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
