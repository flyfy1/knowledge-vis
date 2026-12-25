/* Is play really learning?: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows the other childhood essays. */
(() => {
'use strict';
const M = window.PlayModels;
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
const chance = x => (x > 0 && x < 0.005 ? '<' + pct(0.01) : x < 1 && x > 0.995 ? '>' + pct(0.99) : pct(x));
const safe = s => s.replace(/</g, '&lt;').replace(/>/g, '&gt;');
const width = (c, s) => { c.font = FONT; return c.measureText(s).width; };
/* a key line: [colour, text, dashed] entries from the left, wrapped when they do not fit; returns the rows used */
function key(c, items, x0, y, w) {
  let x = x0, row = 0;
  items.forEach(([col, s, dash]) => { const l = 24 + width(c, s) + 16; if (x > x0 && x + l - 16 > w) { x = x0; row++; } line(c, [[x, y + row * 18], [x + 18, y + row * 18]], col, 2.5, dash ? [4, 3] : null); text(c, s, x + 24, y + row * 18, C.ink); x += l; });
  return row + 1;
}
function grid(c, f, ys, xs, yf, xf) {
  ys.forEach(v => { line(c, [[f.L, f.Y(v)], [f.R, f.Y(v)]], C.grid, 1); text(c, yf ? yf(v) : String(v), f.L - 6, f.Y(v), C.mute, 'right'); });
  xs.forEach(v => text(c, xf ? xf(v) : String(v), f.X(v), f.B + 13, C.mute, 'center'));
}

/* ───────── ch2: two levers ───────── */
{
  const cv = $('#c2Cv'); let seed = 5, rule = 'left', log = [{ press: 'lr', lit: true }], lit = true;
  const deal = () => { rule = M.RULES[Math.floor(M.rng(seed)() * 4)]; log = [{ press: 'lr', lit: true }]; };
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), left = M.rulesLeft(log), k = log.length - 1, gap = 8, bw = (w - 20 - gap) / 2, bh = 38;
      M.RULES.forEach((r, i) => {
        const x = 10 + (i % 2) * (bw + gap), y = 10 + Math.floor(i / 2) * (bh + gap), on = left.includes(r);
        c.fillStyle = on ? 'rgba(233,185,73,.14)' : C.bg; c.fillRect(x, y, bw, bh); c.strokeStyle = on ? C.gold : C.line; c.lineWidth = 1.5; c.strokeRect(x, y, bw, bh);
        const s = t('ch2.cv.' + r), tw = width(c, s); text(c, s, x + bw / 2, y + bh / 2, on ? C.ink : C.mute, 'center'); if (!on) line(c, [[x + bw / 2 - tw / 2 - 4, y + bh / 2 + 1], [x + bw / 2 + tw / 2 + 4, y + bh / 2 + 1]], C.red, 1.5);
      });
      const f = frame(w, h, [148, 16, 42, 42], 0, 12, 0, 1);
      text(c, t('ch2.cv.rand'), 10, 126, C.cyan); grid(c, f, [0, 0.5, 1], [0, 2, 4, 6, 8, 10, 12], v => pct(v)); text(c, t('ch2.cv.x'), w / 2, h - 11, C.mute, 'center');
      line(c, Array.from({ length: 13 }, (_, n) => [f.X(n), f.Y(Math.max(0, M.settled(n)))]), C.cyan, 2.5);
      const n = Math.min(k, 12); line(c, [[f.X(n), f.T], [f.X(n), f.B]], C.gold, 2, [5, 4]); dot(c, f.X(n), f.Y(Math.max(0, M.settled(n))), 5, C.gold);
    },
  });
  function update() {
    const left = M.rulesLeft(log), k = log.length - 1, solo = Math.max(M.bits(left, 'l'), M.bits(left, 'r'));
    out('c2N', String(left.length)); out('c2S', t('u.bit', { v: fmt(solo, solo % 1 ? 1 : 0) })); out('c2T', t('u.bit', { v: '0' })); out('c2P', chance(Math.max(0, M.settled(k))));
    const last = log[k];
    putHTML('#c2Say', !k ? t('ch2.say.start') : left.length === 1 ? t('ch2.say.done', { r: t('ch2.rule.' + left[0]), k }) : last.press === 'lr' ? t('ch2.say.same') : t('ch2.say.part', { n: left.length }));
    sim.dirty = true;
  }
  const push = p => { log.push({ press: p, lit: M.lights(rule, p) }); update(); };
  $('#c2L').addEventListener('click', () => push('l')); $('#c2R').addEventListener('click', () => push('r')); $('#c2B').addEventListener('click', () => push('lr'));
  $('#c2New').addEventListener('click', () => { seed++; deal(); update(); }); deal(); hold(update);
}

/* ───────── ch3: teach one, or all ───────── */
{
  const cv = $('#c3Cv'); let now = null, alt = null, s = 1, T = 6;
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = frame(w, h, [58, 18, 42, 26], 0, T, 0, 4), P = e => e.by.map((v, i) => [f.X(i), f.Y(s + v)]);
      key(c, [[C.gold, t('ch3.cv.now')]].concat(alt ? [[C.mute, t('ch3.cv.alt'), true]] : []), 10, 13, w - 6); text(c, t('ch3.cv.y'), 10, 36, C.mute);
      grid(c, f, [0, 1, 2, 3, 4], Array.from({ length: T + 1 }, (_, i) => i)); text(c, t('ch3.cv.x'), w / 2, h - 11, C.mute, 'center');
      if (alt) line(c, P(alt), C.mute, 2, [5, 4]); line(c, P(now), C.gold, 3); dot(c, f.X(T), f.Y(now.known), 5, C.gold);
    },
  });
  function update() {
    const teach = radio('c3w') === 't', q = num('c3Q') / 100; s = num('c3S'); T = num('c3T');
    now = M.explore(s, teach, q, T); alt = s > 0 && s < 4 ? M.explore(s, !teach, q, T) : null;
    out('c3So', t('u.of', { a: s, b: 4 })); out('c3Qo', pct(q)); out('c3To', String(T)); out('c3M', chance(now.more)); out('c3K', t('u.tries', { v: fmt(now.tries, 1) })); out('c3F', fmt(now.found, 2)); out('c3A', fmt(now.known, 2));
    const gap = alt ? alt.found - now.found : 0, k = !s ? 'none' : s === 4 ? 'all' : !teach ? 'acc' : now.tries === 0 ? 'quit' : gap > 0.05 ? 'part' : 'same';
    putHTML('#c3Say', t('ch3.say.' + k, { f: fmt(now.found, 2), g: fmt(gap, 2), r: 4 - s }));
    sim.dirty = true;
  }
  onRadio('c3w', update); onIn(['c3S', 'c3Q', 'c3T'], update); hold(update);
}

/* ───────── ch4: an odd rule ───────── */
{
  const cv = $('#c4Cv'), N = 8; let p = 0.05, e = 0.1, kind = 'pair';
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = frame(w, h, [58, 18, 42, 44], 0, N, 0, 1), P = q => Array.from({ length: N + 1 }, (_, n) => [f.X(n), f.Y(M.odd(q, e, kind, n))]);
      key(c, [[C.gold, t('ch4.cv.you')], [C.cyan, t('ch4.cv.open')]], 10, 13, w - 6); text(c, t('ch4.cv.y'), 10, 36, C.mute);
      grid(c, f, [0, 0.5, 1], [0, 1, 2, 3, 4, 5, 6, 7, 8], v => pct(v)); text(c, t('ch4.cv.x'), w / 2, h - 11, C.mute, 'center'); line(c, [[f.L, f.Y(0.5)], [f.R, f.Y(0.5)]], C.mute, 1, [3, 4]);
      [[0.5, C.cyan], [p, C.gold]].forEach(([q, col]) => { const a = P(q); line(c, a, col, 2.5); a.forEach(([x, y]) => dot(c, x, y, 3.5, col)); });
    },
  });
  function update() {
    p = num('c4P') / 100; e = num('c4E') / 100; kind = radio('c4k');
    const a = M.roundsTo(p, e, kind), b = M.roundsTo(0.5, e, kind);
    out('c4Po', pct(p)); out('c4Eo', pct(e)); out('c4O', chance(M.odd(p, e, kind, 1))); out('c4Y', t('u.rounds', { v: a })); out('c4N', t('u.rounds', { v: b }));
    putHTML('#c4Say', t('ch4.say.' + (kind === 'one' && a < b ? 'usual' : a > b ? 'late' : 'even'), { a, b }));
    sim.dirty = true;
  }
  onRadio('c4k', update); onIn(['c4P', 'c4E'], update); hold(update);
}

/* ───────── ch5: a learning trap ───────── */
{
  const cv = $('#c5Cv'); let seed = 4, A = null, B = null, a = [], b = [], x = null, n = 60;
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), all = [...A.by, ...B.by, ...a, ...b], top = Math.max(...all) * 1.05 + 1, bot = Math.min(0, ...all), step = [1, 2, 5, 10, 20, 50].find(s => (top - bot) / s <= 6) || 50, f = frame(w, h, [40, 18, 42, 34], 0, n, bot - 0.5, top), P = v => v.map((y, i) => [f.X(i), f.Y(y)]);
      key(c, [[C.cyan, t('ch5.cv.safe')], [C.gold, t('ch5.cv.try')]], 10, 13, w - 6); text(c, t('ch5.cv.y'), w - 10, 13, C.mute, 'right');
      const ys = []; for (let v = Math.ceil(bot / step) * step; v <= top; v += step) ys.push(v); grid(c, f, ys, [0, 0.25, 0.5, 0.75, 1].map(u => Math.round(u * n)), v => fmt(v, 0)); text(c, t('ch5.cv.x'), w / 2, h - 11, C.mute, 'center');
      if (x) line(c, [[f.X(x), f.T], [f.X(x), f.B]], C.mute, 1.5, [4, 4]);
      c.globalAlpha = 0.45; line(c, P(a), C.cyan, 1.2); line(c, P(b), C.gold, 1.2); c.globalAlpha = 1; line(c, P(A.by), C.cyan, 3); line(c, P(B.by), C.gold, 3);
    },
  });
  function update() {
    const e = num('c5E') / 100, k = num('c5C'); n = num('c5N');
    A = M.trap(0, k, n); B = M.trap(e, k, n); a = M.life(0, k, n, seed); b = M.life(e, k, n, seed);
    const cr = e ? M.crossing(e, k, n) : null, g = B.total - A.total; x = cr;
    out('c5Eo', pct(e)); out('c5Co', t('u.stars', { v: fmt(k, k % 1 ? 1 : 0) })); out('c5No', t('u.blocks', { v: n })); out('c5A', t('u.stars', { v: fmt(A.total, 1) })); out('c5B', t('u.stars', { v: fmt(B.total, 1) })); out('c5X', cr ? String(cr) : t('na')); out('c5K', chance(B.know[n]));
    putHTML('#c5Say', t('ch5.say.' + (!e ? 'off' : !cr ? 'short' : g < 0.1 ? 'level' : 'long'), { n, x: cr, g: fmt(g, 1) }));
    sim.dirty = true;
  }
  onIn(['c5E', 'c5C', 'c5N'], update); $('#c5New').addEventListener('click', () => { seed++; update(); }); hold(update);
}

/* ───────── ch7: three accounts, three kinds of study ───────── */
{
  const cv = $('#c7Cv'), COLS = { special: C.red, many: C.gold, along: C.cyan }; let seed = 11, log = [], p = [1 / 3, 1 / 3, 1 / 3];
  const run = kind => { log.push(M.study(radio('c7w'), kind, num('c7N'), seed++)); if (log.length > 60) log.shift(); };
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), lw = Math.max(...M.WORLDS.map(k => width(c, t('ch7.cv.' + k))), ...['watch', 'none', 'other'].map(k => width(c, t('ch7.cv.' + k)))) + 16, L = 10 + lw;
      M.WORLDS.forEach((k, i) => { const y = 16 + i * 24; text(c, t('ch7.cv.' + k), 10, y, COLS[k]); c.fillStyle = C.grid; c.fillRect(L, y - 7, w - L - 52, 14); c.fillStyle = COLS[k]; c.fillRect(L, y - 7, (w - L - 52) * p[i], 14); text(c, chance(p[i]), w - 8, y, C.ink, 'right'); });
      const f = frame(w, h, [92, 14, 42, L], -1, 1.6, 0, 1), rows = log.slice(-7);
      [-1, -0.5, 0, 0.5, 1, 1.5].forEach(v => { line(c, [[f.X(v), f.T], [f.X(v), f.B]], v ? C.grid : C.mute, v ? 1 : 1.5); text(c, v ? fmt(v, v % 1 ? 1 : 0) : '0', f.X(v), f.B + 13, C.mute, 'center'); }); text(c, t('ch7.cv.x'), (f.L + f.R) / 2, h - 11, C.mute, 'center');
      rows.forEach((r, i) => { const y = f.T + (i + 0.5) * (f.B - f.T) / 7, X = v => clamp(f.X(v), f.L, w - 4); text(c, t('ch7.cv.' + r.kind), 10, y, C.ink); line(c, [[X(r.lo), y], [X(r.hi), y]], C.violet, 2.5); dot(c, X(r.v), y, 4.5, C.violet); });
    },
  });
  function update() {
    p = M.weigh(log); const i = p.indexOf(Math.max(...p)), best = M.WORLDS[i], only = log.every(r => r.kind === 'watch'), mate = p.findIndex((v, j) => j !== i && Math.abs(v - p[i]) < 1e-9);
    out('c7No', t('u.kids', { v: num('c7N') })); p.forEach((v, j) => out('c7P' + j, chance(v)));
    putHTML('#c7Say', t('ch7.say.' + (!log.length ? 'empty' : only ? 'watch' : mate >= 0 ? 'tie' : p[i] < 0.9 ? (best !== radio('c7w') ? 'wrong' : 'lean') : best !== radio('c7w') ? 'wrong' : 'firm'), { w: t('ch7.w.' + best), x: mate >= 0 ? t('ch7.w.' + M.WORLDS[mate]) : '', p: safe(chance(p[i])) }));
    sim.dirty = true;
  }
  [['#c7A', 'watch'], ['#c7B', 'none'], ['#c7C', 'other']].forEach(([id, k]) => $(id).addEventListener('click', () => { run(k); update(); }));
  $('#c7X').addEventListener('click', () => { log = []; update(); }); onRadio('c7w', () => { log = []; run('watch'); update(); }); onIn(['c7N'], update); run('watch'); hold(update);
}

applyLang(); requestAnimationFrame(loop);
window.__essayReady = true;
})();
