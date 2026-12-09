/* What the Wheel earns: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); static diagrams are inline SVG partials (figures/dg-*.html, written by
   tools/diagrams.cjs). The runtime head follows investment/planning/how-long-will-the-money-last/app.js. The backtest
   labs read window.WheelData through the ledgers in models.js; untouched labs show the numbers in the prose. Canvases
   draw only while on screen; nothing animates, so reduced motion needs no special case. */
(() => {
'use strict';
const M = window.WheelModels, D = window.WheelData, L = M.load(D), BS = M.DEFAULTS.bs;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb' };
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
  const Lg = effLang();
  let s = (COPY[Lg] && COPY[Lg][key] != null) ? COPY[Lg][key] : (COPY.zh && COPY.zh[key] != null ? COPY.zh[key] : key);
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => vars[k] != null ? vars[k] : m);
  return s;
}
const fmt = (x, d) => M.fmt(x, d);
const pc = (x, d) => t('u.pct', { v: fmt(x * 100, d == null ? 1 : d) });
// the sign goes in front of the whole amount ("−$1,135"), never between "$" and the digits
const usd = (x, d) => { const v = fmt(x, d == null ? 0 : d), neg = /^[−-]/.test(v); return (neg ? '−' : '') + t('u.usd', { v: neg ? v.slice(1) : v }); };
const days = x => t('u.day', { v: fmt(x, 0) });
const dateStr = s => { if (!s) return t('u.none'); const [y, m, d] = s.split('-'); return t('u.date', { y, m: String(+m), d: String(+d) }); };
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
  for (const s of sims) if (s.vis && s.dirty) { s.dirty = false; s.draw(); }
  requestAnimationFrame(loop);
}
const radioVal = name => { const r = document.querySelector(`input[name=${name}]:checked`); return r ? r.value : null; };
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const onAll = (els, ev, fn) => els.forEach(e => e.addEventListener(ev, fn));
const val = id => +$('#' + id).value;
const out = (id, s) => put('#' + id + 'o', s);
const radios = name => $$(`input[name=${name}]`);

/* chart helpers */
function frame(w, h, m, x0, x1, y0, y1) {
  const Lf = m[3], R = w - m[1], T = m[0], Bt = h - m[2];
  return { L: Lf, R, T, B: Bt, x0, x1, y0, y1, X: x => Lf + (R - Lf) * (x - x0) / (x1 - x0), Y: y => Bt - (Bt - T) * (y - y0) / (y1 - y0) };
}
function axes(c, f, xLab, yLab) {
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.fillStyle = C.mute; c.font = FONT;
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 14); }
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
const kTick = v => Math.abs(v) >= 1000 ? fmt(v / 1000, Math.abs(v) % 1000 ? 1 : 0) + 'k' : fmt(v, 0);
const pctTick = (v, d) => fmt(v * 100, Math.max(0, d - 2)) + '%';
function line(c, P, f, col, lw, dash) { c.strokeStyle = col; c.lineWidth = lw || 2; c.lineJoin = 'round'; c.setLineDash(dash || []); c.beginPath(); let first = true; for (const [x, y] of P) { if (y == null || !isFinite(y)) { first = true; continue; } const px = f.X(x), py = f.Y(y); if (first) c.moveTo(px, py); else c.lineTo(px, py); first = false; } c.stroke(); c.setLineDash([]); }
function dot(c, x, y, col, r) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r || 4.5, 0, 6.283); c.fill(); }
function vline(c, f, x, col, dash, lw) { c.strokeStyle = col; c.lineWidth = lw || 1.4; c.setLineDash(dash || []); c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); c.setLineDash([]); }
function hline(c, f, y, col, dash, lw) { c.strokeStyle = col; c.lineWidth = lw || 1.2; c.setLineDash(dash || []); c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.setLineDash([]); }
function clip(c, f, fn) { c.save(); c.beginPath(); c.rect(f.L, f.T - 2, f.R - f.L, f.B - f.T + 4); c.clip(); fn(); c.restore(); }
const MARG = [30, 14, 40, 54];
/* date axis on calendar offsets: yearly ticks, or quarterly ones for short spans */
function dateTicks(o0, o1) {
  const y0 = +M.iso(o0).slice(0, 4), y1 = +M.iso(o1).slice(0, 4), out = [];
  if (o1 - o0 > 730) { for (let y = y0; y <= y1 + 1; y++) out.push([M.offOf(y + '-01-01'), String(y)]); }
  else for (let y = y0; y <= y1 + 1; y++) for (const m of (o1 - o0 < 300 ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] : [1, 4, 7, 10])) out.push([M.offOf(`${y}-${String(m).padStart(2, '0')}-01`), `${y}-${String(m).padStart(2, '0')}`]);
  return out;
}
const span = arrs => { let lo = Infinity, hi = -Infinity; for (const a of arrs) for (const v of a) { if (v < lo) lo = v; if (v > hi) hi = v; } return [lo, hi]; };

/* ═════════ ch1: one cash-secured put ═════════ */
(function ch1() {
  const cv = $('#w1Cv'); let S = {};
  function update() {
    const sigma = val('w1Sig') / 100, ST = val('w1St'), p = M.pickStrike({ ...BS, sigma, right: 'P' });
    const pl = M.shortPut(ST, p.K, p.price) * 100, stk = M.longStock(ST, BS.S) * 100, be = p.K - p.price;
    S = { sigma, ST, p, pl, stk };
    out('w1Sig', pc(sigma, 0)); out('w1St', usd(ST));
    put('#w1K', usd(p.K)); put('#w1Prem', usd(p.price * 100)); put('#w1Be', usd(be, 2)); put('#w1Pl', usd(pl)); put('#w1Stk', usd(stk));
    const v = { st: usd(ST), k: usd(p.K), prem: usd(p.price * 100), stock: usd(stk), pl: usd(pl), be: usd(be, 2) };
    putHTML('#w1Say', t(ST >= p.K ? 'ch1.say.otm' : 'ch1.say.itm', v));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), x0 = 400, x1 = 560, P = [], Q = [];
    for (let s = x0; s <= x1; s += 1) { P.push([s, M.shortPut(s, S.p.K, S.p.price) * 100]); Q.push([s, M.longStock(s, BS.S) * 100]); }
    const [lo, hi] = span([P.map(p => p[1]), Q.map(p => p[1])]), f = frame(w, h, MARG, x0, x1, lo * 1.05, hi * 1.1);
    xTicks(c, f, tk(x0, x1, 6)); yTicks(c, f, tk(f.y0, f.y1, 5, kTick)); axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
    hline(c, f, 0, C.mute, [3, 4], 1); vline(c, f, S.p.K, C.line, [4, 4], 1);
    line(c, Q, f, C.cyan, 2); line(c, P, f, C.gold, 2.8);
    vline(c, f, S.ST, C.red, [4, 4], 1.2);
    dot(c, f.X(S.ST), f.Y(S.pl), C.gold, 5.5); dot(c, f.X(S.ST), f.Y(S.stk), C.cyan, 4.5);
  } });
  onAll(['w1Sig', 'w1St'].map(i => $('#' + i)), 'input', update); langHooks.push(update); update();
})();

/* ═════════ ch2: covered call = short put ═════════ */
(function ch2() {
  const cv = $('#w2Cv'); let S = {};
  function update() {
    const K = val('w2K'), sigma = val('w2Sig') / 100, o = { ...BS, sigma, K };
    const Cc = M.bs({ ...o, right: 'C' }).price, Pp = M.bs({ ...o, right: 'P' }).price, pvK = K * Math.exp(-BS.r * BS.T);
    const cost = BS.S - Cc, cap = (K - cost) * 100, loss = (Math.min(400, K) - cost) * 100, stock = (400 - BS.S) * 100;
    S = { K, cost, pvK, Pp };
    out('w2K', usd(K)); out('w2Sig', pc(sigma, 0));
    put('#w2C', usd(Cc, 2)); put('#w2P', usd(Pp, 2)); put('#w2CP', usd(Cc - Pp, 2)); put('#w2Pv', usd(BS.S - pvK, 2)); put('#w2Cap', usd(cap)); put('#w2Loss', usd(loss));
    putHTML('#w2Say', t('ch2.say', { k: usd(K), c: usd(Cc, 2), p: usd(Pp, 2), cp: usd(Cc - Pp, 2), pv: usd(BS.S - pvK, 2), cap: usd(cap), loss: usd(loss), stock: usd(stock) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), x0 = 400, x1 = 600, A = [], B = [], St = [];
    for (let s = x0; s <= x1; s += 1) { A.push([s, (Math.min(s, S.K) - S.cost) * 100]); B.push([s, (Math.min(s, S.K) - (S.pvK - S.Pp)) * 100]); St.push([s, (s - BS.S) * 100]); }
    const [lo, hi] = span([A.map(p => p[1]), St.map(p => p[1])]), f = frame(w, h, MARG, x0, x1, lo * 1.05, hi * 1.1);
    xTicks(c, f, tk(x0, x1, 6)); yTicks(c, f, tk(f.y0, f.y1, 5, kTick)); axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
    hline(c, f, 0, C.mute, [3, 4], 1); vline(c, f, S.K, C.line, [4, 4], 1);
    clip(c, f, () => { line(c, St, f, C.mute, 1.6); line(c, A, f, C.gold, 4); line(c, B, f, C.cyan, 2, [7, 6]); });
  } });
  onAll(['w2K', 'w2Sig'].map(i => $('#' + i)), 'input', update); langHooks.push(update); update();
})();

/* ═════════ ch3: the selection rule ═════════ */
(function ch3() {
  const cv = $('#w3Cv'); let S = {};
  function update() {
    const sigma = val('w3Sig') / 100, dte = val('w3Dte'), target = val('w3Tgt') / 100, right = radioVal('w3Side'), o = { ...BS, sigma, T: dte / 365, target, right };
    const p = M.pickStrike(o), dist = Math.abs(p.K / BS.S - 1), ann = p.price / (right === 'P' ? p.K : BS.S) * 365 / dte;
    S = { o, p };
    out('w3Sig', pc(sigma, 0)); out('w3Dte', days(dte)); out('w3Tgt', fmt(target, 2));
    put('#w3K', usd(p.K)); put('#w3Dist', pc(dist)); put('#w3Prem', usd(p.price, 2)); put('#w3Pc', usd(p.price * 100)); put('#w3Pitm', pc(p.pItm)); put('#w3Ann', pc(ann));
    putHTML('#w3Say', t(right === 'P' ? 'ch3.say.p' : 'ch3.say.c', { sig: pc(sigma, 0), dte: days(dte), k: usd(p.K), dist: pc(dist), prem: usd(p.price, 2), ann: pc(ann) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = S.o.right === 'P', x0 = P ? 380 : 501, x1 = P ? 499 : 620, Q = [];
    for (let K = x0; K <= x1; K++) Q.push([K, Math.abs(M.bs({ ...S.o, K }).delta)]);
    const f = frame(w, h, MARG, x0, x1, 0, 0.55);
    xTicks(c, f, tk(x0, x1, 6)); yTicks(c, f, tk(0, 0.5, 5, (v, d) => fmt(v, Math.max(1, d)))); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
    hline(c, f, S.o.target, C.mute, [4, 4], 1);
    line(c, Q, f, C.cyan, 2.4);
    vline(c, f, S.p.K, C.gold, [3, 3], 1); dot(c, f.X(S.p.K), f.Y(Math.abs(S.p.delta)), C.gold, 6);
  } });
  onAll(['w3Sig', 'w3Dte', 'w3Tgt'].map(i => $('#' + i)), 'input', update); onAll(radios('w3Side'), 'change', update); langHooks.push(update); update();
})();

/* ═════════ ch4: one cycle, step by step ═════════ */
(function ch4() {
  const cv = $('#w4Cv'), cys = M.cycles(D, 'base'); let ci = 0, j = 0;
  const flowOf = it => it.cash;
  function update() {
    const cy = cys[ci], items = cy.items, it = items[j], cum = M.sum(items.slice(0, j + 1).map(flowOf));
    put('#w4Cyc', t('ch4.cyc', { i: ci + 1, n: cys.length, a: dateStr(cy.startDate), b: dateStr(cy.endDate) }));
    const ev = t('ch4.ev.' + it.code, { k: usd(it.K || 0), v: usd(Math.abs(it.cash), 2) });
    put('#w4Date', dateStr(L.dates[it.i])); put('#w4Ev', ev); put('#w4Flow', usd(it.cash, 2)); put('#w4Cash', usd(cum, 2));
    if (j === items.length - 1) {
      const part = codes => M.sum(items.filter(x => codes.includes(x.code)).map(flowOf));
      putHTML('#w4Say', t('ch4.say.end', { prem: usd(part(['P', 'C']), 2), stock: usd(part(['p', 'c']), 2), div: usd(part(['d']), 2), cash: usd(cy.cash, 2) }));
    } else putHTML('#w4Say', t('ch4.say.step', { j: j + 1, n: items.length, ev }));
    $('#w4Prev').disabled = j === 0; $('#w4Next').disabled = j === items.length - 1;
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), cy = cys[ci], i0 = Math.max(0, cy.start - 3), i1 = Math.min(L.dates.length - 1, cy.end + 3);
    const P = []; for (let i = i0; i <= i1; i++) P.push([L.off[i], L.spot[i]]);
    const opens = cy.items.filter(x => x.code === 'P' || x.code === 'C'), ks = opens.map(x => x.K);
    const [lo, hi] = span([P.map(p => p[1]), ks]), pad = (hi - lo) * 0.12 + 1, f = frame(w, h, MARG, L.off[i0], L.off[i1], lo - pad, hi + pad);
    xTicks(c, f, dateTicks(L.off[i0], L.off[i1]).filter(([x]) => x >= L.off[i0] && x <= L.off[i1])); yTicks(c, f, tk(f.y0, f.y1, 5)); axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
    const now = cy.items[j];
    clip(c, f, () => {
      for (const o of opens) { const done = o.i <= now.i, end = Math.min(o.exp, L.off[i1]); c.globalAlpha = done ? 1 : 0.28; line(c, [[L.off[o.i], o.K], [end, o.K]], f, o.code === 'P' ? C.gold : C.violet, 2.6); c.globalAlpha = 1; }
      line(c, P, f, C.ink, 1.8);
    });
    for (const x of cy.items) if (x.code !== 'x') { const past = x.i <= now.i; dot(c, f.X(L.off[x.i]), f.Y(L.spot[x.i]), past ? (x.code === 'd' ? C.green : x.code === 'P' || x.code === 'p' ? C.gold : x.code === 'c' ? C.cyan : C.violet) : C.line, 3.5); }
    vline(c, f, L.off[now.i], C.red, [4, 4], 1.2); dot(c, f.X(L.off[now.i]), f.Y(L.spot[now.i]), C.red, 6);
  } });
  $('#w4PrevC').addEventListener('click', () => { ci = (ci + cys.length - 1) % cys.length; j = 0; update(); });
  $('#w4NextC').addEventListener('click', () => { ci = (ci + 1) % cys.length; j = 0; update(); });
  $('#w4Prev').addEventListener('click', () => { if (j > 0) j--; update(); });
  $('#w4Next').addEventListener('click', () => { if (j < cys[ci].items.length - 1) j++; update(); });
  $('#w4All').addEventListener('click', () => { j = cys[ci].items.length - 1; update(); });
  langHooks.push(update); update();
})();

/* ═════════ ch5: the ledger on any day ═════════ */
(function ch5() {
  const cv = $('#w5Cv'); let S = {};
  function update() {
    const g = M.ledger(D, radioVal('w5Rule')), k = val('w5Day'), stock = g.shares[k] * L.spot[k], pnl = g.equity[k] - D.initial;
    S = { g, k };
    out('w5Day', dateStr(L.dates[k]));
    put('#w5Cash', usd(g.cash[k])); put('#w5Stock', usd(stock)); put('#w5Liab', usd(g.liab[k])); put('#w5Eq', usd(g.equity[k]));
    put('#w5Prem', usd(g.prem[k])); put('#w5Real', usd(g.real[k])); put('#w5Unreal', usd(g.unreal[k])); put('#w5Div', usd(g.divs[k]));
    putHTML('#w5Say', t('ch5.say', { date: dateStr(L.dates[k]), cash: usd(g.cash[k]), stock: usd(stock), liab: usd(g.liab[k]), eq: usd(g.equity[k]), prem: usd(g.prem[k]), pnl: usd(pnl), stockpl: usd(g.real[k] + g.unreal[k]) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), g = S.g, P = g.prem.map((v, i) => [L.off[i], v]), Q = g.equity.map((v, i) => [L.off[i], v - D.initial]);
    const [lo, hi] = span([P.map(p => p[1]), Q.map(p => p[1])]), f = frame(w, h, MARG, L.off[0], L.off.at(-1), Math.min(0, lo) * 1.1 - 500, hi * 1.08);
    xTicks(c, f, dateTicks(L.off[0], L.off.at(-1))); yTicks(c, f, tk(f.y0, f.y1, 5, kTick)); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
    hline(c, f, 0, C.mute, [3, 4], 1);
    line(c, P, f, C.gold, 2.2); line(c, Q, f, C.cyan, 2.2);
    vline(c, f, L.off[S.k], C.red, [4, 4], 1.2); dot(c, f.X(L.off[S.k]), f.Y(g.prem[S.k]), C.gold, 5); dot(c, f.X(L.off[S.k]), f.Y(g.equity[S.k] - D.initial), C.cyan, 5);
  } });
  $('#w5Day').addEventListener('input', update); onAll(radios('w5Rule'), 'change', update); langHooks.push(update); update();
})();

/* ═════════ ch6: against holding the stock ═════════ */
(function ch6() {
  const cv = $('#w6Cv'), g = M.ledger(D, 'base'), Bm = M.benchmarks(D), nFull = Math.floor(D.initial / L.spot[0]);
  const fullCash = Bm.full.map((v, i) => v - nFull * L.spot[i]); let S = {};
  function update() {
    const rate = val('w6Rate') / 100, k = val('w6Day'), view = radioVal('w6View'), full = $('#w6Full').checked;
    const eqs = [M.withInterest(D, 0, g.equity, g.cash, rate), M.withInterest(D, 0, Bm.h100, Bm.cash100, rate), M.withInterest(D, 0, Bm.full, fullCash, rate)];
    const st = eqs.map(e => M.stats(D, 0, e)), dd = eqs.map(e => M.drawdowns(e, D.initial)), ser = eqs.map((e, j) => view === 'dd' ? dd[j] : e.map(v => v / D.initial - 1));
    S = { ser, k, full };
    out('w6Day', dateStr(L.dates[k])); out('w6Rate', pc(rate, 2));
    $$('#w6Tbl tbody tr').forEach((tr, j) => { const td = tr.querySelectorAll('td'); td[0].textContent = pc(st[j].totalReturn); td[1].textContent = pc(st[j].cagr, 2); td[2].textContent = pc(st[j].maxDD); td[3].textContent = pc(ser[j][k]); td[3].className = ser[j][k] < 0 ? 'neg' : ''; tr.hidden = j === 2 && !full; });
    const yrs = eqs.map(e => M.annual(D, 0, e)), body = $('#w6Yr tbody');
    if (body.children.length !== yrs[0].length) body.innerHTML = yrs[0].map(() => '<tr><th></th><td></td><td></td><td></td></tr>').join('');
    [...body.children].forEach((tr, r) => { tr.firstChild.textContent = yrs[0][r].year; for (let j = 0; j < 3; j++) { const td = tr.children[j + 1], v = yrs[j][r].ret; td.textContent = pc(v, 2); td.className = v < 0 ? 'neg' : ''; td.hidden = j === 2 && !full; } });
    const hd = $$('#w6Yr thead th'); hd[3].hidden = !full;
    putHTML('#w6Say', t('ch6.say', { rate: pc(rate, 2), w: pc(st[0].totalReturn), h: pc(st[1].totalReturn), f: pc(st[2].totalReturn), date: dateStr(L.dates[k]), dw: pc(ser[0][k]), dh: pc(ser[1][k]), df: pc(ser[2][k]) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), show = S.full ? S.ser : S.ser.slice(0, 2), [lo, hi] = span(show), f = frame(w, h, MARG, L.off[0], L.off.at(-1), Math.min(0, lo) - 0.03, Math.max(0, hi) + 0.05);
    xTicks(c, f, dateTicks(L.off[0], L.off.at(-1))); yTicks(c, f, tk(f.y0, f.y1, 5, pctTick)); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
    hline(c, f, 0, C.mute, [3, 4], 1);
    const cols = [C.gold, C.cyan, C.violet];
    for (let j = show.length - 1; j >= 0; j--) line(c, show[j].map((v, i) => [L.off[i], v]), f, cols[j], j ? 1.8 : 2.6);
    vline(c, f, L.off[S.k], C.red, [4, 4], 1.2);
    show.forEach((s, j) => dot(c, f.X(L.off[S.k]), f.Y(s[S.k]), cols[j], 4.5));
  } });
  onAll(['w6Day', 'w6Rate'].map(i => $('#' + i)), 'input', update); onAll([...radios('w6View'), $('#w6Full')], 'change', update); langHooks.push(update); update();
})();

/* ═════════ ch7: six windows × two funding plans ═════════ */
(function ch7() {
  const cv = $('#w7Cv'), cache = new Map(), day = $('#w7Day'); let S = {}, lastKey = null;
  const get = (wid, fu) => { const key = wid + '|' + fu; if (!cache.has(key)) cache.set(key, M.windowCase(D, wid, fu)); return cache.get(key); };
  function update() {
    const wid = radioVal('w7Win'), fu = radioVal('w7Fund'), view = radioVal('w7View'), W = get(wid, fu);
    if (lastKey !== wid) { day.max = String(W.n - 1); day.value = String(W.n - 1); lastKey = wid; }
    const k = Math.min(val('w7Day'), W.n - 1), sides = [W.wheel, W.floor, W.dca];
    S = { W, view, k };
    out('w7Day', dateStr(L.dates[W.i0 + k]));
    $$('#w7Tbl tbody tr').forEach((tr, j) => { const s = sides[j].s, td = tr.querySelectorAll('td'); td[0].textContent = usd(s.netPnl); td[0].className = s.netPnl < 0 ? 'neg' : ''; td[1].textContent = pc(s.totalReturn); td[2].textContent = pc(s.maxDD); td[3].textContent = dateStr(s.recovery); td[4].textContent = pc(s.exposure); });
    putHTML('#w7Say', t('ch7.say', { date: dateStr(L.dates[W.i0 + k]), w: usd(W.wheel.s.pnl[k]), f: usd(W.floor.s.pnl[k]), d: usd(W.dca.s.pnl[k]), c: usd(W.wheel.s.contrib[k]) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), W = S.W, xs = Array.from({ length: W.n }, (_, k) => L.off[W.i0 + k]), sides = [W.wheel, W.floor, W.dca];
    let ser, fmtY;
    if (S.view === 'pnl') { ser = sides.map(s => s.s.pnl); fmtY = kTick; }
    else if (S.view === 'eq') { ser = [...sides.map(s => s.eq), W.wheel.s.contrib]; fmtY = kTick; }
    else { ser = sides.map(s => s.s.dd); fmtY = pctTick; }
    const [lo, hi] = span(ser), pad = (hi - lo) * 0.08 || 1, f = frame(w, h, MARG, xs[0], xs.at(-1), (S.view === 'eq' ? lo : Math.min(0, lo)) - pad, Math.max(0, hi) + pad);
    xTicks(c, f, dateTicks(xs[0], xs.at(-1))); yTicks(c, f, tk(f.y0, f.y1, 5, fmtY)); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
    if (S.view !== 'eq') hline(c, f, 0, C.mute, [3, 4], 1);
    const cols = [C.gold, C.cyan, C.violet, C.mute];
    for (let j = ser.length - 1; j >= 0; j--) line(c, ser[j].map((v, k) => [xs[k], v]), f, cols[j], j === 0 ? 2.6 : j === 3 ? 1.4 : 1.9, j === 3 ? [5, 4] : null);
    vline(c, f, xs[S.k], C.red, [4, 4], 1.2);
    ser.forEach((s, j) => dot(c, f.X(xs[S.k]), f.Y(s[S.k]), cols[j], 4));
  } });
  day.addEventListener('input', update); onAll([...radios('w7Win'), ...radios('w7Fund'), ...radios('w7View')], 'change', update); langHooks.push(update); update();
})();

/* ═════════ ch8: rule and volatility variants ═════════ */
(function ch8() {
  const cv = $('#w8Cv'), ids = ['base', 'floor', 'iv080', 'iv120'], runs = {}, cyc = {}; let sel = 'base';
  for (const id of ids) { runs[id] = M.mainRun(D, id); cyc[id] = M.cycles(D, id).length; }
  function update() {
    sel = radioVal('w8Run'); const R = runs[sel];
    put('#w8Tot', pc(R.s.totalReturn)); put('#w8Cagr', pc(R.s.cagr, 2)); put('#w8Mdd', pc(R.s.maxDD)); put('#w8Prem', usd(R.g.prem.at(-1))); put('#w8Real', usd(R.g.real.at(-1))); put('#w8Cyc', fmt(cyc[sel], 0));
    putHTML('#w8Say', t('ch8.say', { name: t('ch8.run.' + sel), tot: pc(R.s.totalReturn), cagr: pc(R.s.cagr, 2), mdd: pc(R.s.maxDD), prem: usd(R.g.prem.at(-1)), real: usd(R.g.real.at(-1)), cyc: fmt(cyc[sel], 0) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), ser = ids.map(id => runs[id].g.equity.map(v => v / D.initial - 1)), [lo, hi] = span(ser), f = frame(w, h, MARG, L.off[0], L.off.at(-1), Math.min(0, lo) - 0.02, hi + 0.04);
    xTicks(c, f, dateTicks(L.off[0], L.off.at(-1))); yTicks(c, f, tk(f.y0, f.y1, 5, pctTick)); axes(c, f, t('ch8.cv.x'), t('ch8.cv.y'));
    hline(c, f, 0, C.mute, [3, 4], 1);
    const cols = { base: C.gold, floor: C.cyan, iv080: C.red, iv120: C.green };
    for (const id of ids) if (id !== sel) { c.globalAlpha = 0.55; line(c, ser[ids.indexOf(id)].map((v, i) => [L.off[i], v]), f, cols[id], 1.4); c.globalAlpha = 1; }
    line(c, ser[ids.indexOf(sel)].map((v, i) => [L.off[i], v]), f, cols[sel], 3);
  } });
  onAll(radios('w8Run'), 'change', update); langHooks.push(update); update();
})();

/* ═════════ ch9: cost assumptions ═════════ */
(function ch9() {
  const cv = $('#w9Cv'), g = M.ledger(D, 'base'), zero = M.withCosts(D, 'base', { h: 0, slip: 0, comm: 0 }).equity.at(-1); let S = {};
  function update() {
    const o = { h: val('w9H') / 100, slip: val('w9Slip') / 100, comm: val('w9Comm') }, eq = M.withCosts(D, 'base', o).equity, s = M.stats(D, 0, eq);
    S = { eq };
    out('w9H', pc(o.h)); out('w9Slip', usd(o.slip, 2)); out('w9Comm', usd(o.comm, 2));
    put('#w9Final', usd(eq.at(-1))); put('#w9Tot', pc(s.totalReturn)); put('#w9Cagr', pc(s.cagr, 2)); put('#w9Cost', usd(zero - eq.at(-1)));
    putHTML('#w9Say', t('ch9.say', { h: pc(o.h), slip: usd(o.slip, 2), comm: usd(o.comm, 2), tot: pc(s.totalReturn), cagr: pc(s.cagr, 2), cost: usd(zero - eq.at(-1)) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), [lo, hi] = span([S.eq, g.equity]), f = frame(w, h, MARG, L.off[0], L.off.at(-1), lo - 2000, hi + 3000);
    xTicks(c, f, dateTicks(L.off[0], L.off.at(-1))); yTicks(c, f, tk(f.y0, f.y1, 5, kTick)); axes(c, f, t('ch9.cv.x'), t('ch9.cv.y'));
    hline(c, f, D.initial, C.mute, [3, 4], 1);
    line(c, g.equity.map((v, i) => [L.off[i], v]), f, C.mute, 1.6); line(c, S.eq.map((v, i) => [L.off[i], v]), f, C.gold, 2.4);
  } });
  onAll(['w9H', 'w9Slip', 'w9Comm'].map(i => $('#' + i)), 'input', update); langHooks.push(update); update();
})();

/* ═════════ ch10: early exercise before the ex-dividend date ═════════ */
(function ch10() {
  const cv = $('#w10Cv'), E = M.DEFAULTS.early; let S = {};
  function update() {
    const m = val('w10M'), tau = val('w10Tau'), sigma = val('w10Sig') / 100, o = { ...E, S: E.K + m, tau: tau / 365, sigma }, r = M.earlyCall(o);
    S = { o, m, tau, r };
    out('w10M', usd(m, 1)); out('w10Tau', days(tau)); out('w10Sig', pc(sigma, 0));
    put('#w10Ex', usd(Math.max(0, r.keep), 2)); put('#w10Hold', usd(r.cont, 2)); put('#w10Tv', usd(r.timeValue, 2)); put('#w10Dec', t(r.exercise ? 'ch10.dec.yes' : 'ch10.dec.no'));
    putHTML('#w10Say', t(r.exercise ? 'ch10.say.yes' : 'ch10.say.no', { m: usd(m, 1), tau: days(tau), tv: usd(r.timeValue, 2) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = [], Q = [];
    for (let d = 1; d <= 30; d += 0.5) { const r = M.earlyCall({ ...S.o, tau: d / 365 }); P.push([d, Math.max(0, r.keep)]); Q.push([d, r.cont]); }
    const [lo, hi] = span([P.map(p => p[1]), Q.map(p => p[1])]), f = frame(w, h, MARG, 0, 30, 0, Math.max(1, hi) * 1.15 + 0 * lo);
    xTicks(c, f, tk(0, 30, 6)); yTicks(c, f, tk(0, f.y1, 5)); axes(c, f, t('ch10.cv.x'), t('ch10.cv.y'));
    line(c, Q, f, C.cyan, 2.4); line(c, P, f, C.gold, 2.4);
    vline(c, f, S.tau, C.red, [4, 4], 1.2); dot(c, f.X(S.tau), f.Y(S.r.cont), C.cyan, 5); dot(c, f.X(S.tau), f.Y(Math.max(0, S.r.keep)), C.gold, 5);
  } });
  onAll(['w10M', 'w10Tau', 'w10Sig'].map(i => $('#' + i)), 'input', update); langHooks.push(update); update();
})();

applyLang();
window.__essayReady = true;
requestAnimationFrame(loop);
})();
