/* How online ads pay a page: i18n runtime, wiring and drawing. Visible text comes from copy.*.js (generated from
   content.<lang>.md). Runtime head follows health/body/why-we-age. */
(() => {
'use strict';
const M = window.AdModels;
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
const usd = (x, d) => (x < 0 ? '\u2212' : '') + u('usd', fmt(Math.abs(x), d == null ? (Math.abs(x) < 100 ? 2 : 0) : d)), pct = (x, d) => u('pct', fmt(x * 100, d));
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

/* ch3: per click against per showing */
(() => {
  function sync() {
    const r = M.perClick({ cpc: num('c3Cpc'), ctr: num('c3Ctr') / 100, cpm: num('c3Cpm'), views: num('c3V') }), max = Math.max(r.e, r.p.cpm);
    put('c3Cpco', usd(r.p.cpc)); put('c3Ctro', pct(r.p.ctr, 2)); put('c3Cpmo', usd(r.p.cpm)); put('c3Vo', fmt(r.p.views));
    html('c3Bars', [['a', r.e, r.winner === 'click'], ['b', r.p.cpm, r.winner === 'show']].map(([k, v, w]) => `<div><span>${t('ch3.bar.' + k)}</span><i style="width:${(v / max * 100).toFixed(1)}%"${w ? ' class="top"' : ''}></i><b>${usd(v)}</b></div>`).join(''));
    put('c3Even', pct(r.even, 2)); put('c3Clicks', fmt(r.clicks, 1)); put('c3None', r.none < 0.001 ? '< ' + pct(0.001, 1) : pct(r.none, 1));
    html('c3Say', t('ch3.say.' + r.winner, { a: usd(r.e), b: usd(r.p.cpm), v: fmt(r.p.views), z: r.none < 0.001 ? '< ' + pct(0.001, 1) : pct(r.none, 1) }));
  }
  on(['c3Cpc', 'c3Ctr', 'c3Cpm', 'c3V'], 'input', sync); langHooks.push(sync);
})();

/* ch4: the switch */
(() => {
  let r = M.market();
  function sync() {
    r = M.market({ n: num('c4N'), speed: num('c4S') / 100 });
    put('c4No', u('people', r.p.n)); put('c4So', pct(r.p.speed));
    put('c4Before', usd(r.before)); put('c4Jump', usd(r.jump)); put('c4After', usd(r.after)); put('c4Frac', pct(r.frac));
    const d = r.after / r.before - 1;
    html('c4Say', t(d > 0.03 ? 'ch4.say.slow' : 'ch4.say.done', { j: pct(r.jump / r.before - 1), d: pct(d), f: pct(r.frac), t: pct(r.shade) }));
  }
  const S = reg($('#c4Cv'), () => {
    const { c, w, h } = fit($('#c4Cv')), f = frame(w, h, [30, 18, 44, 36], 1, M.DAYS, 0, 10), sx = f.X(M.SWITCH + 0.5);
    grid(c, f, [1, 10, 20, 30, 40], [0, 2, 4, 6, 8, 10], t('ch4.cv.x'), t('ch4.cv.y'));
    c.setLineDash([4, 4]); c.strokeStyle = C.mute; c.beginPath(); c.moveTo(sx, f.T); c.lineTo(sx, f.B); c.stroke();
    c.strokeStyle = C.green; c.beginPath(); c.moveTo(f.L, f.Y(r.theory)); c.lineTo(f.R, f.Y(r.theory)); c.stroke(); c.setLineDash([]);
    c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch4.cv.switch'), sx + 6, f.B - 12);
    c.textAlign = 'right'; c.fillStyle = C.green; c.fillText(t('ch4.cv.theory'), f.R, f.Y(r.theory) + 14);
    c.strokeStyle = C.gold; c.lineWidth = 2.6; c.beginPath(); r.days.forEach((d, i) => (i ? c.lineTo(f.X(d.day), f.Y(d.price)) : c.moveTo(f.X(d.day), f.Y(d.price)))); c.stroke();
  });
  on(['c4N', 'c4S'], 'input', () => { sync(); S.dirty = true; }); langHooks.push(sync);
})();

/* ch5: two places, two rivals */
(() => {
  const read = () => M.position({ bid: num('c5Bid'), value: num('c5Val'), c2: num('c5C2'), rule: $('input[name="c5rule"]:checked').value });
  function sync() {
    const r = read();
    put('c5Bido', usd(r.p.bid)); put('c5Valo', usd(r.p.value)); put('c5C2o', u('clicks', fmt(r.p.c2)));
    put('c5Pos', t('ch5.pos.' + (r.now.pos + 1))); put('c5Ppc', usd(r.now.ppc)); put('c5Profit', usd(r.now.profit, 0)); put('c5Truth', usd(r.truth.profit, 0));
    html('c5Say', t(r.best.profit > r.truth.profit + 1e-6 ? 'ch5.say.shade' : r.truth.pos < 0 ? 'ch5.say.none' : 'ch5.say.truth', { t: usd(r.truth.profit, 0), b: usd(r.best.profit, 0) }));
  }
  const S = reg($('#c5Cv'), () => {
    const { c, w, h } = fit($('#c5Cv')), r = read(), P = r.curve.map(x => x.profit), hi = Math.max(500, Math.ceil(Math.max(...P, r.now.profit) / 500) * 500), lo = Math.min(0, Math.floor(Math.min(...P) / 500) * 500);
    const f = frame(w, h, [30, 18, 44, 52], 0, 12, lo, hi), ys = []; for (let y = lo; y <= hi; y += hi - lo > 1500 ? 500 : 250) ys.push(y);
    grid(c, f, [0, 2, 4, 6, 8, 10, 12], ys, t('ch5.cv.x'), t('ch5.cv.y'), y => fmt(y));
    c.setLineDash([4, 4]); c.strokeStyle = C.green; c.beginPath(); c.moveTo(f.X(r.p.value), f.T); c.lineTo(f.X(r.p.value), f.B); c.stroke(); c.setLineDash([]);
    c.fillStyle = C.green; c.textAlign = r.p.value > 6 ? 'right' : 'left'; c.fillText(t('ch5.cv.truth'), f.X(r.p.value) + (r.p.value > 6 ? -6 : 6), f.B - 12);
    c.strokeStyle = C.gold; c.lineWidth = 2.6; const at = b => r.curve[Math.round(b * 4)].profit;
    [[0, 2, 1], [2, 4, 3], [4, 12, 5]].forEach(([a, b, m]) => { c.beginPath(); c.moveTo(f.X(a), f.Y(at(m))); c.lineTo(f.X(b), f.Y(at(m))); c.stroke(); });
    c.fillStyle = C.cyan; c.beginPath(); c.arc(f.X(r.p.bid), f.Y(r.now.profit), 6, 0, 7); c.fill();
  });
  const go = () => { sync(); S.dirty = true; };
  on(['c5Bid', 'c5Val', 'c5C2'], 'input', go); $$('input[name="c5rule"]').forEach(e => e.addEventListener('change', go)); langHooks.push(sync);
})();

/* ch6: the floor */
(() => {
  const read = () => M.floor({ n: num('c6N'), r: num('c6R'), H: num('c6H') });
  function sync() {
    const r = read(), g = Math.abs(r.gain) < 0.01 ? 0 : r.gain;
    put('c6No', u('people', r.p.n)); put('c6Ro', usd(r.p.r)); put('c6Ho', usd(r.p.H));
    put('c6Rev', usd(r.rev)); put('c6None', usd(r.none)); put('c6Sold', pct(r.sold, r.sold > 0.99 && r.sold < 1 ? 1 : 0)); put('c6Best', usd(r.bestR));
    html('c6Say', t(g > 0 ? 'ch6.say.good' : g < 0 ? 'ch6.say.bad' : 'ch6.say.flat', { g: g ? pct(Math.abs(g)) : pct(r.gain, 1), u: pct(1 - r.sold, 1 - r.sold < 0.01 ? 1 : 0) }));
  }
  const S = reg($('#c6Cv'), () => {
    const { c, w, h } = fit($('#c6Cv')), r = read(), top = Math.ceil(r.best * 1.12), f = frame(w, h, [30, 18, 44, 36], 0, 10, 0, top), step = top > 8 ? 2 : 1, ys = []; for (let y = 0; y <= top; y += step) ys.push(y);
    grid(c, f, [0, 2, 4, 6, 8, 10], ys, t('ch6.cv.x'), t('ch6.cv.y'));
    c.setLineDash([4, 4]); c.strokeStyle = C.mute; c.beginPath(); c.moveTo(f.L, f.Y(r.none)); c.lineTo(f.R, f.Y(r.none)); c.stroke(); c.setLineDash([]);
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch6.cv.none'), f.L + 6, f.Y(r.none) + 14);
    c.strokeStyle = C.gold; c.lineWidth = 2.6; c.beginPath(); for (let i = 0; i <= 200; i++) { const x = i / 20, y = r.at(x); i ? c.lineTo(f.X(x), f.Y(y)) : c.moveTo(f.X(x), f.Y(y)); } c.stroke();
    c.fillStyle = C.cyan; c.beginPath(); c.arc(f.X(r.p.r), f.Y(r.rev), 6, 0, 7); c.fill();
  });
  on(['c6N', 'c6R', 'c6H'], 'input', () => { sync(); S.dirty = true; }); langHooks.push(sync);
})();

/* ch8: tenths of page views */
(() => {
  const read = () => M.views({ views: num('c8V'), price: num('c8P'), sigma: num('c8S'), rho: num('c8R') });
  function sync() {
    const r = read(), rh = r.p.rho;
    put('c8Vo', fmt(r.p.views)); put('c8Po', usd(r.p.price)); put('c8So', fmt(r.p.sigma, 1)); put('c8Ro', t('ch8.rho.' + (rh < -0.01 ? 'neg' : rh > 0.01 ? 'pos' : 'zero')));
    put('c8Naive', usd(r.naive)); put('c8Exact', usd(r.exact)); put('c8Rpm', usd(r.rpm)); put('c8Med', usd(r.medianRpm));
    html('c8Say', t(Math.abs(r.off) > 0.01 ? 'ch8.say.off' : 'ch8.say.base', { t: pct(r.top), m: usd(r.medianRpm), r: usd(r.rpm), a: usd(r.naive), b: usd(r.exact), d: pct(Math.abs(r.off)) }));
  }
  const S = reg($('#c8Cv'), () => {
    const { c, w, h } = fit($('#c8Cv')), r = read(), top = Math.max(20, Math.ceil(r.top * 10) * 10), f = frame(w, h, [30, 18, 44, 44], 0.4, 10.6, 0, top), bw = (f.R - f.L) / 10.2 * 0.7, ys = []; for (let y = 0; y <= top; y += top > 50 ? 20 : 10) ys.push(y);
    grid(c, f, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], ys, t('ch8.cv.x'), t('ch8.cv.y'), y => y + '%');
    r.tenths.forEach((v, i) => { c.fillStyle = i === 9 ? C.gold : '#5b6a86'; const y = f.Y(v * 100); c.fillRect(f.X(i + 1) - bw / 2, y, bw, f.B - y); });
  });
  on(['c8V', 'c8P', 'c8S', 'c8R'], 'input', () => { sync(); S.dirty = true; }); langHooks.push(sync);
})();

/* ch11: a range */
(() => {
  const read = () => M.range({ views: num('c11V'), price: num('c11P'), kPrice: num('c11Kp'), kAds: num('c11Ka') }), money = x => usd(x, x < 10 ? 2 : 0);
  function sync() {
    const r = read();
    put('c11Vo', fmt(r.p.views)); put('c11Po', usd(r.p.price)); put('c11Kpo', u('x', fmt(r.p.kPrice, 1))); put('c11Kao', u('x', fmt(r.p.kAds, 1)));
    put('c11Lo', money(r.lo)); put('c11Hi', money(r.hi)); put('c11Rpm', usd(r.rpm[0]) + ' \u2013 ' + usd(r.rpm[2])); put('c11All', money(r.worst) + ' \u2013 ' + money(r.best));
    html('c11Say', t('ch11.say.line', { a: money(r.lo), b: money(r.hi), k: fmt(r.hi / r.lo, r.hi / r.lo < 10 ? 1 : 0), m: money(r.mid) }));
  }
  const S = reg($('#c11Cv'), () => {
    const { c, w, h } = fit($('#c11Cv')), r = read(), l10 = Math.log10, mid = l10(r.mid), sd = r.sd / Math.LN10, x0 = Math.floor(mid - 1.6), x1 = x0 + 4, f = frame(w, h, [30, 22, 44, 22], x0, x1, 0, 1.1), y = x => Math.min(1, 0.3 / sd) * Math.exp(-((x - mid) ** 2) / (2 * sd * sd));
    c.lineWidth = 1; const pw = []; for (let i = x0; i <= x1; i++) pw.push(i);
    c.strokeStyle = C.grid; c.fillStyle = C.mute; c.textAlign = 'center'; pw.forEach(i => { c.beginPath(); c.moveTo(f.X(i), f.T); c.lineTo(f.X(i), f.B); c.stroke(); c.fillText(fmt(Math.pow(10, i), Math.max(0, -i)), f.X(i), f.B + 14); });
    c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke(); c.textAlign = 'right'; c.fillText(t('ch11.cv.x'), f.R, f.B + 32); c.textAlign = 'left'; c.fillText(t('ch11.cv.y'), 6, 11);
    const a = l10(r.lo), b = l10(r.hi); c.fillStyle = 'rgba(233,185,73,.25)'; c.beginPath(); c.moveTo(f.X(a), f.B); for (let i = 0; i <= 80; i++) { const x = a + (b - a) * i / 80; c.lineTo(f.X(x), f.Y(y(x))); } c.lineTo(f.X(b), f.B); c.fill();
    c.strokeStyle = C.gold; c.lineWidth = 2.6; c.beginPath(); for (let i = 0; i <= 240; i++) { const x = x0 + (x1 - x0) * i / 240; i ? c.lineTo(f.X(x), f.Y(y(x))) : c.moveTo(f.X(x), f.Y(y(x))); } c.stroke();
    for (const [x, k] of [[a, C.cyan], [b, C.gold]]) { c.fillStyle = k; c.beginPath(); c.arc(f.X(x), f.B, 5, 0, 7); c.fill(); }
  });
  on(['c11V', 'c11P', 'c11Kp', 'c11Ka'], 'input', () => { sync(); S.dirty = true; }); langHooks.push(sync);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
