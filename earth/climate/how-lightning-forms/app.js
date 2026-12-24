/* How does lightning form: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.LightningModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dim: '#4a556b' };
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
function loop(now) {
  for (const s of sims) { if (s.vis && s.step) s.step(now); if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));
const RM = window.matchMedia('(prefers-reduced-motion: reduce)');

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
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 12); }
}
function grid(c, f, xs, ys, xf, yf) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yf(y), f.L - 8, yy); }
  for (const x of xs) { const xx = f.X(x); c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke(); c.textAlign = 'center'; c.fillText(xf(x), xx, f.B + 14); }
}
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const label = (c, s, x, y, col, al) => { c.fillStyle = col; c.font = FONT; c.textAlign = al || 'left'; c.fillText(s, x, y); };
const say = (id, key, v) => putHTML(id, t(key, v));
const band = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
const poly = (c, pts, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.setLineDash(dash || []); c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); c.setLineDash([]); };
const tip = (c, x, y, a, s, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(x, y); c.lineTo(x - s * Math.cos(a - 0.45), y - s * Math.sin(a - 0.45)); c.lineTo(x - s * Math.cos(a + 0.45), y - s * Math.sin(a + 0.45)); c.closePath(); c.fill(); };
/* the listener or reader: a small standing figure, feet at (x, y) */
const person = (c, x, y, col) => { dot(c, x, y - 15, 3.4, col); poly(c, [[x, y - 11], [x, y - 5], [x - 3.5, y]], col, 1.8); poly(c, [[x, y - 5], [x + 3.5, y]], col, 1.8); };

/* ───────── ch1: three charges above the ground ───────── */
(() => {
  const cv = $('#c1Cv'); if (!cv) return;
  let ls = null, r = 0, E = 0;
  function sync() {
    const low = num('c1L'), negH = num('c1H'); r = num('c1R'); ls = M.layers({ low, negH }); E = M.groundField(ls, r);
    put('#c1Lo', u('c', fmt(low, 1))); put('#c1Ho', u('km', fmt(negH, 1))); put('#c1Ro', u('km', fmt(r, 1)));
    const a = Math.abs(E), n = a / M.CLOUD.fair, why = M.cause(ls, r), zero = why === 'zero';
    put('#c1E', u('kvm', fmt(a, a < 1 ? 2 : 1))); put('#c1G', t('ch1.val.' + (zero ? 'zero' : E > 0 ? 'pos' : 'neg'))); put('#c1N', u('x', fmt(n, n < 9.5 ? 1 : 0)));
    say('#c1Say', 'ch1.say.' + why, { e: fmt(a, a < 1 ? 2 : 1), n: fmt(n, n < 9.5 ? 1 : 0) });
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), wide = w > 560, bw = wide ? w * 0.46 : w, bh = wide ? h : h * 0.52, base = bh - 34, k = (base - 14) / 12.5, X = x => 34 + (bw - 56) * x / 20, Y = z => base - z * k;
      band(c, 0, base, bw, 4, '#2a2420');
      c.fillStyle = 'rgba(143,152,170,.16)'; c.beginPath(); c.ellipse(X(0) + 16, Y(6.4), 48, 5.6 * k, 0, 0, 7); c.fill();
      ls.forEach((q, i) => { const R = 5 + 2.6 * Math.sqrt(Math.abs(q.q)), x = X(0) + 16; if (!q.q) return; dot(c, x, Y(q.h), R, q.q > 0 ? C.red : C.cyan); label(c, q.q > 0 ? '+' : '−', x, Y(q.h) + 0.5, C.bg, 'center'); });
      for (let x = 0; x <= 20; x += 2) { const e = M.groundField(ls, x), s = Math.sign(e), len = 6 + 9 * Math.sqrt(Math.abs(e)), xx = X(x) + 16 * (1 - x / 20), m = base - 4; if (Math.abs(e) < 0.03) continue; const y0 = s > 0 ? m : m - Math.min(34, len), y1 = s > 0 ? m - Math.min(34, len) : m; const col = s > 0 ? C.gold : C.violet; poly(c, [[xx, y0], [xx, y1]], col, 2); tip(c, xx, y1, s > 0 ? -Math.PI / 2 : Math.PI / 2, 8, col); }
      const px = X(r) + 16 * (1 - r / 20); tip(c, px, base + 6, -Math.PI / 2, 10, C.ink); label(c, u('km', fmt(r, 1)), Math.min(bw - 30, Math.max(30, px)), base + 24, C.ink, 'center');
      let top = 1; for (let x = 0; x <= 20; x += 0.5) top = Math.max(top, Math.abs(M.groundField(ls, x)));
      const st = [0.5, 1, 2, 5, 10].find(s => top / s <= 3) || 20, lim = Math.ceil(top / st) * st, f = frame(w, h, [wide ? 34 : bh + 30, 14, 42, (wide ? bw : 0) + 44], 0, 20, -lim, lim), ys = []; for (let v = -lim; v <= lim + 1e-9; v += st) ys.push(v);
      grid(c, f, [0, 5, 10, 15, 20], ys, x => fmt(x, 0), y => fmt(y, st < 1 ? 1 : 0)); axes(c, f, t('ch1.cv.x'), t('ch1.cv.y')); poly(c, [[f.L, f.Y(0)], [f.R, f.Y(0)]], C.mute, 1.2);
      const pts = []; for (let x = 0; x <= 20.001; x += 0.1) pts.push([f.X(x), f.Y(M.groundField(ls, x))]); poly(c, pts, C.gold, 2.8);
      label(c, t('ch1.cv.up'), f.R - 4, f.T + 10, C.gold, 'right'); label(c, t('ch1.cv.down'), f.R - 4, f.B - 10, C.violet, 'right');
      dot(c, f.X(r), f.Y(E), 5.5, C.ink);
    }
  });
  onIn(['c1L', 'c1H', 'c1R'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch2: a branching path ───────── */
(() => {
  const cv = $('#c2Cv'); if (!cv) return;
  let g = null, seed = 1, eta = 1, shown = 0;
  function sync() {
    const w = Math.round(g.wasted * 100); put('#c2N', u('cells', fmt(g.cells.length, 0))); put('#c2M', u('cells', fmt(g.main.length, 0))); put('#c2D', u('pct', fmt(w, 0))); say('#c2Say', 'ch2.say.' + eta, { w: fmt(w, 0) });
  }
  function make(anim) { eta = Number(radio('c2m')); g = M.grow({ eta, seed }); shown = anim && !RM.matches ? 1 : g.cells.length; sync(); S.dirty = true; }
  const S = reg(cv, {
    step() { if (!g || shown >= g.cells.length) return; shown = Math.min(g.cells.length, shown + Math.max(2, Math.ceil(g.cells.length / 130))); S.dirty = true; },   // about two seconds; steady growth, no flicker
    draw() {
      const { c, w, h } = fit(cv), k = Math.min((w - 20) / g.W, (h - 44) / g.H), ox = (w - k * g.W) / 2, oy = 6, P = i => [ox + (i % g.W + 0.5) * k, oy + (Math.floor(i / g.W) + 0.5) * k];
      band(c, ox, oy + k * g.H, k * g.W, 3, '#5a4a3a');
      c.strokeStyle = C.dim; c.lineWidth = Math.max(1.4, k * 0.55); c.lineCap = 'round'; c.beginPath(); for (let i = 1; i < shown; i++) { const a = P(g.cells[i]), b = P(g.par[g.cells[i]]); c.moveTo(b[0], b[1]); c.lineTo(a[0], a[1]); } c.stroke();
      if (shown >= g.cells.length) poly(c, g.main.map(P), C.gold, Math.max(2.4, k * 0.8)); c.lineCap = 'butt';
      let y = h - 14, x = 12; c.font = FONT; const it = [[C.gold, t('ch2.cv.main')], [C.dim, t('ch2.cv.dead')]], tall = it.reduce((m, q) => m + c.measureText(q[1]).width + 36, 0) > w - 12; if (tall) y -= 18; for (const [col, s] of it) { poly(c, [[x, y], [x + 16, y]], col, 3); label(c, s, x + 21, y, C.mute); if (tall) y += 18; else x += c.measureText(s).width + 36; }
    }
  });
  onRadio('c2m', () => make(true)); $('#c2B').addEventListener('click', () => { seed++; make(true); }); langHooks.push(sync); make(false);
})();

/* ───────── ch5: thunder arriving in a queue ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return;
  let T = null, shape = 'up', ctx = null, src = null;
  function sync() {
    shape = radio('c5m'); const dist = num('c5D'), crook = num('c5K') / 100; T = M.thunder({ shape, dist, crook });
    put('#c5Do', u('km', fmt(dist, 1))); put('#c5Ko', u('pct', fmt(crook * 100, 0))); put('#c5A', u('s', fmt(T.t0, 1))); put('#c5Z', u('s', fmt(T.t1, 1))); put('#c5L', u('s', fmt(T.dur, 0)));
    say('#c5Say', 'ch5.say.' + shape, { x: fmt(T.far - T.near, 1), s: fmt(T.dur, 0) }); put('#c5B', t('ch5.btn.' + (src ? 'stop' : 'play')));
  }
  function stop() { if (src) { const s = src; src = null; s.onended = null; try { s.stop(); } catch (e) { /* already ended */ } } put('#c5B', t('ch5.btn.play')); }
  function play() {
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    ctx = ctx || new A(); ctx.resume(); const d = M.rumble(T), b = ctx.createBuffer(1, d.length, 11025); b.getChannelData(0).set(d);
    src = ctx.createBufferSource(); src.buffer = b; src.connect(ctx.destination); src.onended = stop; src.start(); put('#c5B', t('ch5.btn.stop'));   // the first sound starts at once; the silent wait before it is left out
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), sh = h * 0.46, base = sh - 20, span = 27, k = Math.min((w - 40) / span, (base - 12) / 7), ox = 22, P = p => [ox + p[0] * k, base - p[2] * k];
      band(c, 0, base, w, 3, '#5a4a3a'); poly(c, T.pts.map(P), C.gold, 2.6); person(c, ox, base, C.ink); label(c, t('ch5.cv.you'), ox + 8, base + 13, C.ink);
      const r = T.pts.map(p => Math.hypot(...p)), a = P(T.pts[r.indexOf(T.near)]), b = P(T.pts[r.indexOf(T.far)]); poly(c, [[ox, base - 12], a], C.cyan, 1.3, [4, 4]); poly(c, [[ox, base - 12], b], C.red, 1.3, [4, 4]); dot(c, a[0], a[1], 4, C.cyan); dot(c, b[0], b[1], 4, C.red);
      const f = frame(w, h, [sh + 30, 14, 42, 18], 0, 80, 0, 1), mx = Math.max(...T.bins); grid(c, f, [0, 20, 40, 60, 80], [], x => fmt(x, 0), String); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
      c.fillStyle = C.violet; T.bins.forEach((v, i) => { const x0 = f.X(T.t0 + i * T.dt), y = (f.B - f.T - 4) * Math.sqrt(v / mx); c.fillRect(x0, f.B - y, Math.max(0.8, f.X(T.dt) - f.X(0)), y); });
      for (const [q, col] of [[T.t0, C.cyan], [T.t1, C.red]]) poly(c, [[f.X(q), f.T], [f.X(q), f.B]], col, 1.3, [4, 4]);
      c.font = FONT; const s = t('ch5.cv.none'); if (c.measureText(s).width + 12 < f.X(T.t0) - f.L) label(c, s, f.L + 6, f.B - 14, C.mute);
    }
  });
  const go = () => { stop(); sync(); S.dirty = true; }; onIn(['c5D', 'c5K'], go); onRadio('c5m', go); $('#c5B').addEventListener('click', () => (src ? stop() : play())); langHooks.push(sync); sync();
})();

/* ───────── ch6: count this flash; where is the next? ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return;
  const N = 40; let q = null, seed = 1, k = 1, centre = 8;
  function sync() {
    centre = num('c6C'); q = M.storm({ centre, seed, n: N }); const d = q.d[k - 1], one = x => fmt(x, 1); let closer = 0; for (let i = 1; i < k; i++) if (q.d[i] < q.d[i - 1]) closer++;
    put('#c6Co', u('km', fmt(centre, 0))); put('#c6K', u('no', k)); put('#c6S', u('s', fmt(M.lag(d), 0))); put('#c6D', u('km', one(d))); put('#c6N', k > 1 ? t('u.of', { v: closer, n: k - 1 }) : '—');
    const df = k > 1 ? d - q.d[k - 2] : 0; putHTML('#c6Say', t('ch6.say.' + (k === 1 ? 'first' : df < 0 ? 'near' : 'far'), { d: one(d), x: Math.abs(df) < 0.05 ? '<0.1' : one(Math.abs(df)) })); put('#c6R', t('ch6.say.rule')); put('#c6B', t('ch6.btn.' + (k >= N ? 'new' : 'next')));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), wide = w > 560, bw = wide ? w * 0.46 : w, bh = wide ? h : h * 0.5, R = 30, s = Math.min((bw - 16) / (R * 1.5), (bh - 16) / R), ox = wide ? bw * 0.36 : w * 0.36, oy = bh / 2, P = p => [ox + p[0] * s, oy - p[1] * s];
      c.save(); c.beginPath(); c.rect(0, 0, bw, bh); c.clip();
      c.strokeStyle = C.grid; for (const v of [5, 10, 15, 20, 25]) { c.beginPath(); c.arc(ox, oy, v * s, 0, 7); c.stroke(); }
      /* no outline of the storm: standing outside a drawn edge would look safe, and flashes land beyond any edge */
      for (let i = 0; i < k - 1; i++) { const p = P(q.pts[i]); dot(c, p[0], p[1], 3, C.dim); }
      const a = P(q.pts[k - 1]); if (k > 1) { const b = P(q.pts[k - 2]); poly(c, [b, a], C.mute, 1.3, [4, 4]); dot(c, b[0], b[1], 4, C.mute); }
      poly(c, [[ox, oy], a], C.gold, 1.5); dot(c, a[0], a[1], 6, C.gold); dot(c, ox, oy, 4.5, C.ink); label(c, t('ch6.cv.you'), ox - 9, oy + 13, C.ink, 'right'); c.restore(); label(c, t('ch6.cv.ring'), bw - 8, bh - 10, C.mute, 'right');
      const top = Math.max(20, Math.ceil(Math.max(...q.d) / 10) * 10), f = frame(w, h, [wide ? 34 : bh + 32, 14, 42, (wide ? bw : 0) + 40], 0.5, N + 0.5, 0, top), ys = []; for (let v = 0; v <= top; v += 10) ys.push(v);
      grid(c, f, [1, 10, 20, 30, 40], ys, x => fmt(x, 0), y => fmt(y, 0)); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
      poly(c, q.d.slice(0, k).map((d, i) => [f.X(i + 1), f.Y(d)]), C.dim, 1.3); for (let i = 0; i < k; i++) dot(c, f.X(i + 1), f.Y(q.d[i]), i === k - 1 ? 5.5 : 3, i === k - 1 ? C.gold : C.mute);
    }
  });
  $('#c6B').addEventListener('click', () => { if (k >= N) { seed++; k = 1; } else k++; sync(); S.dirty = true; });
  onIn(['c6C'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch7: a year of lightning ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return;
  const W = x => (x >= 1000 ? u('kw', fmt(x / 1000, 1)) : u('w', fmt(x, x < 9.95 ? 1 : 0))), n1 = x => fmt(x, x < 0.0995 ? 3 : x < 0.995 ? 2 : x < 9.95 ? 1 : 0);
  let q = null;
  function sync() {
    const GJ = num('c7E'), s = num('c7S'), dens = radio('c7m') === 'mara' ? M.FLASH.mara : 2.5; q = M.harvest({ GJ, dens, share: s / 100 }); const p = q.watts / M.PV;
    put('#c7Eo', u('gj', fmt(GJ, 1))); put('#c7So', u('pct', fmt(s, 0))); put('#c7K', u('kwh', fmt(q.kwh, 0))); put('#c7T', t('ch7.val.l', { v: fmt(Math.round(q.litres / 10) * 10, 0) })); put('#c7W', W(q.watts)); put('#c7P', u('kw', n1(p)));
    say('#c7Say', 'ch7.say.' + (p < 1 ? 'less' : 'more'), { s: fmt(s, 0), w: fmt(q.watts, q.watts < 9.95 ? 1 : 0), p: n1(p) });
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), mx = Math.max(q.watts, M.PV), L = 12, full = w - 110; [[t('ch7.cv.l'), q.watts, C.gold], [t('ch7.cv.p'), M.PV, C.cyan]].forEach(([s, v, col], i) => { const y = 30 + i * (h - 30) / 2; label(c, s, L, y, C.mute); const b = Math.max(2, full * v / mx); band(c, L, y + 16, b, 26, col); label(c, W(v), L + b + 8, y + 29, C.ink); });
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c7E', 'c7S'], go); onRadio('c7m', go); langHooks.push(sync); sync();
})();

/* ───────── ch8: rolling sphere ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return;
  let q = null, I = 10, rod = 3, bx = 50;
  function sync() {
    I = M.CURRENTS[num('c8I')]; rod = num('c8H'); bx = num('c8X'); q = M.roll({ I, rod });
    put('#c8Io', u('ka', fmt(I, 0))); put('#c8Ho', u('m', fmt(rod, 0))); put('#c8Xo', u('m', fmt(bx, 0)));
    const yn = b => t('ch8.val.' + (b ? 'yes' : 'no')), r = fmt(q.r, 0); put('#c8R', u('m', r)); put('#c8T', yn(q.tree)); put('#c8F', yn(q.roof)); put('#c8D', rod ? yn(q.rodHit) : '—');
    putHTML('#c8Say', t('ch8.say.' + (!rod ? 'none' : q.roof ? 'gap' : 'hold'), { r }) + ' ' + t('ch8.say.tail'));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), Y0 = M.YARD, g = h - 34, k = Math.min((w - 12) / 120, (g - 6) / 98), X = x => w / 2 + (x - 60) * k, Y = y => g - y * k, [a, b, wall, top] = Y0.house, z = q.path.reduce((m, p) => (Math.abs(p[0] - bx) < Math.abs(m[0] - bx) ? p : m))[1];
      c.save(); c.beginPath(); c.rect(0, 0, w, g + 6); c.clip();
      c.fillStyle = 'rgba(179,157,251,.13)'; c.beginPath(); c.arc(X(bx), Y(z), q.r * k, 0, 7); c.fill(); c.strokeStyle = C.violet; c.lineWidth = 2; c.stroke();
      poly(c, q.path.map(p => [X(p[0]), Y(p[1])]), C.mute, 1.2, [4, 4]); dot(c, X(bx), Y(z), 3.5, C.violet);
      band(c, 0, g, w, 4, '#5a4a3a');
      const [tx, th, tr] = Y0.tree; poly(c, [[X(tx), g], [X(tx), Y(th)]], '#7a5f45', 3); c.fillStyle = 'rgba(122,214,160,.35)'; c.beginPath(); c.ellipse(X(tx), Y(th - 4), tr * k, 4 * k, 0, 0, 7); c.fill();
      c.fillStyle = '#232a3a'; c.strokeStyle = C.dim; c.lineWidth = 1.5; c.beginPath(); [[a, 0], [a, wall], [Y0.ridge, top], [b, wall], [b, 0]].forEach((p, i) => (i ? c.lineTo(X(p[0]), Y(p[1])) : c.moveTo(X(p[0]), Y(p[1])))); c.closePath(); c.fill(); c.stroke();
      if (rod) poly(c, [[X(Y0.ridge), Y(top)], [X(Y0.ridge), Y(top + rod)]], C.cyan, 2.6);
      for (const p of q.touched) if (p.k !== 'ground') dot(c, X(p.x), Y(p.y), 3, C.gold); c.restore();   // ground left out: bare ground beside the tree would look protected
      const y = h - 13; let x = 12; dot(c, x + 5, y, 4, C.gold); label(c, t('ch8.cv.hit'), x + 15, y, C.mute); x += c.measureText(t('ch8.cv.hit')).width + 32; poly(c, [[x, y], [x + 16, y]], C.mute, 1.4, [4, 4]); label(c, t('ch8.cv.path'), x + 22, y, C.mute);
    }
  });
  onIn(['c8I', 'c8H', 'c8X'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
