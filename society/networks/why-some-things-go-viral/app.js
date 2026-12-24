(() => {
'use strict';
const M = window.ViralModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb' };
const FONT = '12px -apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif';

/* language */
const LS = 'knowledge-lang';
let memLang = null;
function readLang() { try { return localStorage.getItem(LS); } catch (e) { return memLang; } }
function writeLang(v) { memLang = v; try { localStorage.setItem(LS, v); } catch (e) { /* in-memory fallback */ } }
let lang = readLang();
if (lang !== 'zh' && lang !== 'en') lang = /^zh/i.test(navigator.language || '') ? 'zh' : 'en';
const enStub = !COPY.en || document.documentElement.dataset.langEn === 'stub';
const effLang = () => (COPY[lang] && !(lang === 'en' && enStub) ? lang : 'zh');
function t(key, vars) {
  const L = effLang();
  let s = (COPY[L] && COPY[L][key] != null) ? COPY[L][key] : (COPY.zh && COPY.zh[key] != null ? COPY.zh[key] : key);
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => vars[k] != null ? vars[k] : m);
  return s;
}
const fmt = M.fmt, u = (k, v) => t('u.' + k, { v });
const langHooks = [];
function applyLang() {
  document.documentElement.lang = effLang() === 'zh' ? 'zh-CN' : 'en';
  document.title = t('doc.title');
  const md = $('meta[name=description]'); if (md) md.content = t('doc.desc');
  $$('[data-i18n]').forEach(e => { e.textContent = t(e.dataset.i18n); });
  $$('[data-i18n-html]').forEach(e => { e.innerHTML = t(e.dataset.i18nHtml); });
  $$('[data-i18n-aria]').forEach(e => { e.setAttribute('aria-label', t(e.dataset.i18nAria)); });
  $$('#langToggle button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  langHooks.forEach(f => f());
  sims.forEach(s => { s.dirty = true; });
}
$$('#langToggle button').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; writeLang(lang); applyLang(); }));

/* canvas, drawn only while on screen */
function fit(cv) {
  const r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
  const W = Math.max(1, Math.round(r.width * d)), H = Math.max(1, Math.round(r.height * d));
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.font = FONT; c.textBaseline = 'middle';
  c.clearRect(0, 0, r.width, r.height);
  return { c, w: r.width, h: r.height };
}
const sims = [];
const io = new IntersectionObserver(es => es.forEach(e => { for (const s of sims) if (s.cv === e.target) { s.vis = e.isIntersecting; s.dirty = true; } }), { rootMargin: '60px' });
function reg(cv, draw) { const o = { cv, draw, vis: false, dirty: true }; sims.push(o); io.observe(cv); return o; }
window.addEventListener('resize', () => sims.forEach(s => { s.dirty = true; }));
function loop() { for (const s of sims) if (s.vis && s.dirty) { s.dirty = false; s.draw(); } requestAnimationFrame(loop); }
const put = (id, s) => { const e = document.getElementById(id); if (e && e.textContent !== s) e.textContent = s; };
const html = (id, s) => { const e = document.getElementById(id); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const pct = (x, d) => u('pct', fmt(x * 100, d));
const num = id => Number(document.getElementById(id).value);
const on = (ids, ev, fn) => ids.forEach(id => document.getElementById(id).addEventListener(ev, fn));
function frame(w, h, m, x0, x1, y0, y1) {
  const f = { L: m[3], R: w - m[1], T: m[0], B: h - m[2] };
  f.X = x => f.L + (f.R - f.L) * (x - x0) / (x1 - x0); f.Y = y => f.B - (f.B - f.T) * (y - y0) / (y1 - y0);
  return f;
}
function grid(c, f, xs, ys, xl, yl, yf) {
  c.lineWidth = 1; c.strokeStyle = C.grid; c.fillStyle = C.mute;
  c.textAlign = 'right'; for (const y of ys) { c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.fillText(yf ? yf(y) : String(y), f.L - 7, f.Y(y)); }
  c.textAlign = 'center'; for (const x of xs) c.fillText(String(x), f.X(x), f.B + 14);
  c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.textAlign = 'right'; c.fillText(xl, f.R, f.B + 32); c.textAlign = 'left'; c.fillText(yl, 6, 11);
}

const gap = () => (effLang() === 'zh' ? '' : ' ');
const range = (a, b, s) => { const o = []; for (let x = a; x <= b + 1e-9; x += s) o.push(x); return o; };
const checked = name => $(`input[name="${name}"]:checked`).value;
const dot = (c, x, y, r, k) => { c.fillStyle = k; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };

const KS = { a: M.ALIKE, b: 0.1, c: 0.01 };
const oneIn = p => (p >= 0.1 ? pct(p) : p < 1e-9 ? t('ch3.never') : t('ch3.onein', { n: fmt(Number((1 / p).toPrecision(2))) }));
const cx = (c, s, x, y, k, a) => { c.fillStyle = k; c.textAlign = a || 'center'; c.fillText(s, x, y); };

/* ch2: a hundred posts */
(() => {
  let seed = 3, b = [], R = 0.8; const CAP = 2000;
  function sync() {
    R = num('c2R'); b = M.batch(R, M.ALIKE, 100, seed, CAP); const top = Math.max(...b), none = b.filter(x => x === 1).length, avg = b.reduce((a, x) => a + x, 0) / 100, run = b.filter(x => x >= CAP).length;
    put('c2Ro', fmt(R, 2)); put('c2Mean', R < 1 ? u('posts', fmt(M.mean(R), 1)) : t('ch2.inf')); put('c2Avg', run ? t('ch2.inf') : u('posts', fmt(avg, 1))); put('c2None', u('of100', none)); put('c2Top', run ? t('ch2.more', { n: fmt(CAP) }) : u('posts', fmt(top)));
    html('c2Say', run ? t('ch2.say.run', { n: run, d: 100 - run }) : R < 1 ? t('ch2.say.sub', { n: none, t: fmt(top), m: fmt(M.mean(R), 1) }) : t('ch2.say.luck', { t: fmt(top) }));
  }
  const S = reg($('#c2Cv'), () => {
    const { c, w, h } = fit($('#c2Cv')), nx = w > 560 ? 20 : 10, ny = 100 / nx, cw = w / nx, ch = h / ny, big = Math.min(cw, ch) * 0.47, top = Math.max(...b), ref = Math.max(20, top);
    b.forEach((x, i) => dot(c, (i % nx + 0.5) * cw, (Math.floor(i / nx) + 0.5) * ch, Math.max(2.2, big * Math.sqrt(x / ref)), x === 1 ? '#4a5468' : x === top ? C.gold : C.cyan));
  });
  const go = () => { sync(); S.dirty = true; }; on(['c2R'], 'input', go); on(['c2New'], 'click', () => { seed++; go(); }); langHooks.push(sync);
})();

/* ch3: how rare is a big one */
(() => {
  let T = {}, R = 0.23, k = 'a';
  function sync() {
    R = num('c3R'); k = checked('c3k'); for (const q in KS) T[q] = M.tail(R, KS[q], 1001); const x = T[k], d = M.dies(R, KS[k]);
    put('c3Ro', fmt(R, 2)); put('c3Mean', R < 1 ? u('posts', fmt(M.mean(R), 1)) : t('ch2.inf')); put('c3None', pct(1 - x[2])); put('c3Ten', oneIn(x[10])); put('c3Hun', oneIn(x[100])); put('c3Dies', R <= 1 ? pct(1) : pct(d, 1));
    html('c3Say', R > 1 ? t('ch3.say.super', { d: pct(d, 1) }) : t('ch3.say.' + k, { a: oneIn(T.a[100]), x: oneIn(x[100]) }));
  }
  const S = reg($('#c3Cv'), () => {
    const { c, w, h } = fit($('#c3Cv')), f = frame(w, h, [30, 18, 44, 82], 0, 3, -7, 0), yl = [0, -2, -4, -6];
    grid(c, f, [], yl, t('ch3.cv.x'), t('ch3.cv.y'), y => (y ? t('ch3.cv.in', { n: fmt(10 ** -y) }) : t('ch3.cv.all'))); [0, 1, 2, 3].forEach(x => cx(c, fmt(10 ** x), f.X(x), f.B + 14, C.mute, x === 3 ? 'right' : 'center'));
    const line = (a, col, lw) => { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); let pen = false; for (let n = 1; n <= 1000; n = n < 60 ? n + 1 : Math.ceil(n * 1.02)) { const y = Math.log10(Math.max(a[Math.min(n, 1000)], 1e-30)); if (y < -7) { if (pen) c.lineTo(f.X(Math.log10(n)), f.B); break; } pen ? c.lineTo(f.X(Math.log10(n)), f.Y(y)) : c.moveTo(f.X(Math.log10(n)), f.Y(y)); pen = true; } c.stroke(); };
    for (const q in KS) if (q !== k) line(T[q], 'rgba(179,157,251,.5)', 1.6); line(T[k], C.gold, 2.6);
    for (const [n, p] of [[M.TWITTER.big, M.TWITTER.share], [M.TWITTER.huge, M.TWITTER.hugeShare]]) dot(c, f.X(Math.log10(n)), f.Y(Math.log10(p)), 6, C.green);
  });
  const go = () => { sync(); S.dirty = true; }; on(['c3R'], 'input', go); $$('input[name="c3k"]').forEach(e => e.addEventListener('change', go)); langHooks.push(sync);
})();

/* ch4: broadcast or relay */
(() => {
  let s = null, v = null;
  function sync() {
    const b = num('c4B'), n = num('c4N'), c = Number(checked('c4c')); s = M.shape({ n, b: b / 100, c, last: $('#c4L').checked }); v = M.virality(s.parent);
    put('c4Bo', b + '%'); put('c4No', u('people', n)); put('c4V', fmt(v.v, 1)); put('c4D', u('steps', v.deep)); put('c4T', pct(v.top));
    html('c4Say', t(v.v < 3 ? 'ch4.say.star' : v.v < 9 ? 'ch4.say.mix' : 'ch4.say.long', { v: fmt(v.v, 1), n }));
  }
  const S = reg($('#c4Cv'), () => {
    const { c, w, h } = fit($('#c4Cv')), L = 16, X = d => L + (w - 2 * L) * d / Math.max(1, v.deep), n = s.n, count = new Array(v.deep + 1).fill(0), at = new Array(v.deep + 1).fill(0), y = []; for (const d of v.depth) count[d]++;
    for (let i = 0; i < n; i++) { const d = v.depth[i]; y.push(14 + (h - 44) * (++at[d]) / (count[d] + 1)); }
    c.strokeStyle = 'rgba(163,170,184,.38)'; c.lineWidth = 1; c.beginPath(); for (let i = 1; i < n; i++) { c.moveTo(X(v.depth[s.parent[i]]), y[s.parent[i]]); c.lineTo(X(v.depth[i]), y[i]); } c.stroke();
    for (let i = 0; i < n; i++) dot(c, X(v.depth[i]), y[i], i === 0 || i === s.hub ? 6 : n > 80 || v.deep > 40 ? 2.4 : 3.4, i === s.hub && s.wide > 1 ? C.gold : i === 0 ? C.green : i > s.relay ? '#c9a24a' : C.cyan);
    cx(c, t('ch4.cv.start'), 6, h - 12, C.mute, 'left'); cx(c, t('ch4.cv.end', { n: v.deep }), w - 6, h - 12, C.mute, 'right');
  });
  const go = () => { sync(); S.dirty = true; }; on(['c4B', 'c4N'], 'input', go); on(['c4L'], 'change', go); $$('input[name="c4c"]').forEach(e => e.addEventListener('change', go)); langHooks.push(sync);
})();

/* ch5: two songs, many worlds */
(() => {
  let seed = 5, r = null, W = [];
  const model = () => { r = M.songs({ q: num('c5Q') / 100, s: num('c5S') / 100, N: num('c5N') }); W = range(1, 8, 1).map(i => M.world(r.o, seed * 100 + i)); };
  function sync() {
    if (!r) model(); const o = r.o; put('c5Qo', t('ch5.q.v', { a: fmt(o.q * 100), b: fmt(100 - o.q * 100) })); put('c5So', pct(o.s)); put('c5No', u('people', fmt(o.N)));
    put('c5Win', pct(r.win)); put('c5Lose', pct(r.lose)); put('c5Band', t('ch5.band.v', { a: pct(r.lo), b: pct(r.hi) }));
    const w = W.filter(y => y[y.length - 1] > 0.5).length; html('c5Say', t('ch5.say.eight', { n: w }) + gap() + t(o.s === 0 ? 'ch5.say.alone' : o.s === 1 ? 'ch5.say.pure' : o.q === 0.5 ? 'ch5.say.same' : r.win > 0.95 ? 'ch5.say.sure' : 'ch5.say.luck', { p: pct(r.lose) }));
  }
  const S = reg($('#c5Cv'), () => {
    const { c, w, h } = fit($('#c5Cv')), N = r.o.N, f = frame(w, h, [30, 18, 44, 48], 0, Math.log10(N), 0, 1), X = n => f.X(Math.log10(n));
    grid(c, f, [], [0, 0.25, 0.5, 0.75, 1], t('ch5.cv.x'), t('ch5.cv.y'), y => pct(y)); [1, 10, 100, 1000].filter(n => n < N * 0.35).forEach(n => cx(c, fmt(n), X(n), f.B + 14, C.mute)); cx(c, fmt(N), f.R, f.B + 14, C.mute, 'right');
    c.fillStyle = 'rgba(179,157,251,.16)'; c.beginPath(); r.band.forEach(([n, a], i) => (i ? c.lineTo(X(n), f.Y(a)) : c.moveTo(X(n), f.Y(a)))); r.band.slice().reverse().forEach(([n, , b]) => c.lineTo(X(n), f.Y(b))); c.fill();
    c.setLineDash([4, 4]); c.strokeStyle = C.mute; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.Y(0.5)); c.lineTo(f.R, f.Y(0.5)); c.stroke(); c.setLineDash([]);
    for (const y of W) { c.strokeStyle = y[N - 1] > 0.5 ? C.gold : C.cyan; c.lineWidth = 1.7; c.beginPath(); for (let n = 1; n <= N; n = n < 40 ? n + 1 : n === N ? N + 1 : Math.min(N, Math.ceil(n * 1.015))) n > 1 ? c.lineTo(X(n), f.Y(y[n - 1])) : c.moveTo(X(n), f.Y(y[0])); c.stroke(); }
  });
  const go = () => { model(); sync(); S.dirty = true; }; on(['c5Q', 'c5S', 'c5N'], 'input', go); on(['c5New'], 'click', () => { seed++; go(); }); langHooks.push(sync);
})();

/* ch9: guess and outcome */
(() => {
  let seed = 7, r = null, P = [];
  const model = () => { r = M.foresee({ s: num('c9S'), d: Math.min(num('c9D'), num('c9R') - 0.05), R: num('c9R'), k: $('#c9K').checked ? 0.1 : M.ALIKE }); P = M.posts(r.p, 300, seed); };
  function sync() {
    if (!r) model(); const p = r.p; put('c9So', p.s ? t('ch9.s.v', { n: fmt(Math.exp(2 * 1.2816 * p.s)) }) : t('ch9.s.none')); put('c9Do', p.d > 1e-9 ? t('ch9.d.v', { a: fmt(p.R - p.d, 2), b: fmt(p.R + p.d, 2) }) : t('ch9.d.none')); put('c9Ro', fmt(p.R, 2));
    put('c9C', pct(r.content)); put('c9A', pct(r.account)); put('c9B', pct(r.both)); put('c9L', pct(r.luck)); html('c9Say', t(r.both < 0.2 ? 'ch9.say.low' : r.luck > 0.5 ? 'ch9.say.half' : 'ch9.say.high', { b: pct(r.both), l: pct(r.luck) }));
  }
  const S = reg($('#c9Cv'), () => {
    const { c, w, h } = fit($('#c9Cv')), g = x => Math.log10(1 + x), top = Math.max(2, ...P.map(p => g(Math.max(p[0], p[1])))) * 1.04, f = frame(w, h, [30, 18, 44, 48], 0, top, 0, top), tk = [0, 1, 10, 100, 1000, 10000].filter(x => g(x) < top * 0.97);
    grid(c, f, [], tk.map(g), t('ch9.cv.x'), t('ch9.cv.y'), y => fmt(10 ** y - 1)); tk.forEach(x => cx(c, fmt(x), f.X(g(x)), f.B + 14, C.mute));
    c.setLineDash([5, 4]); c.strokeStyle = C.gold; c.lineWidth = 1.6; c.beginPath(); c.moveTo(f.L, f.B); c.lineTo(f.R, f.T); c.stroke(); c.setLineDash([]); c.globalAlpha = 0.7; for (const [x, y] of P) dot(c, f.X(g(x)), f.Y(g(y)), 2.8, C.cyan); c.globalAlpha = 1;
  });
  const go = () => { model(); sync(); S.dirty = true; }; on(['c9S', 'c9D', 'c9R'], 'input', go); on(['c9K'], 'change', go); on(['c9New'], 'click', () => { seed++; go(); }); langHooks.push(sync);
})();

/* ch11: a recipe out of nothing */
(() => {
  let seed = 3, r = null, G = [];
  function sync() {
    r = M.recipe({ h: num('c11H'), m: num('c11M'), b: num('c11B') / 100 }); G = M.draw(r.p, seed); const n = G.filter(x => x.full).length, F = G.filter(x => x.flop.every(Boolean)).length;
    put('c11Ho', u('items', r.p.h)); put('c11Mo', u('items', r.p.m)); put('c11Bo', pct(r.p.b)); put('c11F', u('items', n)); put('c11E', u('items', fmt(r.expect, r.expect < 10 ? 1 : 0))); put('c11A', pct(r.any)); put('c11X', u('items', F));
    html('c11Say', t(n ? 'ch11.say.found' : 'ch11.say.none', { n, h: r.p.h }));
  }
  const S = reg($('#c11Cv'), () => {
    const { c, w, h } = fit($('#c11Cv')), { h: H, m } = r.p, top = 26, ch = (h - top - 4) / m, bw = Math.min((w - 40) / 2, H * 34), cw = bw / H, x1 = w / 2 - 10 - bw, x2 = w / 2 + 10;
    cx(c, t('ch11.cv.hit'), x1 + bw, 12, C.ink, 'right'); cx(c, t('ch11.cv.flop'), x2, 12, C.mute, 'left');
    G.forEach((g, i) => { const y = top + i * ch, draw = (a, x, full) => a.forEach((v, j) => { c.fillStyle = v ? (full ? C.gold : C.cyan) : '#262d3c'; c.fillRect(x + j * cw + 1, y + 0.7, cw - 2, Math.max(1.5, ch - 1.4)); }); draw(g.hit, x1, g.full); draw(g.flop, x2, false); });
  });
  const go = () => { sync(); S.dirty = true; }; on(['c11H', 'c11M', 'c11B'], 'input', go); on(['c11New'], 'click', () => { seed++; go(); }); langHooks.push(sync);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
