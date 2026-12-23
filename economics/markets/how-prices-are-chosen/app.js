/* How prices are chosen: i18n runtime, wiring and drawing. Visible text comes from copy.*.js (generated from
   content.<lang>.md). Runtime head follows health/body/why-we-age. */
(() => {
'use strict';
const M = window.PriceModels;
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
const money = (x, d) => (x < 0 ? '\u2212' : '') + u('money', fmt(Math.abs(x), d || 0)), pct = (x, d) => u('pct', fmt(x * 100, d));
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

/* ch3: three versions, three groups */
(() => {
  function sync() {
    const taste = checked('c3taste'), worse = num('c3W'), fee = num('c3F'), r = M.menu({ taste, worse, prices: [num('c3P0'), num('c3P1'), num('c3P2')] }), m = M.menuCount(taste, worse, fee);
    r.p.prices.forEach((p, i) => put(`c3P${i}o`, money(p))); put('c3Wo', money(worse)); put('c3Fo', money(fee)); $('#c3W').disabled = taste === 'scaled';
    html('c3Rows', r.who.map((k, g) => `<div><i class="${k < 0 ? '' : 'k' + k}"></i><span>${k < 0 ? t('ch3.rowno', { g: t('ch3.g.' + g) }) : t('ch3.row', { g: t('ch3.g.' + g), v: t('ch3.v.' + k), p: money(r.p.prices[k]), s: money(r.keep[g]) })}</span></div>`).join(''));
    put('c3Inc', money(r.income)); m.net.forEach((x, i) => put('c3B' + (i + 1), money(x)));
    const none = r.who.some(k => k < 0), best = r.sold === 3 && r.income === m.best[3].income;
    html('c3Say', (best ? t('ch3.say.best') + gap() : none ? t('ch3.say.none') + gap() : r.sold < 3 ? t('ch3.say.slip') + gap() : '') + t('ch3.say.more', { a: money(r.income), n: m.n, b: money(m.net[m.n - 1]) }));
  }
  on(['c3P0', 'c3P1', 'c3P2', 'c3W', 'c3F'], 'input', sync); $$('input[name="c3taste"]').forEach(e => e.addEventListener('change', sync)); langHooks.push(sync);
})();

/* ch5: two goods */
(() => {
  let r = M.bundle();
  function sync() {
    const q = num('c5R'), v = checked('c5view'); r = M.bundle({ r: q, c: num('c5C') });
    const d = t(q < -0.01 ? 'ch5.r.neg' : q > 0.01 ? 'ch5.r.pos' : 'ch5.r.zero'), a = Math.abs(q);
    put('c5Ro', a < 0.01 || a > 0.99 ? d : t('ch5.r.some', { d, v: pct(a) })); put('c5Co', money(r.p.c, r.p.c % 1 ? 1 : 0));
    put('c5Sep', money(r.sep.profit * 100)); put('c5Bun', money(r.bun.profit * 100)); put('c5Mix', money(r.mix.profit * 100)); const x = r[v]; put('c5Pr', t('ch5.price.' + v, { p: money(x.p || 0), P: money(x.P || 0) }));
    const g = (r.bun.profit - r.sep.profit) * 100; html('c5Say', t(g > 0.5 ? 'ch5.say.bun' : g < -0.5 ? 'ch5.say.sep' : 'ch5.say.same', { d: money(Math.abs(g)) }));
  }
  const S = reg($('#c5Cv'), () => {
    const { c, w, h } = fit($('#c5Cv')), x = r[checked('c5view')], f = frame(w, h, [30, 18, 44, 36], 0.4, 10.6, 0.4, 10.6), n = range(1, 10, 1), cell = Math.min(f.R - f.L, f.B - f.T) / 10.2;
    grid(c, f, n, [2, 4, 6, 8, 10], t('ch5.cv.x'), t('ch5.cv.y'));
    for (const a of n) for (const b of n) { const q = M.weight(a, b, r.p.r, 10); if (q < 1e-9) continue; const k = M.buy2(a, b, x.p, x.P); dot(c, f.X(a), f.Y(b), Math.max(2, 0.46 * cell * Math.min(1, Math.sqrt(q / 0.02))), k === 3 ? C.gold : k ? C.cyan : '#4a5468'); }
  });
  const go = () => { sync(); S.dirty = true; }; on(['c5R', 'c5C'], 'input', go); $$('input[name="c5view"]').forEach(e => e.addEventListener('change', go)); langHooks.push(sync);
})();

/* ch7: seats and a deadline */
(() => {
  let seed = 1, S = null, mp = null, r = null;
  function model() { S = M.seats({ n: num('c7N'), N: num('c7L'), g: num('c7G') }); mp = M.meanPrice(S).slice(0, -1); }
  function sync() {
    if (!S) model(); r = M.run(S, seed);
    put('c7No', u('seats', S.p.n)); put('c7Lo', u('people', S.p.N)); put('c7Go', t('ch7.g.v', { v: pct(S.p.g) }));
    put('c7Dyn', money(S.dyn)); put('c7Fix', money(S.fixed)); put('c7Gain', pct(S.dyn / S.fixed - 1, 1)); put('c7Price', money(S.fixedPrice));
    const d = Math.round(r.income) - Math.round(r.incomeFixed); html('c7Say', t('ch7.say.run', { k: r.lookers, a: money(r.income), b: money(r.incomeFixed) }) + gap() + t(d > 0 ? 'ch7.say.win' : d < 0 ? 'ch7.say.lose' : 'ch7.say.tie'));
  }
  const D = reg($('#c7Cv'), () => {
    const { c, w, h } = fit($('#c7Cv')), all = r.path.map(p => p[1] || 0).concat(r.sales.map(p => p[1]), mp.map(p => p[1]), S.fixedPrice), top = Math.ceil(Math.max(...all) * 1.05 / 100) * 100, f = frame(w, h, [30, 18, 44, 44], 0, 1, 0, top);
    grid(c, f, [], range(0, top, top > 800 ? 200 : 100), '', t('ch7.cv.y'), y => fmt(y));
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch7.cv.x0'), f.L, f.B + 16); c.textAlign = 'right'; c.fillText(t('ch7.cv.x'), f.R, f.B + 16);
    c.setLineDash([5, 4]); c.strokeStyle = C.cyan; c.lineWidth = 1.6; c.beginPath(); c.moveTo(f.L, f.Y(S.fixedPrice)); c.lineTo(f.R, f.Y(S.fixedPrice)); c.stroke(); c.setLineDash([]);
    c.strokeStyle = C.violet; c.lineWidth = 1.6; c.beginPath(); mp.forEach((p, i) => (i ? c.lineTo(f.X(p[0]), f.Y(p[1])) : c.moveTo(f.X(p[0]), f.Y(p[1])))); c.stroke();
    c.strokeStyle = C.gold; c.lineWidth = 2.4; c.beginPath(); let pen = false; for (const [x, y] of r.path) { if (y == null) break; pen ? c.lineTo(f.X(x), f.Y(y)) : c.moveTo(f.X(x), f.Y(y)); pen = true; } c.stroke();
    for (const [x, y] of r.sales) dot(c, f.X(x), f.Y(y), 4.5, C.gold);
  });
  on(['c7N', 'c7L', 'c7G'], 'input', () => { model(); sync(); D.dirty = true; }); on(['c7New'], 'click', () => { seed++; sync(); D.dirty = true; }); langHooks.push(sync);
})();

/* ch8: the first digit */
(() => {
  let r = M.digit();
  function sync() {
    r = M.digit({ t: num('c8T'), e: num('c8E'), c: num('c8C') });
    put('c8To', fmt(r.p.t, 2)); put('c8Eo', fmt(r.p.e, 1)); put('c8Co', money(r.p.c, 2)); put('c8Best', money(r.best, 2)); put('c8Plain', money(r.plain, 2)); put('c8Gain', pct(Math.max(0, r.gain), 1)); put('c8Cent', u('cents', fmt(r.cent, 1)));
    html('c8Say', t(Math.round(r.best * 100) % 100 === 99 && r.p.t > 0 ? 'ch8.say.nine' : 'ch8.say.plain', { p: money(r.best, 2) }));
  }
  const S = reg($('#c8Cv'), () => {
    const { c, w, h } = fit($('#c8Cv')), x0 = Math.floor(r.p.c), x1 = Math.ceil(Math.max(r.best, r.plain) + 2), f = frame(w, h, [30, 18, 44, 36], x0, x1, 0, 108), y = p => Math.max(0, M.digitProfit(p, r.p) / r.profit * 100);
    grid(c, f, range(x0, x1, x1 - x0 > 9 ? 2 : 1), [0, 25, 50, 75, 100], t('ch8.cv.x'), t('ch8.cv.y'));
    c.strokeStyle = C.gold; c.lineWidth = 2.4; c.beginPath(); let pen = false; for (let k = Math.ceil(r.p.c * 100); k <= x1 * 100; k++) { const p = k / 100; pen ? c.lineTo(f.X(p), f.Y(y(p))) : c.moveTo(f.X(p), f.Y(y(p))); pen = true; } c.stroke();
    dot(c, f.X(r.plain), f.Y(y(r.plain)), 5, C.cyan); dot(c, f.X(r.best), f.Y(100), 6, C.gold);
  });
  on(['c8T', 'c8E', 'c8C'], 'input', () => { sync(); S.dirty = true; }); langHooks.push(sync);
})();

/* ch11: two prices */
(() => {
  let r = M.test(), curve = [];
  function sync() {
    const q = { p1: num('c11P1'), p2: num('c11P2'), a1: num('c11A1') / 100, a2: num('c11A2') / 100, n: num('c11N') }; r = M.test(q); curve = r.same ? [] : range(50, 5000, 165).map(n => [n, M.right(q, n).win]);
    put('c11P1o', money(q.p1)); put('c11P2o', money(q.p2)); put('c11A1o', pct(q.a1, 1)); put('c11A2o', pct(q.a2, 1)); put('c11No', u('visits', fmt(q.n)));
    const w = r.now.win, W = pct(w); put('c11E1', money(r.e1 * 100, 1)); put('c11E2', money(r.e2 * 100, 1)); put('c11Win', r.same ? '\u2013' : W); put('c11Need', r.same ? t('ch11.need.inf') : u('visits', fmt(Math.ceil(r.need))));
    html('c11Say', (r.same ? t('ch11.say.same') : t(w < 0.6 ? 'ch11.say.weak' : w < 0.9 ? 'ch11.say.mid' : 'ch11.say.good', { w: W, l: pct(1 - w) })) + gap() + t('ch11.say.level', { b: pct(r.level, 2) }));
  }
  const S = reg($('#c11Cv'), () => {
    const { c, w, h } = fit($('#c11Cv')), f = frame(w, h, [30, 22, 44, 44], 0, 5000, 0, 100);
    grid(c, f, [0, 1000, 2000, 3000, 4000, 5000], [0, 25, 50, 75, 100], t('ch11.cv.x'), t('ch11.cv.y'), y => y + '%');
    c.setLineDash([4, 4]); c.strokeStyle = C.mute; c.beginPath(); c.moveTo(f.L, f.Y(50)); c.lineTo(f.R, f.Y(50)); c.stroke(); c.setLineDash([]);
    if (!curve.length) return; c.strokeStyle = C.gold; c.lineWidth = 2.4; c.beginPath(); curve.forEach(([n, v], i) => (i ? c.lineTo(f.X(n), f.Y(v * 100)) : c.moveTo(f.X(n), f.Y(v * 100)))); c.stroke();
    dot(c, f.X(r.p.n), f.Y(r.now.win * 100), 6, C.cyan);
  });
  on(['c11P1', 'c11P2', 'c11A1', 'c11A2', 'c11N'], 'input', () => { sync(); S.dirty = true; }); langHooks.push(sync);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
