/* How a trade gets done: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.TradeModels;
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
function loop() {
  for (const s of sims) { if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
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
  const L = m[3], R = w - m[1], T = m[0], Bt = h - m[2];
  return { L, R, T, B: Bt, x0, x1, y0, y1, X: x => L + (R - L) * (x - x0) / (x1 - x0), Y: y => Bt - (Bt - T) * (y - y0) / (y1 - y0) };
}
function axes(c, f, xLab, yLab) {
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.fillStyle = C.mute; c.font = FONT;
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 12); }
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 30); }
}
function xTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'center'; let lastR = -Infinity;
  for (const [x, s] of items) { const px = f.X(x); if (px < f.L - 1 || px > f.R + 1) continue; const w = c.measureText(s).width, cx = Math.min(Math.max(px, f.L + w / 2), f.R - w / 2); if (cx - w / 2 < lastR + 8) continue; c.fillText(s, cx, f.B + 13); lastR = cx + w / 2; c.strokeStyle = C.line; c.beginPath(); c.moveTo(px, f.B); c.lineTo(px, f.B + 4); c.stroke(); }
}
function yTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'right'; let lastY = Infinity;
  for (const [y, s] of items) { const py = f.Y(y); if (py > lastY - 14 || py < f.T - 1 || py > f.B + 1) continue; c.fillText(s, f.L - 6, py); lastY = py; c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, py); c.lineTo(f.R, py); c.stroke(); }
}
function nice(lo, hi, n) {
  const span = hi - lo || 1, raw = span / n, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p, st = (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p, o = [];
  for (let v = Math.ceil(lo / st - 1e-9) * st; v <= hi + st * 1e-9; v += st) o.push(Math.abs(v) < st * 1e-9 ? 0 : v);
  return { ticks: o, d: Math.max(0, -Math.floor(Math.log10(st) + 1e-9)) };
}
const tk = (lo, hi, n, f) => { const k = nice(lo, hi, n); return k.ticks.map(v => [v, f ? f(v, k.d) : fmt(v, k.d)]); };
function line(c, P, f, col, lw, dash) { c.strokeStyle = col; c.lineWidth = lw || 2; c.lineJoin = 'round'; c.setLineDash(dash || []); c.beginPath(); let first = true; for (const [x, y] of P) { if (y == null || !isFinite(y)) { first = true; continue; } const px = f.X(x), py = f.Y(y); if (first) c.moveTo(px, py); else c.lineTo(px, py); first = false; } c.stroke(); c.setLineDash([]); }
function dot(c, x, y, col, r) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r || 4.5, 0, 6.283); c.fill(); }
function clip(c, f, fn) { c.save(); c.beginPath(); c.rect(f.L, f.T - 2, f.R - f.L, f.B - f.T + 4); c.clip(); fn(); c.restore(); }
function vline(c, f, x, col, dash, lw) { c.strokeStyle = col; c.lineWidth = lw || 1.4; c.setLineDash(dash || []); c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); c.setLineDash([]); }
function hline(c, f, y, col, dash, lw) { c.strokeStyle = col; c.lineWidth = lw || 1.2; c.setLineDash(dash || []); c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.setLineDash([]); }
function label(c, s, x, y, col, align) { c.fillStyle = col || C.mute; c.font = FONT; c.textAlign = align || 'left'; c.fillText(s, x, y); }
const MARG = [28, 14, 40, 50];

const D = M.DEFAULTS, pc = M.pct, P2 = x => M.px(x);
const out = (id, s) => put('#' + id + 'o', s);
const bp = x => x * 1e4;

/* ═════════ ch3: the order book ═════════ */
(function ch3() {
  const cv = $('#c3Cv'); let b, R, mine, last, note;
  function reset() { b = M.newBook(D.book); R = M.rng(D.book.seed); mine = null; last = null; note = ['start', {}]; }
  const waiting = () => (mine == null ? null : M.ahead(b, mine));
  function send(side, type) {
    const q = num('c3Q'), price = num('c3P');
    if (mine != null) { M.cancel(b, mine); mine = null; }
    const r = M.submit(b, { side, type, price, qty: q, who: 'me' }); last = r;
    if (type === 'L' && r.left) mine = r.id;
    if (!r.left) note = ['fill', { q: fmt(q), v: M.px(r.avg, 3), w: P2(r.worst) }];
    else if (type === 'M') note = ['void', { g: fmt(r.got), v: r.got ? M.px(r.avg, 3) : '–', l: fmt(r.left) }];
    else if (!r.got) note = ['rest', { q: fmt(q), p: P2(price), h: fmt(waiting()) }];
    else note = ['part', { g: fmt(r.got), v: M.px(r.avg, 3), l: fmt(r.left), p: P2(price) }];
    show();
  }
  function go() {
    const left = id => { const o = b.bids.concat(b.asks).find(x => x.id === id); return o ? o.qty : 0; }, q0 = mine == null ? 0 : left(mine);
    for (let i = 0; i < 10; i++) M.flow(b, R);
    const got = q0 - (mine == null ? 0 : left(mine));
    if (got > 0) { note = ['hit', { g: fmt(got) }]; if (!left(mine)) mine = null; }
    else if (mine != null) note = ['flow', { h: fmt(waiting()) }];
    else note = ['idle', { s: b.bids.length && b.asks.length ? P2(b.asks[0].price - b.bids[0].price) : '–' }];
    show();
  }
  function show() {
    out('c3Q', u('sh', fmt(num('c3Q')))); out('c3P', P2(num('c3P')));
    const B = b.bids[0], A = b.asks[0], h = waiting();
    put('#c3B', B ? P2(B.price) : '–'); put('#c3A', A ? P2(A.price) : '–'); put('#c3S', A && B ? P2(A.price - B.price) : '–'); put('#c3L', b.last == null ? '–' : P2(b.last));
    put('#c3V', last && last.got ? M.px(last.avg, 3) : '–'); put('#c3H', h == null ? u('none', '') : u('sh', fmt(h)));
    putHTML('#c3Say', t('ch3.say.' + note[0], note[1])); sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), n = 7, rh = (h - 12) / (2 * n + 1), x0 = 62, max = Math.max(1000, ...M.levels(b.asks).slice(0, n).concat(M.levels(b.bids).slice(0, n)).map(l => l.qty)), k = (w - x0 - 56) / max;
    const side = (L, col, y, dir) => {
      if (!L.length) { label(c, t('ch3.cv.none'), w / 2, y(2), C.mute, 'center'); return; }
      L.slice(0, n).forEach((l, i) => {
        const cy = y(i), W = Math.min(l.qty, max) * k, m = Math.min(l.mine, max) * k;
        c.fillStyle = col; c.globalAlpha = 0.6; c.fillRect(x0, cy - rh * 0.36, W, rh * 0.72); c.globalAlpha = 1;
        if (m > 0) { c.fillStyle = C.gold; c.fillRect(x0 + W - m, cy - rh * 0.36, m, rh * 0.72); }
        label(c, P2(l.price), x0 - 8, cy, i ? C.mute : C.ink, 'right'); label(c, fmt(l.qty), x0 + W + 6, cy, C.mute);
      });
    };
    const mid = h / 2;
    side(M.levels(b.asks), C.red, i => mid - rh * (i + 1)); side(M.levels(b.bids), C.cyan, i => mid + rh * (i + 1));
    c.strokeStyle = C.line; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(8, mid); c.lineTo(w - 8, mid); c.stroke(); c.setLineDash([]);
  } });
  reset();
  $('#c3Mb').addEventListener('click', () => send('B', 'M')); $('#c3Ms').addEventListener('click', () => send('S', 'M'));
  $('#c3Lb').addEventListener('click', () => send('B', 'L')); $('#c3Ls').addEventListener('click', () => send('S', 'L'));
  $('#c3Go').addEventListener('click', go); $('#c3Re').addEventListener('click', () => { reset(); show(); });
  onIn(['c3Q', 'c3P'], show); langHooks.push(show); show();
})();

/* ═════════ ch4: fast or slow ═════════ */
(function ch4() {
  const cv = $('#c4Cv'); let S = {};
  function update() {
    const x = num('c4X') / 100, T = num('c4T') / 100, sig = num('c4S') / 1e4, a = M.almgren({ x, T, sig, turn: D.impact.turn }); S = { x, T, sig, a };
    out('c4X', pc(x)); out('c4T', u('day', fmt(T, 2))); out('c4S', pc(sig, 2));
    put('#c4J', u('bp', fmt(bp(a.cost), 0))); put('#c4K', u('bp', fmt(bp(a.temp), 0))); put('#c4I', u('bp', fmt(bp(a.perm / 2), 0))); put('#c4R', u('bp', fmt(bp(a.risk), 0)));
    putHTML('#c4Say', t('ch4.say.' + (a.rate > 1 ? 'over' : a.rate > 0.4 ? 'fast' : 'ok'), { t: u('day', fmt(T, 2)), j: fmt(bp(a.cost), 0), m: fmt(a.cost * 1e4, 0), r: fmt(bp(a.risk), 0), o: pc(a.rate) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), at = T => M.almgren({ x: S.x, T, sig: S.sig, turn: D.impact.turn }), top = bp(Math.max(at(0.05).cost, at(1).risk)) * 1.08, f = frame(w, h, MARG, 0, 1, 0, top);
    xTicks(c, f, [0, 0.2, 0.4, 0.6, 0.8, 1].map(v => [v, fmt(v, 1)])); yTicks(c, f, tk(0, top, 5)); axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
    const A = [], B = []; for (let T = 0.05; T <= 1.0001; T += 0.01) { A.push([T, bp(at(T).cost)]); B.push([T, bp(at(T).risk)]); }
    clip(c, f, () => { line(c, B, f, C.cyan, 2, [6, 4]); line(c, A, f, C.gold, 2.6); }); vline(c, f, S.T, C.mute, [2, 4], 1.2);
    dot(c, f.X(S.T), f.Y(bp(S.a.cost)), C.gold, 6); dot(c, f.X(S.T), f.Y(bp(S.a.risk)), C.cyan, 5);
  } });
  onIn(['c4X', 'c4T', 'c4S'], update); langHooks.push(update); update();
})();

/* ═════════ ch5: call auction, Shanghai rule 3.5.2 ═════════ */
(function ch5() {
  const cv = $('#c5Cv'); let draws = 0, S = {};
  function update() {
    const side = radio('c5D'), p = num('c5P'), q = num('c5Q'), base = draws ? M.randomOrders(D.auction.seed + draws) : D.auction, buys = base.buys.slice(), sells = base.sells.slice();
    if (q > 0) (side === 'B' ? buys : sells).push([p, q]);
    const r = M.auction(buys, sells), mine = q > 0 && r.vol ? M.allocate(side === 'B' ? buys : sells, side, r).pop() : 0; S = { buys, sells, r };
    out('c5P', P2(p)); out('c5Q', u('sh', fmt(q)));
    put('#c5Pr', r.vol ? P2(r.price) : '–'); put('#c5V', u('sh', fmt(r.vol))); put('#c5G', r.vol ? u('sh', fmt(Math.abs(r.D - r.S))) : '–'); put('#c5Y', u('sh', fmt(mine)));
    const ok = r.vol && (side === 'B' ? p >= r.price : p <= r.price), cls = !r.vol ? 'nil' : !q ? 'zero' : mine === q ? 'all' : mine > 0 ? 'some' : ok ? 'last' : 'no';
    putHTML('#c5Say', t('ch5.say.' + cls, { p: r.vol ? P2(r.price) : '', v: fmt(r.vol), q: fmt(q), f: fmt(mine), l: P2(p) })); sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), all = S.buys.concat(S.sells).map(o => o[0]), lo = Math.min(...all) - 2, hi = Math.max(...all) + 2, top = Math.max(M.cumBuy(S.buys, lo), M.cumSell(S.sells, hi)) * 1.12;
    const f = frame(w, h, MARG, lo, hi, 0, top), step = Math.max(1, Math.ceil((hi - lo) / 6)), X = []; for (let p = lo; p <= hi; p += step) X.push([p, P2(p)]);
    xTicks(c, f, X); yTicks(c, f, tk(0, top, 4)); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
    const A = [], B = []; for (let p = lo; p <= hi; p++) { const d = M.cumBuy(S.buys, p), s = M.cumSell(S.sells, p); if (p > lo) { A.push([p - 0.5, d]); B.push([p - 0.5, s]); } A.push([Math.min(hi, p + 0.5), d]); B.push([Math.min(hi, p + 0.5), s]); }
    line(c, A, f, C.cyan, 2.4); line(c, B, f, C.red, 2.4);
    if (S.r.vol) { vline(c, f, S.r.price, C.gold, [5, 4], 1.6); dot(c, f.X(S.r.price), f.Y(S.r.vol), C.gold, 6); }
  } });
  $('#c5New').addEventListener('click', () => { draws++; update(); });
  onRadio('c5D', update); onIn(['c5P', 'c5Q'], update); langHooks.push(update); update();
})();

/* ═════════ ch6: be the market maker ═════════ */
(function ch6() {
  const cv = $('#c6Cv'); let draws = 0, S = {};
  function update() {
    const mu = num('c6M') / 100, half = num('c6H') / 100, o = { ...D.gm, mu, half, seed: D.gm.seed + draws }, r = M.maker(o), e = M.makerExpect(o), tot = e.uninf + e.inf; S = { r };
    out('c6M', pc(mu)); out('c6H', fmt(half, 2));
    put('#c6Q', fmt(100 - half, 2) + ' / ' + fmt(100 + half, 2)); put('#c6U', fmt(r.uninf, 1)); put('#c6I', fmt(r.inf, 1)); put('#c6T', fmt(r.total, 1)); put('#c6B', fmt(mu, 2));
    putHTML('#c6Say', t('ch6.say.' + (half >= 0.9999 ? 'shut' : Math.abs(tot) < 1e-9 ? 'even' : tot < 0 ? 'low' : 'high'), { e: fmt(Math.abs(tot), 2), d: fmt(M.makerSpread(o)) })); sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = S.r.path, n = P.length, U = [[0, 0]], I = [[0, 0]], T = [[0, 0]]; let lo = 0, hi = 0;
    P.forEach((p, i) => { if (i % 4 === 3 || i === n - 1) { U.push([i + 1, p[1]]); I.push([i + 1, p[0]]); T.push([i + 1, p[0] + p[1]]); } lo = Math.min(lo, p[0], p[1], p[0] + p[1]); hi = Math.max(hi, p[1], p[0] + p[1]); });
    const pad = (hi - lo || 1) * 0.06, f = frame(w, h, MARG, 0, n, lo - pad, hi + pad);
    xTicks(c, f, [0, 250, 500, 750, 1000].map(v => [v, fmt(v)])); yTicks(c, f, tk(lo - pad, hi + pad, 5)); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y')); hline(c, f, 0, C.mute);
    line(c, U, f, C.green, 1.8); line(c, I, f, C.red, 1.8); line(c, T, f, C.gold, 2.6);
  } });
  $('#c6New').addEventListener('click', () => { draws++; update(); });
  onIn(['c6M', 'c6H'], update); langHooks.push(update); update();
})();

/* ═════════ ch10: one round trip ═════════ */
(function ch10() {
  const cv = $('#c10Cv'); let S = {};
  const amount = v => { const a = 500 * Math.pow(400, v / 100), k = Math.pow(10, Math.floor(Math.log10(a)) - 1); return Math.round(a / k) * k; };
  function update() {
    const o = { market: radio('c10K'), amt: amount(num('c10A')), spread: num('c10S') / 1e4, comm: num('c10C') / 1e5, min: num('c10M') }, r = M.cost(o); S = { o, r };
    out('c10A', fmt(o.amt)); out('c10S', pc(o.spread, 2)); out('c10C', pc(o.comm, 3)); out('c10M', fmt(o.min));
    const d = r.total < 100 ? 1 : 0;
    put('#c10T', fmt(r.total, d)); put('#c10P', pc(r.share, 2)); put('#c10V', fmt(r.seen, d)); put('#c10U', fmt(r.spread, d));
    putHTML('#c10Say', t('ch10.say.' + (r.seen === 0 ? 'zero' : r.minBites ? 'min' : 'ok'), { p: pc(r.share, 2), u: fmt(r.spread, d) })); sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), o = S.o, r = S.r, seg = [[r.commission, C.violet], [r.tax, C.red], [r.spread, C.gold]]; let x = 14; const W = w - 28;
    if (r.total > 0) seg.forEach(([v, col]) => { const L = v / r.total * W; c.fillStyle = col; c.fillRect(x, 12, L, 26); if (L > 44) label(c, pc(v / r.total), x + L / 2, 25, '#0c0e13', 'center'); x += L; });
    else { c.strokeStyle = C.line; c.strokeRect(14, 12, W, 26); }
    const L0 = Math.log10(500), L1 = Math.log10(200000), at = l => M.cost({ ...o, amt: Math.pow(10, l) }).share * 100, Q = []; for (let i = 0; i <= 120; i++) { const l = L0 + (L1 - L0) * i / 120; Q.push([l, at(l)]); }
    const top = Math.max(0.05, ...Q.map(q => q[1])) * 1.1, f = frame(w, h, [74, 14, 40, 50], L0, L1, 0, top);
    xTicks(c, f, [500, 2000, 10000, 50000, 200000].map(v => [Math.log10(v), fmt(v)])); yTicks(c, f, tk(0, top, 4, (v, d) => fmt(v, d) + '%')); axes(c, f, t('ch10.cv.x'), t('ch10.cv.y'));
    line(c, Q, f, C.ink, 2.2); dot(c, f.X(Math.log10(o.amt)), f.Y(r.share * 100), C.gold, 6);
  } });
  onRadio('c10K', update); onIn(['c10A', 'c10S', 'c10C', 'c10M'], update); langHooks.push(update); update();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
