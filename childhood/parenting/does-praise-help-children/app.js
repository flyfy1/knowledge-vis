/* Does praise help children?: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows childhood/mind/how-children-read-minds/app.js. */
(() => {
'use strict';
const M = window.PraiseModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254' };
const FONT = '12px -apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif';
const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
let lastT = 0;
function loop(now) {
  const dt = lastT ? Math.min(0.1, (now - lastT) / 1000) : 0; lastT = now;
  for (const s of sims) { if (s.vis && s.step) s.step(dt); if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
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
function line(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
function dot(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }

const text = (c, s, x, y, col, align) => { c.font = FONT; c.fillStyle = col; c.textAlign = align || 'left'; c.fillText(s, x, y); };

const hold = fn => { langHooks.push(fn); fn(); };

const out = (id, s) => put('#' + id, s);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
/* a chance as text: never shows 0% or 100% for something that can still happen */
const chance = x => (x > 0 && x < 0.005 ? '<' + pct(0.01) : x < 1 && x > 0.995 ? '>' + pct(0.99) : pct(x));
const safe = s => s.replace(/</g, '&lt;').replace(/>/g, '&gt;');
const about = n => { const p = Math.pow(10, Math.max(1, Math.floor(Math.log10(n)) - 1)); return fmt(Math.round(n / p) * p, 0); };
function ticks(a, b) { const s = [0.05, 0.1, 0.2, 0.5, 1].find(k => (b - a) / k <= 6.5) || 1, r = []; for (let i = Math.ceil(a / s - 1e-9); i * s <= b + 1e-9; i++) r.push([i * s, s < 0.1 ? 2 : 1]); return r; }
/* x axis under a plot: thin grid lines, a brighter line at zero, tick labels and a title below them */
function xAxis(c, f, w, h, title) {
  ticks(f.x0, f.x1).forEach(([v, d]) => { const x = f.X(v), zero = Math.abs(v) < 1e-9; line(c, [[x, f.T], [x, f.B]], zero ? C.mute : C.grid, zero ? 1.5 : 1); text(c, zero ? '0' : fmt(v, d), x, f.B + 13, C.mute, 'center'); });
  text(c, title, w / 2, h - 11, C.mute, 'center');
}

/* ───────── ch2: the same experiment again ───────── */
{
  const cv = $('#c2Cv'); let seed = 7, rows = [];
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = frame(w, h, [26, 14, 42, 14], -1, 2, 0, 1), d = num('c2D'), X = v => clamp(f.X(v), 3, w - 3);
      xAxis(c, f, w, h, t('ch2.cv.x'));
      line(c, [[f.X(d), f.T], [f.X(d), f.B]], C.cyan, 2, [5, 4]); text(c, t('ch2.cv.true'), f.X(d), 13, C.cyan, 'center');
      rows.forEach((r, i) => { const y = f.T + (i + 0.5) * (f.B - f.T) / rows.length, col = r.sig ? C.gold : C.mute; line(c, [[X(r.lo), y], [X(r.hi), y]], r.sig ? C.gold : C.dimfill, 2); dot(c, X(r.v), y, 3.5, col); });
    },
  });
  function update() {
    const d = num('c2D'), n = num('c2N'), a = M.again(d, n);
    rows = M.repeats(d, n, 20, seed);
    out('c2Do', t('u.sd', { v: fmt(d, 2) })); out('c2No', t('u.pupils', { v: n }));
    out('c2S', t('u.of', { a: rows.filter(r => r.sig).length, b: 20 })); out('c2P', chance(a.one)); out('c2T', chance(a.oneOfThree)); out('c2W', d ? chance(a.wrong) : t('na'));
    putHTML('#c2Say', t('ch2.say.' + (!d ? 'zero' : a.one < 0.5 ? 'small' : a.one < 0.95 ? 'mid' : 'big'), { p: safe(chance(a.one)), t: safe(chance(a.oneOfThree)) }));
    sim.dirty = true;
  }
  onIn(['c2D', 'c2N'], update); $('#c2New').addEventListener('click', () => { seed++; update(); }); hold(update);
}

/* ───────── ch3: easy or hard ───────── */
{
  const cv = $('#c3Cv'); let s = M.choose(6, 1, 2);
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = frame(w, h, [34, 16, 78, 34], 1, M.TASK.rounds, 0, 10), P = k => s.log.map((e, i) => [f.X(i + 1), f.Y(e[k])]);
      [0, 5, 10].forEach(v => { line(c, [[f.L, f.Y(v)], [f.R, f.Y(v)]], C.grid, 1); text(c, String(v), f.L - 8, f.Y(v), C.mute, 'right'); });
      text(c, t('ch3.cv.b'), f.L, 14, C.gold); text(c, t('ch3.cv.need'), f.R, 14, C.red, 'right');
      line(c, P('need'), C.red, 2, [6, 4]); line(c, P('b'), C.gold, 2.5);
      const z = Math.min(12, (f.R - f.L) / 20 * 0.75);
      s.log.forEach((e, i) => { c.fillStyle = e.go ? C.gold : C.dimfill; c.fillRect(f.X(i + 1) - z / 2, f.B + 12, z, z); });
      [1, 5, 10, 15, 20].forEach(r => text(c, String(r), f.X(r), f.B + 36, C.mute, 'center'));
      const y = h - 14; c.fillStyle = C.gold; c.fillRect(f.L, y - 5, 10, 10); text(c, t('ch3.cv.hard'), f.L + 15, y, C.ink); const x2 = f.L + 15 + c.measureText(t('ch3.cv.hard')).width + 16;
      c.fillStyle = C.dimfill; c.fillRect(x2, y - 5, 10, 10); text(c, t('ch3.cv.easy'), x2 + 15, y, C.ink); text(c, t('ch3.cv.x'), f.R, y, C.mute, 'right');
    },
  });
  function update() {
    const b = num('c3B'), a = num('c3A'), k = num('c3C'), pt = v => t('ch3.u.pt', { v });
    s = M.choose(b, k, a);
    out('c3Bo', pt(b)); out('c3Ao', pt(a)); out('c3Co', fmt(k, 1)); out('c3N', pt(fmt(s.log[0].need, 1))); out('c3H', t('u.of', { a: s.hard, b: M.TASK.rounds })); out('c3E', pct(s.ph));
    putHTML('#c3Say', t('ch3.say.' + (!s.hard ? 'never' : s.hard < M.TASK.rounds ? 'fade' : 'keep'), { h: s.hard, p: pct(s.ph) }));
    sim.dirty = true;
  }
  onIn(['c3B', 'c3A', 'c3C'], update); hold(update);
}

/* ───────── ch5: twelve schools ───────── */
{
  const cv = $('#c5Cv'); let seed = 3, v = [];
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = frame(w, h, [30, 16, 42, 16], -0.8, 1.2, 0, 1), d = num('c5D');
      xAxis(c, f, w, h, t('ch5.cv.x'));
      text(c, t('ch5.cv.down'), f.X(0) - 10, 14, C.red, 'right'); text(c, t('ch5.cv.up'), f.X(0) + 10, 14, C.green);
      if (d) line(c, [[f.X(d), f.T], [f.X(d), f.B]], C.cyan, 2, [5, 4]);
      v.forEach((x, i) => { const y = f.T + (i + 0.5) * (f.B - f.T) / v.length, px = clamp(f.X(x), 6, w - 6), col = x > 0 ? C.green : C.red; line(c, [[f.X(0), y], [px, y]], col, 2); dot(c, px, y, 5, col); });
    },
  });
  function update() {
    const d = num('c5D'), n = num('c5N'), p = M.rise(d, n);
    v = M.schools(d, n, 12, seed);
    out('c5Do', t('u.sd', { v: fmt(d, 2) })); out('c5No', t('u.pupils', { v: n }));
    out('c5U', t('u.of', { a: v.filter(x => x > 0).length, b: 12 })); out('c5P', chance(p)); out('c5G', d ? t('u.pupils', { v: about(M.perGroup(d)) }) : t('ch5.read.none'));
    putHTML('#c5Say', t('ch5.say.' + (!d ? 'zero' : d < 0.4 ? 'small' : 'big'), { q: safe(chance(1 - p)), n: d ? about(M.perGroup(d)) : '' }));
    sim.dirty = true;
  }
  onIn(['c5D', 'c5N'], update); $('#c5New').addEventListener('click', () => { seed++; update(); }); hold(update);
}

/* ───────── ch6: two groups in one average ───────── */
{
  const cv = $('#c6Cv'), SIZES = [200, 500, 1000, 2000, 5000, 12490, 30000, 100000]; let seed = 2, g = null;
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), lo = Math.min(-0.05, ...g.est.map(e => e.lo)), hi = Math.max(0.2, ...g.est.map(e => e.hi)), f = frame(w, h, [18, 14, 32, 46], 0, 1, lo - 0.02, hi + 0.02);
      ticks(f.y0, f.y1).forEach(([v, d]) => { const zero = Math.abs(v) < 1e-9; line(c, [[f.L, f.Y(v)], [f.R, f.Y(v)]], zero ? C.mute : C.grid, zero ? 1.5 : 1); text(c, zero ? '0' : fmt(v, d), f.L - 8, f.Y(v), C.mute, 'right'); });
      [[0.22, g.a, C.gold, 'a'], [0.58, g.b, C.cyan, 'b']].forEach(([u, val, col, k], i) => {
        const x = f.X(u), bw = Math.min(56, w * 0.13), e = g.est[i], y = f.Y(val);
        c.fillStyle = col; c.globalAlpha = 0.45; c.fillRect(x - bw, Math.min(y, f.Y(0)), bw, Math.max(1.5, Math.abs(f.Y(0) - y))); c.globalAlpha = 1;
        line(c, [[x + 20, f.Y(e.lo)], [x + 20, f.Y(e.hi)]], col, 2.5); dot(c, x + 20, f.Y(e.v), 5, col); text(c, t('ch6.cv.' + k), x - 8, h - 13, col, 'center');
      });
      line(c, [[f.L, f.Y(g.m)], [f.R, f.Y(g.m)]], C.mute, 2, [6, 5]); text(c, t('ch6.cv.avg'), f.X(0.87), h - 13, C.mute, 'center'); line(c, [[f.X(0.87) - 18, h - 26], [f.X(0.87) + 18, h - 26]], C.mute, 2, [6, 5]);
    },
  });
  function update() {
    const s = num('c6S') / 100, N = SIZES[num('c6N')], a0 = num('c6A'), b0 = num('c6B'), m = M.mix(a0, b0, s), same = $('#c6Same').checked, a = same ? m : a0, b = same ? m : b0, flat = Math.abs(a0 - b0) < 1e-9, eq = same || flat;
    g = { a, b, m, est: M.trial(a, b, s, N, seed) };
    const p = eq ? 0 : M.gapPower(a, b, s, N), none = t('ch6.read.none');
    out('c6Ao', fmt(a0, 2)); out('c6Bo', fmt(b0, 2)); out('c6So', pct(s)); out('c6No', t('u.pupils', { v: fmt(N, 0) }));
    out('c6M', fmt(m, 3)); out('c6P', eq ? none : chance(p)); out('c6G', eq ? none : t('u.pupils', { v: about(M.gapNeeds(a, b, s)) })); out('c6L', fmt(M.luck(N, s), 2));
    putHTML('#c6Say', t('ch6.say.' + (flat ? 'flat' : same ? 'same' : p < 0.5 ? 'weak' : 'ok'), { p: safe(chance(p)), m: fmt(m, 3), g: fmt(Math.abs(g.est[0].v - g.est[1].v), 2) }));
    sim.dirty = true;
  }
  onIn(['c6A', 'c6B', 'c6S', 'c6N'], update); $('#c6Same').addEventListener('change', update); $('#c6New').addEventListener('click', () => { seed++; update(); }); hold(update);
}

/* ───────── ch8: sixty studies, two summaries ───────── */
{
  const cv = $('#c8Cv'); let seed = 7, s = M.REVIEWS.mb, p = null, r = null;
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), sd = Math.sqrt(s.tau * s.tau + 4 / num('c8N')), f = frame(w, h, [12, 16, 42, 16], Math.min(-0.3, s.mu - 3 * sd), Math.max(0.5, s.mu + 3 * sd), 0, 1);
      xAxis(c, f, w, h, t('ch8.cv.x'));
      const yB = f.B - 14, yA = yB - 44, base = yA - 34, bin = 9, col = new Map(); let most = 1;
      const pts = p.est.map(e => { const k = Math.round(clamp(f.X(e.y), 6, w - 6) / bin), n = col.get(k) || 0; col.set(k, n + 1); most = Math.max(most, n + 1); return [k * bin, n]; });
      const dy = Math.min(9, (base - f.T - 8) / most); pts.forEach(([x, n]) => dot(c, x, base - 4 - n * dy, 3.6, C.violet));
      const bar = (y, lo, hi, col2, wd, key) => { const a = Math.max(4, f.X(lo)), b = Math.min(w - 4, f.X(hi)); line(c, [[a, y], [Math.max(b, a + 1), y]], col2, wd); const label = t(key); c.font = FONT; const lw = c.measureText(label).width / 2, x = clamp((a + b) / 2, lw + 6, w - lw - 6); c.fillStyle = C.bg; c.fillRect(x - lw - 3, y - 23, lw * 2 + 6, 16); text(c, label, x, y - 15, col2, 'center'); };
      bar(yA, p.lo, p.hi, C.gold, 7, 'ch8.cv.avg'); bar(yB, r.lo, r.hi, C.cyan, 3, 'ch8.cv.range');
    },
  });
  function update() {
    const N = num('c8N'), to = (a, b) => t('ch8.read.to', { a: fmt(a, 2), b: fmt(b, 2) });
    p = M.pile(s.mu, s.tau, N, seed); r = M.spread(s.mu, s.tau, N);
    out('c8Mo', fmt(s.mu, 2)); out('c8To', fmt(s.tau, 2)); out('c8No', t('u.pupils', { v: fmt(N, 0) }));
    out('c8A', t('ch8.read.both', { m: fmt(p.m, 2), a: fmt(p.lo, 2), b: fmt(p.hi, 2) })); out('c8R', to(r.lo, r.hi)); out('c8S', chance(r.real)); out('c8P', chance(r.pos));
    putHTML('#c8Say', t('ch8.say.' + (!s.tau ? 'none' : s.mu <= 0 ? 'neg' : r.pos >= 0.975 ? 'clear' : 'both'), { m: fmt(s.mu, 2), q: safe(chance(r.pos)) }));
    sim.dirty = true;
  }
  const own = () => { s = { mu: num('c8M'), tau: num('c8T') }; $$('input[name="c8x"]').forEach(e => { e.checked = false; }); update(); };
  onRadio('c8x', () => { s = M.REVIEWS[radio('c8x')]; $('#c8M').value = s.mu; $('#c8T').value = s.tau; update(); });
  onIn(['c8M', 'c8T'], own); onIn(['c8N'], update); $('#c8New').addEventListener('click', () => { seed++; update(); }); hold(update);
}

applyLang(); requestAnimationFrame(loop);
window.__essayReady = true;
})();
