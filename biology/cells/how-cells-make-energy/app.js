/* How cells turn food into ATP: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.CellModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254', card: '#1a1f2b' };
const FONT = '12px -apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif';
const TAU = Math.PI * 2;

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
let last = 0;
function loop(now) {
  const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now;
  for (const s of sims) { if (!s.vis) continue; if (s.step && s.step(dt)) s.dirty = true; if (s.dirty) { s.dirty = false; s.draw(); } }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const setv = (id, v) => { document.getElementById(id).value = v; };
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));
const onTap = (id, fn) => document.getElementById(id).addEventListener('click', fn);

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
const disc = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
const label = (c, s, x, y, col = C.mute, al = 'left') => { c.font = FONT; c.textAlign = al; c.fillStyle = col; c.fillText(s, x, y); };
function rng(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
const pct = (x, d = 0) => u('pct', fmt(x * 100, d));

/* ───────── ch5: the proton battery ───────── */
(() => {
  const cv = $('#c5Cv'), Q = rng(7), spots = Array.from({ length: 120 }, () => [Q(), Q()]);
  const read = () => M.battery({ mv: num('c5V'), dpH: num('c5H'), m: radio('c5m') });
  function sync() {
    const b = read(), m = radio('c5m'), hot = b.zone === 'make' && b.pmf > 230;
    const k = m === 'chloro' && num('c5V') <= 20 && num('c5H') >= 3 ? 'bath' : hot ? 'high' : b.zone;
    put('#c5Vo', u('mv', num('c5V'))); put('#c5Ho', fmt(num('c5H'), 1));
    put('#c5P', u('mv', fmt(b.pmf))); put('#c5E', u('kj', fmt(b.each, 1))); put('#c5N', fmt(b.h, 1)); put('#c5G', `${fmt(b.got)} / ${u('kj', fmt(b.cost))}`);
    putHTML('#c5Say', t('ch5.say.' + k, { p: fmt(b.pmf), n: fmt(b.need), g: fmt(b.got), c: fmt(b.cost) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), b = read(), mv = num('c5V'), dp = num('c5H'), mem = Math.round((h - 92) / 2) + 6, bot = h - 80;
    c.fillStyle = 'rgba(240,122,109,.10)'; c.fillRect(0, 0, w, mem - 8); c.fillStyle = 'rgba(99,199,230,.07)'; c.fillRect(0, mem + 8, w, bot - mem - 8);
    c.fillStyle = C.dimfill; c.fillRect(0, mem - 8, w, 16);
    const nOut = Math.round(14 + dp * 24), nIn = Math.max(1, Math.round(14 - dp * 4));
    for (let i = 0; i < nOut; i++) disc(c, 8 + spots[i][0] * (w - 16), 30 + spots[i][1] * (mem - 62), 2.6, C.red);
    for (let i = 0; i < nIn; i++) disc(c, 8 + spots[119 - i][0] * (w - 16), mem + 32 + spots[119 - i][1] * Math.max(4, bot - mem - 62), 2.6, C.red);
    const nq = Math.round(mv / 200 * Math.floor(w / 18));
    c.lineWidth = 1.8; c.strokeStyle = C.gold;
    for (let i = 0; i < nq; i++) { const x = (i + 0.5) * w / nq; c.beginPath(); c.moveTo(x - 4, mem - 17); c.lineTo(x + 4, mem - 17); c.moveTo(x, mem - 21); c.lineTo(x, mem - 13); c.moveTo(x - 4, mem + 17); c.lineTo(x + 4, mem + 17); c.stroke(); }
    label(c, t('ch5.cv.out'), 8, 14, C.ink); label(c, t('ch5.cv.in'), 8, bot - 12, C.ink);
    const f = frame(w, h, [0, 14, 0, 14], 0, 460, 0, 1), y = h - 44;
    c.fillStyle = C.dimfill; c.fillRect(f.L, y, f.R - f.L, 14); c.fillStyle = C.gold; c.fillRect(f.L, y, f.X(mv) - f.L, 14); c.fillStyle = C.cyan; c.fillRect(f.X(mv), y, f.X(mv + b.chem) - f.X(mv), 14);
    legend(c, f.L, w - 8, h - 62, [[C.gold, t('ch5.cv.v'), 1], [C.cyan, t('ch5.cv.h'), 1]]);
    path(c, [[f.X(b.need), y - 5], [f.X(b.need), y + 19]], C.ink, 2); label(c, t('ch5.cv.need', { n: fmt(b.need) }), Math.max(f.L, f.X(b.need) - 20), y + 29, C.ink);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c5V', 'c5H'], go); onRadio('c5m', go); langHooks.push(sync); sync();
})();

/* ───────── ch6: the turning machine ───────── */
(() => {
  const cv = $('#c6Cv'), still = window.matchMedia('(prefers-reduced-motion: reduce)'), SPT = 6;   // seconds per turn on screen
  let turns = 0, run = false, goal = null;                   // goal: where a single step ends
  const ring = () => +radio('c6r'), dir = () => +radio('c6d');
  function sync() {
    const n = ring(), m = M.motor({ turns, ring: n }), mk = dir() > 0;
    put('#c6T', fmt(m.turns, 1)); put('#c6P', fmt(m.protons)); put('#c6A', fmt(m.atp)); put('#c6N', fmt(m.per, 1));
    put('#c6Run', t(run ? 'ch6.btn.pause' : 'ch6.btn.run')); $('#c6Run').hidden = still.matches;
    putHTML('#c6Say', t('ch6.say.' + (m.turns < 1e-6 ? 'zero' : mk ? 'make' : 'split'), { p: fmt(m.protons), a: fmt(m.atp), n: fmt(n), r: fmt(m.per, 1) }));
  }
  const S = reg(cv, {
    step(dt) {
      if (goal != null) { turns = still.matches ? goal : Math.min(goal, turns + dt / SPT); if (turns >= goal - 1e-9) { turns = goal; goal = null; } sync(); return true; }
      if (!run) return false;
      turns += dt / SPT; sync(); return true;
    },
    draw() {
      const { c, w, h } = fit(cv), n = ring(), d = dir(), R = Math.min(w * 0.19, h * 0.27, 92), cy = h * 0.46, xa = w * 0.25, xb = w * 0.75, ang = d * turns * TAU;
      label(c, t('ch6.cv.ring'), xa, 14, C.ink, 'center'); label(c, t('ch6.cv.head'), xb, 14, C.ink, 'center');
      /* ring: one unit per proton; the gap between the two half-channels stays empty */
      c.strokeStyle = C.dimfill; c.lineWidth = 2; c.beginPath(); c.arc(xa, cy, R + 14, 0, TAU); c.stroke();
      const ur = Math.min(13, Math.PI * R / n * 0.86);
      for (let i = 0; i < n; i++) {
        const a = ang + i * TAU / n, x = xa + R * Math.cos(a), y = cy + R * Math.sin(a), rel = ((a + Math.PI / 2) % TAU + TAU) % TAU, gap = Math.PI / n;
        c.fillStyle = C.card; c.strokeStyle = C.violet; c.lineWidth = 1.8; c.beginPath(); c.arc(x, y, ur, 0, TAU); c.fill(); c.stroke();
        if (rel > gap && rel < TAU - gap) disc(c, x, y, Math.min(5, ur * 0.5), C.red);
      }
      path(c, [[xa, cy], [xa + (R - ur - 4) * Math.cos(ang), cy + (R - ur - 4) * Math.sin(ang)]], C.violet, 4); disc(c, xa, cy, 5, C.violet);
      /* protons enter on one side of the gap and leave on the other */
      const top = cy - R - 20; c.lineWidth = 2; c.strokeStyle = C.red;
      const arr = (x, up) => { const y0 = up ? top + 4 : top - 14, y1 = up ? top - 14 : top + 4, s = up ? 5 : -5; c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y1); c.moveTo(x - 4, y1 + s); c.lineTo(x, y1); c.lineTo(x + 4, y1 + s); c.stroke(); };
      arr(xa + d * 13, false); arr(xa - d * 13, true);
      /* head: three pockets */
      const st = M.pockets(d * turns), fr = ((d * turns * 3) % 1 + 1) % 1, col = [C.dimfill, C.cyan, C.gold];
      for (let i = 0; i < 3; i++) {
        const a = -Math.PI / 2 + i * TAU / 3, x = xb + R * 0.62 * Math.cos(a), y = cy + R * 0.62 * Math.sin(a), s = st[i];
        c.fillStyle = C.card; c.strokeStyle = col[s]; c.lineWidth = 3; c.beginPath(); c.arc(x, y, R * 0.5, 0, TAU); c.fill(); c.stroke();
        const out = d > 0 ? (s === 0 ? fr : null) : (s === 0 ? 1 - fr : null), px = x + Math.cos(a) * R * 0.12, py = y + Math.sin(a) * R * 0.12;
        if (s === 2) label(c, 'ATP', px, py, C.gold, 'center');
        else if (s === 1) { disc(c, px - 9, py, 6, C.cyan); disc(c, px + 9, py, 4, C.cyan); }
        else if (turns > 0 && out != null && out < 0.6) { c.globalAlpha = 1 - out / 0.6; label(c, 'ATP', px + Math.cos(a) * R * (0.3 + 0.35 * out), py + Math.sin(a) * R * (0.3 + 0.35 * out), C.gold, 'center'); c.globalAlpha = 1; }
      }
      path(c, [[xb, cy], [xb + R * 0.3 * Math.cos(ang - Math.PI / 2), cy + R * 0.3 * Math.sin(ang - Math.PI / 2)]], C.violet, 6); disc(c, xb, cy, 6, C.violet);
      legend(c, 12, w - 8, h - (w < 420 ? 52 : 34), [[C.red, t('ch6.cv.p'), 1], [C.dimfill, t('ch6.cv.open'), 1], [C.cyan, t('ch6.cv.loose'), 1], [C.gold, t('ch6.cv.tight'), 1]]);
    } });
  const reset = () => { turns = 0; goal = null; sync(); S.dirty = true; };
  onRadio('c6r', reset); onRadio('c6d', reset);
  onTap('c6Run', () => { run = !run; goal = null; sync(); });
  onTap('c6Step', () => { run = false; goal = (Math.floor((goal != null ? goal : turns) * 3 + 1e-6) + 1) / 3; if (still.matches) { turns = goal; goal = null; } sync(); S.dirty = true; });
  still.addEventListener('change', () => { run = false; sync(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch7: the ledger ───────── */
(() => {
  const cv = $('#c7Cv'), read = () => M.ledger({ rule: radio('c7r'), shuttle: radio('c7s'), leak: num('c7L') / 100 });
  const dig = () => (radio('c7r') === 'ring8' ? 2 : num('c7L') ? 1 : 0);
  function sync() {
    const o = read(), k = num('c7L'), r = radio('c7r');
    put('#c7Lo', pct(k / 100)); put('#c7T', fmt(o.total, dig())); put('#c7D', fmt(o.direct, r === 'ring8' ? 2 : 0)); put('#c7E', fmt(o.electrons, dig())); put('#c7R', `${fmt(o.hi, r === 'old' ? 0 : r === 'book' ? 1 : 2)} / ${fmt(o.lo, r === 'old' ? 0 : r === 'book' ? 1 : 2)}`);
    putHTML('#c7Say', t(k ? 'ch7.say.leak' : 'ch7.say.' + r, { t: fmt(o.total, dig()), m: fmt(M.ledger({ rule: r, shuttle: radio('c7s') }).total, r === 'ring8' ? 2 : 0), k: pct(k / 100), s: t('ch7.route.' + radio('c7s')) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), o = read(), n = o.rows.length, y0 = 12, st = (h - y0 - 8) / n, max = 19, L = 12, W = w - 24 - 46;
    o.rows.forEach(([k, v], i) => {
      const y = y0 + i * st, col = i < 2 ? C.green : i === 5 ? C.violet : C.cyan;
      label(c, t('ch7.cv.' + k), L, y + 8, C.mute);
      c.fillStyle = C.grid; c.fillRect(L, y + 19, W, 16); c.fillStyle = col; c.fillRect(L, y + 19, W * v / max, 16);
      label(c, fmt(v, Math.abs(v - Math.round(v)) < 0.005 ? 0 : dig() || 1), L + W + 8, y + 27, C.ink);
    });
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c7L'], go); onRadio('c7r', go); onRadio('c7s', go); langHooks.push(sync); sync();
})();

/* ───────── ch8: oxygen off ───────── */
(() => {
  const cv = $('#c8Cv'); let key = '', res = null;
  function read() { const k = num('c8O') + '|' + radio('c8f'); if (k !== key) { key = k; res = M.cell({ o2: num('c8O') / 100, ferm: radio('c8f') !== 'none' }); } return res; }
  function sync() {
    const r = read(), e = r.end, way = radio('c8f');
    put('#c8Oo', pct(num('c8O') / 100)); put('#c8A', pct(e.atp)); put('#c8P', isFinite(r.per) ? fmt(r.per, 1) : '–'); put('#c8G', u('times', fmt(e.g, 1))); put('#c8N', pct(e.n));
    putHTML('#c8Say', t('ch8.say.' + r.zone, { a: pct(e.atp), g: fmt(e.g, 1), p: fmt(r.per, 1), w: t('ch8.w.' + way) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), r = read(), rows = legend(c, 14, w - 10, 14, [[C.gold, t('ch8.cv.atp')], [C.cyan, t('ch8.cv.free')]]), f = frame(w, h, [36 + rows * 18, 18, 42, 46], 0, 6, 0, 130);
    grid(c, f, [0, 1, 2, 3, 4, 5, 6], [0, 25, 50, 75, 100]); axes(c, f, t('ch8.cv.x'), t('ch8.cv.y'));
    path(c, [[f.X(1), f.T], [f.X(1), f.B]], C.mute, 1.4, [4, 4]); label(c, t('ch8.cv.off'), f.X(1) + 6, f.T + 8, C.mute);
    path(c, r.pts.map(p => [f.X(p.t), f.Y(p.n * 100)]), C.cyan); path(c, r.pts.map(p => [f.X(p.t), f.Y(Math.min(1.1, p.atp) * 100)]), C.gold);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c8O'], go); onRadio('c8f', go); langHooks.push(sync); sync();
})();

/* ───────── ch9: build a fuel ───────── */
(() => {
  const cv = $('#c9Cv'), read = () => M.fuel({ c: num('c9C'), h: num('c9H'), o: num('c9O') });
  function sync() {
    const q = read(), k = q.key || (q.e < 0 ? 'none' : q.e === 0 ? 'spent' : q.perG > 0.3 ? 'rich' : q.perG < 0.15 ? 'poor' : 'mid');
    put('#c9Co', fmt(num('c9C'))); put('#c9Ho', fmt(q.h)); put('#c9Oo', fmt(num('c9O')));
    put('#c9E', fmt(Math.max(0, q.e))); put('#c9G', fmt(Math.max(0, q.perG), 2)); put('#c9X', u('kjg', fmt(q.est))); put('#c9Q', fmt(Math.max(0, q.o2), 1).replace(/\.0$/, ''));
    putHTML('#c9Say', t('ch9.say.' + k, { x: fmt(q.est), m: q.meas ? fmt(q.meas, 1) : '', e: fmt(Math.max(0, q.e)) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), q = read(), F = M.FUELS, L = 12, W = w - 24 - 40, max = 56, st = (h - 14) / 4;
    const rows = [['yours', q.est, C.gold], ['fat', M.fuel(F.fat).meas, C.cyan], ['alcohol', M.fuel(F.alcohol).meas, C.cyan], ['sugar', M.fuel(F.sugar).meas, C.cyan]];
    rows.forEach(([k, v, col], i) => { const y = 10 + i * st; label(c, t('ch9.cv.' + k), L, y + 8, i ? C.mute : C.gold); c.fillStyle = C.grid; c.fillRect(L, y + 20, W, 18); c.fillStyle = col; c.fillRect(L, y + 20, W * Math.min(max, v) / max, 18); label(c, fmt(v), L + W + 8, y + 29, C.ink); });
  } });
  const go = () => { sync(); S.dirty = true; };
  const load = k => () => { const f = M.FUELS[k]; setv('c9C', f.c); setv('c9H', f.h); setv('c9O', f.o); go(); };
  onTap('c9s', load('sugar')); onTap('c9f', load('fat')); onTap('c9a', load('alcohol'));
  onIn(['c9C', 'c9H', 'c9O'], go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
