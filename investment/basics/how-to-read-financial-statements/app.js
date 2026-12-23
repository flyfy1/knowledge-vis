/* How to read financial statements: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.StatementModels;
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
  const L = m[3], R = w - m[1], T = m[0], B = h - m[2];
  const f = { L, R, T, B, x0, x1, y0, y1 };
  f.X = x => L + (R - L) * (x - f.x0) / (f.x1 - f.x0); f.Y = y => B - (B - T) * (y - f.y0) / (f.y1 - f.y0);
  return f;
}
function axes(c, f, xLab, yLab) {
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.fillStyle = C.mute; c.font = FONT;
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 31); }
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10 - f.up); }
}
// a legend that wraps gets its own space: the plot moves down one line for every extra row
function headed(c, w, h, m, items, ...rest) {
  const L = m[3], R = w - m[1]; let x = L + 8, up = 0;
  c.font = FONT;
  for (const it of items) { const q = c.measureText(it[1]).width + 26; if (x + q > R && x > L + 8) { x = L + 8; up += 18; } x += q; }
  const f = frame(w, h, [m[0] + up, m[1], m[2], m[3]], ...rest); f.up = up; f.items = items; return f;
}
function legend(c, f) {
  const items = f.items; let x = f.L + 8, y = f.T + 10 - f.up;
  c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) {
    const w = c.measureText(label).width + 26;
    if (x + w > f.R && x > f.L + 8) { x = f.L + 8; y += 18; }
    c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke();
    c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w;
  }
}

const k = (x, d) => M.k(x, d);
const pct = (x, d) => fmt(x, d) + '%';
// one line under every lab: the two identities, with the numbers of the state on screen
function check(sel, r) {
  put(sel, t(M.reconciles(r) ? 'u.check' : 'u.broken', { a: k(r.assets), l: k(r.liabs), e: k(r.equity), c0: k(r.cash0), o: k(r.cfo), i: k(r.cfi), f: k(r.cff), c1: k(r.cash) }));
}
// horizontal grid with round steps
function ygrid(c, f, suffix) {
  const span = f.y1 - f.y0, raw = span / 5, p = Math.pow(10, Math.floor(Math.log10(raw)));
  const st = [1, 2, 5, 10].map(m => m * p).find(s => s >= raw), d = Math.max(0, -Math.floor(Math.log10(st) + 1e-9));
  c.font = FONT; c.textAlign = 'right';
  for (let v = Math.ceil(f.y0 / st - 1e-9) * st; v <= f.y1 + 1e-9; v += st) {
    const y = f.Y(v), z = Math.abs(v) < st / 1000;
    c.strokeStyle = z ? C.dimfill : C.grid; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, y); c.lineTo(f.R, y); c.stroke();
    c.fillStyle = C.mute; c.fillText(fmt(z ? 0 : v, d) + (suffix || ''), f.L - 8, y);
  }
}
function xticks(c, f, vals, lab) { c.font = FONT; c.textAlign = 'center'; c.fillStyle = C.mute; vals.forEach(v => c.fillText(lab ? lab(v) : String(v), f.X(v), f.B + 14)); }
function line(c, f, pts, col, dash, dots) {
  c.strokeStyle = col; c.lineWidth = 2.5; if (dash) c.setLineDash([5, 4]);
  c.beginPath(); pts.forEach(([x, y], i) => { i ? c.lineTo(f.X(x), f.Y(y)) : c.moveTo(f.X(x), f.Y(y)); }); c.stroke(); c.setLineDash([]);
  if (dots) { c.fillStyle = col; pts.forEach(([x, y]) => { c.beginPath(); c.arc(f.X(x), f.Y(y), 3.5, 0, Math.PI * 2); c.fill(); }); }
}
function dot(c, f, x, y, col) { c.fillStyle = col; c.beginPath(); c.arc(f.X(x), f.Y(y), 6, 0, Math.PI * 2); c.fill(); c.strokeStyle = C.bg; c.lineWidth = 2; c.stroke(); }
// a vertical range that holds the values, with headroom for the legend
function range(vals, pad) { let lo = Math.min(0, ...vals), hi = Math.max(0, ...vals); if (hi - lo < pad) { hi += pad / 2; lo -= pad / 2; } const s = hi - lo; return [lo - s * 0.06, hi + s * 0.22]; }

/* ───────── ch1: ten transactions ───────── */
(() => {
  const cv = $('#c1Cv'); if (!cv) return;
  const read = () => ({ steps: num('c1Step'), credit: num('c1Credit'), supplier: num('c1Supplier') });
  const SUMS = ['assets', 'claims', 'ni', 'dcash'];
  const fill = (sel, keys, r, q) => putHTML(sel, keys.map(key => {
    const v = o => (key === 'claims' ? o.liabs + o.equity : o[key]), neg = ['cogs', 'opex', 'dep', 'int', 'tax'].includes(key) ? -1 : 1;
    const cls = [SUMS.includes(key) ? 'sumrow' : '', q && v(q) !== v(r) ? 'hit' : '', v(r) * neg < 0 ? 'neg' : ''].join(' ').trim();
    return `<div class="${cls}"><dt>${t('st.' + key)}</dt><dd>${k(v(r) * neg)}</dd></div>`;
  }).join(''));
  function sync() {
    const P = read(), R = M.shop(P), r = R.end, q = P.steps ? R.path[P.steps - 1] : null;
    put('#c1Stepo', P.steps + ' / 10'); put('#c1Credito', P.credit + '%'); put('#c1Suppliero', P.supplier + '%');
    $('#c1Prev').disabled = P.steps === 0; $('#c1Next').disabled = P.steps === 10;
    const p = R.p;
    putHTML('#c1Tx', t('ch1.tx.t' + P.steps, { now: k(p.sales - R.onCredit), later: k(R.onCredit), pay: k(p.beans - R.owed), owe: k(R.owed), got: k(R.collected), tax: k(R.tax) }));
    fill('#c1Bs', ['cash', 'ar', 'inv', 'ppe', 'assets', 'ap', 'debt', 'cap', 'reEnd', 'claims'], r, q);
    fill('#c1Is', ['rev', 'cogs', 'opex', 'dep', 'int', 'tax', 'ni'], r, q);
    fill('#c1Cf', ['cfo', 'cfi', 'cff', 'dcash'], r, q);
    const key = R.broke != null ? 'broke' : P.steps < 10 ? 'mid' : r.cfo < 0 ? 'gap' : 'fine';
    putHTML('#c1Say', t('ch1.say.' + key, { ni: k(r.ni), cash: k(r.cash), cfo: k(r.cfo), n: R.broke, low: k(Math.min(...R.path.map(x => x.cash))) }));
    check('#c1Chk', r);
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), full = M.shop(Object.assign(P, { steps: 10 })).path, at = num('c1Step');
    const f = headed(c, w, h, [26, 16, 40, 50], [[C.cyan, t('ch1.cv.cash')], [C.gold, t('ch1.cv.ni')], [C.green, t('ch1.cv.cfo')]], 0, 10, ...range(full.flatMap(r => [r.cash / 10, r.ni / 10, r.cfo / 10]), 10));
    ygrid(c, f); xticks(c, f, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]); axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
    line(c, f, full.map((r, i) => [i, r.cash / 10]).slice(0, at + 1), C.cyan, false, true);
    line(c, f, full.map((r, i) => [i, r.ni / 10]).slice(0, at + 1), C.gold, false, true);
    line(c, f, full.map((r, i) => [i, r.cfo / 10]).slice(0, at + 1), C.green, true);
    legend(c, f);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c1Step', 'c1Credit', 'c1Supplier'], go);
  $('#c1Prev').addEventListener('click', () => { setv('c1Step', Math.max(0, num('c1Step') - 1)); go(); });
  $('#c1Next').addEventListener('click', () => { setv('c1Step', Math.min(10, num('c1Step') + 1)); go(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch5: accrual choices ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return;
  const read = () => ({ rec: radio('c5rec'), life: num('c5Life'), year: num('c5Year') });
  function sync() {
    const P = read(), R = M.accrual(P), r = R.at;
    put('#c5Lifeo', u('yrs', P.life)); put('#c5Yearo', u('yr', P.year));
    put('#c5Ni', k(r.ni)); put('#c5Cash', k(r.dcash)); put('#c5Cl', k(r.cl)); put('#c5Ppe', k(r.ppe)); put('#c5Tot', k(R.total)); put('#c5TotC', k(R.totalCash));
    const key = r.ni === r.dcash ? 'same' : r.ni > r.dcash ? 'above' : 'below';
    putHTML('#c5Say', t('ch5.say.' + key, { y: P.year, ni: k(r.ni), cash: k(r.dcash), gap: k(Math.abs(r.ni - r.dcash)), total: k(R.total) }));
    check('#c5Chk', r);
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), R = M.accrual(P);
    const f = headed(c, w, h, [26, 16, 40, 50], [[C.gold, t('ch5.cv.ni')], [C.cyan, t('ch5.cv.cash')]], 0.4, 10.6, -108, 112);
    ygrid(c, f); xticks(c, f, R.rows.map((r, i) => i + 1)); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
    const bw = (f.R - f.L) / 10.2 * 0.56;
    R.rows.forEach((r, i) => { const y = f.Y(r.ni / 10), z = f.Y(0); c.fillStyle = C.gold; c.globalAlpha = i + 1 === P.year ? 1 : 0.5; c.fillRect(f.X(i + 1) - bw / 2, Math.min(y, z), bw, Math.abs(y - z)); });
    c.globalAlpha = 1;
    line(c, f, R.rows.map((r, i) => [i + 1, r.dcash / 10]), C.cyan, false, true);
    legend(c, f);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c5Life', 'c5Year'], go); onRadio('c5rec', go);
  langHooks.push(sync); sync();
})();

/* ───────── ch6: growth eats cash ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return;
  const read = () => ({ g: num('c6G'), dso: num('c6Dso'), dio: num('c6Dio'), dpo: num('c6Dpo') });
  const star = R => (R.gStar > 1 ? t('ch6.fast') : pct(R.gStar * 100, 1));
  function sync() {
    const P = read(), R = M.growth(P), a = R.rows[0];
    put('#c6Go', P.g + '%'); for (const x of ['Dso', 'Dio', 'Dpo']) put(`#c6${x}o`, u('days', num('c6' + x)));
    put('#c6Ccc', u('days', fmt(R.ccc))); put('#c6Star', star(R)); put('#c6Ni', k(a.ni)); put('#c6Cfo', k(a.cfo)); put('#c6Cfi', k(a.cfi)); put('#c6Low', k(R.low));
    const key = R.broke != null ? 'broke' : P.g / 100 > R.gStar ? 'strain' : 'self';
    putHTML('#c6Say', t('ch6.say.' + key, { g: P.g, star: star(R), n: R.broke, ni: k(R.broke ? R.rows[R.broke - 1].ni : a.ni), cash: k(R.broke ? R.rows[R.broke - 1].cash : R.rows[5].cash) }));
    check('#c6Chk', R.rows[5]);
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), R = M.growth(read());
    const f = headed(c, w, h, [26, 16, 40, 58], [[C.cyan, t('ch6.cv.cash')], [C.gold, t('ch6.cv.ni')], [C.green, t('ch6.cv.cfo')]], 0, 6, ...range([R.p.cash0 / 10].concat(R.rows.flatMap(r => [r.ni / 10, r.cash / 10, r.cfo / 10])), 10));
    ygrid(c, f); xticks(c, f, [0, 1, 2, 3, 4, 5, 6]); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
    line(c, f, [[0, R.p.cash0 / 10]].concat(R.rows.map((r, i) => [i + 1, r.cash / 10])), C.cyan, false, true);
    line(c, f, R.rows.map((r, i) => [i + 1, r.ni / 10]), C.gold, false, true);
    line(c, f, R.rows.map((r, i) => [i + 1, r.cfo / 10]), C.green, true);
    legend(c, f);
  } });
  const go = () => { sync(); S.dirty = true; };
  const set = (a, b, c) => () => { setv('c6Dso', a); setv('c6Dio', b); setv('c6Dpo', c); go(); };
  $('#c6Whole').addEventListener('click', set(90, 75, 30)); $('#c6Super').addEventListener('click', set(5, 20, 60));
  onIn(['c6G', 'c6Dso', 'c6Dio', 'c6Dpo'], go);
  langHooks.push(sync); sync();
})();

/* ───────── ch7: DuPont ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return;
  const read = () => ({ margin: num('c7Margin'), turn: num('c7Turn'), lev: num('c7Lev'), rate: num('c7Rate'), hit: num('c7Hit') });
  function sync() {
    const P = read(), R = M.dupont(P);
    put('#c7Margino', pct(P.margin, 1)); put('#c7Turno', fmt(P.turn, 1) + '×'); put('#c7Levo', fmt(P.lev, 1) + '×'); put('#c7Rateo', pct(P.rate, 1)); put('#c7Hito', u('pts', P.hit));
    put('#c7Net', pct(R.net * 100, 2)); put('#c7Tu', fmt(R.turn, 2) + '×'); put('#c7Mu', fmt(R.mult, 2) + '×'); put('#c7Roe', pct(R.roe * 100, 1)); put('#c7Roa', pct(R.roa * 100, 1)); put('#c7Debt', k(R.debt));
    const spread = R.roa * 100 - P.rate;
    const key = R.r.ni < 0 ? 'loss' : P.lev === 1 ? 'none' : Math.abs(spread) < 0.05 ? 'flat' : spread > 0 ? 'helps' : 'hurts';
    putHTML('#c7Say', t('ch7.say.' + key, { roe: pct(R.roe * 100, 1), one: pct(M.roeCurve(R.roa * 100, 1, P.rate, 0.25), 1), roa: pct(R.roa * 100, 1), rate: pct(P.rate, 1), lev: fmt(P.lev, 1), net: pct(R.net * 100, 2), turn: fmt(R.turn, 2), mult: fmt(R.mult, 2) }));
    check('#c7Chk', R.r);
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), good = P.margin * P.turn, bad = good - P.hit, xs = [1, 2, 3, 4, 5];
    const cur = r => xs.map(L => [L, M.roeCurve(r, L, P.rate, 0.25)]), curve = r => { const a = []; for (let L = 1; L <= 5.001; L += 0.05) a.push([L, M.roeCurve(r, L, P.rate, 0.25)]); return a; };
    const f = headed(c, w, h, [26, 16, 40, 54], [[C.green, t('ch7.cv.good')]].concat(P.hit ? [[C.red, t('ch7.cv.bad')]] : []), 1, 5, ...range(cur(good).concat(cur(bad)).map(p => p[1]), 5));
    ygrid(c, f, '%'); xticks(c, f, xs, v => v + '×'); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
    line(c, f, curve(good), C.green);
    if (P.hit) line(c, f, curve(bad), C.red);
    dot(c, f, P.lev, M.roeCurve(bad, P.lev, P.rate, 0.25), P.hit ? C.red : C.green);
    legend(c, f);
  } });
  const go = () => { sync(); S.dirty = true; };
  const set = key => () => { const p = M.DUP_SETS[key]; setv('c7Margin', p.margin); setv('c7Turn', p.turn); setv('c7Lev', p.lev); go(); };
  $('#c7Shop').addEventListener('click', set('shop')); $('#c7Brand').addEventListener('click', set('brand')); $('#c7Grid').addEventListener('click', set('grid'));
  onIn(['c7Margin', 'c7Turn', 'c7Lev', 'c7Rate', 'c7Hit'], go);
  langHooks.push(sync); sync();
})();

/* ───────── ch8: buybacks and stock pay ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return;
  const read = () => ({ spend: num('c8Spend') * 10, price: num('c8Price'), sbc: num('c8Sbc') * 10 });
  // small changes keep two decimals, so a price just off 25 never reads as 0.0%
  const sgn = x => { const d = Math.abs(x) < 0.1 ? 2 : 1; return (Number(x.toFixed(d)) > 0 ? '+' : '') + pct(x, d); };
  function sync() {
    const P = read(), R = M.buyback(P), n = R.now;
    put('#c8Spendo', k(P.spend, 0)); put('#c8Priceo', fmt(P.price)); put('#c8Sbco', k(P.sbc, 0));
    put('#c8Ni', k(n.r.ni)); put('#c8Cfo', k(n.r.cfo)); put('#c8Cash', k(n.r.cash)); put('#c8Sh', fmt(n.shares, 2)); put('#c8Eps', fmt(n.eps, 3)); put('#c8Val', fmt(n.value, 2));
    // a buyback alone is judged by its price against the assumed value; any stock pay gets its own sentence
    const key = P.sbc ? 'down' : !P.spend ? 'none' : P.price > R.fair ? 'split' : P.price < R.fair ? 'both' : 'neutral';
    putHTML('#c8Say', t('ch8.say.' + key, { eps: sgn(R.epsPct), val: sgn(R.valPct), sh: fmt(n.shares, 2), out: k(P.spend) }));
    check('#c8Chk', n.r);
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), R = M.buyback(P), E = [], V = [];
    for (let p = 10; p <= 60; p++) { const x = M.buyback(Object.assign({}, P, { price: p })); E.push([p, x.epsPct]); V.push([p, x.valPct]); }
    const f = headed(c, w, h, [26, 16, 40, 54], [[C.gold, t('ch8.cv.eps')], [C.green, t('ch8.cv.val')]], 10, 60, ...range(E.concat(V).map(p => p[1]), 4));
    ygrid(c, f, '%'); xticks(c, f, [10, 20, 25, 30, 40, 50, 60]); axes(c, f, t('ch8.cv.x'), t('ch8.cv.y'));
    c.strokeStyle = C.dimfill; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(f.X(R.fair), f.Y(f.y1) + 44); c.lineTo(f.X(R.fair), f.B); c.stroke(); c.setLineDash([]);
    line(c, f, E, C.gold); line(c, f, V, C.green);
    dot(c, f, P.price, R.epsPct, C.gold); dot(c, f, P.price, R.valPct, C.green);
    legend(c, f);
  } });
  onIn(['c8Spend', 'c8Price', 'c8Sbc'], () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
