/* How does radar work: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.RadarModels;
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
function loop(now) {
  for (const s of sims) { if (s.vis && s.step) s.step(now); if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 30); }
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

function grid(c, f, xs, ys, xf, yf) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yf(y), f.L - 8, yy); }
  for (const x of xs) { const xx = f.X(x); c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke(); c.textAlign = 'center'; c.fillText(xf(x), xx, f.B + 14); }
}
function curve(c, f, pts, col, w, dash) {
  c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T + 1); c.clip();
  c.strokeStyle = col; c.lineWidth = w; if (dash) c.setLineDash(dash);
  c.beginPath(); pts.forEach((p, i) => { const x = f.X(p[0]), y = f.Y(p[1]); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); c.restore();
}
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };

const hline = (c, f, y, col) => { c.strokeStyle = col; c.lineWidth = 1.3; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.setLineDash([]); };
const label = (c, s, x, y, col, al) => { c.fillStyle = col; c.font = FONT; c.textAlign = al || 'left'; c.fillText(s, x, y); };

const say = (id, key, v) => putHTML(id, t(key, v));
const band = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
const poly = (c, pts, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); c.setLineDash([]); };

/* ───────── ch2: an echo fades ───────── */
const amt = x => (x >= 100 ? fmt(Number(x.toPrecision(3)), 0) : x >= 10 ? fmt(x, 1) : x >= 1 ? fmt(x, 1) : x >= 0.1 ? fmt(x, 2) : fmt(x, 3));
const logTick = v => (v >= 1 ? fmt(v, 0) : String(v));
function logFrame(w, h, m, x0, x1, y0, y1, xlog) {
  const f = frame(w, h, m, x0, x1, y0, y1), l = Math.log10;
  if (xlog) f.X = x => f.L + (f.R - f.L) * (l(x) - l(x0)) / (l(x1) - l(x0));
  f.Y = y => f.B - (f.B - f.T) * (l(y) - l(y0)) / (l(y1) - l(y0)); return f;
}
const tri = (c, x, y, s, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(x, y - s); c.lineTo(x - s * 0.7, y + s * 0.5); c.lineTo(x + s * 0.7, y + s * 0.5); c.closePath(); c.fill(); };
const vline = (c, f, x, col, w, dash) => poly(c, [[f.X(x), f.T], [f.X(x), f.B]], col, w, dash);
(() => {
  const cv = $('#c2Cv'); if (!cv) return;
  let km = 60, times = 1, rainy = false, q = null;
  function sync() {
    km = num('c2R'); times = Math.pow(2, num('c2P')); rainy = radio('c2m') === 'rain'; q = M.echo({ km, times, rain: rainy });
    const base = M.echo({ km, times: 1, rain: rainy });
    put('#c2Ro', u('km', fmt(km, 0))); put('#c2Po', u('x', fmt(times, 0))); put('#c2Sv', u('times', amt(q.s))); put('#c2H', '1/' + q.half); put('#c2D', u('km', fmt(q.reach, 0))); put('#c2Q', u('x', fmt(q.reach / base.reach, 2)));
    say('#c2Say', 'ch2.say.' + (rainy ? 'rain' : 'pt') + (q.s >= M.NEED ? '' : 'no'), { r: fmt(km, 0), s: amt(q.s), d: fmt(q.reach, 0) });
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = logFrame(w, h, [30, 14, 42, 74], 10, 300, 0.1, 1e7, true);
      grid(c, f, [10, 20, 50, 100, 200], [0.1, 10, 1e3, 1e5, 1e7], v => fmt(v, 0), logTick); axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
      const pts = []; for (let i = 0; i <= 100; i++) { const x = 10 * Math.pow(30, i / 100); pts.push([x, M.echo({ km: x, times, rain: rainy }).s]); }
      curve(c, f, pts, C.cyan, 3); hline(c, f, M.NEED, C.gold); label(c, t('ch2.cv.need'), f.L + 8, f.Y(M.NEED) + 13, C.gold);
      vline(c, f, km, C.mute, 1.2, [4, 4]); dot(c, f.X(km), f.Y(q.s), 6, q.s >= M.NEED ? C.cyan : C.red);
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c2R', 'c2P'], go); onRadio('c2m', go); langHooks.push(sync); sync();
})();

/* ───────── ch3: add up echoes ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return;
  let q = null, seed = 2;
  const share = p => (p > 0.999 ? '>99.9' : p < 0.001 ? '<0.1' : p < 0.1 || p > 0.99 ? fmt(p * 100, 1) : fmt(p * 100, 0));
  function sync() {
    const n = Math.pow(2, num('c3N')), db = num('c3E'), k = num('c3F'); q = M.listen({ n, db, pfa: Math.pow(10, -k), seed });
    put('#c3No', u('pulses', fmt(n, 0))); put('#c3Eo', u('db', fmt(db, 0))); put('#c3Fo', u('one', fmt(Math.pow(10, k), 0)));
    put('#c3T', u('db', fmt(M.dB(q.total), 1))); put('#c3Pd', u('pct', share(q.p))); put('#c3Fa', u('pct', share(q.falseAll))); put('#c3W', fmt(q.wrong, 0));
    say('#c3Say', 'ch3.say.' + (q.hit ? 'hit' : 'miss') + (q.wrong ? 'w' : ''), { p: share(q.p), w: fmt(q.wrong, 0) });
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), top = Math.max(q.T * 1.35, Math.max(...q.out) * 1.12), st = [1, 2, 5, 10, 20, 50, 100, 200, 500].find(s => top / s <= 5) || 1000, ys = []; for (let v = 0; v <= top; v += st) ys.push(v);
      const f = frame(w, h, [30, 12, 42, 46], 0, M.CELLS, 0, top), bw = (f.R - f.L) / M.CELLS;
      grid(c, f, [], ys, String, v => fmt(v, 0)); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      q.out.forEach((v, i) => band(c, f.X(i) + bw * 0.12, f.Y(v), Math.max(1, bw * 0.76), f.B - f.Y(v), v <= q.T ? C.dimfill : i === M.HIDE ? C.cyan : C.red));
      hline(c, f, q.T, C.gold); label(c, t('ch3.cv.line'), f.L + 6, f.Y(q.T) - 9, C.gold);
      tri(c, f.X(M.HIDE + 0.5), f.B + 7, 6, C.cyan); label(c, t('ch3.cv.real'), f.X(M.HIDE + 0.5) + 9, f.B + 12, C.cyan);
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c3N', 'c3E', 'c3F'], go); $('#c3Again').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch4: two targets, three pulses ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return;
  let kind = 'long', sep = 400, B = 5e6, q = 1;
  function sync() {
    kind = radio('c4m'); sep = num('c4D'); B = num('c4B') * 1e6; const r = M.resolve(kind, B); q = M.split(kind, B, sep);
    document.getElementById('c4B').disabled = kind !== 'sweep';
    put('#c4Do', u('m', fmt(sep, 0))); put('#c4Bo', kind === 'sweep' ? u('mhz', fmt(B / 1e6, 1)) : '—');
    put('#c4Rs', u('m', fmt(r, 0))); put('#c4E', u('x', kind === 'short' ? '1' : '10')); put('#c4V', u('pct', fmt(Math.min(1, q) * 100, 0)));
    say('#c4Say', 'ch4.say.' + (q > 0.97 ? 'merged' : q > 0.8 ? 'just' : kind === 'sweep' ? 'side' : 'clear'), { d: fmt(sep, 0), r: fmt(r, 0) });
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), r = M.resolve(kind, B), half = Math.max(sep * 0.75, 100) + r * 1.4, st = [50, 100, 200, 500, 1000, 2000].find(s => half / s <= 2.4) || 5000, xs = []; for (let x = -Math.floor(half / st) * st; x <= half; x += st) xs.push(x);
      const f = frame(w, h, [30, 14, 42, 16], -half, half, 0, 1.55), N = 1600, a = [], b1 = [], b2 = [];
      grid(c, f, xs, [], x => fmt(x, 0), String); axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      for (let i = 0; i <= N; i++) { const x = -half + 2 * half * i / N; a.push([x, M.pair(kind, B, sep, x)]); b1.push([x, M.envelope(kind, x + sep / 2, B)]); b2.push([x, M.envelope(kind, x - sep / 2, B)]); }
      curve(c, f, b1, C.cyan, 1.3, [4, 3]); curve(c, f, b2, C.cyan, 1.3, [4, 3]); curve(c, f, a, C.gold, 2.6);
      for (const s of [-1, 1]) tri(c, f.X(s * sep / 2), f.B - 4, 6, C.ink);
      legend(c, f, [[C.gold, t('ch4.cv.sum')], [C.cyan, t('ch4.cv.one')]]);
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c4D', 'c4B'], go); onRadio('c4m', go); langHooks.push(sync); sync();
})();

/* ───────── ch5: one pulse rate ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return;
  let q = null, km = 90, v = 20;
  const sgn = x => (Math.round(x) > 0 ? '+' : '') + fmt(x, 0);
  function sync() {
    const prf = num('c5P'); km = num('c5R'); v = num('c5V'); q = M.fold({ prf, lam: M.LAM[radio('c5m')], km, v });
    put('#c5Po', u('per', fmt(prf, 0))); put('#c5Ro', u('km', fmt(km, 0))); put('#c5Vo', u('ms', sgn(v)));
    put('#c5Rm', u('km', fmt(q.rmax, 0))); put('#c5Vm', u('ms', '±' + fmt(q.vmax, 1))); put('#c5Sr', u('km', fmt(q.r, 0))); put('#c5Sv', u('ms', sgn(q.v)));
    const flip = Math.round(q.v) !== 0 && Math.sign(q.v) !== Math.sign(v);
    say('#c5Say', 'ch5.say.' + (q.farOk ? (q.fastOk ? 'ok' : flip ? 'fastflip' : 'fast') : q.fastOk ? 'far' : 'both'), { r: fmt(q.r, 0), v: sgn(q.v) });
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = frame(w, h, [52, 14, 42, 40], 0, 480, -65, 65), top = Math.min(65, q.vmax);
      grid(c, f, [0, 100, 200, 300, 400], [-60, -40, -20, 0, 20, 40, 60], x => fmt(x, 0), y => fmt(y, 0)); axes(c, f, t('ch5.cv.x'), '');
      label(c, t('ch5.cv.y'), 6, 12, C.mute);
      const x1 = f.X(Math.min(480, q.rmax)); c.fillStyle = 'rgba(122,214,160,.16)'; c.fillRect(f.L, f.Y(top), x1 - f.L, f.Y(-top) - f.Y(top));
      c.strokeStyle = C.green; c.lineWidth = 2; c.strokeRect(f.L, f.Y(top), x1 - f.L, f.Y(-top) - f.Y(top));
      const a = [f.X(km), f.Y(v)], b = [f.X(q.r), f.Y(q.v)];
      if (!q.farOk || !q.fastOk) poly(c, [a, b], C.red, 1.6, [5, 4]);
      dot(c, b[0], b[1], 6, q.farOk && q.fastOk ? C.cyan : C.red); c.strokeStyle = C.ink; c.lineWidth = 2; c.beginPath(); c.arc(a[0], a[1], 10, 0, 7); c.stroke();
      const it = [[C.green, t('ch5.cv.box'), 0], [C.ink, t('ch5.cv.true'), 1], [q.farOk && q.fastOk ? C.cyan : C.red, t('ch5.cv.show'), 2]]; let x = f.L + 2; c.font = FONT;
      for (const [col, s, k] of it) { if (k === 1) { c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.arc(x + 7, 34, 5, 0, 7); c.stroke(); } else if (k === 2) dot(c, x + 7, 34, 5, col); else { c.strokeStyle = col; c.lineWidth = 2; c.strokeRect(x + 1, 29, 12, 10); } label(c, s, x + 19, 34, C.mute); x += c.measureText(s).width + 34; }
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c5P', 'c5R', 'c5V'], go); onRadio('c5m', go); langHooks.push(sync); sync();
})();

/* ───────── ch6: echo to rain ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return;
  let z = 40, b = 0; const K = [['mp', 'c', C.cyan], ['conv', 'g', C.gold], ['trop', 'v', C.violet]];
  const mm = x => fmt(x, x < 9.95 ? 1 : 0);
  function sync() {
    z = num('c6Z'); b = num('c6B'); const read = z + b, r = K.map(k => M.rain(read, k[0])), lo = Math.min(...r), hi = Math.max(...r), up = M.rain(read, 'conv') / M.rain(z, 'conv');
    put('#c6Zo', u('dbz', fmt(z, 0))); put('#c6Bo', u('db', fmt(b, 0))); put('#c6A', u('mmh', mm(r[0]))); put('#c6C', u('mmh', mm(r[1]))); put('#c6T', u('mmh', mm(r[2])));
    put('#c6K', u('times', fmt(hi / lo, 1))); put('#c6U', u('times', fmt(up, 1)));
    say('#c6Say', 'ch6.say.' + (b ? 'bright' : read >= 53 ? 'hail' : 'plain'), { z: fmt(read, 0), a: mm(lo), b: mm(hi), k: fmt(hi / lo, 1), x: fmt(b, 0), u: fmt(up, 1) });
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = logFrame(w, h, [30, 14, 42, 56], 15, 66, 0.1, 5000), read = z + b;
      grid(c, f, [20, 30, 40, 50, 60], [0.1, 1, 10, 100, 1000], v => fmt(v, 0), logTick); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
      for (const [k, , col] of K) curve(c, f, [[15, M.rain(15, k)], [66, M.rain(66, k)]], col, 2.6);
      if (b) vline(c, f, z, C.mute, 1.4, [4, 4]); vline(c, f, read, C.ink, 1.6);
      for (const [k, , col] of K) dot(c, f.X(read), f.Y(M.rain(read, k)), 5, col);
      let y = f.T + 12; for (const [k, , col] of K) { c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(f.L + 8, y); c.lineTo(f.L + 22, y); c.stroke(); label(c, t('ch6.cv.' + k), f.L + 27, y, C.mute); y += 18; }
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c6Z', 'c6B'], go); langHooks.push(sync); sync();
})();

/* ───────── ch8: count the fringes ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return;
  const Q = window.RadarQuake, A = M.decode(Q); let q = null, col = 34, mode = 'c', cache = null, key = '';
  const turn = () => (mode === 'l' ? M.LBAND : M.S1.lam) * 500;                                       // half a wavelength, mm
  function sync() {
    col = num('c8X'); mode = radio('c8m'); q = M.walk(Q, A, col);
    const n = Math.abs(q.mm) / turn(), cm = Math.abs(q.mm) / 10;
    put('#c8Xo', u('km', fmt(q.km, 0))); put('#c8D', u('km', fmt(q.km, 0))); put('#c8N', q.none || q.gap ? '—' : fmt(n, 1)); put('#c8M', q.none ? '—' : u('cm', (q.mm > 0.5 ? '+' : '') + fmt(q.mm / 10, 1)));
    say('#c8Say', 'ch8.say.' + (q.none ? 'none' : q.gap ? 'across' : Math.abs(q.mm) < 14 ? 'flat' : q.mm > 0 ? 'up' : 'down'), { n: fmt(n, 1), w: fmt(turn() / 10, mode === 'l' ? 0 : 1), m: q.gap ? (q.mm > 0 ? '+' : '') + fmt(q.mm / 10, 0) : fmt(cm, 0) });
  }
  function paint(W, H) {
    const k = mode + W + 'x' + H; if (k === key) return cache; key = k; cache = document.createElement('canvas'); cache.width = W; cache.height = H;
    const g = cache.getContext('2d'), im = g.createImageData(W, H), d = im.data, T = turn(), at = (i, j) => A[j * Q.nx + i];
    for (let y = 0; y < H; y++) {
      const gy = M.clamp((y + 0.5) / H * Q.ny - 0.5, 0, Q.ny - 1.001), j = Math.floor(gy), b = gy - j;
      for (let x = 0; x < W; x++) {
        const gx = M.clamp((x + 0.5) / W * Q.nx - 0.5, 0, Q.nx - 1.001), i = Math.floor(gx), a = gx - i, p = (y * W + x) * 4, v00 = at(i, j), v10 = at(i + 1, j), v01 = at(i, j + 1), v11 = at(i + 1, j + 1);
        let r = 74, gg = 80, bb = 96;
        if (v00 !== Q.none && v10 !== Q.none && v01 !== Q.none && v11 !== Q.none) {
          const v = (v00 * (1 - a) + v10 * a) * (1 - b) + (v01 * (1 - a) + v11 * a) * b;
          if (mode === 'd') { const s = M.clamp(v / 600, -1, 1), m = Math.sqrt(Math.abs(s)); r = 24 + m * (s > 0 ? 75 : 216); gg = 28 + m * (s > 0 ? 171 : 94); bb = 38 + m * (s > 0 ? 192 : 71); }
          else { const z = ((v / T) % 1 + 1) % 1 * 2 * Math.PI; r = 140 + 105 * Math.cos(z); gg = 140 + 95 * Math.cos(z - 2.094); bb = 150 + 100 * Math.cos(z + 2.094); }
        }
        d[p] = r; d[p + 1] = gg; d[p + 2] = bb; d[p + 3] = 255;
      }
    }
    g.putImageData(im, 0, 0); return cache;
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv); c.drawImage(paint(cv.width, cv.height), 0, 0, w, h);
      const y = (M.ROW + 0.5) / Q.ny * h, x = (col + 0.5) / Q.nx * w;
      poly(c, [[0, y], [x, y]], '#0c0e13', 5); poly(c, [[0, y], [x, y]], '#ffffff', 2); dot(c, x, y, 9, '#0c0e13'); dot(c, x, y, 6.5, C.gold);
      const km = w / (Q.nx * M.kmx(Q)), tag = (s, tx, ty, colr) => { c.font = FONT; const tw = c.measureText(s).width; band(c, tx - 5, ty - 10, tw + 10, 20, 'rgba(12,14,19,.82)'); label(c, s, tx, ty, colr); return tw; };
      const by = h - 16; band(c, 8, by - 12, 20 * km + 12, 5, '#0c0e13'); band(c, 14, by - 11, 20 * km, 3, '#ffffff'); tag(t('ch8.cv.km'), 14, by + 3, C.ink);
      if (mode === 'd') { const a = tag(t('ch8.cv.near'), 12, 16, C.cyan); tag(t('ch8.cv.far'), 12 + a + 18, 16, C.red); }
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c8X'], go); onRadio('c8m', go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
