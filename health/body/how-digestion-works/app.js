/* How digestion works: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.GutModels;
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

/* ───────── ch2: push or mix ───────── */
(() => {
  const cv = $('#c2Cv'), still = window.matchMedia('(prefers-reduced-motion: reduce)');
  let steps = 0, run = false, wait = 0;
  const read = () => M.moves({ mode: radio('c2m'), steps });
  const mixCol = r => { const a = [99, 199, 230], b = [233, 185, 73]; return `rgb(${a.map((x, i) => Math.round(x * r + b[i] * (1 - r))).join()})`; };
  function sync() {
    const r = read(), mode = radio('c2m'), end = steps >= M.GUT.max;
    if (end) run = false;
    put('#c2N', String(r.steps)); put('#c2T', u('sec', fmt(r.seconds))); put('#c2D', u('sect', fmt(r.moved, 0))); put('#c2M', pct(r.mixed));
    put('#c2Run', t(run ? 'ch2.btn.pause' : 'ch2.btn.run')); $('#c2Run').hidden = still.matches; $('#c2Run').disabled = $('#c2Step').disabled = end;
    putHTML('#c2Say', t('ch2.say.' + (steps ? mode : 'start'), { n: fmt(r.steps), d: fmt(r.moved, 0), m: pct(r.mixed) }));
  }
  const S = reg(cv, {
    step(dt) { if (!run) return false; wait += dt; if (wait < 0.8) return false; wait = 0; steps++; sync(); return true; },
    draw() {
      const { c, w, h } = fit(cv), r = read(), L = 8, cw = (w - 16) / M.GUT.n, mid = h * 0.45, R = h * 0.2;
      label(c, t('ch2.cv.back'), L, 14); label(c, t('ch2.cv.front'), w - 8, 14, C.mute, 'right');
      c.fillStyle = C.card; c.fillRect(L, mid - R, w - 16, 2 * R);
      for (let i = 0; i < M.GUT.n; i++) { const q = r.a[i] + r.b[i]; if (q < 0.004) continue; const half = R * Math.max(0.05, Math.sqrt(q)); c.fillStyle = mixCol(r.a[i] / q); c.fillRect(L + i * cw, mid - half, cw + 0.5, 2 * half); }
      c.strokeStyle = C.green; c.lineWidth = 2; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(L, mid + s * (R + 2)); c.lineTo(w - 8, mid + s * (R + 2)); c.stroke(); }
      const ring = x => { c.strokeStyle = C.red; c.lineWidth = 3; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(x, mid + s * (R + 7)); c.lineTo(x, mid + s * (R - 7)); c.stroke(); } };
      if (r.last && r.last.kind === 'push') ring(L + r.first * cw);
      else if (r.last) for (let i = r.last.offset; i <= M.GUT.n; i += 2) if (i > 0 && i < M.GUT.n && ((r.a[i] || 0) + (r.b[i] || 0) > 0.02 || (r.a[i - 1] + r.b[i - 1]) > 0.02)) ring(L + i * cw);
      legend(c, L, w - 8, h - (w < 420 ? 32 : 16), [[C.cyan, t('ch2.cv.old'), 1], [C.gold, t('ch2.cv.new'), 1], [C.red, t('ch2.cv.ring')]]);
    } });
  const reset = () => { steps = 0; run = false; wait = 0; sync(); S.dirty = true; };
  onRadio('c2m', reset); onTap('c2Reset', reset);
  onTap('c2Step', () => { run = false; steps = Math.min(M.GUT.max, steps + 1); sync(); S.dirty = true; });
  onTap('c2Run', () => { run = !run; wait = 0.8; sync(); });
  still.addEventListener('change', () => { run = false; sync(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch5: where is the meal ───────── */
(() => {
  const cv = $('#c5Cv'), KEYS = ['stomach', 'small', 'large', 'out'], COL = [C.red, C.gold, C.violet, C.dimfill];
  const hours = () => M.clock(num('c5T')), when = h => (h < 1 ? u('min', fmt(h * 60)) : u('h', fmt(h, h < 10 ? 1 : 0)));
  const read = () => M.meal({ h: hours(), kind: radio('c5k'), pass: radio('c5p') });
  function sync() {
    const r = read(), T = when(hours());
    put('#c5To', T); put('#c5A', pct(r.stomach)); put('#c5B', pct(r.small)); put('#c5C', pct(r.large)); put('#c5D', pct(r.out));
    putHTML('#c5Say', t('ch5.say.' + r.top, { t: T, a: pct(r.stomach), b: pct(r.small), c: pct(r.large), d: pct(r.out) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), r = read(), L = 12, W = w - 24 - 46, st = (h - 44) / 4;
    KEYS.forEach((k, i) => { const y = 6 + i * st; label(c, t('ch5.cv.' + k), L, y + 9, i === 3 ? C.mute : COL[i]); c.fillStyle = C.grid; c.fillRect(L, y + 20, W, 16); c.fillStyle = i === 3 ? C.mute : COL[i]; c.fillRect(L, y + 20, W * r[k], 16); label(c, pct(r[k]), L + W + 8, y + 28, C.ink); });
    const X = v => L + (w - 24) * Math.pow(v / 76, 1 / 3), y = h - 30;
    path(c, [[L, y], [w - 12, y]], C.line, 2); [1, 4, 12, 24, 48].forEach(v => { path(c, [[X(v), y - 4], [X(v), y + 4]], C.mute, 1.5); label(c, v === 48 ? u('h', v) : String(v), X(v), y + 16, C.mute, 'center'); }); disc(c, X(hours()), y, 6, C.gold);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c5T'], go); onRadio('c5k', go); onRadio('c5p', go); langHooks.push(sync); sync();
})();

/* ───────── ch8: surface ───────── */
(() => {
  const cv = $('#c8Cv'), stage = () => ({ tube: 0, fold: 1, all: 2 })[radio('c8s')], read = () => M.area({ stage: stage(), factor: num('c8F') });
  const m2 = x => u('m2', fmt(x, x < 10 ? 2 : 0));
  function sync() {
    const r = read(), p = pct(r.ofTennis, r.ofTennis < 0.01 ? 1 : 0);
    put('#c8Fo', u('times', num('c8F'))); $('#c8F').disabled = stage() !== 2;
    put('#c8A', m2(r.small)); put('#c8X', u('times', fmt(r.times, r.times < 10 ? 1 : 0))); put('#c8P', p);
    putHTML('#c8Say', t('ch8.say.' + radio('c8s'), { a: m2(r.small), p }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), r = read(), [tl, tw] = M.COURT.tennis, k = Math.min((w - 24) / tl, (h - 74) / tw), x0 = (w - k * tl) / 2, y0 = 30, [bl, bw] = M.COURT.badminton;
    label(c, t('ch8.cv.tennis', { v: fmt(r.tennis) }), x0, 14, C.mute);
    c.fillStyle = 'rgba(122,214,160,.08)'; c.strokeStyle = C.green; c.lineWidth = 2; c.fillRect(x0, y0, k * tl, k * tw); c.strokeRect(x0, y0, k * tl, k * tw);
    const bx = x0 + k * (tl - bl / 2) - 10, by = y0 + 10; c.strokeStyle = C.cyan; c.setLineDash([5, 4]); c.strokeRect(bx, by, k * bl / 2, k * bw); c.setLineDash([]);
    const s = k * r.side; c.fillStyle = C.gold; c.fillRect(x0 + 10, y0 + 10, s, s);
    legend(c, x0, w - 8, Math.min(h - 30, y0 + k * tw + 18), [[C.gold, t('ch8.cv.gut'), 1], [C.cyan, t('ch8.cv.half', { v: fmt(r.half) })]]);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c8F'], go); onRadio('c8s', go); langHooks.push(sync); sync();
})();

/* ───────── ch9: water ───────── */
(() => {
  const cv = $('#c9Cv'), read = () => M.water({ taken: num('c9S') / 100, extra: num('c9E') / 100 * M.DAY }), l = x => { const v = x / M.DAY * 100; return fmt(v, v < 10 ? 1 : 0); }; /* parts of an ordinary day's inflow, never litres */
  function sync() {
    const r = read();
    put('#c9So', pct(num('c9S') / 100)); put('#c9Eo', fmt(num('c9E')));
    put('#c9A', l(r.enter)); put('#c9B', l(r.arrive)); put('#c9C', l(r.large)); put('#c9D', l(r.out));
    putHTML('#c9Say', t('ch9.say.' + r.zone, { a: l(r.arrive), o: l(r.out) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), r = read(), L = 12, W = w - 24 - 40, max = 19, st = (h - 12) / 4;
    [['enter', 0, r.enter, C.cyan], ['small', 0, r.small, C.gold], ['large', r.small, r.large, C.violet], ['out', r.small + r.large, r.out, C.red]].forEach(([k, from, v, col], i) => {
      const y = 6 + i * st; label(c, t('ch9.cv.' + k), L, y + 9, col); c.fillStyle = C.grid; c.fillRect(L, y + 21, W, 18); c.fillStyle = col; c.fillRect(L + W * from / max, y + 21, Math.max(1.5, W * v / max), 18); label(c, l(v), L + W + 8, y + 30, C.ink);
    });
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c9S', 'c9E'], go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
