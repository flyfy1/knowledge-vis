/* How children come to read minds: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows childhood/learning/how-children-learn-to-talk/app.js. */
(() => {
'use strict';
const M = window.MindModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254' };
const FONT = '12px -apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif';
const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
const pct = (x, d) => t('u.pct', { v: fmt(x * 100, d == null ? 0 : d) });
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
let lastT = 0;
function loop(now) {
  const dt = lastT ? Math.min(0.1, (now - lastT) / 1000) : 0; lastT = now;
  for (const s of sims) { if (s.vis && s.step) s.step(dt); if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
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
function line(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
function dot(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }

const text = (c, s, x, y, col, align) => { c.font = FONT; c.fillStyle = col; c.textAlign = align || 'left'; c.fillText(s, x, y); };
const ell = (c, x, y, rx, ry, col, w) => { c.strokeStyle = col; c.lineWidth = w || 2.5; c.beginPath(); c.ellipse(x, y, Math.max(0.5, rx), Math.max(0.5, ry), 0, 0, 7); c.stroke(); };

const hold = fn => { langHooks.push(fn); fn(); };

/* ───────── ch1: who thinks what ───────── */
{
  const cv = $('#c1Cv'); let s = M.classic();
  const pl = k => t('ch1.pl.' + k), nm = k => t('ch1.name.' + k), hid = () => $('#c1Hide').checked;
  const basket = (c, x, y, z) => { c.fillStyle = '#171c27'; c.strokeStyle = C.violet; c.lineWidth = 2.2; c.beginPath(); c.moveTo(x - z, y - z * 0.7); c.lineTo(x + z, y - z * 0.7); c.lineTo(x + z * 0.72, y + z * 0.6); c.lineTo(x - z * 0.72, y + z * 0.6); c.closePath(); c.fill(); c.stroke(); line(c, [[x - z * 0.88, y - z * 0.2], [x + z * 0.88, y - z * 0.2]], C.violet, 2); };
  const box = (c, x, y, z) => { c.fillStyle = '#171c27'; c.fillRect(x - z, y - z * 0.7, z * 2, z * 1.3); c.strokeStyle = C.green; c.lineWidth = 2.2; c.strokeRect(x - z, y - z * 0.7, z * 2, z * 1.3); line(c, [[x - z, y - z * 0.25], [x + z, y - z * 0.25]], C.green, 2); };
  const put2 = (c, k, x, y, z) => (k ? box : basket)(c, x, y, z);
  const man = (c, x, y, r, col) => { ell(c, x, y, r, r, col, 2.5); dot(c, x - r * 0.35, y, 1.6, col); dot(c, x + r * 0.35, y, 1.6, col); c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y + r); c.lineTo(x - r, y + r * 2.8); c.lineTo(x + r, y + r * 2.8); c.closePath(); c.stroke(); line(c, [[x - r * 0.4, y + r * 2.8], [x - r * 0.4, y + r * 3.5]], col, 2.5); line(c, [[x + r * 0.4, y + r * 2.8], [x + r * 0.4, y + r * 3.5]], col, 2.5); };
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), r = 14, py = h * 0.5, floor = py + r * 3.5, xs = [Math.max(46, w * 0.13), w - Math.max(46, w * 0.13)], z = Math.min(26, w * 0.065), gx = Math.min(80, w * 0.13), by = floor - z * 0.6;
      line(c, [[10, floor + 1], [w - 10, floor + 1]], C.line, 2);
      [[0, w / 2 - gx], [1, w / 2 + gx]].forEach(([k, x]) => { put2(c, k, x, by, z); text(c, t(k ? 'ch1.cv.box' : 'ch1.cv.basket'), x, floor + 18, k ? C.green : C.violet, 'center'); if (s.ball === k) dot(c, x, by - z * 0.7 - 8, 7, C.red); });
      [['mimi', 0, s.m, C.gold], ['bo', 1, s.b, C.cyan]].forEach(([who, i, think, col]) => {
        const x = xs[i], st = s[who], gone = st !== 'in';
        c.globalAlpha = st === 'out' ? 0.3 : 1;
        if (st === 'window') { c.fillStyle = '#1a1f2b'; c.fillRect(x - 30, py - 26, 60, floor - py + 26); c.strokeStyle = C.mute; c.lineWidth = 2; c.strokeRect(x - 30, py - 26, 60, floor - py + 26); }
        man(c, x, py, r, col); c.globalAlpha = 1;
        text(c, t('ch1.cv.' + who), x, floor + 18, col, 'center'); if (gone) text(c, t(st === 'window' ? 'ch1.cv.window' : 'ch1.cv.gone'), x, floor + 36, C.mute, 'center');
        const bw = 76, bh = 48, bx = Math.min(w - bw - 6, Math.max(6, x - bw / 2 + (i ? -10 : 10))), byy = Math.max(8, py - r - bh - 26); // thought bubble
        c.fillStyle = '#1f2533'; c.strokeStyle = col; c.lineWidth = 1.5; c.beginPath(); if (c.roundRect) c.roundRect(bx, byy, bw, bh, 14); else c.rect(bx, byy, bw, bh); c.fill(); c.stroke();
        dot(c, x, py - r - 7, 2.5, col); dot(c, x, byy + bh + 7, 3.5, col);
        if (hid()) { c.font = '600 20px ' + FONT.slice(5); c.fillStyle = col; c.textAlign = 'center'; c.fillText('?', bx + bw / 2, byy + bh / 2); c.font = FONT; } else { put2(c, think, bx + bw / 2, byy + 31, 14); dot(c, bx + bw / 2, byy + 14, 5, C.red); }
      });
    },
  });
  function update() {
    const h = hid(), q = '?', say = [];
    put('#c1M', h ? q : pl(s.m)); put('#c1B', h ? q : pl(s.b)); put('#c1Bm', h ? q : pl(s.bm)); put('#c1Mb', h ? q : pl(s.mb)); put('#c1C', h ? q : pl(s.ball));
    if (h) say.push(t('ch1.say.hide')); else {
      const mw = s.m !== s.ball, bw = s.b !== s.ball;
      if (mw && bw) say.push(t('ch1.say.both', { x: pl(s.m) })); else if (mw || bw) say.push(t('ch1.say.one', { who: nm(mw ? 'm' : 'b'), x: pl(1 - s.ball), l: pl(s.ball) }));
      if (s.bm !== s.m) say.push(t('ch1.say.two', { who: nm('b'), other: nm('m'), x: pl(s.bm), y: pl(s.m) }));
      if (s.mb !== s.b) say.push(t('ch1.say.two', { who: nm('m'), other: nm('b'), x: pl(s.mb), y: pl(s.b) }));
      if (!say.length) say.push(t('ch1.say.none', { l: pl(s.ball) }));
    }
    putHTML('#c1Say', say.join(' ')); $$('input[name="c1m"]').forEach(e => { e.checked = e.value === s.mimi; }); $$('input[name="c1b"]').forEach(e => { e.checked = e.value === s.bo; });
    sim.dirty = true;
  }
  onRadio('c1m', () => { s = M.place(s, 'mimi', radio('c1m')); update(); }); onRadio('c1b', () => { s = M.place(s, 'bo', radio('c1b')); update(); });
  $('#c1Move').addEventListener('click', () => { s = M.move(s); update(); }); $('#c1Classic').addEventListener('click', () => { s = M.classic(); update(); }); $('#c1Zero').addEventListener('click', () => { s = M.scene(); update(); });
  $('#c1Hide').addEventListener('change', update); hold(update);
}

/* ───────── ch2: the age line ───────── */
{
  const cv = $('#c2Cv'), P = () => ({ m: num('c2A'), x: radio('c2x'), all: $('#c2All').checked });
  const sim = reg(cv, {
    draw() {
      const p = P(), { c, w, h } = fit(cv), wide = w >= 560, cw = wide ? w * 0.62 : w, ch = wide ? h : h * 0.62, f = frame(cw, ch, [26, 14, 38, 42], 30, 72, 0, 1), at = M.right(p.m, p.x, p.all);
      [0, 0.25, 0.5, 0.75, 1].forEach(v => { line(c, [[f.L, f.Y(v)], [f.R, f.Y(v)]], v === 0.5 ? C.red : C.grid, v === 0.5 ? 1.5 : 1, v === 0.5 ? [5, 4] : []); text(c, pct(v), f.L - 6, f.Y(v), C.mute, 'right'); });
      [30, 36, 42, 48, 54, 60, 66, 72].forEach(m => text(c, String(m), f.X(m), f.B + 12, C.mute, 'center'));
      text(c, t('ch2.cv.y'), f.L, 11, C.mute); text(c, t('ch2.cv.x'), f.R, f.B + 28, C.mute, 'right'); text(c, t('ch2.cv.coin'), f.R - 2, f.Y(0.5) + 11, C.red, 'right');
      const curve = (x, all) => Array.from({ length: 85 }, (_, i) => { const m = 30 + i / 2; return [f.X(m), f.Y(M.right(m, x, all))]; });
      line(c, curve('plain', false), C.mute, 1.5, [4, 4]); line(c, curve(p.x, p.all), C.gold, 3);
      line(c, [[f.X(p.m), f.B], [f.X(p.m), f.B - 9]], C.cyan, 3); dot(c, f.X(p.m), f.Y(at), 6, C.cyan);
      const n = Math.round(at * 100), x0 = wide ? cw + 14 : 14, y0 = wide ? 30 : ch + 8, W = w - x0 - 14, H = h - y0 - 10, cols = wide ? 10 : 20, rows = 100 / cols, g = Math.min(W / cols, H / rows), ox = x0 + (W - g * cols) / 2, oy = y0 + (H - g * rows) / 2;
      for (let i = 0; i < 100; i++) dot(c, ox + (i % cols + 0.5) * g, oy + (Math.floor(i / cols) + 0.5) * g, g * 0.33, i < n ? C.gold : C.dimfill);
    },
  });
  function update() {
    const box = $('#c2All'), only = radio('c2x') === 'plain'; if (!only) box.checked = false; box.disabled = !only; // the paper gives the other settings for the main data only, one at a time
    const p = P(), a = M.right(p.m, p.x, p.all), n = 100 - Math.round(a * 100); put('#c2Ao', t('u.mon', { v: p.m })); put('#c2R', pct(a)); put('#c2W', String(n)); put('#c2H', t('u.mon', { v: fmt(M.half(p.x, p.all), 0) }));
    putHTML('#c2Say', t('ch2.say.' + (a < 0.45 ? 'below' : a <= 0.55 ? 'near' : 'above'), { p: pct(a), n })); sim.dirty = true;
  }
  onIn(['c2A'], update); onRadio('c2x', update); $('#c2All').addEventListener('change', update); hold(update);
}

/* ───────── ch3: the staircase ───────── */
{
  const cv = $('#c3Cv'); let seed = 3;
  const P = () => ({ slip: num('c3S'), other: num('c3O'), scale: radio('c3x') });
  const sim = reg(cv, {
    draw() {
      const p = P(), N = 40, K = M.children(p, N, seed), { c, w, h } = fit(cv), L = 82, g = (w - L - 10) / N, rh = (h - 20) / 5;
      M.ORDER[p.scale].forEach((q, i) => { const y = h - 10 - (i + 0.5) * rh; text(c, t('ch3.cv.' + q), 8, y, q === 1 || q === 2 ? C.gold : C.mute); K.forEach((k, j) => { const x = L + j * g; c.fillStyle = k[q] ? C.gold : '#1f2533'; c.fillRect(x + 1, y - rh * 0.36, Math.max(2, g - 2), rh * 0.72); }); });
      K.forEach((k, j) => { if (!M.isStair(k, p.scale)) { c.strokeStyle = C.red; c.lineWidth = 2; c.strokeRect(L + j * g, 8, g, h - 16); } });
    },
  });
  function update() {
    const p = P(), r = M.stairs(p), a = r[p.scale], b = r[p.scale === 'west' ? 'china' : 'west']; put('#c3So', pct(p.slip / 100)); put('#c3Oo', pct(p.other / 100));
    put('#c3F', pct(a)); put('#c3Q', pct(b)); put('#c3R', pct(r.four)); put('#c3G', pct(M.GUESS));
    const d = Math.abs(Math.round(a * 100) - Math.round(b * 100));
    putHTML('#c3Say', t('ch3.say.' + (a > 0.9999 ? 'perfect' : d < 8 ? 'same' : 'gap'), { d, f: pct(a), o: pct(b) })); sim.dirty = true;
  }
  onIn(['c3S', 'c3O'], update); onRadio('c3x', update); $('#c3New').addEventListener('click', () => { seed++; sim.dirty = true; }); hold(update);
}

/* ───────── ch5: two theories ───────── */
{
  const cv = $('#c5Cv'), MAX = 40; let key = '', curve = [];
  const P = () => ({ seen: M.EPOCH.seen, lucky: num('c5L'), wrong: num('c5W') });
  function calc() { const p = P(), k = p.lucky + '/' + p.wrong; if (k !== key) { key = k; curve = []; for (let n = 0; n <= MAX; n++) curve.push(M.weigh(p, n)); } }
  const sim = reg(cv, {
    draw() {
      const n = num('c5N'), { c, w, h } = fit(cv), Y = 3, f = frame(w, h, [12, 14, 38, 14], 0, MAX, -Y, Y), cl = v => Math.max(-Y, Math.min(Y, v));
      c.fillStyle = 'rgba(233,185,73,.07)'; c.fillRect(f.L, f.T, f.R - f.L, f.Y(0) - f.T); c.fillStyle = 'rgba(99,199,230,.07)'; c.fillRect(f.L, f.Y(0), f.R - f.L, f.B - f.Y(0));
      line(c, [[f.L, f.Y(0)], [f.R, f.Y(0)]], C.mute, 1.2, [5, 4]); text(c, t('ch5.cv.up'), f.R - 8, f.Y(0) - 14, C.gold, 'right'); text(c, t('ch5.cv.down'), f.R - 8, f.Y(0) + 14, C.cyan, 'right');
      [0, 10, 20, 30, 40].forEach(v => text(c, String(v), f.X(v), f.B + 12, C.mute, 'center')); text(c, t('ch5.cv.x'), f.R, f.B + 28, C.mute, 'right');
      c.save(); c.beginPath(); c.rect(f.L - 6, f.T, f.R - f.L + 12, f.B - f.T); c.clip(); line(c, curve.map((q, i) => [f.X(i), f.Y(q.lo)]), C.ink, 2.5); c.restore();
      const v = curve[n].lo; dot(c, f.X(n), Math.max(f.T + 9, Math.min(f.B - 9, f.Y(cl(v)))), 7, v > 0 ? C.gold : C.cyan);
    },
  });
  function update() {
    calc(); const p = P(), n = num('c5N'), q = curve[n], x = Math.pow(10, Math.abs(q.lo)), cross = curve.findIndex((c, i) => i > 0 && c.lo > M.AHEAD), even = Math.abs(q.lo) < M.AHEAD;
    put('#c5No', String(n)); put('#c5Lo', String(p.lucky)); put('#c5Wo', String(p.wrong));
    put('#c5B', t('ch5.pl.' + (even ? 'e' : q.lo > 0 ? 's' : 'c'))); put('#c5P', pct(q.old)); put('#c5C', cross < 0 ? t('ch5.pl.never') : String(cross));
    putHTML('#c5Say', t('ch5.say.' + (n === 0 ? 'zero' : !p.wrong ? 'none' : q.lo > 0 ? 'seen' : 'copy'), { x: x >= 1000 ? t('ch5.u.big') : fmt(x, x < 10 ? 1 : 0) })); sim.dirty = true;
  }
  onIn(['c5N', 'c5L', 'c5W'], update); hold(update);
}

/* ───────── ch7: which of the two? ───────── */
{
  const cv = $('#c7Cv'), R = M.rng(11); let q = null, liar = 0, shown = false, last = '', tries = 0, hits = 0, ran = null;
  const P = () => ({ r: num('c7R'), share: num('c7S') });
  function deal() { const p = P(); q = M.pair(p.r, p.share, R); liar = R() < 0.5 ? 0 : 1; shown = false; last = ''; }
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), p0 = P(); text(c, t('ch7.cv.q'), w / 2, 12, C.mute, 'center');
      if (p0.r === M.LIE.r && p0.share === M.LIE.share) text(c, t('ch7.cv.src'), w / 2, 30, C.mute, 'center'); // the opening values join two samples
      [0, 1].forEach(i => {
        const x = w * (i ? 0.72 : 0.28), y = h * 0.34, r = 20, s = i === liar ? q.liar : q.honest, col = shown ? (i === liar ? C.red : C.green) : C.ink, bx = x + 42, top = h * 0.18, bh = h * 0.56, v = Math.max(0.04, Math.min(1, (s + 2.5) / 5));
        ell(c, x - 12, y, r, r, col, 2.5); dot(c, x - 19, y - 2, 2, col); dot(c, x - 5, y - 2, 2, col); line(c, [[x - 18, y + 9], [x - 6, y + 9]], col, 2);
        c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x - 12, y + r); c.lineTo(x - 34, y + r * 3); c.lineTo(x + 10, y + r * 3); c.closePath(); c.stroke();
        c.fillStyle = '#1f2533'; c.fillRect(bx, top, 16, bh); c.fillStyle = C.gold; c.fillRect(bx, top + bh * (1 - v), 16, bh * v); text(c, t('ch7.cv.score'), bx + 8, top + bh + 13, C.mute, 'center');
        if (shown) text(c, t(i === liar ? 'ch7.cv.lied' : 'ch7.cv.told'), x - 12, h - 14, col, 'center');
      });
    },
  });
  function update() {
    const p = P(), a = M.whoLied(p.r, p.share); put('#c7Ro', fmt(p.r, 2)); put('#c7So', pct(p.share / 100)); put('#c7P', pct(a)); put('#c7V', pct(p.r * p.r, 1));
    put('#c7Y', tries ? t('u.of', { a: hits, b: tries }) : t('na')); put('#c7Q', ran === null ? t('na') : t('u.of', { a: ran, b: 200 }));
    $('#c7L').disabled = $('#c7Rt').disabled = shown;
    putHTML('#c7Say', t('ch7.say.' + (last || (p.r < 0.005 ? 'zero' : 'start')), { r: fmt(p.r, 2), p: pct(a) })); sim.dirty = true;
  }
  const guess = i => { if (shown) return; shown = true; tries++; if (i === liar) hits++; last = i === liar ? 'right' : q.liar > q.honest ? 'wronghigh' : 'wronglow'; update(); };
  $('#c7L').addEventListener('click', () => guess(0)); $('#c7Rt').addEventListener('click', () => guess(1)); $('#c7Next').addEventListener('click', () => { deal(); update(); });
  $('#c7Run').addEventListener('click', () => { const p = P(); ran = 0; for (let i = 0; i < 200; i++) { const k = M.pair(p.r, p.share, R); if (k.liar > k.honest) ran++; } update(); });
  onIn(['c7R', 'c7S'], () => { deal(); tries = hits = 0; ran = null; update(); }); deal(); hold(update);
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
