/* What tests measure: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.TestModels;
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

const pct = (x, d = 0) => u('pct', fmt(x * 100, d));
const on = (id, fn) => $('#' + id).addEventListener('click', fn);
const grid = (c, x1, y1, x2, y2, col = C.grid, w = 1, dash = []) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.setLineDash([]); };
const poly = (c, pts, col, w = 2.5, dash = []) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash); c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); c.setLineDash([]); };
const disc = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };

/* ───────── ch1: raw score, rank, standard score ───────── */
(() => {
  const cv = $('#c1Cv'); if (!cv) return;
  const D = ['easy', 'easyish', 'mid', 'hardish', 'hard'], GROUP = { now: 0, old: M.oldGroup(30), strong: 1 }, memo = {};
  const calc = (hard, g) => memo[hard + g] || (memo[hard + g] = M.norm({ hard, group: GROUP[g] }));
  const read = () => ({ hard: num('c1H'), k: num('c1K'), g: radio('c1g') });
  function sync() {
    const { hard, k, g } = read(), Q = calc(hard, g), base = calc(hard, 'now');
    put('#c1Ho', t('ch1.d.' + D[hard + 2])); put('#c1Ko', k + ' / ' + M.NORM.items);
    put('#c1R', pct(Q.rank[k], Q.rank[k] > 0.99 || Q.rank[k] < 0.01 ? 1 : 0)); put('#c1S', fmt(Q.scale[k])); put('#c1M', fmt(Q.mean, 1)); put('#c1T', fmt(Q.scale[M.NORM.items]));
    putHTML('#c1Say', t('ch1.say.' + g, { raw: k, rank: fmt(Q.rank[k] * 100, Q.rank[k] > 0.99 || Q.rank[k] < 0.01 ? 1 : 0), score: fmt(Q.scale[k]), base: fmt(base.scale[k]), shape: t('ch1.shape.' + (Q.skew < -0.3 ? 'left' : Q.skew > 0.3 ? 'right' : 'sym')) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { hard, k, g } = read(), Q = calc(hard, g), half = h / 2, mx = Math.max(...Q.d);
    const a = frame(w, half, [30, 14, 24, 14], -0.5, M.NORM.items + 0.5, 0, mx * 1.05), b = frame(w, h, [half + 30, 14, 24, 14], 45, 155, 0, M.pdf(0) / 15 * 1.15), st = M.steps(Q.d);
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch1.cv.raw'), a.L, 14); c.fillText(t('ch1.cv.scale'), b.L, half + 14);
    Q.d.forEach((v, i) => { c.fillStyle = i === k ? C.gold : 'rgba(99,199,230,.6)'; const x0 = a.X(i - 0.5), x1 = a.X(i + 0.5), y = Math.min(a.Y(v), i === k ? a.B - 3 : a.B); c.fillRect(x0 + 0.4, y, x1 - x0 - 0.8, a.B - y); });
    st.forEach((s, i) => { if (!s.h) return; c.fillStyle = i === k ? C.gold : 'rgba(122,214,160,.6)'; const x0 = b.X(s.a), x1 = b.X(s.b), g2 = x1 - x0 > 3 ? 0.4 : 0; c.fillRect(x0 + g2, b.Y(s.h), Math.max(0.6, x1 - x0 - 2 * g2), b.B - b.Y(s.h)); });
    grid(c, a.L, a.B, a.R, a.B, C.line); grid(c, b.L, b.B, b.R, b.B, C.line);
    const px = b.X(M.clamp(Q.scale[k], 45, 155)); grid(c, px, b.T, px, b.B, C.gold, 2);
    c.fillStyle = C.mute; c.textAlign = 'center'; for (const x of [0, 15, 30, 45, 60]) c.fillText(String(x), a.X(x), a.B + 13); for (const x of [55, 70, 85, 100, 115, 130, 145]) c.fillText(String(x), b.X(x), b.B + 13);
  } });
  const redo = () => { sync(); S.dirty = true; };
  onIn(['c1H', 'c1K'], redo); onRadio('c1g', redo); langHooks.push(sync); sync();
})();

/* ───────── ch2: the band behind one score ───────── */
(() => {
  const cv = $('#c2Cv'); if (!cv) return;
  const CUT = 115, read = () => ({ x: num('c2X'), r: num('c2R'), cut: CUT });
  function sync() {
    const P = read(), Q = M.band(P), d = Math.abs(P.x - CUT);
    put('#c2Xo', u('pts', fmt(P.x))); put('#c2Ro', fmt(P.r, 2));
    put('#c2S', u('pts', fmt(Q.sem, 1))); put('#c2B', t('u.to', { a: fmt(Q.lo), b: fmt(Q.hi) })); put('#c2G', fmt(Q.best)); put('#c2T', pct(Q.ten)); put('#c2O', pct(Q.over));
    putHTML('#c2Say', t('ch2.say.' + (d <= 2 && Q.over > 0.1 && Q.over < 0.9 ? 'edge' : P.r >= 0.93 ? 'tight' : 'wide'), { x: fmt(P.x), lo: fmt(Q.lo), hi: fmt(Q.hi), ten: fmt(Q.ten * 100), r: fmt(P.r, 2), over: fmt(Q.over * 100) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), Q = M.band(P), f = frame(w, h, [84, 14, 26, 14], 50, 160, 0, 1.08);
    const items = [[C.gold, 'ch2.cv.true', []], [C.cyan, 'ch2.cv.again', [6, 4]], [C.green, 'ch2.cv.band', []], [C.red, 'ch2.cv.cut', []]];
    c.textAlign = 'left'; items.forEach(([col, k, dash], i) => { const y = 14 + i * 17; grid(c, f.L, y, f.L + 16, y, col, 3, dash); c.fillStyle = C.mute; c.fillText(t(k), f.L + 22, y); });
    const bell = (m, s, col, dash) => poly(c, Array.from({ length: 221 }, (_, i) => { const x = 50 + i / 2; return [f.X(x), f.Y(Math.exp(-(((x - m) / s) ** 2) / 2))]; }), col, 2.5, dash);
    c.fillStyle = 'rgba(122,214,160,.16)'; c.fillRect(f.X(Q.lo), f.T, f.X(Q.hi) - f.X(Q.lo), f.B - f.T); grid(c, f.X(Q.lo), f.B - 4, f.X(Q.hi), f.B - 4, C.green, 5);
    bell(Q.best, Q.rs, C.cyan, [6, 4]); bell(Q.best, Q.ts, C.gold);
    grid(c, f.X(CUT), f.T, f.X(CUT), f.B, C.red, 2); grid(c, f.L, f.B, f.R, f.B, C.line); disc(c, f.X(P.x), f.B - 4, 6, C.ink);
    c.fillStyle = C.mute; c.textAlign = 'center'; for (const x of [55, 70, 85, 100, 115, 130, 145]) c.fillText(String(x), f.X(x), f.B + 14);
  } });
  const redo = () => { sync(); S.dirty = true; };
  onIn(['c2X', 'c2R'], redo); langHooks.push(sync); sync();
})();

/* ───────── ch4: one factor, or many small skills ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return;
  const SEED = 7; let seed = SEED, spear = false, now = null;
  function calc() { const K = spear ? null : M.skills({ reach: num('c4N') / 100, mix: num('c4M') / 100, seed }), R = spear ? M.PUB.spearman.R : K.R, off = R.flatMap((r, i) => r.filter((_, j) => j !== i)); now = { R, F: M.one(R), lo: Math.min(...off), hi: Math.max(...off) }; }
  function sync() {
    const { F, lo, hi } = now, mix = num('c4M');
    put('#c4No', u('pct', num('c4N'))); put('#c4Mo', u('pct', mix));
    put('#c4S', pct(F.share)); put('#c4W', fmt(F.miss, 2)); put('#c4R', t('u.to', { a: fmt(lo, 2), b: fmt(hi, 2) }));
    putHTML('#c4Say', t('ch4.say.' + (spear ? 'spear' : mix < 5 ? 'split' : F.miss > 0.06 ? 'part' : 'fit'), { share: fmt(F.share * 100), miss: fmt(F.miss, 2) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), { R, F } = now, top = 58, sz = Math.min((w - 40) / 6, (h - top - 8) / 6, 62), x0 = (w - 6 * sz) / 2 + 10, name = i => (spear ? t('dg.spear.c' + (i + 1)) : 'ABCDEF'[i]);
    c.textAlign = 'left'; [[C.cyan, 'ch4.cv.low'], [C.gold, 'ch4.cv.up']].forEach(([col, k], i) => { c.fillStyle = col; c.fillRect(12, 8 + i * 17, 10, 10); c.fillStyle = C.mute; c.fillText(t(k), 28, 13 + i * 17); });
    for (let i = 0; i < 6; i++) {
      c.fillStyle = C.ink; c.textAlign = 'center'; c.fillText(name(i), x0 + (i + 0.5) * sz, top - 9); c.textAlign = 'right'; c.fillText(name(i), x0 - 7, top + (i + 0.5) * sz);
      for (let j = 0; j < 6; j++) { const x = x0 + j * sz, y = top + i * sz, low = i > j, v = low ? R[i][j] : F.a[i] * F.a[j]; if (i === j) { c.fillStyle = '#1a1f2b'; c.fillRect(x + 1, y + 1, sz - 2, sz - 2); continue; }
        c.fillStyle = (low ? 'rgba(99,199,230,' : 'rgba(233,185,73,') + (0.04 + 0.62 * M.clamp(v, 0, 1)).toFixed(3) + ')'; c.fillRect(x + 1, y + 1, sz - 2, sz - 2); c.fillStyle = C.ink; c.textAlign = 'center'; c.fillText(fmt(v, 2), x + sz / 2, y + sz / 2); }
    }
  } });
  const redo = () => { calc(); sync(); S.dirty = true; };
  onIn(['c4N', 'c4M'], () => { spear = false; redo(); });
  on('c4Deal', () => { spear = false; seed++; redo(); }); on('c4Spear', () => { spear = true; redo(); });
  on('c4Base', () => { spear = false; seed = SEED; setv('c4N', 50); setv('c4M', 100); redo(); });
  langHooks.push(sync); calc(); sync();
})();

/* ───────── ch7: one score, one outcome ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return;
  const PPL = M.crowd(420, 20261224), read = () => ({ r: num('c7R'), q: num('c7Q') / 100 });
  function sync() {
    const P = read(), Q = M.pred(P), v = { q: fmt(P.q * 100), lo: fmt(Q.lo * 100), hi: fmt(Q.hi * 100), pair: fmt(Q.pair * 100), wrong: fmt(100 - Math.round(Q.pair * 100)) };
    put('#c7Ro', fmt(P.r, 2)); put('#c7Qo', u('rank', v.q));
    put('#c7M', u('rank', fmt(Q.mid * 100))); put('#c7G', t('u.range', { a: v.lo, b: v.hi })); put('#c7P', u('times', v.pair)); put('#c7T', pct(Q.top));
    putHTML('#c7Say', t('ch7.say.' + (P.r < 0.03 ? 'zero' : P.r < 0.4 ? 'weak' : P.r < 0.7 ? 'mid' : 'strong'), v));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), Q = M.pred(P), f = frame(w, h, [28, 16, 44, 40], 0, 100, 0, 100);
    for (const v of [0, 25, 50, 75, 100]) { grid(c, f.L, f.Y(v), f.R, f.Y(v)); grid(c, f.X(v), f.T, f.X(v), f.B); c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(String(v), f.L - 7, f.Y(v)); c.textAlign = 'center'; c.fillText(String(v), f.X(v), f.B + 14); }
    const s = Math.sqrt(1 - P.r * P.r); PPL.forEach(p => disc(c, f.X(100 * M.Phi(p.a)), f.Y(100 * M.Phi(P.r * p.a + s * p.b)), 2.3, 'rgba(99,199,230,.5)'));
    const x = f.X(P.q * 100); grid(c, x, f.Y(Q.lo * 100), x, f.Y(Q.hi * 100), 'rgba(233,185,73,.8)', 9); disc(c, x, f.Y(Q.mid * 100), 6, C.ink);
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch7.cv.y'), 8, 13); c.textAlign = 'right'; c.fillText(t('ch7.cv.x'), f.R, f.B + 32);
  } });
  const redo = () => { sync(); S.dirty = true; }, go = r => { setv('c7R', r); redo(); };
  onIn(['c7R', 'c7Q'], redo); on('c7Inc', () => go(0.2)); on('c7Job', () => go(0.22)); on('c7Grade', () => go(0.54)); on('c7Re', () => go(0.82));
  langHooks.push(sync); sync();
})();

/* ───────── ch9: cutting a scale into two letters ───────── */
(() => {
  const cv = $('#c9Cv'); if (!cv) return;
  const read = () => ({ r: num('c9R'), two: radio('c9w') === 'two', blur: radio('c9w') === 'blur' });
  function sync() {
    const P = read(), Q = M.types(P);
    put('#c9Ro', fmt(P.r, 2)); put('#c9S', pct(Q.same)); put('#c9F', pct(Q.four)); put('#c9N', pct(Q.near)); put('#c9P', pct(Q.nearFlip));
    putHTML('#c9Say', t('ch9.say.' + (P.two ? 'two' : P.blur ? 'blur' : P.r >= 0.95 ? 'high' : P.r < 0.7 ? 'low' : 'one'), { r: fmt(P.r, 2), four: fmt(Q.four * 100) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), Q = M.types(read()), xs = Array.from({ length: 241 }, (_, i) => -3 + i / 40), mx = Math.max(...xs.map(Q.dens)), f = frame(w, h, [48, 14, 34, 14], -3, 3, 0, mx * 1.05);
    c.fillStyle = 'rgba(240,122,109,.75)'; c.beginPath(); c.moveTo(f.L, f.B); xs.forEach(x => c.lineTo(f.X(x), f.Y(Q.dens(x) * Q.flipAt(x)))); c.lineTo(f.R, f.B); c.fill();
    poly(c, xs.map(x => [f.X(x), f.Y(Q.dens(x))]), C.gold); grid(c, f.L, f.B, f.R, f.B, C.line); grid(c, f.X(0), f.T - 4, f.X(0), f.B, C.ink, 1.5, [5, 4]);
    c.fillStyle = 'rgba(240,122,109,.75)'; c.fillRect(f.L, 8, 11, 11); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch9.cv.flip'), f.L + 17, 14);
    c.fillStyle = C.cyan; c.fillText(t('ch9.cv.a'), f.L, 36); c.textAlign = 'right'; c.fillText(t('ch9.cv.b'), f.R, 36); c.fillStyle = C.mute; c.fillText(t('ch9.cv.x'), f.R, f.B + 18);
  } });
  const redo = () => { sync(); S.dirty = true; };
  onIn(['c9R'], redo); onRadio('c9w', redo); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
