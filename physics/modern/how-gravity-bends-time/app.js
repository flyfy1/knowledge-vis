/* How gravity bends time: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.GravityModels;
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 28); }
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
function ticks(max, n) { const raw = max / n, p = Math.pow(10, Math.floor(Math.log10(raw))), s = [1, 2, 2.5, 5, 10].map(k => k * p).find(k => k >= raw - 1e-12); const out = []; for (let v = 0; v <= max * 1.0001; v += s) out.push(v); return out; }
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };

const vline = (c, f, x, col) => { c.strokeStyle = col; c.lineWidth = 1.5; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); c.setLineDash([]); };
const GREY = '#5b647a';
const press = (sel, key, val) => $$(sel).forEach(b => b.setAttribute('aria-pressed', String(b.dataset[key] === val)));
const on = id => document.getElementById(id).checked;
const label = (c, s, x, y, col, al) => { c.fillStyle = col; c.textAlign = al || 'left'; c.fillText(s, x, y); };
const nice = (v, steps) => steps.find(s => s >= v) || steps[steps.length - 1];

const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
const sig = (v, n = 3) => { const a = Math.abs(v); return fmt(v, a === 0 ? 0 : Math.max(0, n - 1 - Math.floor(Math.log10(a) + 1e-9))); };
/* a length, a time and an angle in the unit that suits their size */
const len = m => { const a = Math.abs(m); if (a === 0) return u('m', '0'); if (a < 1e-7) return u('m', M.sci(a, 1)); const [k, q] = a >= 1000 ? ['km', 1e-3] : a >= 1 ? ['m', 1] : a >= 2e-3 ? ['cm', 100] : a >= 1e-4 ? ['mm', 1e3] : ['um', 1e6]; return u(k, sig(a * q)); };
const span = s => { const a = Math.abs(s); if (a === 0) return u('s', '0'); if (a < 1e-18) return u('s', M.sci(a, 1)); const [k, q] = a >= 1 ? ['s', 1] : a >= 1e-3 ? ['ms', 1e3] : a >= 1e-6 ? ['us', 1e6] : a >= 1e-9 ? ['ns', 1e9] : a >= 1e-12 ? ['ps', 1e12] : a >= 1e-15 ? ['fs', 1e15] : ['as', 1e18]; return u(k, sig(a * q)); };
const angle = r => { const s = Math.abs(r) * M.ARC; return s >= 3600 ? u('deg', sig(s / 3600)) : s >= 60 ? u('arcmin', sig(s / 60)) : u('arc', s >= 10 ? fmt(s, 2) : sig(s, 4)); };
const signed = (v, f) => (v < 0 ? '−' : v > 0 ? '+' : '') + f(v);
const step125 = (v, e = Math.floor(Math.log10(v))) => { for (const k of [5, 2, 1]) if (k * 10 ** e <= v * 1.0000001) return k * 10 ** e; return 10 ** e; };      // largest 1, 2, 5 × 10ⁿ not above v
const big = v => (v >= 1e7 ? M.sci(v, 1) : v < 1 ? sig(v, 1) : fmt(v, 0));
const go2 = (S, sync) => () => { sync(); S.dirty = true; };
const seg = (c, a, b, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.setLineDash([]); };

/* ───────── ch2: a room crossed by a ball, a bullet and light ───────── */
(() => {
  const a = $('#c2In'), b = $('#c2Out'), V = { ball: 5, bullet: 800, light: M.C }, W = 3, H = 2.4, Y0 = 2.2;
  const read = () => { const v = V[radio('c2t')]; return { v, a: num('c2A'), p: num('c2P') / 100, rocket: radio('c2p') === 'rocket', mag: (v / 5) ** 2 }; };   // the magnification makes all three pictures alike
  function sync() {
    const P = read(), X = M.lift({ v: P.v, a: P.a });
    put('#c2Ao', u('acc', fmt(P.a, 1))); put('#c2Po', u('pct', fmt(P.p * 100, 0)));
    put('#c2T', span(X.t)); put('#c2D', len(X.drop)); put('#c2S', X.sink < 1e-3 && X.sink > 0 ? u('mps', M.sci(X.sink, 1)) : u('mps', sig(X.sink, 2))); put('#c2M', u('x', big(P.mag)));
    putHTML('#c2Say', t('ch2.say.' + (P.a === 0 ? 'zero' : P.rocket ? 'rocket' : 'earth'), { d: len(X.drop) }));
  }
  const S = reg([a, b], {
    draw() {
      const P = read(), X = M.lift({ v: P.v, a: P.a }), full = X.drop * P.mag;
      [[a, false], [b, true]].forEach(([cv, outside]) => {
        const { c, w, h } = fit(cv), k = Math.min((w - 36) / W, (h - 58) / (H + 2.05)), x0 = (w - W * k) / 2, floor0 = outside ? h - 20 : (h + H * k) / 2 + 6, rise = outside && P.rocket ? full * P.p * P.p : 0, base = floor0 - rise * k;
        label(c, t(outside ? 'ch2.cv.out' : 'ch2.cv.in'), 12, 16, C.mute);
        if (outside && P.rocket && full > 0) { c.strokeStyle = C.dimfill; c.lineWidth = 1.5; c.setLineDash([3, 5]); c.strokeRect(x0, floor0 - H * k, W * k, H * k); c.setLineDash([]); }
        c.fillStyle = 'rgba(99,199,230,.07)'; c.fillRect(x0, base - H * k, W * k, H * k); c.strokeStyle = C.cyan; c.lineWidth = 2; c.strokeRect(x0, base - H * k, W * k, H * k);
        c.fillStyle = C.cyan; c.fillRect(x0, base - 2, W * k, 5);
        if (!P.rocket) { c.fillStyle = '#57734a'; c.fillRect(x0 - 12, base + 3, W * k + 24, 7); }
        else if (P.a > 0) for (const q of [0.25, 0.5, 0.75]) { c.fillStyle = C.red; c.beginPath(); c.moveTo(x0 + W * k * q - 5, base + 4); c.lineTo(x0 + W * k * q + 5, base + 4); c.lineTo(x0 + W * k * q, base + 16); c.fill(); }
        const y = f => floor0 - (Y0 - (outside && P.rocket ? 0 : full * f * f)) * k, pts = n => { const o = []; for (let i = 0; i <= n; i++) { const f = i / n * P.p; o.push([x0 + W * k * f, y(f)]); } return o; };
        seg(c, [x0, y(0)], [x0 + W * k, y(0)], C.dimfill, 1.5, [4, 5]);
        c.strokeStyle = C.gold; c.lineWidth = 3; c.beginPath(); pts(60).forEach((q, i) => (i ? c.lineTo(...q) : c.moveTo(...q))); c.stroke();
        dot(c, x0 + W * k * P.p, y(P.p), 6, C.gold);
      });
    }
  });
  const go = go2(S, sync); onIn(['c2A', 'c2P'], go); onRadio('c2p', go); onRadio('c2t', go); langHooks.push(sync); sync();
})();

/* ───────── ch3: clocks at any height and speed ───────── */
(() => {
  const cv = $('#c3Cv'), GPSH = 26559.8e3 - M.AE, PRE = { shelf: [1, 0], mount: [4000, 0], plane: [10000, 250], iss: [420e3, M.orbit(420e3).v], gps: [GPSH, M.orbit(GPSH).v] }, SPAN = { day: M.DAY, year: M.YEAR, life: 80 * M.YEAR };
  let st = PRE.shelf.slice(), pre = 'shelf';
  const hOf = s => 10 ** (s / 100 - 3), sOf = h => Math.round((Math.log10(h) + 3) * 100), vOf = s => (s === 0 ? 0 : 10 ** (s / 100)), svOf = v => (v < 1 ? 0 : Math.round(Math.log10(v) * 100));
  function sync() {
    const [h, v] = st, T = SPAN[radio('c3s')], g = M.still(h), l = M.speedLoss(v), n = g - l;
    setv('c3H', sOf(h)); setv('c3V', svOf(v)); press('#lab3 .btn', 'pre', pre);
    put('#c3Ho', len(h)); put('#c3Vo', v >= 1000 ? u('kmps', sig(v / 1000)) : u('mps', sig(v)));
    put('#c3U', signed(g * T, span)); put('#c3D', signed(-l * T, span)); put('#c3N', signed(n * T, span)); put('#c3E', u('pct', (r => (r < 0.05 ? '0' : fmt(r, r < 10 ? 1 : 0)))((M.weak(h) / g - 1) * 100)));
    putHTML('#c3Say', t('ch3.say.' + (Math.abs(n) < 0.03 * g ? 'even' : n > 0 ? 'fast' : 'slow'), { v: span(n * T) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = frame(w, h, [34, 14, 42, 46], -3, 8.7, -20, -8), [H, v] = st, tag = { '-3': t('ch3.cv.mm'), 0: t('ch3.cv.m'), 3: t('ch3.cv.km'), 6: t('ch3.cv.mega') };
      grid(c, f, [-3, 0, 3, 6], [-20, -17, -14, -11, -8], x => (w < 420 && x === -3 ? '' : tag[x]), y => '10' + M.sup(y)); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      const g = [], q = []; for (let x = -3; x <= 8.7; x += 0.05) { g.push([x, Math.log10(M.still(10 ** x))]); q.push([x, Math.log10(M.weak(10 ** x))]); }
      curve(c, f, q, C.mute, 1.5, [4, 5]); curve(c, f, g, C.gold, 3);
      if (v > 0) { const l = Math.log10(M.speedLoss(v)); if (l > -20) curve(c, f, [[-3, l], [8.7, l]], C.red, 2.5); }
      vline(c, f, Math.log10(H), C.dimfill); dot(c, f.X(Math.log10(H)), f.Y(Math.log10(M.still(H))), 6, C.gold);
      { const it = [[C.gold, t('ch3.cv.gain')], [C.red, t('ch3.cv.loss')], [C.mute, t('ch3.cv.weak')]]; c.font = FONT; const mw = Math.max(...it.map(i => c.measureText(i[1]).width)) + 30; it.forEach(([col, s], i) => { const y = f.B - 58 + i * 18, x = f.R - mw; c.fillStyle = C.bg; c.fillRect(x - 4, y - 9, mw + 4, 18); seg(c, [x, y], [x + 16, y], col, 2.5, i === 2 ? [4, 4] : null); label(c, s, x + 22, y, C.mute); }); }
    }
  });
  const go = go2(S, sync); $$('#lab3 .btn').forEach(e => e.addEventListener('click', () => { pre = e.dataset.pre; st = PRE[pre].slice(); go(); }));
  onIn(['c3H'], () => { st[0] = hOf(num('c3H')); pre = ''; go(); }); onIn(['c3V'], () => { st[1] = vOf(num('c3V')); pre = ''; go(); }); onRadio('c3s', go); langHooks.push(sync); sync();
})();

/* ───────── ch5: the path of most own time ───────── */
(() => {
  const a = $('#c5Cv'), b = $('#c5Bar'), read = () => ({ H: num('c5H'), p: num('c5P'), T: num('c5T'), g: M.PLACES[radio('c5p')] });
  let y = null, mode = 'hand';                                        // hand: shaped by the sliders; run: searching; done
  const rebuild = () => { y = M.makePath(read()); mode = 'hand'; };
  const topGain = P => M.bestThrow(P.T, P.g).net * (1 - 1 / M.N ** 2);    // the most a path of 40 straight pieces can reach
  const bestH = P => M.bestTop(P.p, P.T, P.g);
  function sync() {
    const P = read(), X = M.pathGain(y, P.T, P.g), best = topGain(P), share = P.g ? X.net / best : NaN, h0 = bestH(P);
    put('#c5Ho', u('m', fmt(P.H, 1))); put('#c5Po', fmt(P.p, 1)); put('#c5To', u('s', fmt(P.T, 1)));
    put('#c5N', signed(X.net, s => u('s', M.sci(Math.abs(s), 1)))); put('#c5B', P.g ? '+' + u('s', M.sci(best, 1)) : u('s', '0')); put('#c5S', P.g && share >= 0 ? u('pct', fmt(share * 100, share > 0.9 && share < 0.9995 ? 1 : 0)) : t('na'));
    putHTML('#c5Say', t('ch5.say.' + (mode === 'run' ? 'run' : !P.g ? 'none' : share > 0.9995 ? 'done' : P.H < h0 * 0.9 ? 'low' : P.H > h0 * 1.1 ? 'high' : 'near')));
  }
  const S = reg([a, b], {
    step() { if (mode !== 'run') return; const P = read(); M.nudge(y, P.T, P.g, 14); if (P.g ? M.pathGain(y, P.T, P.g).net > topGain(P) * 0.9999 : Math.max(...y) < 0.005) { M.nudge(y, P.T, P.g, 6000); mode = 'done'; } sync(); S.dirty = true; },
    draw() {
      const P = read(), B = M.bestThrow(P.T, P.g), X = M.pathGain(y, P.T, P.g), n = y.length - 1;
      { const { c, w, h } = fit(a), top = nice(Math.max(P.H, B.H, ...y) * 1.08, [1, 2, 5, 10, 15, 20, 25]), f = frame(w, h, [50, 14, 42, 36], 0, P.T, 0, top);
        grid(c, f, ticks(P.T, 4), ticks(top, 4), x => fmt(x, x % 1 ? 1 : 0), v => fmt(v, v % 1 ? 1 : 0)); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
        curve(c, f, y.map((v, i) => [i / n * P.T, v]), C.gold, 3); y.forEach((v, i) => { if (i % 4 === 0) dot(c, f.X(i / n * P.T), f.Y(v), 4, C.gold); });
        const it = [[C.gold, t('ch5.cv.now')]]; if (on('c5R')) { const o = []; for (let i = 0; i <= 60; i++) { const s = i / 60 * P.T; o.push([s, P.g * s * (P.T - s) / 2]); } curve(c, f, o, C.green, 2.5, [7, 6]); it.push([C.green, t('ch5.cv.real')]); }
        c.font = FONT; let x = f.R; it.reverse().forEach(([col, s]) => { x -= c.measureText(s).width; label(c, s, x, f.T - 32, C.mute); seg(c, [x - 20, f.T - 32], [x - 5, f.T - 32], col, 2.5, col === C.green ? [6, 3] : null); x -= 34; }); }
      { const { c, w } = fit(b), rows = [['up', X.up, C.cyan], ['down', -X.cost, C.red], ['net', X.net, C.gold]]; c.font = FONT; const lw = Math.max(...rows.map(r => c.measureText(t('ch5.bar.' + r[0])).width)) + 20, tw = c.measureText('−8.8 × 10⁻¹⁶').width + 14, mx = Math.max(X.up, X.cost, B.net, 1e-18), W = w - lw - tw - 8;
        rows.forEach(([k, v, col], i) => { const yy = 22 + i * 36; label(c, t('ch5.bar.' + k), lw - 8, yy, C.mute, 'right'); c.fillStyle = v < 0 ? C.red : col; c.fillRect(lw, yy - 10, Math.max(1, Math.abs(v) / mx * W), 20); label(c, v === 0 ? '0' : (v < 0 ? '−' : '+') + M.sci(Math.abs(v), 1), lw + Math.abs(v) / mx * W + 7, yy, C.ink); }); }
    }
  });
  const go = go2(S, sync), change = () => { rebuild(); go(); }; onIn(['c5H', 'c5P', 'c5T'], change); onRadio('c5p', change); $('#c5R').addEventListener('change', go);
  $('#c5Go').addEventListener('click', () => { const P = read(); if (calm.matches) { M.nudge(y, P.T, P.g, 8000); mode = 'done'; } else mode = 'run'; go(); });
  rebuild(); langHooks.push(sync); sync();
})();

/* ───────── ch6: four stones in a falling room ───────── */
(() => {
  const cv = $('#c6Cv'), DS = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000], read = () => ({ d: DS[num('c6D')], t: num('c6T'), mode: radio('c6m') });
  function sync() {
    const P = read(), X = M.room(P);
    put('#c6Do', u('m', fmt(P.d, 0))); put('#c6To', u('s', fmt(P.t, 0))); put('#c6F', len(X.fall)); put('#c6U', len(X.up)); put('#c6S', len(X.side)); put('#c6V', u('pct', fmt(X.vol * 100, 3)));
    putHTML('#c6Say', t('ch6.say.' + (P.mode === 'ideal' ? 'ideal' : X.up < 5e-4 ? 'small' : 'seen'), { u: len(X.up), s: len(X.side) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), P = read(), X = M.room(P), k = Math.min(w / 2 - 20, h / 2 - 34) / 1.6, x0 = w / 2, y0 = h / 2 + 2, mag = X.up > 0 ? step125(0.45 * P.d / X.up) : 1, s = v => v * mag / P.d;
      c.strokeStyle = C.line; c.lineWidth = 2; c.strokeRect(x0 - 1.6 * k, y0 - 1.6 * k, 3.2 * k, 3.2 * k);
      seg(c, [x0 - 7, y0], [x0 + 7, y0], C.mute, 1.5); seg(c, [x0, y0 - 7], [x0, y0 + 7], C.mute, 1.5);
      const st = [[0, 1, 0, s(X.up)], [0, -1, 0, -s(X.down)], [1, 0, s(X.side), 0], [-1, 0, -s(X.side), 0]];
      c.strokeStyle = C.dimfill; c.lineWidth = 1.5; c.setLineDash([3, 5]); c.beginPath(); c.arc(x0, y0, k, 0, 7); c.stroke(); c.setLineDash([]);
      c.strokeStyle = C.cyan; c.lineWidth = 1.5; c.beginPath(); for (let i = 0; i <= 90; i++) { const q = i / 90 * 2 * Math.PI, X1 = x0 + Math.cos(q) * (1 + s(X.side)) * k, Y1 = y0 - Math.sin(q) * (1 + s(Math.sin(q) > 0 ? X.up : X.down)) * k; i ? c.lineTo(X1, Y1) : c.moveTo(X1, Y1); } c.stroke();
      st.forEach(([p, q, dx, dy]) => { const A = [x0 + p * k, y0 - q * k], B = [x0 + (p + dx) * k, y0 - (q + dy) * k]; seg(c, A, B, C.gold, 2); c.strokeStyle = C.mute; c.lineWidth = 1.5; c.beginPath(); c.arc(A[0], A[1], 7, 0, 7); c.stroke(); dot(c, B[0], B[1], 6, C.gold); });
      label(c, t('ch6.cv.down'), w - 12, h - 13, C.mute, 'right'); if (X.up > 0) label(c, t('ch6.cv.mag', { v: big(mag) }), x0, 12, C.mute, 'center');
      const B = h - 13, s0 = t('ch6.cv.start'), L = 44 + c.measureText(s0).width; c.strokeStyle = C.mute; c.beginPath(); c.arc(17, B, 5, 0, 7); c.stroke(); label(c, s0, 27, B, C.mute); dot(c, L, B, 5, C.gold); label(c, t('ch6.cv.now'), L + 10, B, C.mute);
    }
  });
  const go = go2(S, sync); onIn(['c6D', 'c6T'], go); onRadio('c6m', go); langHooks.push(sync); sync();
})();

/* ───────── ch8: the two shares of the bend ───────── */
(() => {
  const a = $('#c8Cv'), b = $('#c8Bar'), read = () => ({ beta: 10 ** (num('c8V') / 50 - 2), b: num('c8B'), space: on('c8S') });
  const pc = v => (v >= 10 ? fmt(v, 0) : v >= 1 ? fmt(v, 1) : v === 0 ? '0' : fmt(v, 2));
  const calc = P => { const X = M.pass(P); return P.space ? X : { time: X.time, space: 0, all: X.time, share: 0 }; };
  function sync() {
    const P = read(), X = calc(P), s = X.share * 100;
    put('#c8Vo', u('beta', sig(P.beta * 100))); put('#c8Bo', u('rsun', fmt(P.b, 1))); put('#c8T', angle(X.time)); put('#c8P', P.space ? angle(X.space) : u('arc', '0')); put('#c8A', angle(X.all)); put('#c8R', X.space ? sig(X.space / X.time, 2) : '0');
    putHTML('#c8Say', t('ch8.say.' + (!P.space ? 'half' : P.beta > 0.995 ? 'light' : s < 1 ? 'slow' : 'mid'), { s: pc(s) }));
  }
  const S = reg([a, b], {
    draw() {
      const P = read(), X = calc(P);
      { const { c, w, h } = fit(a), sy = h * 0.64, R = Math.min(h * 0.17, (sy - 44) / P.b), x0 = w / 2, y00 = sy - P.b * R, room = Math.min(0.5, Math.atan((h - y00 - 20) / (w / 2))), mag = step125(room / X.all), y0 = sy - P.b * R / Math.cos(X.all * mag), end = q => [w + 4, y0 + Math.tan(q * mag) * (w / 2 + 4)];
        c.fillStyle = 'rgba(233,185,73,.22)'; c.strokeStyle = C.gold; c.lineWidth = 2; c.beginPath(); c.arc(x0, sy, R, 0, 7); c.fill(); c.stroke(); label(c, t('ch8.cv.sun'), x0, R > 24 ? sy : sy + R + 13, C.gold, 'center');
        seg(c, [0, y0], [x0, y0], C.ink, 2.5); seg(c, [x0, y0], [w, y0], C.mute, 1.5, [4, 5]);
        if (P.space) seg(c, [x0, y0], end(X.time), C.cyan, 2, [7, 6]); seg(c, [x0, y0], end(X.all), P.space ? C.violet : C.cyan, 3);
        label(c, mag > 1 ? t('ch8.cv.mag', { v: big(mag) }) : t('ch8.cv.true'), 12, 16, C.mute); }
      { const { c, w } = fit(b), W = w - 24, s = X.share; label(c, t('ch8.bar.time', { v: pc((1 - s) * 100) }), 12, 16, C.cyan); label(c, t('ch8.bar.space', { v: pc(s * 100) }), w - 12, 16, C.violet, 'right'); c.fillStyle = C.cyan; c.fillRect(12, 32, W * (1 - s), 28); c.fillStyle = C.violet; c.fillRect(12 + W * (1 - s), 32, W * s, 28); }
    }
  });
  const go = go2(S, sync); onIn(['c8V', 'c8B'], go); $('#c8S').addEventListener('change', go); langHooks.push(sync); sync();
})();

/* ───────── ch9: ellipses that turn ───────── */
(() => {
  const cv = $('#c9Cv'), CAP = 0.0133;                                 // largest GM/(c²p) drawn, my own limit
  const read = () => { const k = radio('c9b'), R = M.precess(k), s = num('c9X') / 100, raw = (CAP / R.kappa) ** s, e = 10 ** Math.max(0, Math.floor(Math.log10(raw)) - 1); return { k, R, n: num('c9N'), x: Math.max(1, Math.round(raw / e) * e) }; };
  let key = '', K = null; const run = P => { const q = P.k + P.x + '/' + P.n; if (q !== key) { key = q; K = M.rosette({ e: P.R.e, kappa: P.R.kappa * P.x, laps: P.n }); } return K; };
  function sync() {
    const P = read(), o = run(P), drawn = P.x < 2000 && P.k !== 's2' ? P.R.turn * P.x : P.x === 1 ? P.R.turn : o.turn, x = fmt(P.x, 0);
    put('#c9Xo', u('x', x)); put('#c9No', u('lap', fmt(P.n, 0))); put('#c9L', angle(P.R.turn)); put('#c9K', fmt(P.R.orbits, 1)); put('#c9C', angle(P.R.turn * P.R.orbits)); put('#c9D', angle(drawn));
    putHTML('#c9Say', t('ch9.say.' + (P.k === 's2' ? 's2' : P.x === 1 ? 'true' : P.k === 'mercury' ? 'mercury' : 'other'), { a: angle(P.R.turn), x, c: angle(P.R.turn * P.R.orbits) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), P = read(), o = run(P), last = 2 * Math.PI * P.n + 0.0001 + o.turn * P.n, pts = o.pts.filter(q => q[0] <= last).map(([f, v]) => [Math.cos(f) / v, Math.sin(f) / v]);
      let x0 = 0, x1 = 0, y0 = 0, y1 = 0; for (const [x, y] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      const k = Math.min((w - 40) / (x1 - x0), (h - 66) / (y1 - y0)), X = x => w / 2 + (x - (x0 + x1) / 2) * k, Y = y => h / 2 + 12 - (y - (y0 + y1) / 2) * k;
      const path = (list, col, lw) => { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); list.forEach((q, i) => (i ? c.lineTo(X(q[0]), Y(q[1])) : c.moveTo(X(q[0]), Y(q[1])))); c.stroke(); };
      path(pts.slice(720), C.gold, 1.4); path(pts.slice(0, 721), C.cyan, 2.5); dot(c, X(0), Y(0), P.k === 's2' ? 5 : 7, P.k === 's2' ? C.ink : C.gold);
      for (const f of o.peri) { const r = 1 / (1 + P.R.e); if (f <= last + 0.01) dot(c, X(Math.cos(f) * r), Y(Math.sin(f) * r), 4, C.red); }
      c.font = FONT; const s = t('ch9.cv.first'), q = t('ch9.cv.near'); seg(c, [12, 16], [28, 16], C.cyan, 2.5); label(c, s, 34, 16, C.mute); const z = 34 + c.measureText(s).width + 22; dot(c, z, 16, 4, C.red); label(c, q, z + 9, 16, C.mute);
    }
  });
  const go = go2(S, sync); onIn(['c9X', 'c9N'], go); onRadio('c9b', go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
