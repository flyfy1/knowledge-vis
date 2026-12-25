/* Why hair turns grey: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows how-attachment-works/app.js. Canvases are static: each redraws only when its inputs
   change and it is on screen, so reduced motion needs no special case. */
(() => {
'use strict';
const M = window.HairModels;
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

function seg(c, x0, x1, y, color, h) { c.globalAlpha = 0.3; c.fillStyle = color; c.fillRect(x0, y - h / 2, x1 - x0, h); c.globalAlpha = 1; }

const HAIR = '#a8703f', WHITE = '#ebe8e0';

/* ───────── ch1: a hair as a timeline ───────── */
{
  const cv = $('#c1Cv'), st = () => ({ x: num('c1X'), g: num('c1G') });
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv), len = M.HAIR.len, f = frame(w, h, [0, 20, 52, 20], 0, len, 0, 1), y = 74, R = M.dated(P.x, P.g);
      c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch1.cv.root'), f.L, 22); c.textAlign = 'right'; c.fillText(t('ch1.cv.tip'), f.R, 22);
      line(c, [[f.L, y], [f.R, y]], HAIR, 9);
      const X = m => Math.min(f.R, f.X(m * P.g)); seg(c, X(R.lo), X(R.hi), f.B - 12, C.cyan, 22);
      line(c, [[f.X(P.x), y - 20], [f.X(P.x), f.B]], C.gold, 2.4);
      const months = len / P.g, step = months > 30 ? 6 : 3, it = []; for (let m = 0; m <= months + 1e-9; m += step) it.push([m * P.g, String(m)]);
      line(c, [[f.L, f.B], [f.R, f.B]], C.line, 1); xTicks(c, f, it); c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch1.cv.x'), f.R, f.B + 32);
    },
  });
  function update() {
    const P = st(), R = M.dated(P.x, P.g), m = v => fmt(v, v < 10 && Math.abs(v - Math.round(v)) > 0.04 ? 1 : 0), ago = v => t('ch1.ago', { v: m(v) });
    put('#c1Xo', t('u.cm', { v: fmt(P.x, P.x % 1 ? 1 : 0) })); put('#c1Go', t('u.cmm', { v: fmt(P.g, 1) })); put('#c1M', P.x ? ago(R.mid) : t('ch1.now')); put('#c1R', P.x ? t('ch1.range', { a: m(R.lo), b: m(R.hi) }) : t('ch1.now')); put('#c1T', ago(M.monthsAgo(M.HAIR.len, P.g)));
    putHTML('#c1Say', t(P.x === 0 ? 'ch1.say.root' : 'ch1.say.mark', { x: fmt(P.x, P.x % 1 ? 1 : 0), g: fmt(P.g, 1), m: m(R.mid) })); sim.dirty = true;
  }
  onIn(['c1X', 'c1G'], update); langHooks.push(update); update();
}

/* ───────── ch2: one head, many hairs ───────── */
{
  const cv = $('#c2Cv'); let H;
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), cols = 50, rows = M.HEAD.n / cols, dx = (w - 24) / cols, dy = (h - 24) / rows;
      H.now.forEach((v, i) => { const x = 12 + (i % cols + 0.5) * dx, y = 12 + Math.floor(i / cols) * dy; c.fillStyle = v ? WHITE : HAIR; c.fillRect(x - 1, y + 1, 2, dy - 3); });
    },
  });
  function update() {
    const y = num('c2T'), s = num('c2S'); H = M.head(y, s); const k = s === 0 ? (y < M.HEAD.mid ? 'sync0' : 'sync1') : H.white === 0 ? 'none' : H.white === M.HEAD.n ? 'all' : 'mix';
    put('#c2To', String(y)); put('#c2So', t('u.ys', { v: s })); put('#c2W', t('u.hair', { v: fmt(H.white) })); put('#c2F', t('u.hair', { v: fmt(H.fresh) })); put('#c2E', pct(H.exact, 1));
    putHTML('#c2Say', t('ch2.say.' + k, { w: fmt(H.white), f: fmt(H.fresh) })); sim.dirty = true;
  }
  onIn(['c2T', 'c2S'], update); langHooks.push(update); update();
}

/* ───────── ch3: one follicle's account ───────── */
{
  const cv = $('#c3Cv'); let S, P;
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), n = M.STORE.show, f = frame(w, h, [34, 14, 44, 34], 0.5, n + 0.5, 0, 34);
      yTicks(c, f, [0, 8, 16, 24, 32].map(v => [v, String(v)])); xTicks(c, f, [1, 5, 10, 15, 20].map(v => [v, String(v)]));
      S.rows.slice(0, n).forEach(r => { const x = f.X(r.k - 0.5) + 1.5, b = f.X(1) - f.X(0) - 3, top = Math.min(f.Y(r.s), f.B - 3); c.fillStyle = r.dark ? C.gold : WHITE; c.fillRect(x, top, b, f.B - top); });
      line(c, [[f.L, f.Y(P.use)], [f.R, f.Y(P.use)]], C.red, 1.6, [5, 4]); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      c.fillStyle = C.red; c.textAlign = 'right'; c.fillText('- - ' + t('ch3.cv.need'), f.R, f.T - 10);
    },
  });
  function update() {
    P = { use: num('c3U'), back: num('c3R'), stuck: num('c3X') }; P.stuck = Math.min(P.stuck, P.back); S = M.store(P);
    const d = Math.max(0, P.use - P.back + P.stuck), n = t('u.hair', { v: S.coloured });
    put('#c3Uo', t('u.cell', { v: P.use })); put('#c3Ro', t('u.cell', { v: P.back })); put('#c3Xo', t('u.cell', { v: P.stuck }));
    put('#c3N', S.forever ? t('ch3.forever') : n); put('#c3D', t('u.cell', { v: d })); put('#c3S', S.forever ? '—' : t('u.cell', { v: S.stuck }));
    putHTML('#c3Say', t('ch3.say.' + (S.forever ? 'keep' : S.stuck > 0 ? 'stuck' : 'end'), { d, n: S.coloured, m: S.coloured + 1, x: S.stuck })); sim.dirty = true;
  }
  onIn(['c3U', 'c3R', 'c3X'], update); langHooks.push(update); update();
}

/* ───────── ch5: one violent loss ───────── */
{
  const cv = $('#c5Cv'); let S, B, at;
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), L = 34, R = w - 14, T = 12, n = 12, dy = (h - 64) / n;
      c.textAlign = 'right';
      for (let i = 0; i < n; i++) {
        const y = T + i * dy, a = S.rows[i].dark, b = B.rows[i].dark; c.fillStyle = C.mute; c.fillText(String(i + 1), L - 8, y + dy / 2);
        c.fillStyle = a ? HAIR : WHITE; c.fillRect(L, y + 2, R - L, dy - 9); c.fillStyle = b ? HAIR : WHITE; c.fillRect(L, y + dy - 5, R - L, 2);
      }
      const x = (L + R) / 2, y = T + (at - 1) * dy; line(c, [[x, y - 3], [x, y + dy - 1]], C.red, 3);
      c.textAlign = 'left'; c.fillStyle = C.red; const s = '| ' + t('ch5.cv.hit'); c.fillText(s, L, h - 34); c.fillStyle = C.mute; c.fillText(t('ch5.cv.yes'), L + c.measureText(s).width + 18, h - 34); c.fillText(t('ch5.cv.no'), L, h - 14);
    },
  });
  function update() {
    at = num('c5C'); const burst = num('c5F'); S = M.store({ burst, at }); B = M.store({});
    const n = S.coloured, b = B.coloured, k = burst === 0 ? 'zero' : n === at ? 'next' : 'sooner';
    put('#c5Co', t('u.nth', { v: at })); put('#c5Fo', pct(burst / 100)); put('#c5N', t('u.hair', { v: n })); put('#c5B', t('u.hair', { v: b })); put('#c5G', t('ch5.stays'));
    putHTML('#c5Say', t('ch5.say.' + k, { n, b })); sim.dirty = true;
  }
  onIn(['c5C', 'c5F'], update); langHooks.push(update); update();
}

/* ───────── ch6: dark hairs shed ───────── */
{
  const cv = $('#c6Cv'), N = 60, order = (() => { const r = M.rng(1535); return Array.from({ length: N }, (_, i) => [r(), i]).sort((a, b) => a[0] - b[0]).map(e => e[1]); })();
  const st = () => ({ w: num('c6W'), d: num('c6D') });
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv), nw = Math.round(N * P.w / 100), gone = Math.round((N - nw) * P.d / 100), dx = (w - 28) / N, H = (h - 80) / 2;
      const rank = []; order.forEach((i, k) => { rank[i] = k; });
      [['a', 34], ['b', 34 + H + 38]].forEach(([k, y]) => {
        c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch6.cv.' + k), 14, y - 14);
        for (let i = 0; i < N; i++) { const r = rank[i]; if (k === 'b' && r >= nw && r < nw + gone) continue; c.fillStyle = r < nw ? WHITE : HAIR; c.fillRect(14 + (i + 0.5) * dx - 1.4, y, 2.8, H); }
        line(c, [[14, y + H], [w - 14, y + H]], C.line, 1);
      });
    },
  });
  function update() {
    const P = st(), R = M.shed(P.w, P.d), k = P.d === 0 ? 'none' : P.w === 0 ? 'zero' : P.d === 100 ? 'bald' : 'show', l = fmt(R.left * 100);
    put('#c6Wo', pct(P.w / 100)); put('#c6Do', pct(P.d / 100)); put('#c6A', pct(P.w / 100)); put('#c6B', isFinite(R.after) ? pct(R.after) : '—'); put('#c6L', pct(R.left));
    putHTML('#c6Say', t('ch6.say.' + k, { a: P.w, b: fmt(R.after * 100), l })); sim.dirty = true;
  }
  onIn(['c6W', 'c6D'], update); langHooks.push(update); update();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
