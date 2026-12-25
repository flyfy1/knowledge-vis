/* How children learn to count: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows childhood/learning/why-children-draw-that-way/app.js. */
(() => {
'use strict';
const M = window.CountModels;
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
/* ───────── ch1: the puppet ───────── */
{
  const cv = $('#c1Cv'); let k = 0, shown = 0, clock = 0, steps = [], n = 0;
  const done = () => shown >= steps.length;
  function star(c, x, y, r, col, fill) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; c.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } c.closePath(); if (fill) { c.fillStyle = col; c.fill(); } else { c.strokeStyle = col; c.lineWidth = 2; c.stroke(); } }
  const sim = reg(cv, {
    step(dt) { if (done()) return; clock += dt; if (clock >= 0.6) { clock = 0; shown++; sim.dirty = true; if (done()) update(); } },
    draw() {
      const { c, w, h } = fit(cv), gap = Math.min(84, (w - 20) / n), x0 = w / 2 - gap * (n - 1) / 2, y = h * 0.36, r = Math.min(20, gap * 0.4), got = Array.from({ length: n }, () => []);
      steps.slice(0, shown).forEach(s => got[s.o].push(s.w));
      for (let i = 0; i < n; i++) { const x = x0 + i * gap; star(c, x, y, r, got[i].length ? C.gold : C.mute, got[i].length > 0); got[i].forEach((v, j) => text(c, String(v), x, y + r + 20 + j * 20, C.ink, 'center')); }
      const s = steps[shown - 1]; if (s && !done()) { const x = x0 + s.o * gap; c.fillStyle = C.cyan; c.beginPath(); c.moveTo(x, y - r - 5); c.lineTo(x - 7, y - r - 17); c.lineTo(x + 7, y - r - 17); c.fill(); }
    },
  });
  function start() { [, n] = M.PUPPET[k]; steps = M.count(M.PUPPET[k][0], n); clock = 0; shown = reduced ? steps.length : 0; $$('input[name="c1g"]').forEach(e => { e.checked = false; }); update(); }
  function update() {
    const open = done(), g = radio('c1g'); $$('input[name="c1g"]').forEach(e => { e.disabled = !open; });
    put('#c1L', open ? String(M.judge(steps, n).total) : t('na')); put('#c1N', open && g ? String(n) : t('na'));
    putHTML('#c1Say', t('ch1.say.' + (open && g ? M.PUPPET[k][0] : 'ask'))); sim.dirty = true;
  }
  onRadio('c1g', update);
  $('#c1Again').addEventListener('click', () => { clock = 0; shown = reduced ? steps.length : 0; update(); });
  $('#c1New').addEventListener('click', () => { k = (k + 1) % M.PUPPET.length; start(); });
  langHooks.push(update); start();
}

/* ───────── ch2: a flash of dots ───────── */
{
  const cv = $('#c2Cv'), go = $('#c2Go'), B = $$('#c2Ans button'); let state = 'ready', n = 5, a = null, P = [], seed = 3, R = M.rng(20261224);
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), s = Math.min(w, h) - 16, x0 = (w - s) / 2, y0 = (h - s) / 2;
      c.strokeStyle = C.line; c.lineWidth = 1; c.strokeRect(x0, y0, s, s);
      if (state === 'flash' || state === 'shown') P.forEach(([x, y]) => dot(c, x0 + x * s, y0 + y * s, s * 0.035, state === 'flash' ? C.ink : C.gold));
      else text(c, t(state === 'ready' ? 'ch2.cv.ready' : 'ch2.cv.ask'), w / 2, h / 2, C.mute, 'center');
    },
  });
  function update() {
    const open = state === 'shown', e = M.extra(n); B.forEach(b => { b.disabled = state !== 'ask'; b.style.opacity = state === 'ask' ? '' : '.45'; });
    put('#c2N', open ? String(n) : t('na')); put('#c2A', open ? String(a) : t('na')); put('#c2T', open ? (n === 1 ? t('u.sec', { v: '0' }) : t('u.range', { a: fmt(e[0] / 1000, 2), b: fmt(e[1] / 1000, 2) })) : t('na'));
    const key = open ? (a === n ? 'hit' : 'miss') + (n <= 4 ? 'Small' : 'Big') : state === 'ready' ? 'ready' : 'look';
    putHTML('#c2Say', t('ch2.say.' + key, { n, a })); sim.dirty = true;
  }
  // one flash per press; the button stays off for at least 0.6 s, so there are never more than two flashes a second
  go.addEventListener('click', () => {
    if (go.disabled) return; const ms = Number(radio('c2d')); let m = n; while (m === n) m = 1 + Math.floor(R() * 9); n = m; a = null; P = M.scatter(n, ++seed, radio('c2m') === 'g');
    go.disabled = true; state = 'flash'; put('#c2N', t('na')); put('#c2A', t('na')); put('#c2T', t('na')); sim.dirty = true;
    setTimeout(() => { state = 'ask'; update(); }, ms); setTimeout(() => { go.disabled = false; }, ms + 600);
  });
  B.forEach(b => b.addEventListener('click', () => { if (state !== 'ask') return; a = Number(b.dataset.n); state = 'shown'; update(); }));
  langHooks.push(() => { if (state !== 'flash') update(); }); update();
}

/* ───────── ch3: more or fewer ───────── */
{
  const cv = $('#c3Cv'); let seed = 11;
  const P = () => ({ q: M.PAIRS[radio('c3p')], same: radio('c3s') === 'same', w: num('c3W') });
  const sim = reg(cv, {
    draw() {
      const p = P(), { c, w, h } = fit(cv), top = h * 0.56, R = Math.min(w / 4 - 10, top / 2 - 8), col = [C.gold, C.cyan];
      p.q.forEach((n, i) => {
        const cx = w * (i ? 0.75 : 0.25), cy = top / 2 + 2, r = R * (p.same ? 0.075 : 0.3 / Math.sqrt(n)); // equal total area: r^2 x n is constant
        c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.arc(cx, cy, R + 4, 0, 7); c.stroke();
        M.cloud(n, seed * 97 + i).forEach(([x, y]) => dot(c, cx + x * R * 0.95, cy + y * R * 0.95, r, col[i]));
      });
      const hi = p.q[1] * 1.9, f = frame(w, h, [top + 12, 14, 24, 14], 0, hi, 0, 1), pk = 1 / (p.w * p.q[0]);
      line(c, [[f.L, f.B], [f.R, f.B]], C.mute, 1);
      p.q.forEach((n, i) => {
        const sd = p.w * n, pts = []; for (let k = 0; k <= 160; k++) { const x = hi * k / 160; pts.push([f.X(x), f.Y(Math.exp(-((x - n) ** 2) / (2 * sd * sd)) / sd / pk)]); }
        c.globalAlpha = 0.2; c.fillStyle = col[i]; c.beginPath(); c.moveTo(f.L, f.B); pts.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(f.R, f.B); c.fill(); c.globalAlpha = 1;
        line(c, pts, col[i], 2); text(c, String(n), f.X(n), f.B + 13, col[i], 'center');
      });
    },
  });
  function update() {
    const p = P(), [a, b] = p.q, v = M.pRight(a, b, p.w);
    put('#c3Wo', fmt(p.w, 2)); put('#c3P', pct(v)); put('#c3X', fmt((1 - v) * 100, 0)); put('#c3A', fmt(p.same ? b / a : 1, 2));
    putHTML('#c3Say', t('ch3.say.' + (v >= 0.9 ? 'easy' : v >= 0.72 ? 'mid' : 'hard'), { a, b, p: pct(v) })); sim.dirty = true;
  }
  onRadio('c3p', update); onRadio('c3s', update); onIn(['c3W'], update); $('#c3New').addEventListener('click', () => { seed++; update(); });
  langHooks.push(update); update();
}

/* ───────── ch4: give me N ───────── */
{
  const cv = $('#c4Cv'), ORDER = [3, 1, 5, 2, 4]; let k = 0, hist = [], open = false, warn = false, R = M.rng(404);
  const lv = () => ORDER[k % ORDER.length], name = g => (g >= 10 ? t('u.plus', { v: 10 }) : String(g));
  const best = () => { const o = M.odds(hist), i = o.indexOf(Math.max(...o)); return [i + 1, o[i]]; };
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), wide = w >= 560, top = 12, rowsH = open ? (wide ? h : h * 0.5) : h, rw = open && wide ? w / 2 : w;
      if (!hist.length) { text(c, t('ch4.cv.none'), w / 2, h / 2, C.mute, 'center'); return; }
      const rows = hist.slice(open && !wide ? -4 : -7), rh = (rowsH - 2 * top) / (open && !wide ? 4 : 7);
      rows.forEach(([q, g], i) => { const y = top + rh * (i + 0.5), x0 = 96, gap = Math.min(20, (rw - x0 - 30) / 10); text(c, t('ch4.cv.asked', { n: q }), 12, y, C.mute); for (let j = 0; j < g; j++) dot(c, x0 + j * gap, y, Math.min(7, gap * 0.38), C.gold); if (g >= 10) text(c, '+', x0 + 10 * gap - 2, y, C.gold); });
      if (!open) return;
      const o = M.odds(hist), bx = wide ? w / 2 + 14 : 12, by = wide ? top : rowsH + 6, bh = (h - by - 24) / 5, lw = effLang() === 'zh' ? 88 : 84, full = (wide ? w : w) - bx - lw - 56;
      text(c, t('ch4.cv.odds'), bx, by + 6, C.mute);
      o.forEach((p, i) => { const y = by + 20 + bh * (i + 0.5); text(c, t('ch4.lv.' + (i + 1)), bx, y, i + 1 === lv() ? C.cyan : C.ink); c.fillStyle = C.dimfill; c.fillRect(bx + lw, y - 5, full, 10); c.fillStyle = C.cyan; c.fillRect(bx + lw, y - 5, full * p, 10); text(c, pct(p), w - 12, y, C.mute, 'right'); });
    },
  });
  function update() {
    const [b, p] = best(), last = hist[hist.length - 1];
    put('#c4N', String(hist.length)); put('#c4L', last ? name(last[1]) : t('na')); put('#c4B', open ? t('ch4.lv.' + b) : t('na'));
    const key = open ? (b === lv() ? 'show' : 'miss') : warn ? 'need' : !last ? 'start' : last[1] >= 10 ? 'pile' : 'gave';
    const [kids, lo, hi] = M.ages(lv()), age = m => t(m % 12 ? 'ch4.age.ym' : 'ch4.age.y', { y: Math.floor(m / 12), m: m % 12 }), l = t('ch4.lv.' + lv());
    putHTML('#c4Say', t('ch4.say.' + key, { n: last && last[0], g: last && last[1], l, b: t('ch4.lv.' + b), p: pct(p) }) + (open ? (effLang() === 'zh' ? '' : ' ') + t('ch4.say.ages', { l, n: kids, lo: age(lo), hi: age(hi) }) : '')); sim.dirty = true;
  }
  $$('#c4Ask button').forEach(b => b.addEventListener('click', () => { const q = Number(b.dataset.n); hist.push([q, M.answer(lv(), q, R())]); warn = false; update(); }));
  $('#c4Show').addEventListener('click', () => { if (hist.length) open = true; else warn = true; update(); });
  $('#c4New').addEventListener('click', () => { k++; hist = []; open = warn = false; $$('input[name="c4g"]').forEach(e => { e.checked = false; }); update(); });
  langHooks.push(update); update();
}

/* ───────── ch6: number words as a code ───────── */
{
  const cv = $('#c6Cv'), P = () => ({ n: num('c6N'), loose: radio('c6r') === 'p' });
  const sim = reg(cv, {
    draw() {
      const p = P(), { c, w, h } = fit(cv), f = frame(w, h, [18, 14, 28, 34], 1, 100, 0, 30);
      [0, 10, 20, 30].forEach(v => { line(c, [[f.L, f.Y(v)], [f.R, f.Y(v)]], C.grid, 1); text(c, String(v), f.L - 8, f.Y(v), C.mute, 'right'); });
      [1, 20, 40, 60, 80, 100].forEach(v => text(c, String(v), f.X(v), f.B + 13, C.mute, v === 100 ? 'right' : 'center'));
      line(c, [[f.X(p.n), f.T], [f.X(p.n), f.B]], C.mute, 1, [4, 4]);
      [['en', C.cyan, p.loose], ['zh', C.gold, false]].forEach(([l, col, loose]) => {
        const pts = []; let prev = 0; for (let n = 1; n <= 100; n++) { const v = M.pieces(n, l, loose); if (n > 1) pts.push([f.X(n), f.Y(prev)]); pts.push([f.X(n), f.Y(v)]); prev = v; }
        line(c, pts, col, 2.5); dot(c, f.X(p.n), f.Y(M.pieces(p.n, l, loose)), 5, col); text(c, t('ch6.cv.' + l), f.R - 4, f.Y(M.pieces(75, l, loose)) + (l === 'en' ? 16 : 15), col, 'right');
      });
    },
  });
  function update() {
    const p = P(), e = M.pieces(p.n, 'en', p.loose), z = M.pieces(p.n, 'zh');
    put('#c6No', String(p.n)); put('#c6E', String(e)); put('#c6Z', String(z)); put('#c6Ew', M.english(p.n).join(p.n === 100 ? ' ' : '-')); put('#c6Zw', M.chinese(p.n).map(d => t('ch6.d' + d)).join(effLang() === 'zh' ? '' : '-'));
    putHTML('#c6Say', t('ch6.say.' + (e === z ? 'same' : 'more'), { n: p.n, e, z })); sim.dirty = true;
  }
  onIn(['c6N'], update); onRadio('c6r', update); langHooks.push(update); update();
}

/* ───────── ch8: steps in an addition ───────── */
{
  const cv = $('#c8Cv'), KEYS = ['all', 'once', 'on'], P = () => ({ a: num('c8A'), b: num('c8B'), s: num('c8S') / 100 });
  const sim = reg(cv, {
    draw() {
      const p = P(), S = M.steps(p.a, p.b), { c, w, h } = fit(cv), rh = (h - 8) / 3, gap = Math.min(18, (w - 28) / 36);
      KEYS.forEach((k, i) => {
        const y = 4 + i * rh; text(c, t('ch8.cv.' + k, { n: M.total(S[k]) }), 12, y + 14, C.mute); let j = 0;
        S[k].forEach((m, g) => { const col = k === 'on' || g === 1 ? C.cyan : g === 0 ? C.gold : C.violet; for (let q = 0; q < m; q++) dot(c, 14 + gap * (0.4 + j++), y + 34, gap * 0.38, col); });
      });
    },
  });
  function update() {
    const p = P(), S = M.steps(p.a, p.b), [x, o, y] = KEYS.map(k => M.clean(S[k], p.s));
    put('#c8Ao', String(p.a)); put('#c8Bo', String(p.b)); put('#c8So', pct(p.s)); put('#c8X', pct(x)); put('#c8O', pct(o)); put('#c8N', pct(y));
    putHTML('#c8Say', t('ch8.say.' + (!p.s ? 'zero' : p.b > p.a ? 'swap' : 'on'), { a: p.a, b: p.b, x: M.total(S.all), y: p.b, z: p.a, p: pct(x), q: pct(y) })); sim.dirty = true;
  }
  onIn(['c8A', 'c8B', 'c8S'], update); $('#c8Swap').addEventListener('click', () => { const a = $('#c8A').value; $('#c8A').value = $('#c8B').value; $('#c8B').value = a; update(); });
  langHooks.push(update); update();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
