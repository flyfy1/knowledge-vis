/* Why bridges stand: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows physics/modern/how-a-reactor-stays-critical/app.js. */
(() => {
'use strict';
const M = window.BridgeModels;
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
const kn = (x, d) => t('u.kn', { v: fmt(x, d == null ? (Math.abs(x) < 10 || Math.abs(x - Math.round(x)) > 0.05 ? 1 : 0) : d) });
const sig2 = x => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return fmt(x, Math.max(0, 1 - e)); };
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
function group(ids, init, fn) {
  let cur = init;
  const set = v => { cur = v; ids.forEach(([id, val]) => document.getElementById(id).setAttribute('aria-pressed', String(val === v))); fn(v); };
  ids.forEach(([id, val]) => document.getElementById(id).addEventListener('click', () => set(val)));
  ids.forEach(([id, val]) => document.getElementById(id).setAttribute('aria-pressed', String(val === init)));
  return { get: () => cur, set };
}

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
function yTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'right'; let lastY = Infinity;
  for (const [y, s] of items) { const py = f.Y(y); if (py > lastY - 14 || py < f.T - 2 || py > f.B + 2) continue; c.fillText(s, f.L - 6, py); lastY = py; c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, py); c.lineTo(f.R, py); c.stroke(); }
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
const supNum = n => (n < 0 ? '⁻' : '') + String(Math.abs(n)).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('');
const logTicks = (a, b) => { const r = []; for (let e = Math.ceil(a); e <= Math.floor(b); e++) r.push([e, e === 0 ? '1' : e === 1 ? '10' : e === 2 ? '100' : e === 3 ? '1000' : '10' + supNum(e)]); return r; };

/* ───────── ch1: the truss ───────── */
{
  const cv = $('#c1Cv');
  let type = 'pratt';
  const st = () => ({ k: num('c1K'), P: num('c1P'), d: num('c1D') });
  const solveNow = () => { const P = st(); return M.trussSolve({ type }, M.trussLoads({}, P.d, P.P, P.k)); };
  const sim = reg(cv, {
    draw() {
      const P = st(), r = solveNow(), { J, mem } = r.g;
      const { c, w, h } = fit(cv);
      const span = M.TRUSS.N * M.TRUSS.a, ht = M.TRUSS.h;
      const sc = Math.min((w - 40) / span, (h - 110) / ht), ox = (w - span * sc) / 2, oy = 40 + ht * sc;
      const X = x => ox + x * sc, Y = y => oy - y * sc;
      const fmax = Math.max(1, ...mem.map(m => Math.abs(m.F)));
      for (const m of mem) {
        const a = J[m.a], b = J[m.b], z = Math.abs(m.F) < 1e-6;
        c.strokeStyle = z ? C.dimfill : m.F > 0 ? C.cyan : C.red;
        c.lineWidth = z ? 1.2 : 1.5 + 7 * Math.abs(m.F) / fmax;
        c.beginPath(); c.moveTo(X(a.x), Y(a.y)); c.lineTo(X(b.x), Y(b.y)); c.stroke();
      }
      for (const j of J) dot(c, X(j.x), Y(j.y), 3.5, C.ink);
      // supports
      c.fillStyle = C.mute;
      for (const x of [0, span]) { c.beginPath(); c.moveTo(X(x), Y(0) + 4); c.lineTo(X(x) - 9, Y(0) + 18); c.lineTo(X(x) + 9, Y(0) + 18); c.closePath(); c.fill(); }
      // loads
      for (let i = 1; i < M.TRUSS.N; i++) {
        const f = P.d + (i === P.k ? P.P : 0); if (f <= 0) continue;
        const len = 10 + 40 * f / 400, x = X(i * M.TRUSS.a), y0 = Y(0) + 6;
        c.strokeStyle = i === P.k ? C.gold : C.mute; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y0 + len); c.stroke();
        c.fillStyle = c.strokeStyle; c.beginPath(); c.moveTo(x, y0 + len + 6); c.lineTo(x - 5, y0 + len - 2); c.lineTo(x + 5, y0 + len - 2); c.closePath(); c.fill();
      }
      // reactions
      c.font = FONT; c.fillStyle = C.ink; c.textAlign = 'center';
      c.fillText(kn(r.R.y0), X(0), Y(0) + 32); c.fillText(kn(r.R.yN), X(span), Y(0) + 32);
      // legend
      c.textAlign = 'left'; let lx = 12; const ly = 16;
      for (const [col, key] of [[C.cyan, 'ch1.cv.ten'], [C.red, 'ch1.cv.com'], [C.dimfill, 'ch1.cv.zero']]) { c.fillStyle = col; c.fillRect(lx, ly - 4, 16, 8); c.fillStyle = C.mute; const s = t(key); c.fillText(s, lx + 22, ly); lx += 30 + c.measureText(s).width; }
    },
    text() {
      const P = st(), r = solveNow(), mem = r.mem;
      const top = Math.max(0, ...mem.filter(m => m.kind === 'top').map(m => -m.F));
      const dgs = mem.filter(m => m.kind === 'diag' && m.F !== 0), cls = dgs.every(m => m.F > 0) ? 'tens' : dgs.every(m => m.F < 0) ? 'comp' : 'mixed';
      const bot = Math.max(0, ...mem.filter(m => m.kind === 'bot').map(m => m.F));
      const dg = Math.max(0, ...mem.filter(m => m.kind === 'diag').map(m => Math.abs(m.F)));
      const z = mem.filter(m => m.F === 0).length;
      put('#c1Ko', t('u.node', { v: P.k })); put('#c1Po', kn(P.P, 0)); put('#c1Do', kn(P.d, 0));
      put('#c1R', kn(r.R.y0)); put('#c1Top', kn(top)); put('#c1Bot', kn(bot)); put('#c1Dg', kn(dg)); put('#c1Z', String(z));
      putHTML('#c1Say', t('ch1.say.' + cls, { top: kn(top), bot: kn(bot), z }));
    }
  });
  group([['c1Pr', 'pratt'], ['c1Ho', 'howe']], 'pratt', v => { type = v; sim.text(); sim.dirty = true; });
  onIn(['c1K', 'c1P', 'c1D'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch2: the beam ───────── */
{
  const cv = $('#c2Cv');
  let sec = 'sq';
  const st = () => ({ a: num('c2A'), P: num('c2P'), L: M.BEAM.L });
  const sim = reg(cv, {
    draw() {
      const P = st(), S = M.section(M.SECTIONS[sec]);
      const { c, w, h } = fit(cv);
      const side = w >= 560, bw = side ? w * 0.7 : w, sh = side ? h : h * 0.68;
      const f = frame(0, 0, bw, sh * 0.5, [26, 16, 10, 16], 0, P.L, -1, 1);
      // beam, deflected (scaled so the largest of the three sections' deflections fits)
      const dmax = Math.max(1e-9, M.maxDeflect({ L: P.L, P: 100, a: 3 }, M.section(M.SECTIONS.sq).I));
      const k = 0.9 / dmax, pts = [], base = [];
      for (let i = 0; i <= 60; i++) { const x = P.L * i / 60; pts.push([f.X(x), f.Y(-Math.min(1, M.deflect(x, P, S.I) * k))]); base.push([f.X(x), f.Y(0)]); }
      line(c, base, C.dimfill, 1, [4, 4]); line(c, pts, C.cyan, 4);
      c.fillStyle = C.mute; for (const x of [0, P.L]) { c.beginPath(); c.moveTo(f.X(x), f.Y(0) + 3); c.lineTo(f.X(x) - 8, f.Y(0) + 15); c.lineTo(f.X(x) + 8, f.Y(0) + 15); c.closePath(); c.fill(); }
      const ax = f.X(P.a); c.strokeStyle = C.gold; c.lineWidth = 2; c.beginPath(); c.moveTo(ax, f.T - 18); c.lineTo(ax, f.Y(0) - 8); c.stroke();
      c.fillStyle = C.gold; c.beginPath(); c.moveTo(ax, f.Y(0) - 2); c.lineTo(ax - 5, f.Y(0) - 10); c.lineTo(ax + 5, f.Y(0) - 10); c.closePath(); c.fill();
      c.fillStyle = C.mute; c.textAlign = 'left'; c.font = FONT; c.fillText(t('ch2.cv.beam'), f.L, f.T - 14);
      // moment diagram
      const Mmax = 100 * 1.5 * 4.5 / 6; // largest possible on the sliders
      const g = frame(0, sh * 0.5, bw, sh * 0.5, [22, 16, 12, 16], 0, P.L, 0, Mmax);
      const mp = [[g.X(0), g.Y(0)]]; for (let i = 0; i <= 120; i++) { const x = P.L * i / 120; mp.push([g.X(x), g.Y(M.moment(x, P))]); } mp.push([g.X(P.L), g.Y(0)]);
      c.fillStyle = 'rgba(233,185,73,.18)'; c.beginPath(); mp.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fill();
      line(c, mp.slice(1, -1), C.gold, 2);
      line(c, [[g.L, g.Y(0)], [g.R, g.Y(0)]], C.line, 1);
      c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch2.cv.M'), g.L, g.T - 8);
      const placed = []; label(c, t('u.knm', { v: fmt(M.mMax(P), 1) }), g.X(P.a) + 6, g.Y(M.mMax(P)) - 2, C.gold, placed, g);
      // section with stress distribution
      const sx = side ? bw + 10 : 0, sy = side ? 20 : sh + 10, sw = side ? w - bw - 20 : w, shh = side ? h - 40 : h - sh - 20;
      c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch2.cv.sec'), sx + 4, sy);
      const D = M.SECTIONS[sec], H = S.H, sc = Math.min((shh - 20) / 400, (sw * 0.45) / 200), cx = sx + sw * 0.3, cy = sy + 14 + shh / 2;
      c.fillStyle = C.dimfill; c.strokeStyle = C.ink; c.lineWidth = 1;
      if (D.kind === 'rect') { c.fillRect(cx - D.b * sc / 2, cy - D.h * sc / 2, D.b * sc, D.h * sc); c.strokeRect(cx - D.b * sc / 2, cy - D.h * sc / 2, D.b * sc, D.h * sc); }
      else { c.fillRect(cx - D.bf * sc / 2, cy - H * sc / 2, D.bf * sc, D.tf * sc); c.fillRect(cx - D.bf * sc / 2, cy + H * sc / 2 - D.tf * sc, D.bf * sc, D.tf * sc); c.fillRect(cx - D.tw * sc / 2, cy - H * sc / 2, D.tw * sc, H * sc); }
      const s = M.stress(M.mMax(P), S.S), sx0 = sx + sw * 0.72, len = Math.min(sw * 0.25, 60) * Math.min(1, s / 500);
      c.strokeStyle = C.mute; c.beginPath(); c.moveTo(sx0, cy - H * sc / 2); c.lineTo(sx0, cy + H * sc / 2); c.stroke();
      c.fillStyle = 'rgba(240,122,109,.45)'; c.beginPath(); c.moveTo(sx0, cy); c.lineTo(sx0 - len, cy - H * sc / 2); c.lineTo(sx0, cy - H * sc / 2); c.closePath(); c.fill();
      c.fillStyle = 'rgba(99,199,230,.45)'; c.beginPath(); c.moveTo(sx0, cy); c.lineTo(sx0 + len, cy + H * sc / 2); c.lineTo(sx0, cy + H * sc / 2); c.closePath(); c.fill();
      line(c, [[sx + 4, cy], [sx + sw - 4, cy]], C.line, 1, [3, 3]);
    },
    text() {
      const P = st(), S = M.section(M.SECTIONS[sec]), s = M.stress(M.mMax(P), S.S), d = M.maxDeflect(P, S.I);
      put('#c2Ao', t('u.m', { v: fmt(P.a, 1) })); put('#c2Po', kn(P.P, 0));
      put('#c2M', t('u.knm', { v: fmt(M.mMax(P), 1) })); put('#c2I', t('u.cm4', { v: fmt(S.I / 1e4, 0) }));
      put('#c2S', t('u.mpa', { v: fmt(s, 0) })); put('#c2D', t('u.mm', { v: fmt(d, d < 10 ? 1 : 0) }));
      putHTML('#c2Say', t(s > M.STEEL.fy ? 'ch2.say.yield' : 'ch2.say.ok', { s: t('u.mpa', { v: fmt(s, 0) }), d: t('u.mm', { v: fmt(d, d < 10 ? 1 : 0) }) }));
    }
  });
  group([['c2Sq', 'sq'], ['c2Tl', 'tall'], ['c2Ib', 'ibeam']], 'sq', v => { sec = v; sim.text(); sim.dirty = true; });
  onIn(['c2A', 'c2P'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch3: the column ───────── */
{
  const cv = $('#c3Cv');
  let K = 1;
  const st = () => ({ L: num('c3L'), d: num('c3D'), K, fr: num('c3F') / 100 });
  const sim = reg(cv, {
    draw() {
      const P = st(), col = M.column(P);
      const { c, w, h } = fit(cv);
      const cw = Math.min(110, w * 0.25);
      // column (bow exaggerated)
      const top = 24, bot = h - 30, x0 = cw / 2 + 6, bowmm = M.bow(P, P.fr * col.Pcr), amp = Math.min(cw / 2 - 6, 4 + bowmm * 0.8);
      const pts = []; for (let i = 0; i <= 40; i++) { const s = i / 40; let shape;
        if (K === 1) shape = Math.sin(Math.PI * s); else if (K === 0.5) shape = (1 - Math.cos(2 * Math.PI * s)) / 2; else shape = 1 - Math.cos(Math.PI * s / 2);
        pts.push([x0 + amp * shape, bot - (bot - top) * s]); }
      line(c, [[x0, top], [x0, bot]], C.dimfill, 1, [3, 3]);
      line(c, pts, C.red, Math.max(3, Math.min(10, P.d / 10)));
      c.fillStyle = C.mute; c.fillRect(x0 - 20, bot, 40, 5); if (K !== 2) c.fillRect(x0 - 20, top - 5, 40, 5);
      c.fillStyle = C.gold; c.beginPath(); const tx = pts[pts.length - 1][0]; c.moveTo(tx, top - 2); c.lineTo(tx - 6, top - 14); c.lineTo(tx + 6, top - 14); c.closePath(); c.fill();
      // capacity chart
      const Lmax = 6, yTop = Math.max(col.Py * 1.15, 50);
      const f = frame(cw + 10, 0, w - cw - 10, h, [26, 14, 40, 52], 0, Lmax, 0, yTop);
      axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      const xt = []; for (let x = 0; x <= Lmax; x++) xt.push([x, String(x)]); xTicks(c, f, xt);
      const step = yTop > 2000 ? 500 : yTop > 800 ? 200 : yTop > 300 ? 100 : 50; const yt = []; for (let y = 0; y <= yTop; y += step) yt.push([y, String(y)]); yTicks(c, f, yt);
      const eu = [], re = []; for (let i = 1; i <= 120; i++) { const L = 0.2 + (Lmax - 0.2) * i / 120, q = M.column(Object.assign({}, P, { L })); eu.push([f.X(L), f.Y(Math.min(q.Pcr, yTop * 1.5))]); re.push([f.X(L), f.Y(q.Pfail)]); }
      c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T); c.clip();
      line(c, eu, C.cyan, 2); line(c, [[f.L, f.Y(col.Py)], [f.R, f.Y(col.Py)]], C.red, 1.5, [5, 4]); line(c, re, C.gold, 2.4); c.restore();
      dot(c, f.X(P.L), f.Y(col.Pfail), 5, C.gold);
      const placed = [];
      label(c, t('ch3.cv.squash'), f.R - 4, f.Y(col.Py) - 10, C.red, placed, f, 'right');
      const lx = Math.min(Lmax * 0.85, Math.max(1.2, P.L + 0.6)), q = M.column(Object.assign({}, P, { L: lx }));
      label(c, t('ch3.cv.euler'), f.X(lx) + 6, f.Y(Math.min(q.Pcr, yTop)) - 12, C.cyan, placed, f);
      label(c, t('ch3.cv.real'), f.X(P.L) + 8, f.Y(col.Pfail) + 14, C.gold, placed, f);
    },
    text() {
      const P = st(), col = M.column(P), b = M.bow(P, P.fr * col.Pcr);
      put('#c3Lo', t('u.m', { v: fmt(P.L, 1) })); put('#c3Do', t('u.mm', { v: fmt(P.d, 0) })); put('#c3Fo', pct(P.fr));
      put('#c3Lam', fmt(col.lam, 0)); put('#c3Pcr', kn(col.Pcr)); put('#c3Py', kn(col.Py)); put('#c3Pf', kn(col.Pfail)); put('#c3Bow', t('u.mm', { v: fmt(b, 1) }));
      putHTML('#c3Say', t('ch3.say.' + col.mode, { pcr: kn(col.Pcr), py: kn(col.Py), pf: kn(col.Pfail) }));
    }
  });
  group([['c3Kp', 1], ['c3Kf', 0.5], ['c3Kc', 2]], 1, v => { K = v; sim.text(); sim.dirty = true; });
  onIn(['c3L', 'c3D', 'c3F'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch4: chain and arch ───────── */
{
  const cv = $('#c4Cv');
  let mode = 'hang', shape = 'parabola';
  const sim = reg(cv, {
    draw() {
      const n = num('c4N');
      const { c, w, h } = fit(cv);
      const sp = Math.min(w - 60, (h - 70) / 0.55), ox = (w - sp) / 2, base = mode === 'hang' ? 40 : h - 30;
      const X = x => ox + x * sp, Y = y => mode === 'hang' ? base + y * sp : base - y * sp;
      const curve = fn => { const p = []; for (let i = 0; i <= 100; i++) { const x = i / 100; p.push([X(x), Y(fn(x))]); } return p; };
      c.fillStyle = C.mute; c.fillRect(X(0) - 14, base - 6, 14, 12); c.fillRect(X(1), base - 6, 14, 12);
      const placed = [], fr = { L: 0, R: w, T: 0, B: h };
      if (mode === 'hang') {
        line(c, curve(x => M.parabolaY(x, n)), C.gold, 1.5, [6, 4]);
        line(c, curve(x => M.catenaryY(x, n)), C.cyan, 3);
        label(c, t('ch4.cv.cat'), X(0.5) + 8, Y(n) + 16, C.cyan, placed, fr);
        label(c, t('ch4.cv.par'), X(0.5) + 8, Y(n) + 32, C.gold, placed, fr);
      } else {
        line(c, curve(x => M.parabolaY(x, n)), C.gold, 1.5, [6, 4]);
        const col = shape === 'parabola' ? C.red : C.violet;
        line(c, curve(x => M.archY(x, n, shape)), col, 4);
        // deck and load arrows
        line(c, [[X(0), Y(n) - 14], [X(1), Y(n) - 14]], C.ink, 2);
        c.strokeStyle = C.mute; c.lineWidth = 1; for (let i = 1; i < 10; i++) { const x = X(i / 10); c.beginPath(); c.moveTo(x, Y(n) - 34); c.lineTo(x, Y(n) - 18); c.stroke(); }
        label(c, t('ch4.cv.thrust'), X(0.5) + 8, Y(n) + 18, C.gold, placed, fr);
      }
      // horizontal-force arrows at the supports
      const Hc = M.cable(n, 'deck').H, al = Math.min(60, 10 + 20 * Hc);
      c.strokeStyle = C.green; c.lineWidth = 2;
      const dir = mode === 'hang' ? -1 : 1;
      c.beginPath(); c.moveTo(X(0), base); c.lineTo(X(0) + dir * -al, base); c.stroke();
      c.beginPath(); c.moveTo(X(1), base); c.lineTo(X(1) - dir * -al, base); c.stroke();
      label(c, t('ch4.cv.H'), X(1) - 40, base + (mode === 'hang' ? -14 : 16), C.green, placed, fr);
    },
    text() {
      const n = num('c4N'), cb = M.cable(n, 'deck'); // the readouts are the suspension-bridge numbers of the prose (uniform deck load)
      put('#c4No', fmt(n, 2));
      put('#c4H', fmt(cb.H / cb.W, 2)); put('#c4T', fmt(cb.T / cb.W, 2)); put('#c4G', pct(M.catParGap(n), 1));
      const m = mode === 'hang' ? 0 : M.archMaxM(n, shape); put('#c4M', fmt(m, 4));
      $('#c4Shapes').hidden = mode === 'hang';
      if (mode === 'hang') putHTML('#c4Say', t('ch4.say.hang', { n: fmt(n, 2), h: t('u.x', { v: fmt(cb.H / cb.W, 2) }) }));
      else if (m < 1e-9) putHTML('#c4Say', t('ch4.say.fun'));
      else putHTML('#c4Say', t('ch4.say.bend', { m: fmt(m, 4), r: pct(m / 0.125) }));
    }
  });
  group([['c4Hang', 'hang'], ['c4Arch', 'arch']], 'hang', v => { mode = v; sim.text(); sim.dirty = true; });
  group([['c4Par', 'parabola'], ['c4Cir', 'circle'], ['c4Pt', 'pointed']], 'parabola', v => { shape = v; sim.text(); sim.dirty = true; });
  onIn(['c4N'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch5: square–cube ───────── */
{
  const cv = $('#c5Cv');
  let mat = 'steel';
  const span = () => Math.pow(10, num('c5L'));
  const spanTxt = L => L >= 1000 ? t('u.km', { v: fmt(L / 1000, L < 10000 ? 1 : 0) }) : t('u.m', { v: fmt(L, 0) });
  const sim = reg(cv, {
    draw() {
      const L = span(), { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [28, 16, 40, 52], 1, 5, -1, 4);
      axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
      xTicks(c, f, logTicks(1, 5)); yTicks(c, f, logTicks(-1, 4));
      const MAT = M.MAT[mat], b = [], cb = [];
      for (let i = 0; i <= 100; i++) { const lg = 1 + 4 * i / 100, x = Math.pow(10, lg); b.push([f.X(lg), f.Y(Math.log10(M.beamSelfStress(x, mat)))]); cb.push([f.X(lg), f.Y(Math.log10(M.cableSelfStress(x, mat)))]); }
      c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T); c.clip();
      line(c, b, C.gold, 2.4); line(c, cb, C.cyan, 2.4);
      line(c, [[f.L, f.Y(Math.log10(MAT.beam))], [f.R, f.Y(Math.log10(MAT.beam))]], C.gold, 1, [5, 4]);
      line(c, [[f.L, f.Y(Math.log10(MAT.wire))], [f.R, f.Y(Math.log10(MAT.wire))]], C.cyan, 1, [5, 4]);
      c.restore();
      const lg = Math.log10(L); line(c, [[f.X(lg), f.T], [f.X(lg), f.B]], C.mute, 1, [3, 3]);
      dot(c, f.X(lg), f.Y(Math.log10(M.beamSelfStress(L, mat))), 4.5, C.gold); dot(c, f.X(lg), f.Y(Math.log10(M.cableSelfStress(L, mat))), 4.5, C.cyan);
      const placed = [];
      label(c, t('ch5.cv.beam'), f.X(1.3), f.Y(Math.log10(M.beamSelfStress(20, mat))) - 14, C.gold, placed, f);
      label(c, t('ch5.cv.cable'), f.X(2.4), f.Y(Math.log10(M.cableSelfStress(250, mat))) + 14, C.cyan, placed, f);
      label(c, t('ch5.cv.allow'), f.R - 4, f.Y(Math.log10(MAT.wire)) - 12, C.mute, placed, f, 'right');
    },
    text() {
      const L = span(), lb = M.leftForTraffic(L, 'beam', mat), lc = M.leftForTraffic(L, 'cable', mat);
      put('#c5Lo', spanTxt(L)); put('#c5B', pct(lb)); put('#c5C', pct(lc));
      put('#c5Bm', spanTxt(M.beamMaxSpan(mat))); put('#c5Cm', spanTxt(M.cableMaxSpan(mat)));
      const v = { L: spanTxt(L), b: pct(lb), c: pct(lc) };
      putHTML('#c5Say', t(lb > 0 ? 'ch5.say.both' : lc > 0 ? 'ch5.say.beamout' : 'ch5.say.allout', v));
    }
  });
  group([['c5St', 'steel'], ['c5Cf', 'cfrp']], 'steel', v => { mat = v; sim.text(); sim.dirty = true; });
  onIn(['c5L'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch6: footbridge, walkers, damper ───────── */
{
  const cv = $('#c6Cv');
  let sync = false;
  const st = () => ({ N: num('c6N'), fs: num('c6Fs'), mu: num('c6Mu') / 100 });
  const ampF = (fs, mu) => mu > 0 ? M.tmdAmp(fs, 1, { mu }) : M.sdofAmp(fs, 1);
  const stat = () => 1 / (M.FOOT.M * Math.pow(2 * Math.PI * M.FOOT.f, 2));
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv);
      const top = 1 / (2 * M.FOOT.z) * 1.1;
      const f = frame(0, 0, w, h, [28, 16, 40, 48], 1.4, 2.6, 0, top);
      axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
      const xt = []; for (let x = 1.4; x <= 2.61; x += 0.2) xt.push([x, fmt(x, 1)]); xTicks(c, f, xt);
      const yt = []; for (let y = 0; y <= top; y += 10) yt.push([y, String(y)]); yTicks(c, f, yt);
      const a = [], b = []; const mu = P.mu || 0.02;
      for (let i = 0; i <= 300; i++) { const fs = 1.4 + 1.2 * i / 300; a.push([f.X(fs), f.Y(M.sdofAmp(fs, 1) / stat())]); b.push([f.X(fs), f.Y(M.tmdAmp(fs, 1, { mu }) / stat())]); }
      line(c, a, C.red, 2); line(c, b, C.gold, P.mu > 0 ? 2.4 : 1.2, P.mu > 0 ? [] : [4, 4]);
      line(c, [[f.X(P.fs), f.T], [f.X(P.fs), f.B]], C.mute, 1, [3, 3]);
      dot(c, f.X(P.fs), f.Y(ampF(P.fs, P.mu) / stat()), 5, P.mu > 0 ? C.gold : C.red);
      const placed = [];
      label(c, t('ch6.cv.bare'), f.X(2.0) + 10, f.Y(top / 1.1) + 4, C.red, placed, f);
      label(c, t('ch6.cv.tmd'), f.X(2.25), f.Y(M.tmdAmp(2.25, 1, { mu }) / stat()) - 16, C.gold, placed, f);
    },
    text() {
      const P = st(), F = (sync ? P.N : Math.sqrt(P.N)) * M.FOOT.F1, w = 2 * Math.PI * P.fs;
      const X = ampF(P.fs, P.mu) * F, acc = X * w * w, amp = ampF(P.fs, P.mu) / stat();
      put('#c6No', t('u.n', { v: P.N })); put('#c6Fso', t('u.hz', { v: fmt(P.fs, 2) })); put('#c6Muo', t('u.pct', { v: fmt(P.mu * 100, 1) }));
      put('#c6Acc', t('u.acc', { v: fmt(acc, acc < 1 ? 2 : 1) })); put('#c6Amp', t('u.x', { v: fmt(amp, amp < 10 ? 1 : 0) }));
      if (P.mu > 0) { const dh = M.denHartog(P.mu); put('#c6Cut', '1/' + fmt(M.sdofAmp(M.FOOT.f, 1) / M.tmdPeak({ mu: P.mu }), 1)); put('#c6Tune', t('u.hz', { v: fmt(M.FOOT.f * dh.fr, 2) })); }
      else { put('#c6Cut', t('u.no')); put('#c6Tune', t('u.no')); }
      const v = { a: t('u.acc', { v: fmt(acc, acc < 1 ? 2 : 1) }), g: pct(acc / M.G) };
      putHTML('#c6Say', t(acc < 0.1 ? 'ch6.say.calm' : acc < 2 ? 'ch6.say.felt' : 'ch6.say.bad', v));
    }
  });
  group([['c6Rd', false], ['c6Sy', true]], false, v => { sync = v; sim.text(); sim.dirty = true; });
  onIn(['c6N', 'c6Fs', 'c6Mu'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch6 (lateral): negative damping ───────── */
{
  const cv = $('#c6xCv');
  const T = 60;
  let shown = reduce ? T : 0, run = null;
  const recompute = () => { run = M.latRun(num('c6xN'), T); shown = reduce ? T : 0; };
  recompute();
  const sim = reg(cv, {
    tick(dt) { if (shown < T) { shown = Math.min(T, shown + dt * 12); this.dirty = true; } },
    draw() {
      const { c, w, h } = fit(cv);
      const ymax = Math.max(1.2, Math.min(40, run.env(T) * 1.15));
      const f = frame(0, 0, w, h, [28, 16, 40, 48], 0, T, -ymax, ymax);
      axes(c, f, t('ch6.x.cv.x'), t('ch6.x.cv.y'));
      const xt = []; for (let x = 0; x <= T; x += 10) xt.push([x, String(x)]); xTicks(c, f, xt);
      const yt = []; const stp = ymax > 20 ? 10 : ymax > 5 ? 2 : ymax > 2 ? 1 : 0.5; for (let y = -Math.floor(ymax / stp) * stp; y <= ymax; y += stp) yt.push([y, fmt(y, stp < 1 ? 1 : 0)]); yTicks(c, f, yt);
      c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T); c.clip();
      const e1 = [], e2 = []; for (let i = 0; i <= 120; i++) { const s = T * i / 120; e1.push([f.X(s), f.Y(run.env(s))]); e2.push([f.X(s), f.Y(-run.env(s))]); }
      line(c, e1, C.mute, 1, [4, 4]); line(c, e2, C.mute, 1, [4, 4]);
      line(c, run.pts.filter(p => p[0] <= shown).map(([s, x]) => [f.X(s), f.Y(x)]), run.ze < 0 ? C.red : C.cyan, 1.6);
      c.restore();
    },
    text() {
      const N = num('c6xN'), ze = M.latDamping(N);
      put('#c6xNo', t('u.n', { v: N })); put('#c6xZ', t('u.pct', { v: fmt(ze * 100, 2) })); put('#c6xNc', t('u.n', { v: fmt(M.latCritical(), 0) }));
      put('#c6xX', t('u.mm', { v: fmt(run.env(T), 1) }));
      putHTML('#c6xSay', t(ze >= 0 ? 'ch6.x.say.stable' : 'ch6.x.say.unstable'));
    }
  });
  onIn(['c6xN'], () => { recompute(); sim.text(); sim.dirty = true; });
  document.getElementById('c6xRun').addEventListener('click', () => { shown = reduce ? T : 0; sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch7: reliability ───────── */
{
  const cv = $('#c7Cv');
  let tail = 'ln';
  const st = () => ({ gamma: num('c7G'), vS: num('c7VS'), vR: num('c7VR'), tail });
  const pfTxt = pf => pf < 1e-9 ? t('u.never') : pf < 0.001 ? t('u.pct', { v: fmt(pf * 100, Math.max(2, Math.ceil(-Math.log10(pf * 100)) + 1)) }) : t('u.pct', { v: fmt(pf * 100, pf < 0.01 ? 2 : 1) });
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv);
      const R = M.lnParams(P.gamma, P.vR), S = P.tail === 'ln' ? M.lnParams(1, P.vS) : M.gumParams(1, P.vS);
      const sPdf = x => P.tail === 'ln' ? M.lnPdf(x, S) : M.gumPdf(x, S);
      const xmax = Math.max(3, P.gamma * (1 + 3.5 * P.vR));
      let ymax = 0; for (let i = 1; i <= 300; i++) { const x = xmax * i / 300; ymax = Math.max(ymax, M.lnPdf(x, R), sPdf(x)); }
      const f = frame(0, 0, w, h, [24, 16, 40, 20], 0, xmax, 0, ymax * 1.1);
      axes(c, f, t('ch7.cv.x'), '');
      const xt = []; for (let x = 0; x <= xmax; x += 0.5) xt.push([x, fmt(x, 1)]); xTicks(c, f, xt);
      const a = [], b = [], ov = [];
      for (let i = 0; i <= 300; i++) { const x = xmax * i / 300, pr = M.lnPdf(x, R), ps = sPdf(x); a.push([f.X(x), f.Y(pr)]); b.push([f.X(x), f.Y(ps)]); ov.push([f.X(x), f.Y(Math.min(pr, ps))]); }
      c.fillStyle = 'rgba(233,185,73,.35)'; c.beginPath(); c.moveTo(f.L, f.B); ov.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(f.R, f.B); c.closePath(); c.fill();
      line(c, a, C.cyan, 2.2); line(c, b, C.red, 2.2);
      const placed = [];
      label(c, t('ch7.cv.S'), f.X(1) + 8, f.Y(sPdf(1)) - 10, C.red, placed, f);
      label(c, t('ch7.cv.R'), f.X(P.gamma) + 8, f.Y(M.lnPdf(P.gamma, R)) - 10, C.cyan, placed, f);
    },
    text() {
      const P = st(), r = M.pFail(P);
      put('#c7Go', t('u.x', { v: fmt(P.gamma, 2) })); put('#c7VSo', pct(P.vS)); put('#c7VRo', pct(P.vR));
      put('#c7Pf', pfTxt(r.pf)); put('#c7One', r.pf < 1e-9 ? t('u.never') : t('u.one', { v: fmt(Number((1 / r.pf).toPrecision(2)), 0) })); put('#c7B', fmt(r.beta, 2));
      putHTML('#c7Say', t(P.tail === 'ln' ? 'ch7.say.l' : 'ch7.say.gum', { g: fmt(P.gamma, 2), pf: pfTxt(r.pf), b: fmt(r.beta, 2) }));
    }
  });
  group([['c7Ln', 'ln'], ['c7Gu', 'gum']], 'ln', v => { tail = v; sim.text(); sim.dirty = true; });
  onIn(['c7G', 'c7VS', 'c7VR'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch7 (fatigue): S–N and Miner ───────── */
{
  const cv = $('#c7fCv');
  let C0 = 71;
  const st = () => ({ C: C0, ds: num('c7fDs'), perDay: num('c7fN') });
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [28, 16, 40, 48], 4, 9, 1, Math.log10(400));
      axes(c, f, t('ch7.f.cv.x'), t('ch7.f.cv.y'));
      xTicks(c, f, [[4, '10⁴'], [5, '10⁵'], [6, '10⁶'], [7, '10⁷'], [8, '10⁸'], [9, '10⁹']]);
      yTicks(c, f, [[1, '10'], [Math.log10(20), '20'], [Math.log10(50), '50'], [2, '100'], [Math.log10(200), '200']]);
      const pts = []; for (let i = 0; i <= 200; i++) { const lg = Math.log10(400) - (Math.log10(400) - 1) * i / 200, ds = Math.pow(10, lg), n = M.snCycles(ds, P.C); if (isFinite(n) && n < 1e9) pts.push([f.X(Math.log10(n)), f.Y(lg)]); }
      const cut = 0.549 * 0.737 * P.C;
      pts.push([f.X(8), f.Y(Math.log10(cut))]);
      line(c, pts, C.gold, 2.4); line(c, [[f.X(8), f.Y(Math.log10(cut))], [f.R, f.Y(Math.log10(cut))]], C.gold, 1.4, [5, 4]);
      const placed = [];
      label(c, t('ch7.f.cv.cut'), f.R - 4, f.Y(Math.log10(cut)) + 14, C.mute, placed, f, 'right');
      for (const [share, frac] of M.MIX) {
        const ds = P.ds * frac, n = M.snCycles(ds, P.C), x = isFinite(n) ? Math.min(9, Math.log10(n)) : 9;
        dot(c, f.X(x), f.Y(Math.log10(Math.max(10, ds))), 3 + 6 * share, isFinite(n) ? C.cyan : C.dimfill);
      }
    },
    text() {
      const P = st(), life = M.fatigueLife(P), n2 = M.snCycles(P.ds, P.C);
      const yrs = y => !isFinite(y) ? t('u.inf') : t('u.yr', { v: fmt(y, y < 10 ? 1 : 0) });
      put('#c7fDso', t('u.mpa', { v: fmt(P.ds, 0) })); put('#c7fNo', fmt(P.perDay, 0));
      put('#c7fL', yrs(life)); put('#c7fD', isFinite(life) ? pct(1 / life, 1 / life < 0.01 ? 2 : 1) : '0');
      put('#c7fN2', isFinite(n2) ? sig2(n2) : t('u.inf'));
      putHTML('#c7fSay', t(!isFinite(life) ? 'ch7.f.say.inf' : life < 100 ? 'ch7.f.say.short' : 'ch7.f.say.long', { y: yrs(life) }));
    }
  });
  group([['c7f36', 36], ['c7f71', 71], ['c7f112', 112]], 71, v => { C0 = v; sim.text(); sim.dirty = true; });
  onIn(['c7fDs', 'c7fN'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
