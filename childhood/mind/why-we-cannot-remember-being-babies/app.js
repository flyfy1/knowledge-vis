/* Why we cannot remember being babies: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows how-attachment-works/app.js. Canvases are static: each redraws only when its inputs
   change and it is on screen, so reduced motion needs no special case. */
(() => {
'use strict';
const M = window.BabyModels;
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
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 28); }
}
function xTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'center'; let lastR = -Infinity;
  for (const [x, s] of items) { const px = f.X(x), w = c.measureText(s).width, cx = Math.min(Math.max(px, f.L + w / 2), f.R - w / 2); if (cx - w / 2 < lastR + 8) continue; c.fillText(s, cx, f.B + 12); lastR = cx + w / 2; c.strokeStyle = C.line; c.beginPath(); c.moveTo(px, f.B); c.lineTo(px, f.B + 4); c.stroke(); }
}
function yTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'right'; let lastY = Infinity;
  for (const [y, s] of items) { const py = f.Y(y); if (py > lastY - 14 || py < f.T - 2) continue; c.fillText(s, f.L - 6, py); lastY = py; c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, py); c.lineTo(f.R, py); c.stroke(); }
}
function line(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
function dot(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }

function seg(c, x0, x1, y, color, h) { c.globalAlpha = 0.3; c.fillStyle = color; c.fillRect(x0, y - h / 2, x1 - x0, h); c.globalAlpha = 1; }

/* ───────── ch1: the same memories, dated again ───────── */
{
  const cv = $('#c1Cv');
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), d = num('c1D'), narrow = w < 420, f = frame(w, h, [10, 16, 44, narrow ? 92 : 130], 12, 60, 0, 5);
      xTicks(c, f, [1, 2, 3, 4, 5].map(v => [v * 12, String(v)])); axes(c, f, t('ch1.cv.x'));
      const rows = [['a', M.DATED[0], C.cyan], ['b', M.DATED[1], C.cyan], ['c', M.DATED[2], C.cyan], ['d', M.ADULT, C.gold], ['e', M.undated(d), C.gold]];
      rows.forEach(([k, v, col], i) => {
        const y = f.Y(4.5 - i); line(c, [[f.L, y], [f.R, y]], C.grid, 1); c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch1.cv.' + k), f.L - 8, y);
        if (k === 'e' && d > 0) line(c, [[f.X(M.ADULT), f.Y(1.5)], [f.X(M.ADULT), y], [f.X(v), y]], C.gold, 1.4, [4, 4]);
        if (i === 1 || i === 2) line(c, [[f.X(rows[i - 1][1]), f.Y(5.5 - i)], [f.X(v), y]], C.cyan, 1.2, [3, 4]);
        dot(c, f.X(v), y, 6.5, col);
      });
    },
  });
  function update() {
    const d = num('c1D'), y = fmt(M.undated(d) / 12, 1);
    put('#c1Do', t('u.mo', { v: d })); put('#c1T', t('u.mo', { v: fmt(M.SLIP.two) })); put('#c1E', t('u.mo', { v: fmt(M.SLIP.eight) })); put('#c1A', t('u.yr', { v: y }));
    putHTML('#c1Say', t('ch1.say', { d, y })); sim.dirty = true;
  }
  onIn(['c1D'], update); langHooks.push(update); update();
}

/* ───────── ch2: what a group of babies shows ───────── */
{
  const cv = $('#c2Cv'), jig = (() => { const r = M.rng(77); return Array.from({ length: 100 }, () => r()); })();
  const now = () => M.scan(radio('c2g'), num('c2N'));
  const sim = reg(cv, {
    draw() {
      const S = now(), { c, w, h } = fit(cv), f = frame(w, h, [34, 14, 44, 14], -1.6, 2.2, 0, 1);
      xTicks(c, f, [-1, 0, 1, 2].map(v => [v, fmt(v)])); axes(c, f, t('ch2.cv.x'));
      seg(c, f.X(S.lo), f.X(S.hi), (f.T + f.B) / 2, C.cyan, f.B - f.T);
      line(c, [[f.X(0), f.T - 8], [f.X(0), f.B]], C.mute, 1.4, [4, 4]); c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch2.cv.zero'), f.X(0) - 6, f.T - 12);
      S.babies.forEach((b, i) => { c.globalAlpha = 0.9; dot(c, f.X(b), f.T + 10 + (f.B - f.T - 20) * jig[i], 3.6, b > 0 ? C.gold : C.red); }); c.globalAlpha = 1;
      line(c, [[f.X(S.m), f.T], [f.X(S.m), f.B]], C.ink, 2.4);
    },
  });
  function update() {
    const S = now(), u = fmt(S.up * 100);
    put('#c2No', String(num('c2N'))); put('#c2M', fmt(S.m + 1e-9, 2)); put('#c2C', fmt(S.lo, 2) + ' … ' + fmt(S.hi, 2)); put('#c2U', pct(S.up));
    putHTML('#c2Say', t(S.clear ? 'ch2.say.clear' : 'ch2.say.not', { u, n: num('c2N') })); sim.dirty = true;
  }
  onIn(['c2N'], update); onRadio('c2g', update); langHooks.push(update); update();
}

/* ───────── ch4: a thousand made-up people ───────── */
{
  const cv = $('#c4Cv'), st = () => ({ cause: radio('c4c'), ask: num('c4A'), extra: num('c4K') }); let now, ref;
  const sim = reg(cv, {
    draw() {
      const a = M.bins(now.ages), b = M.bins(ref.ages), top = Math.max(300, ...a, ...b) * 1.05, { c, w, h } = fit(cv), f = frame(w, h, [48, 12, 40, 40], 0, M.CROWD.top, 0, top);
      yTicks(c, f, (top > 600 ? [0, 250, 500, 750, 1000] : [0, 100, 200, 300, 400, 500]).filter(v => v <= top).map(v => [v, fmt(v)])); xTicks(c, f, [0, 1, 2, 3, 4, 5, 6, 7, 8].map(v => [v, String(v)]));
      c.fillStyle = C.gold; a.forEach((v, i) => { c.fillRect(f.X(i / 2) + 1.5, f.Y(v), f.X(0.5) - f.X(0) - 3, f.B - f.Y(v)); });
      const o = [[f.X(0), f.B]]; b.forEach((v, i) => { o.push([f.X(i / 2), f.Y(v)], [f.X((i + 1) / 2), f.Y(v)]); }); line(c, o, C.ink, 1.6);
      axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      c.textAlign = 'left'; c.fillStyle = C.gold; const s = '■ ' + t('ch4.cv.now'); c.fillText(s, f.L + 6, 14); c.fillStyle = C.ink; c.fillText('— ' + t('ch4.cv.ref'), f.L + 24 + c.measureText(s).width, 14);
    },
  });
  function update() {
    const P = st(); now = M.earliest(P); ref = M.earliest(Object.assign({}, P, { ask: M.CROWD.ref }));
    const m = fmt(now.median, 1), r = fmt(ref.median, 1), k = P.extra === 0 ? 'none' : P.ask === M.CROWD.ref ? 'same' : P.cause;
    put('#c4Ao', t('u.yr', { v: P.ask })); put('#c4Ko', fmt(P.extra, 1)); put('#c4M', t('u.yr', { v: m })); put('#c4R', t('u.yr', { v: r })); put('#c4B', t('u.ppl', { v: fmt(now.before3) }));
    putHTML('#c4Say', t('ch4.say.' + k, { a: P.ask, m, r })); sim.dirty = true;
  }
  onIn(['c4A', 'c4K'], update); onRadio('c4c', update); langHooks.push(update); update();
}

/* ───────── ch5: links replaced ───────── */
{
  const cv = $('#c5Cv'), st = () => ({ r: num('c5R') / 100, m: num('c5M') });
  const sim = reg(cv, {
    draw() {
      const P = st(), L = M.LINK, { c, w, h } = fit(cv), f = frame(w, h, [30, 14, 78, 46], 0, L.end, 0, 1.04);
      yTicks(c, f, [0, 0.25, 0.5, 0.75, 1].map(v => [v, fmt(v * 100) + '%'])); xTicks(c, f, [0, 7, 14, 21, 28].map(v => [v, String(v)])); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
      const curve = g => { const a = []; for (let x = 0; x <= L.end + 1e-9; x += 0.2) a.push([f.X(x), f.Y(g(x))]); return a; };
      line(c, curve(x => M.left(x, P.r)), C.cyan, 2.2); line(c, curve(x => M.cueWorks(x, P.r, P.m)), C.gold, 2.8);
      M.MICE.day.forEach((d, i) => { const x = f.X(d), y = f.Y(M.MOUSE[i]); dot(c, x, y, 6.5, C.bg); dot(c, x, y, 5, C.red); });
      c.textAlign = 'left'; c.fillStyle = C.cyan; const s = '— ' + t('ch5.cv.link'); c.fillText(s, f.L, f.B + 48); c.fillStyle = C.gold; c.fillText('— ' + t('ch5.cv.cue'), f.L + c.measureText(s).width + 18, f.B + 48); c.fillStyle = C.red; c.fillText('● ' + t('ch5.cv.mice'), f.L, f.B + 67);
    },
  });
  function update() {
    const P = st(), a = M.left(14, P.r), b = M.cueWorks(14, P.r, P.m), show = v => (v > 0 && v < 0.01 ? '<1' : fmt(v * 100));
    put('#c5Ro', pct(P.r, 1)); put('#c5Mo', t('ch5.of', { v: P.m })); put('#c5L', show(a) + '%'); put('#c5P', show(b) + '%');
    putHTML('#c5Say', t(b < a ? 'ch5.say.gap' : b >= 0.5 ? 'ch5.say.ok' : 'ch5.say.low', { l: show(a).replace('<', '&lt;'), p: show(b).replace('<', '&lt;') })); sim.dirty = true;
  }
  onIn(['c5R', 'c5M'], update); langHooks.push(update); update();
}

/* ───────── ch9: one store, different cues ───────── */
{
  const cv = $('#c9Cv'), st = () => ({ s: num('c9S'), q: num('c9Q') / 100 });
  const sim = reg(cv, {
    draw() {
      const P = st(), R = M.recall(P.s, P.q), { c, w, h } = fit(cv), k = Math.min((w - 20) / 10, (h - 60) / 10), x0 = (w - 10 * k) / 2, y0 = 52;
      M.ORDER.forEach((rank, i) => {
        const x = x0 + (i % 10) * k + 2, y = y0 + Math.floor(i / 10) * k + 2, a = k - 4;
        if (rank < P.s) { c.fillStyle = rank < R.now ? C.gold : '#2c6f86'; c.fillRect(x, y, a, a); } else { c.strokeStyle = C.dimfill; c.lineWidth = 1.2; c.strokeRect(x + 0.5, y + 0.5, a - 1, a - 1); }
      });
      const items = [['■ ' + t('ch9.cv.g'), C.gold], ['■ ' + t('ch9.cv.s'), C.cyan], ['□ ' + t('ch9.cv.n'), C.mute]], tot = items.reduce((s, [q]) => s + c.measureText(q).width, 0) + 24, one = tot < w - 16;
      let x = one ? (w - tot) / 2 : 12, y = one ? 28 : 16; c.textAlign = 'left'; items.forEach(([q, col], i) => { if (i === 2 && !one) { x = 12; y = 36; } c.fillStyle = col; c.fillText(q, x, y); x += c.measureText(q).width + 12; });
    },
  });
  function update() {
    const P = st(), R = M.recall(P.s, P.q), u = v => t('ch9.u.n', { v });
    put('#c9So', u(P.s)); put('#c9Qo', pct(P.q)); put('#c9N', u(R.now)); put('#c9H', u(P.s - R.now)); put('#c9T', u(R.strong));
    putHTML('#c9Say', t('ch9.say.' + M.verdict(P.s, P.q), { r: R.now, s: R.strong, h: P.s - R.now })); sim.dirty = true;
  }
  onIn(['c9S', 'c9Q'], update); langHooks.push(update); update();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
