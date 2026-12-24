/* What entanglement is: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.PairModels;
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

/* ───────── ch1: write a plan, then play ───────── */
const pct = (v, d = 1) => u('pct', fmt(v * 100, d));
(() => {
  const cv = $('#c1Cv'), names = ['c1a0', 'c1a1', 'c1b0', 'c1b1'], read = () => names.map(n => Number(radio(n)));
  let seed = 11, r = M.rng(seed), tried = new Set(), got, all, n, last;
  const clear = () => { got = [0, 0, 0, 0]; all = [0, 0, 0, 0]; n = 0; last = -1; };
  const word = v => t(v ? 'ch1.yes' : 'ch1.no');
  function sync() {
    const p = read(), X = M.plan(p), bad = X.w.indexOf(X.n === 3 ? false : true), k = got.reduce((a, b) => a + b, 0);
    tried.add(p.join(''));
    put('#c1N', t('ch1.of', { k: X.n, n: 4 })); put('#c1R', u('pct', X.n * 25)); put('#c1W', t('ch1.of', { k: fmt(k, 0), n: fmt(n, 0) })); put('#c1T', t('ch1.of', { k: tried.size, n: 16 }));
    const [x, y] = M.CARDS[bad]; putHTML('#c1Say', t('ch1.say.' + (X.n === 3 ? 'three' : 'one'), { x: t(x ? 'ch1.red' : 'ch1.black'), y: t(y ? 'ch1.red' : 'ch1.black') }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), p = read(), X = M.plan(p), W = (w - 12) / 2, H = (h - 12) / 2;
      M.CARDS.forEach(([x, y], i) => {
        const x0 = (i % 2) * (W + 12), y0 = Math.floor(i / 2) * (H + 12), ok = X.w[i], cx = x0 + W / 2;
        c.fillStyle = ok ? 'rgba(233,185,73,.07)' : 'rgba(240,122,109,.08)'; c.fillRect(x0, y0, W, H); c.strokeStyle = i === last ? (ok ? C.gold : C.red) : C.line; c.lineWidth = i === last ? 2.5 : 1; c.strokeRect(x0 + 1, y0 + 1, W - 2, H - 2);
        [[x, p[x], -1, 'ch1.cv.a'], [y, p[2 + y], 1, 'ch1.cv.b']].forEach(([card, ans, s, who]) => {
          const px = cx + s * Math.min(52, W * 0.25); label(c, t(who), px, y0 + 17, C.mute, 'center');
          c.fillStyle = card ? '#c4473d' : '#0a0b0f'; c.strokeStyle = card ? C.red : '#8a92a3'; c.lineWidth = 1.5; c.beginPath(); c.rect(px - 13, y0 + 30, 26, 36); c.fill(); c.stroke();
          label(c, word(ans), px, y0 + 82, C.ink, 'center');
        });
        label(c, t(ok ? 'ch1.cv.win' : 'ch1.cv.lose'), cx, y0 + 106, ok ? C.gold : C.red, 'center');
        if (all[i]) label(c, t('ch1.of', { k: got[i], n: all[i] }), cx, y0 + 125, C.mute, 'center');
      });
    }
  });
  const go = go2(S, sync), play = k => { const p = read(); for (let i = 0; i < k; i++) { const q = M.planRound(r, p), j = q.x * 2 + q.y; all[j]++; got[j] += q.win ? 1 : 0; n++; last = j; } go(); };
  names.forEach(m => onRadio(m, () => { clear(); go(); })); $('#c1One').addEventListener('click', () => play(1)); $('#c1Many').addEventListener('click', () => play(40)); $('#c1Clr').addEventListener('click', () => { clear(); go(); });
  clear(); langHooks.push(sync); sync();
})();

/* ───────── ch2: the pair against the best plan, round after round ───────── */
(() => {
  const cv = $('#c2Cv'), MAX = 5000, BEST = [1, 1, 1, 1]; let seed, r, A, B;     // A, B: wins so far after each round
  const start = s => { seed = s; r = M.rng(s); A = [0]; B = [0]; };
  const play = k => { for (let i = 0; i < k && A.length <= MAX; i++) { A.push(A[A.length - 1] + (M.pairRound(r).win ? 1 : 0)); B.push(B[B.length - 1] + (M.planRound(r, BEST).win ? 1 : 0)); } };
  function sync() {
    const n = A.length - 1, a = A[n], b = B[n], p = n ? M.tail(n, a, M.PLAN) : 1;
    put('#c2N', fmt(n, 0)); put('#c2A', n ? pct(a / n) : t('na')); put('#c2B', n ? pct(b / n) : t('na')); put('#c2P', !n ? t('na') : p < 1e-300 ? t('ch2.tiny') : p < 1e-3 ? M.sci(p, 1) : pct(p));
    $$('#lab2 [data-k]').forEach(e => { e.disabled = n >= MAX; });
    putHTML('#c2Say', t('ch2.say.' + (!n ? 'none' : p > 0.05 ? 'open' : p > 1e-3 ? 'some' : 'clear'), { n: fmt(n, 0), p: p < 1e-3 ? M.sci(p, 1) : pct(p) }) + (n >= MAX ? ' ' + t('ch2.full') : ''));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), n = A.length - 1, f = frame(w, h, [46, 14, 42, 48], 0, Math.log10(MAX), 0.5, 1), X = k => Math.log10(k);
      grid(c, f, [0, 1, 2, 3], [0.5, 0.6, 0.7, 0.8, 0.9, 1], v => fmt(10 ** v, 0), v => fmt(v * 100, 0) + '%'); axes(c, f, t('ch2.cv.x'), '');
      for (const [p, col] of [[M.PLAN, 'rgba(99,199,230,.13)'], [M.QUANTUM, 'rgba(233,185,73,.13)']]) { const up = [], dn = []; for (let v = 0; v <= f.x1 + 1e-9; v += 0.04) { const s = 2 * Math.sqrt(p * (1 - p) / 10 ** v); up.push([v, Math.min(1, p + s)]); dn.unshift([v, Math.max(0.5, p - s)]); } c.fillStyle = col; c.beginPath(); up.concat(dn).forEach((q, i) => (i ? c.lineTo(f.X(q[0]), f.Y(q[1])) : c.moveTo(f.X(q[0]), f.Y(q[1])))); c.fill(); }
      seg(c, [f.L, f.Y(M.PLAN)], [f.R, f.Y(M.PLAN)], C.cyan, 1.5, [5, 5]); seg(c, [f.L, f.Y(M.QUANTUM)], [f.R, f.Y(M.QUANTUM)], C.gold, 1.5, [5, 5]);
      const pts = T => { const o = []; let was = -1; for (let i = 1; i <= n; i++) { const v = X(i); if (v - was > 0.004 || i === n) { o.push([v, Math.max(0.5, T[i] / i)]); was = v; } } return o; };
      if (n) { curve(c, f, pts(B), C.cyan, 2.5); curve(c, f, pts(A), C.gold, 2.5); dot(c, f.X(X(n)), f.Y(Math.max(0.5, B[n] / n)), 5, C.cyan); dot(c, f.X(X(n)), f.Y(Math.max(0.5, A[n] / n)), 5, C.gold); }
      let x = 12; [[C.gold, t('ch2.cv.pair')], [C.cyan, t('ch2.cv.plan')]].forEach(([col, s]) => { seg(c, [x, 16], [x + 16, 16], col, 2.5); label(c, s, x + 22, 16, C.mute); x += c.measureText(s).width + 42; }); label(c, t('ch2.cv.band'), 12, 35, C.mute);
    }
  });
  const go = go2(S, sync); $$('#lab2 [data-k]').forEach(b => b.addEventListener('click', () => { play(Number(b.dataset.k)); go(); })); $('#c2New').addEventListener('click', () => { start(seed + 1); go(); });
  start(1); play(20); langHooks.push(sync); sync();
})();

/* ───────── ch5: turn the angle, spoil the pair ───────── */
(() => {
  const cv = $('#c5Cv'), read = () => ({ a: num('c5A'), v: num('c5V') / 100 }); let r = M.rng(23), got = {};
  function sync() {
    const P = read(), q = M.agree(P.a, P.v), k = M.note(P.a), d = q - k, g = M.gameRate(P.v), dd = Math.round(d * 1000);
    put('#c5Ao', u('deg', fmt(P.a, 1))); put('#c5Vo', pct(P.v, 0)); put('#c5Q', pct(q)); put('#c5K', pct(k)); put('#c5G', pct(g));
    const m = got[P.a]; put('#c5M', m ? t('ch1.of', { k: fmt(m[0], 0), n: fmt(m[1], 0) }) : t('na'));
    putHTML('#c5Say', t('ch5.say.' + (dd === 0 ? 'same' : d > 0 ? 'more' : 'less'), { q: pct(q), k: pct(k) }) + ' ' + t('ch5.g.' + (P.v > M.V_MIN ? 'proof' : 'lost'), { g: pct(g) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), P = read(), f = frame(w, h, [50, 16, 42, 46], 0, 90, 0, 1);
      grid(c, f, [0, 22.5, 45, 67.5, 90], [0, 0.25, 0.5, 0.75, 1], v => fmt(v, v % 1 ? 1 : 0) + '°', v => fmt(v * 100, 0) + '%'); axes(c, f, t('ch5.cv.x'), '');
      curve(c, f, [[0, 1], [90, 0]], C.cyan, 2.5, [7, 5]); const o = []; for (let i = 0; i <= 90; i++) o.push([i, M.agree(i, P.v)]); curve(c, f, o, C.gold, 3);
      for (const k of Object.keys(got)) { const [a, n] = got[k], p = a / n, e = Math.sqrt(Math.max(p * (1 - p), 0.25 / n) / n) * 2, x = f.X(Number(k)); seg(c, [x, f.Y(Math.min(1, p + e))], [x, f.Y(Math.max(0, p - e))], C.ink, 1.5); dot(c, x, f.Y(p), 4, C.ink); }
      vline(c, f, P.a, C.dimfill); dot(c, f.X(P.a), f.Y(M.note(P.a)), 5, C.cyan); dot(c, f.X(P.a), f.Y(M.agree(P.a, P.v)), 6, C.gold);
      let x = 12; [[C.gold, t('ch5.cv.pair')], [C.cyan, t('ch5.cv.note')]].forEach(([col, s]) => { seg(c, [x, 14], [x + 16, 14], col, 2.5, col === C.cyan ? [5, 3] : null); label(c, s, x + 22, 14, C.mute); x += c.measureText(s).width + 42; }); label(c, t('ch5.cv.y'), 12, 33, C.mute);
    }
  });
  const go = go2(S, sync); onIn(['c5A'], go); onIn(['c5V'], () => { got = {}; go(); });
  $('#c5Go').addEventListener('click', () => { const P = read(), p = M.agree(P.a, P.v), m = got[P.a] || (got[P.a] = [0, 0]); for (let i = 0; i < 200; i++) { m[0] += r() < p ? 1 : 0; m[1]++; } go(); }); $('#c5Clr').addEventListener('click', () => { got = {}; go(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch7: winning by staying silent ───────── */
(() => {
  const a = $('#c7Cv'), b = $('#c7Bar'), read = () => ({ t: num('c7T') / 100, yes: radio('c7m') === 'yes' }); let seed = 5;
  const shown = P => (P.yes ? M.PLAN : M.silent(P.t).shown);
  function sync() {
    const P = read(), X = M.silent(P.t), v = shown(P);
    put('#c7To', pct(P.t, 0)); put('#c7W', pct(v)); put('#c7B', pct(X.both)); put('#c7E', pct(X.partner));
    putHTML('#c7Say', t('ch7.say.' + (P.yes ? 'yes' : P.t === 0 ? 'none' : v < M.QUANTUM ? 'some' : 'fake'), { w: pct(v), e: pct(X.partner) }));
  }
  const S = reg([a, b], {
    draw() {
      const P = read();
      { const { c, w, h } = fit(a), cols = w < 420 ? 20 : 30, rows = 300 / cols, r = M.rng(seed), dx = (w - 24) / cols, dy = (h - 40) / rows, R = Math.min(dx, dy) * 0.36;
        for (let i = 0; i < 300; i++) { const q = M.silentRound(r, P.t), x = 12 + dx * (i % cols + 0.5), y = 34 + dy * (Math.floor(i / cols) + 0.5), win = P.yes ? q.winYes : q.win; if (q.quiet && !P.yes) { c.strokeStyle = '#6d768a'; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, R, 0, 7); c.stroke(); } else dot(c, x, y, R, win ? C.gold : C.red); }
        let x = 14; [[C.gold, 'win', 1], [C.red, 'lose', 1], ['#8a92a3', 'hush', 0]].forEach(([col, k, full]) => { if (k === 'hush' && P.yes) return; const s = t('ch7.cv.' + k); if (full) dot(c, x + 5, 16, 5, col); else { c.strokeStyle = col; c.lineWidth = 1.5; c.beginPath(); c.arc(x + 5, 16, 5, 0, 7); c.stroke(); } label(c, s, x + 15, 16, C.mute); x += c.measureText(s).width + 32; }); }
      { const { c, w } = fit(b), L = 20, W = w - 40, X = v => L + (v - 0.7) / 0.3 * W, y = 46, v = shown(P);
        c.strokeStyle = C.line; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(L, y); c.lineTo(L + W, y); c.stroke(); c.lineCap = 'butt';
        for (const [q, col, k] of [[M.PLAN, C.cyan, 'plan'], [M.QUANTUM, C.violet, 'pair']]) { seg(c, [X(q), y - 14], [X(q), y + 14], col, 2.5); label(c, t('ch7.bar.' + k), X(q), 18, col, 'center'); }
        dot(c, X(v), y, 8, C.gold); label(c, pct(v), Math.min(L + W - 16, Math.max(L + 16, X(v))), 78, C.gold, 'center'); }
    }
  });
  const go = go2(S, sync); onIn(['c7T'], go); onRadio('c7m', go); $('#c7New').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch8: a picture that will not arrive ───────── */
(() => {
  const cv = $('#c8Cv'); let seed = 8; const read = () => ({ pic: radio('c8p'), n: num('c8N'), call: on('c8C') });
  function sync() {
    const P = read(), X = M.send(P.pic, P.n, seed), all = X.src.length;
    put('#c8No', fmt(P.n, 0)); put('#c8Y', pct(X.yes)); put('#c8A', t('ch1.of', { k: X.rightAlone, n: all })); put('#c8B', P.call ? t('ch1.of', { k: X.rightAfter, n: all }) : t('na'));
    putHTML('#c8Say', t('ch8.say.' + (!P.call ? 'alone' : X.rightAfter === all ? 'clear' : 'rough'), { k: X.rightAlone, j: X.rightAfter, n: all }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), P = read(), X = M.send(P.pic, P.n, seed), gap = w < 420 ? 12 : 34, s = Math.min((w - gap * 4) / 3, h - 48), x0 = (w - 3 * s - 2 * gap) / 2, y0 = 34 + (h - 44 - s) / 2, q = s / 9;
      [[X.src, 'src', C.violet], [X.alone, 'alone', C.cyan], [P.call ? X.after : null, 'after', C.gold]].forEach(([v, k, col], g) => {
        const x = x0 + g * (s + gap); label(c, t('ch8.cv.' + k), x + s / 2, y0 - 15, col, 'center');
        if (!v) { c.strokeStyle = C.line; c.lineWidth = 1.5; c.setLineDash([4, 5]); c.strokeRect(x, y0, s, s); c.setLineDash([]); label(c, '?', x + s / 2, y0 + s / 2, C.mute, 'center'); return; }
        v.forEach((e, i) => { c.fillStyle = e ? col : '#1d2331'; c.fillRect(x + (i % 9) * q + 0.5, y0 + Math.floor(i / 9) * q + 0.5, q - 1, q - 1); });
      });
    }
  });
  const go = go2(S, sync); onRadio('c8p', go); onIn(['c8N'], go); $('#c8C').addEventListener('change', go); $('#c8New').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
