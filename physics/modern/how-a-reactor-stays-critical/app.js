/* How a reactor stays critical: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows economics/markets/when-buyers-cant-see-quality/app.js. */
(() => {
'use strict';
const M = window.ReactorModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254' };
const FONT = '12px -apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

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
const pow10 = lg => t('u.pow', { v: fmt(lg, 0) });
// a multiple: plain up to a million, then 10^n
const times = x => { const lg = Math.log10(x); return lg >= 6 || lg <= -4 ? pow10(lg) : t('u.x', { v: fmt(x, x < 10 ? 2 : x < 1000 ? 1 : 0) }); };
const secs = s => s < 1 ? t('u.ms', { v: fmt(s * 1000, s < 0.01 ? 2 : 1) }) : t('u.s', { v: fmt(s, s < 10 ? 1 : 0) });
function dur(s) {
  if (s < 60) return t('u.s', { v: fmt(s, s < 10 ? 1 : 0) });
  if (s < 3600) return t('u.min', { v: fmt(s / 60, 0) });
  if (s < 86400) return t('u.h', { v: fmt(s / 3600, s < 36000 ? 1 : 0) });
  if (s < 365 * 86400) return t('u.d', { v: fmt(s / 86400, s < 864000 ? 1 : 0) });
  return t('u.yr', { v: fmt(s / 31536000, 1) });
}
const yrs = y => t('u.yr', { v: fmt(y, y < 10 ? 1 : 0) });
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
function loop(ts) {
  const dt = lastT ? Math.min(0.1, (ts - lastT) / 1000) : 0; lastT = ts;
  for (const s of sims) { if (s.vis && s.tick) s.tick(dt); if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));

/* chart helpers */
function frame(L0, T0, w, h, m, x0, x1, y0, y1) {
  const L = L0 + m[3], R = L0 + w - m[1], T = T0 + m[0], B = T0 + h - m[2];
  return { L, R, T, B, x0, x1, y0, y1, X: x => L + (R - L) * (x - x0) / (x1 - x0), Y: y => B - (B - T) * (y - y0) / (y1 - y0) };
}
function axes(c, f, xLab, yLab) {
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.fillStyle = C.mute; c.font = FONT;
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 30); }
}
function xTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'center'; let lastR = -Infinity;
  for (const [x, s] of items) { const px = f.X(x), w = c.measureText(s).width, cx = Math.min(Math.max(px, f.L + w / 2), f.R - w / 2); if (cx - w / 2 < lastR + 8) continue; c.fillText(s, cx, f.B + 13); lastR = cx + w / 2; c.strokeStyle = C.line; c.beginPath(); c.moveTo(px, f.B); c.lineTo(px, f.B + 4); c.stroke(); }
}
function yTicks(c, f, items, right) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = right ? 'left' : 'right'; let lastY = Infinity;
  for (const [y, s] of items) { const py = f.Y(y); if (py > lastY - 14 || py < f.T - 2 || py > f.B + 2) continue; c.fillText(s, right ? f.R + 6 : f.L - 6, py); lastY = py; if (!right) { c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, py); c.lineTo(f.R, py); c.stroke(); } }
}
function line(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
function dot(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function label(c, s, x, y, color, placed, f, align) {
  c.font = FONT; const w = c.measureText(s).width, h = 14;
  let lx = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
  lx = Math.max(f.L + 2, Math.min(f.R - w - 2, lx));
  let ly = Math.max(f.T + h / 2, Math.min(f.B - h / 2, y));
  for (let k = 0; k < 12; k++) {
    const hit = placed.find(b => lx < b.x + b.w + 4 && lx + w + 4 > b.x && ly - h / 2 < b.y + b.h / 2 && ly + h / 2 > b.y - b.h / 2);
    if (!hit) break; ly = hit.y + (k % 2 ? -1 : 1) * (h + 2) * Math.ceil((k + 1) / 2); ly = Math.max(f.T + h / 2, Math.min(f.B - h / 2, ly));
  }
  placed.push({ x: lx, y: ly, w, h }); c.fillStyle = color; c.textAlign = 'left'; c.fillText(s, lx, ly);
}
const clip = (v, a, b) => Math.max(a, Math.min(b, v));
const supNum = n => (n < 0 ? '⁻' : '') + String(Math.abs(n)).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('');
const logTicks = (a, b) => { const r = []; for (let e = Math.ceil(a); e <= Math.floor(b); e++) r.push([e, e === 0 ? '1' : e === 1 ? '10' : '10' + supNum(e)]); return r; };

/* ───────── ch1: a two-step decay chain ───────── */
{
  const cv = $('#c1Cv');
  let seed = 1, atoms = null, key = '';
  const st = () => ({ T1: num('c1T1'), T2: num('c1T2'), t: num('c1t') });
  const atomsFor = P => { const k = P.T1 + '/' + P.T2 + '/' + seed; if (k !== key) { atoms = M.atomTimes({ T1: P.T1, T2: P.T2, seed }); key = k; } return atoms; };
  const sim = reg(cv, {
    draw() {
      const P = st(), at = atomsFor(P), l1 = M.LN2 / P.T1;
      const { c, w, h } = fit(cv);
      const side = w >= 560, cw = side ? w * 0.62 : w, ch = side ? h : h * 0.6;
      const f = frame(0, 0, cw, ch, [28, 14, 40, 44], 0, 240, -3, 0.3);
      axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
      const xt = []; for (let x = 0; x <= 240; x += 48) xt.push([x, String(x)]); xTicks(c, f, xt);
      yTicks(c, f, logTicks(-3, 0));
      const A = [], B = [];
      for (let i = 0; i <= 240; i += 2) { const r = M.chain(i, P.T1, P.T2); A.push([f.X(i), f.Y(clip(Math.log10(r.a), -3.2, 1))]); if (r.actB > 0) B.push([f.X(i), f.Y(clip(Math.log10(r.actB / l1), -3.2, 1))]); }
      c.save(); c.beginPath(); c.rect(f.L, f.T - 4, f.R - f.L, f.B - f.T + 4); c.clip();
      line(c, A, C.cyan, 2); line(c, B, C.gold, 2); c.restore();
      line(c, [[f.X(P.t), f.T], [f.X(P.t), f.B]], C.mute, 1, [4, 4]);
      const placed = [], r = M.chain(Math.max(P.t, 1), P.T1, P.T2);
      label(c, t('ch1.cv.a'), f.X(12) + 4, f.Y(Math.log10(M.chain(12, P.T1, P.T2).a)) - 12, C.cyan, placed, f);
      label(c, t('ch1.cv.b'), f.X(120), f.Y(clip(Math.log10(M.chain(120, P.T1, P.T2).actB / l1), -3, 0)) + 14, C.gold, placed, f);
      void r;
      // the 400 atoms
      const gx = side ? cw + 16 : 16, gy = side ? 30 : ch + 26, gw = side ? w - cw - 28 : w - 32, gh = side ? h - 50 : h - ch - 36;
      const n = 20, cell = Math.min(gw / n, gh / n), ox = gx + (gw - cell * n) / 2, oy = gy + (gh - cell * n) / 2;
      c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch1.cv.grid'), ox, oy - 10);
      for (let i = 0; i < at.N0; i++) {
        const col = at.tA[i] > P.t ? C.cyan : at.tB[i] > P.t ? C.gold : C.dimfill;
        dot(c, ox + (i % n + 0.5) * cell, oy + (Math.floor(i / n) + 0.5) * cell, Math.max(1.5, cell * 0.36), col);
      }
    },
    text() {
      const P = st(), r = M.chain(P.t, P.T1, P.T2), at = atomsFor(P), k = M.countAt(at, P.t);
      put('#c1T1o', t('u.h', { v: P.T1 })); put('#c1T2o', t('u.h', { v: P.T2 })); put('#c1to', t('u.h', { v: P.t }));
      put('#c1A', pct(r.a, r.a < 0.1 ? 1 : 0));
      put('#c1B', P.t > 0 ? fmt(r.actB / r.actA, 2) : '0');
      const pk = M.daughterPeak(P.T1, P.T2);
      put('#c1Pk', t('u.h', { v: fmt(pk, 1) }));
      put('#c1Sim', t('u.of', { a: k.A, n: at.N0 }));
      putHTML('#c1Say', P.T1 > P.T2 ? t('ch1.say.eq', { pk: t('u.h', { v: fmt(pk, 0) }), r: fmt(M.eqRatio(P.T1, P.T2), 2) }) : t('ch1.say.noeq'));
    }
  });
  onIn(['c1T1', 'c1T2', 'c1t'], () => { sim.text(); sim.dirty = true; });
  $('#c1Seed').addEventListener('click', () => { seed++; sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch2: 40 chains from one neutron each ───────── */
{
  const cv = $('#c2Cv');
  let seed = 11, run = null, key = '';
  const get = () => { const k = num('c2K'); const kk = k + '/' + seed; if (kk !== key) { run = M.chains({ k, n: 40, G: 40, seed }); key = kk; } return { k, run }; };
  const sim = reg(cv, {
    draw() {
      const { k, run } = get();
      const { c, w, h } = fit(cv);
      let top = 1; for (const p of run.runs) for (const x of p) if (x > 0) top = Math.max(top, Math.log10(x));
      top = Math.max(top, 40 * Math.log10(k), 1) + 0.3; const bot = Math.min(0, 40 * Math.log10(k)) - 0.3;
      const f = frame(0, 0, w, h, [28, 14, 40, 44], 0, 40, bot, top);
      axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
      const xt = []; for (let g = 0; g <= 40; g += 10) xt.push([g, String(g)]); xTicks(c, f, xt);
      yTicks(c, f, logTicks(bot, top));
      for (const p of run.runs) {
        const pts = []; for (let g = 0; g < p.length; g++) { if (p[g] <= 0) { pts.push([f.X(g), f.B]); break; } pts.push([f.X(g), f.Y(Math.log10(p[g]))]); }
        c.globalAlpha = p[40] > 0 ? 0.95 : 0.4; line(c, pts, C.gold, p[40] > 0 ? 1.8 : 1); c.globalAlpha = 1;
      }
      line(c, [[f.X(0), f.Y(0)], [f.X(40), f.Y(40 * Math.log10(k))]], C.cyan, 2);
      const placed = []; label(c, t('ch2.cv.mean'), f.X(30), f.Y(30 * Math.log10(k)) - 14, C.cyan, placed, f);
    },
    text() {
      const { k, run } = get(), q = M.extinction(k);
      put('#c2Ko', fmt(k, 2));
      put('#c2Alive', t('u.of', { a: run.alive, n: run.n }));
      put('#c2Q', pct(1 - q, 1));
      put('#c2G40', times(Math.pow(k, 40)));
      const lg = 10000 * Math.log10(k); put('#c2Sec', Math.abs(lg) >= 6 ? pow10(lg) : times(Math.pow(10, lg)));
      const key2 = k < 0.995 ? 'sub' : k <= 1.005 ? 'crit' : 'super';
      putHTML('#c2Say', t('ch2.say.' + key2, { d: pct(1 - k, 0), a: run.alive, q: pct(1 - q, 1) }));
    }
  });
  onIn(['c2K'], () => { sim.text(); sim.dirty = true; });
  $('#c2Seed').addEventListener('click', () => { seed++; sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch3: slowing down ───────── */
{
  const cv = $('#c3Cv');
  let mod = 'H';
  const cache = {};
  const get = m => cache[m] || (cache[m] = { paths: M.slowDown(M.MODS[m], 3, 6, 3000).paths, mean: M.slowDown(M.MODS[m], 5, 200, 3000).mean });
  const sim = reg(cv, {
    draw() {
      const A = M.MODS[mod], d = get(mod);
      const { c, w, h } = fit(cv);
      let mx = 1; for (const p of d.paths) mx = Math.max(mx, p.length - 1);
      const y0 = Math.log10(M.ETH) - 0.6, y1 = Math.log10(M.E0) + 0.3;
      const f = frame(0, 0, w, h, [28, 14, 40, 50], 0, mx * 1.05, y0, y1);
      axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      const step = mx > 1000 ? 500 : mx > 200 ? 50 : mx > 40 ? 10 : 5;
      const xt = []; for (let x = 0; x <= mx; x += step) xt.push([x, fmt(x, 0)]); xTicks(c, f, xt);
      yTicks(c, f, logTicks(y0, y1).filter(([e]) => e % 2 === 0));
      line(c, [[f.L, f.Y(Math.log10(M.ETH))], [f.R, f.Y(Math.log10(M.ETH))]], C.mute, 1, [4, 4]);
      const cols = [C.gold, C.cyan, C.green, C.violet, C.red, C.ink];
      d.paths.forEach((p, j) => line(c, p.map((E, i) => [f.X(i), f.Y(Math.log10(Math.max(E, 1e-3)))]), cols[j], 1.5));
      const placed = []; label(c, t('ch3.cv.th'), f.R - 4, f.Y(Math.log10(M.ETH)) + 14, C.mute, placed, f, 'right');
      void A;
    },
    text() {
      const A = M.MODS[mod], d = get(mod), n = M.collisions(A);
      put('#c3Xi', fmt(M.xi(A), 3)); put('#c3N', t('u.n', { v: fmt(n, 1) })); put('#c3Mc', t('u.n', { v: fmt(d.mean, 1) })); put('#c3Max', pct(M.maxLoss(A), 1));
      putHTML('#c3Say', t('ch3.say.' + mod, { n: fmt(n, 0) }));
      $$('#lab3 .btn[data-m]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.m === mod)));
    }
  });
  $$('#lab3 .btn[data-m]').forEach(b => b.addEventListener('click', () => { mod = b.dataset.m; sim.text(); sim.dirty = true; }));
  langHooks.push(() => sim.text());
}

/* ───────── ch4: point kinetics ───────── */
{
  const cv = $('#c4Cv'), K = M.KIN;
  const st = () => ({ rho: num('c4R') * 1e-5, del: $('#c4Del').checked });
  const sim = reg(cv, {
    draw() {
      const P = st();
      const { c, w, h } = fit(cv);
      const side = w >= 600, pw = side ? w / 2 : w, ph = side ? h : h / 2;
      // left: n(t)
      const top = clip(Math.ceil(Math.log10(Math.max(M.stepN(P.rho, 60), 1)) * 1.2 + 0.2), 1, 6);
      const f = frame(0, 0, pw, ph, [28, 14, 40, 44], 0, 60, -0.05 * top, top);
      axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      xTicks(c, f, [[0, '0'], [20, '20'], [40, '40'], [60, '60']]);
      yTicks(c, f, top <= 1 ? [[0, '1'], [Math.log10(2), '2'], [Math.log10(5), '5'], [1, '10']] : logTicks(0, top));
      c.save(); c.beginPath(); c.rect(f.L, f.T - 4, f.R - f.L, f.B - f.T + 4); c.clip();
      const W = [], O = [];
      for (let i = 0; i <= 300; i++) { const tt = 60 * i / 300; W.push([f.X(tt), f.Y(clip(Math.log10(M.stepN(P.rho, tt)), -1, 7))]); if (P.rho / K.Lam * tt / Math.LN10 < 8) O.push([f.X(tt), f.Y(clip(P.rho / K.Lam * tt / Math.LN10, -1, 7))]); }
      line(c, O, C.red, 2, [5, 4]);
      if (P.del) line(c, W, C.gold, 2.2);
      c.restore();
      const placed = [];
      if (P.del) label(c, t('ch4.cv.with'), f.X(36), f.Y(clip(Math.log10(M.stepN(P.rho, 36)), 0, 6)) - 14, C.gold, placed, f);
      label(c, t('ch4.cv.without'), f.L + 30, f.T + 10, C.red, placed, f);
      // right: period vs reactivity
      const g = side ? frame(pw, 0, pw, h, [28, 14, 40, 50], 1, Math.log10(800), -3.5, 4) : frame(0, ph, w, ph, [28, 14, 40, 50], 1, Math.log10(800), -3.5, 4);
      axes(c, g, t('ch4.cv.x2'), t('ch4.cv.y2'));
      xTicks(c, g, [[1, '10'], [2, '100'], [Math.log10(650), '650']]); yTicks(c, g, logTicks(-3, 4));
      const Pd = [], Pp = [];
      for (let i = 0; i <= 120; i++) { const lr = 1 + (Math.log10(800) - 1) * i / 120, r = Math.pow(10, lr) * 1e-5; Pd.push([g.X(lr), g.Y(clip(Math.log10(M.period(r)), -3.6, 4.1))]); Pp.push([g.X(lr), g.Y(clip(Math.log10(M.period(r, null, false)), -3.6, 4.1))]); }
      line(c, Pp, C.red, 2, [5, 4]); line(c, Pd, C.gold, 2.2);
      const bx = g.X(Math.log10(650)); line(c, [[bx, g.T], [bx, g.B]], C.mute, 1, [3, 3]);
      const pl2 = []; label(c, t('ch4.cv.beta'), bx - 6, g.T + 8, C.mute, pl2, g, 'right');
      const lr = Math.log10(P.rho / 1e-5);
      dot(c, g.X(lr), g.Y(clip(Math.log10(M.period(P.rho, null, P.del)), -3.5, 4)), 5, P.del ? C.gold : C.red);
    },
    text() {
      const P = st(), pcm = Math.round(P.rho / 1e-5);
      const T = M.period(P.rho), Tp = M.period(P.rho, null, false);
      put('#c4Ro', t('u.pcm', { v: pcm }));
      put('#c4D', t('u.dollar', { v: fmt(P.rho / K.beta, 2) }));
      put('#c4T', secs(T)); put('#c4Tp', secs(Tp));
      put('#c4J', P.rho < K.beta ? times(M.promptJump(P.rho)) : '—');
      const lg10 = P.del ? Math.log10(M.stepN(P.rho, 10)) : P.rho / K.Lam * 10 / Math.LN10;
      put('#c4N', lg10 >= 6 ? pow10(lg10) : times(Math.pow(10, lg10)));
      const v = { r: t('u.pcm', { v: pcm }), d: fmt(P.rho / K.beta, 2), j: times(M.promptJump(P.rho)), T: secs(P.del ? T : Tp) };
      const key = !P.del ? 'off' : P.rho >= K.beta ? 'prompt' : P.rho >= 0.6 * K.beta ? 'fast' : 'slow';
      putHTML('#c4Say', t('ch4.say.' + key, v));
    }
  });
  onIn(['c4R'], () => { sim.text(); sim.dirty = true; });
  $('#c4Del').addEventListener('change', () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch5: temperature feedback ───────── */
{
  const cv = $('#c5Cv');
  let run = null, head = 0;
  const st = () => ({ alphaT: num('c5A') * 1e-5, rhoExt: num('c5R') * 1e-5 });
  function recompute() { run = M.feedbackRun(st()); head = reduce ? 120 : 0; }
  const sim = reg(cv, {
    tick(dt) { if (head < 120) { head = Math.min(120, head + dt * 20); sim.dirty = true; } },
    draw() {
      const { c, w, h } = fit(cv), P = st();
      const pts = run.out.filter(o => o.t <= head + 1e-9);
      let nMax = 2; for (const o of run.out) nMax = Math.max(nMax, Math.min(o.n, 10));
      let dMax = 60; for (const o of run.out) dMax = Math.max(dMax, Math.min(o.th - M.FB.theta0, 2000));
      const f = frame(0, 0, w, h, [28, 50, 40, 44], 0, 120, 0, nMax * 1.08);
      axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
      xTicks(c, f, [[0, '0'], [30, '30'], [60, '60'], [90, '90'], [120, '120']]);
      const yt = []; for (let y = 0; y <= nMax; y += nMax > 5 ? 2 : 0.5) yt.push([y, fmt(y, nMax > 5 ? 0 : 1)]); yTicks(c, f, yt);
      const fr = Object.assign({}, f, { y0: 0, y1: dMax * 1.08, Y: y => f.B - (f.B - f.T) * y / (dMax * 1.08) });
      const ytr = []; const stp = dMax > 600 ? 500 : dMax > 150 ? 100 : 20; for (let y = 0; y <= dMax; y += stp) ytr.push([y, fmt(y, 0)]); yTicks(c, fr, ytr, true);
      c.fillStyle = C.cyan; c.textAlign = 'right'; c.fillText(t('ch5.cv.y2'), f.R + 46, f.T - 10);
      c.save(); c.beginPath(); c.rect(f.L, f.T - 4, f.R - f.L, f.B - f.T + 4); c.clip();
      line(c, pts.map(o => [f.X(o.t), fr.Y(o.th - M.FB.theta0)]), C.cyan, 2);
      line(c, pts.map(o => [f.X(o.t), f.Y(Math.min(o.n, nMax * 1.2))]), C.gold, 2.2);
      c.restore();
      const placed = [];
      if (pts.length > 4) {
        const o = pts[Math.floor(pts.length * 0.7)];
        label(c, t('ch5.cv.n'), f.X(o.t), f.Y(Math.min(o.n, nMax)) - 14, C.gold, placed, f);
        label(c, t('ch5.cv.th'), f.X(o.t), fr.Y(o.th - M.FB.theta0) + 14, C.cyan, placed, f);
      }
      if (run.crit != null && head >= run.crit) { const x = f.X(run.crit); line(c, [[x, f.T], [x, f.B]], C.red, 1.5, [4, 3]); label(c, t('ch5.cv.crit'), x - 6, f.T + 8, C.red, placed, f, 'right'); }
      void P;
    },
    text() {
      const P = st(), s = M.feedbackSteady(P), pol = M.feedbackPoles(P);
      put('#c5Ao', fmt(num('c5A'), 1)); put('#c5Ro', t('u.pcm', { v: num('c5R') }));
      const ps = pol.im ? `${fmt(pol.re[0], 3)} ± ${fmt(pol.im, 3)}i` : `${fmt(pol.re[0], 3)}, ${fmt(pol.re[1], 3)}`;
      put('#c5N', s ? times(s.n) : t('u.inf'));
      put('#c5Th', s ? t('u.K', { v: fmt(s.dth, 0) }) : '—');
      put('#c5P', ps);
      put('#c5C', run.crit != null ? secs(run.crit) : '—');
      const key = P.alphaT < 0 ? 'neg' : P.alphaT === 0 ? 'zero' : 'pos';
      putHTML('#c5Say', t('ch5.say.' + key, { n: s ? times(s.n) : '', dth: s ? t('u.K', { v: fmt(s.dth, 0) }) : '', p: key === 'pos' ? fmt(pol.re[0], 3) : ps, c: run.crit != null ? secs(run.crit) : '—' }));
    }
  });
  recompute();
  onIn(['c5A', 'c5R'], () => { recompute(); sim.text(); sim.dirty = true; });
  $('#c5Run').addEventListener('click', () => { head = reduce ? 120 : 0; sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch6: decay heat ───────── */
{
  const cv = $('#c6Cv'), YEAR = 31536000;
  const st = () => ({ t: Math.pow(10, num('c6T') / 20), op: num('c6Op') * 86400, P: num('c6P') });
  const ticks = [[0, 's'], [Math.log10(60), 'm'], [Math.log10(3600), 'h'], [Math.log10(86400), 'd'], [Math.log10(604800), 'w'], [Math.log10(2592000), 'mo'], [Math.log10(YEAR), 'y']];
  const sim = reg(cv, {
    draw() {
      const P = st();
      const { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [28, 14, 40, 48], 0, 7.5, -4.2, -0.9);
      axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
      xTicks(c, f, ticks.map(([x, k]) => [x, t('ch6.cv.tick.' + k)]));
      yTicks(c, f, [[-4, '0.01%'], [-3, '0.1%'], [-2, '1%'], [-1, '10%']]);
      const pts = []; for (let i = 0; i <= 200; i++) { const lx = 7.5 * i / 200, fr = M.decayHeat(Math.pow(10, lx), P.op); if (fr > 0) pts.push([f.X(lx), f.Y(clip(Math.log10(fr), -4.5, 0))]); }
      line(c, pts, C.gold, 2.2);
      const lx = Math.log10(P.t), fr = M.decayHeat(P.t, P.op);
      line(c, [[f.X(lx), f.T], [f.X(lx), f.B]], C.mute, 1, [4, 4]);
      if (fr > 0) dot(c, f.X(lx), f.Y(clip(Math.log10(fr), -4.2, -0.9)), 5, C.gold);
    },
    text() {
      const P = st(), fr = M.decayHeat(P.t, P.op), mw = fr * P.P, b = M.boilOff(mw);
      put('#c6To', dur(P.t)); put('#c6Opo', t('u.d', { v: num('c6Op') })); put('#c6Po', t('u.mw', { v: fmt(P.P, 0) }));
      put('#c6F', pct(fr, fr < 0.01 ? 2 : 1)); put('#c6Mw', t('u.mw', { v: fmt(mw, mw < 10 ? 1 : 0) })); put('#c6B', t('u.th', { v: fmt(b, b < 10 ? 1 : 0) }));
      const key = P.t < 60 ? 'early' : P.t < 86400 ? 'hours' : P.t < 30 * 86400 ? 'days' : 'long';
      putHTML('#c6Say', t('ch6.say.' + key, { f: pct(fr, 1), mw: t('u.mw', { v: fmt(mw, mw < 10 ? 1 : 0) }), t: dur(P.t), b: t('u.th', { v: fmt(b, 0) }) }));
    }
  });
  onIn(['c6T', 'c6Op', 'c6P'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch7: spent fuel ───────── */
{
  const cv = $('#c7Cv');
  const COL = { sr90: C.red, cs137: C.gold, am241: C.green, pu240: C.violet, pu239: C.cyan, tc99: '#e7a6d8', np237: '#c9c27a', i129: C.ink };
  const st = () => ({ y: Math.pow(10, num('c7T') / 20), b: num('c7B') });
  const sim = reg(cv, {
    draw() {
      const P = st();
      const { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [28, 14, 40, 48], 0, 7, -10, -1);
      axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
      xTicks(c, f, logTicks(0, 7)); yTicks(c, f, logTicks(-10, -1).filter(([e]) => e % 2 === 0));
      const loud = M.loudest(P.y);
      c.save(); c.beginPath(); c.rect(f.L, f.T - 4, f.R - f.L, f.B - f.T + 4); c.clip();
      for (const k of M.NUCS) {
        const pts = []; for (let i = 0; i <= 160; i++) { const lx = 7 * i / 160, a = M.activityAt(k, Math.pow(10, lx)); pts.push([f.X(lx), f.Y(a > 0 ? clip(Math.log10(a), -11, 0) : -11)]); }
        line(c, pts, COL[k], k === loud ? 3 : 1.3);
      }
      c.restore();
      const placed = [];
      for (const k of M.NUCS) {
        const tau = Math.min(M.HALF[k] / M.LN2, 3e6);
        const lx = Math.log10(tau), a = M.activityAt(k, tau);
        label(c, t('ch7.nuc.' + k), f.X(lx) - 20, f.Y(Math.log10(a)) - 12, COL[k], placed, f);
      }
      const lx = Math.log10(P.y); line(c, [[f.X(lx), f.T], [f.X(lx), f.B]], C.mute, 1, [4, 4]);
    },
    text() {
      const P = st(), loud = M.loudest(P.y), sf = M.spentFuel({ burnup: P.b }), cs = M.remaining(P.y, M.HALF.cs137);
      put('#c7To', yrs(P.y)); put('#c7Bo', fmt(P.b, 0));
      put('#c7L', t('ch7.nuc.' + loud));
      put('#c7Cs', cs < 1e-6 ? '≈ 0' : pct(cs, cs < 0.01 ? 3 : cs < 0.1 ? 1 : 0));
      put('#c7M', t('u.t', { v: fmt(sf.tonnes, 1) })); put('#c7Fi', pct(sf.share, 1));
      putHTML('#c7Say', t('ch7.say.t', { t: fmt(P.y, P.y < 10 ? 1 : 0), n: t('ch7.nuc.' + loud), h: fmt(M.HALF[loud], 0) }));
    }
  });
  onIn(['c7T', 'c7B'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch8: cost ───────── */
{
  const cv = $('#c8Cv');
  const st = () => ({ overnight: num('c8C'), years: num('c8Y'), r: num('c8R') / 100 });
  const sim = reg(cv, {
    draw() {
      const P = st();
      const { c, w, h } = fit(cv);
      const top = M.lcoe(Object.assign({}, P, { years: 15 })).total;
      const f = frame(0, 0, w, h, [28, 14, 40, 48], 3, 15, 0, Math.max(100, top * 1.1));
      axes(c, f, t('ch8.cv.x'), t('ch8.cv.y'));
      const xt = []; for (let y = 3; y <= 15; y += 2) xt.push([y, String(y)]); xTicks(c, f, xt);
      const yt = []; const stp = f.y1 > 300 ? 100 : 50; for (let y = 0; y <= f.y1; y += stp) yt.push([y, String(y)]); yTicks(c, f, yt);
      const pts = []; for (let y = 3; y <= 15; y++) pts.push([f.X(y), f.Y(M.lcoe(Object.assign({}, P, { years: y })).total)]);
      line(c, pts, C.gold, 2.2); pts.forEach(([x, y]) => dot(c, x, y, 2.5, C.gold));
      const om = M.COST.om; line(c, [[f.L, f.Y(om)], [f.R, f.Y(om)]], C.cyan, 1, [4, 4]);
      const L = M.lcoe(P); dot(c, f.X(P.years), f.Y(L.total), 5, C.gold);
      const placed = []; label(c, t('ch8.cv.now'), f.X(P.years) + 8, f.Y(L.total) - 14, C.gold, placed, f);
    },
    text() {
      const P = st(), L = M.lcoe(P);
      put('#c8Co', t('u.kw', { v: fmt(P.overnight, 0) })); put('#c8Yo', String(P.years)); put('#c8Ro', pct(P.r, 1));
      put('#c8K', t('u.kw', { v: fmt(L.K, 0) })); put('#c8I', pct(L.idc / L.K, 0)); put('#c8L', t('u.mwh', { v: fmt(L.total, 0) })); put('#c8Cp', pct(L.capShare, 0));
      putHTML('#c8Say', t('ch8.say.l', { y: P.years, r: pct(P.r, 1), k: t('u.kw', { v: fmt(L.K, 0) }), idc: pct(L.idc / L.K, 0), l: t('u.mwh', { v: fmt(L.total, 0) }), cap: pct(L.capShare, 0) }));
    }
  });
  onIn(['c8C', 'c8Y', 'c8R'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
