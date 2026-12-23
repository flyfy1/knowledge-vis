/* Will anyone want it: i18n runtime, wiring and drawing. Visible text comes from copy.*.js (generated from
   content.<lang>.md). Runtime head follows health/body/why-we-age. */
(() => {
'use strict';
const M = window.WantModels;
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
const usd = (x, d) => (x < 0 ? '\u2212' : '') + u('usd', fmt(Math.abs(x), d || 0)), pct = (x, d) => u('pct', fmt(x * 100, d));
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

const small = x => (x > 0 && x < 0.001 ? '< ' + pct(0.001, 1) : pct(x, x < 0.1 && x > 0 ? 1 : 0)), half = x => usd(x, x % 1 ? 2 : 0);
const curve = (c, f, pts, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w || 2.6; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(f.X(x), f.Y(y)) : c.moveTo(f.X(x), f.Y(y)))); c.stroke(); c.setLineDash([]); };
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };

/* ch1: said and paid */
(() => {
  const PRE = { c1B1: [1.21, 0], c1B2: [1.35, 0], c1B3: [1.35, 1.15] };
  let r = M.gap();
  function sync() {
    r = M.gap({ m: num('c1M'), s: num('c1S'), price: num('c1P') });
    const s = r.p.s, k = r.p.m <= 1.0001 && s === 0 ? 'fine' : r.real <= 0.5 ? 'none' : r.lost > 0.15 ? 'bad' : 'mild';
    for (const id of Object.keys(PRE)) document.getElementById(id).setAttribute('aria-pressed', String(Math.abs(PRE[id][0] - r.p.m) < 1e-6 && Math.abs(PRE[id][1] - s) < 1e-6));
    put('c1Mo', u('x', fmt(r.p.m, 2))); put('c1So', t('ch1.s.' + (s === 0 ? 'none' : s < 0.7 ? 'some' : 'wide'))); put('c1Po', usd(r.p.price));
    put('c1Said', pct(r.saidBuy)); put('c1Paid', pct(r.paidBuy)); put('c1Mean', u('x', fmt(r.p.m * Math.exp(s * s / 2), 2))); put('c1At', half(r.at)); put('c1Hoped', usd(r.hoped)); put('c1Real', usd(r.real));
    html('c1Say', t('ch1.say.' + k, { at: half(r.at), best: half(r.trueAt), lost: pct(r.lost), over: pct(r.over - 1) }));
  }
  const S = reg($('#c1Cv'), () => {
    const { c, w, h } = fit($('#c1Cv')), X = Math.max(150, Math.ceil((r.at + 20) / 50) * 50), f = frame(w, h, [30, 18, 44, 40], 0, X, 0, 100), xs = [], A = [], B = [];
    for (let x = 0; x <= X; x += X > 200 ? 100 : 50) xs.push(x); for (let i = 0; i <= 200; i++) { const x = X * i / 200; A.push([x, 100 * r.S(x)]); B.push([x, 100 * M.paid(x)]); }
    grid(c, f, xs, [0, 25, 50, 75, 100], t('ch1.cv.x'), t('ch1.cv.y'));
    for (const [x, col] of [[r.trueAt, C.cyan], [r.at, C.gold]]) curve(c, f, [[x, 0], [x, 100]], col, 1.2, [4, 4]);
    curve(c, f, B, C.cyan); curve(c, f, A, C.gold);
    dot(c, f.X(r.p.price), f.Y(100 * r.saidBuy), 5.5, C.gold); dot(c, f.X(r.p.price), f.Y(100 * r.paidBuy), 5.5, C.cyan);
    c.textAlign = 'right'; c.fillStyle = C.gold; c.fillText(t('ch1.cv.said'), f.R, f.T + 8); c.fillStyle = C.cyan; c.fillText(t('ch1.cv.paid'), f.R, f.T + 26);
  });
  const go = () => { sync(); S.dirty = true; };
  on(['c1M', 'c1S', 'c1P'], 'input', go); langHooks.push(sync);
  for (const id of Object.keys(PRE)) on([id], 'click', () => { document.getElementById('c1M').value = PRE[id][0]; document.getElementById('c1S').value = PRE[id][1]; go(); });
})();

/* ch3: a few buyers among a few people */
(() => {
  let r = M.few();
  function sync() {
    const K = document.getElementById('c3K'), n = num('c3N'); K.max = Math.min(30, n); r = M.few({ n, k: num('c3K'), r: num('c3R') / 100 });
    put('c3No', u('people', r.p.n)); put('c3Ko', u('people', r.p.k)); put('c3Ro', pct(r.p.r, 1)); put('c3Rate', pct(r.rate, 1)); put('c3Range', pct(r.lo, 1) + ' \u2013 ' + pct(r.hi, 1)); put('c3Few', small(r.soFew));
    html('c3Say', t('ch3.say.' + (r.p.k === 0 ? 'zero' : r.soFew < 0.05 ? 'rare' : 'common'), { rate: pct(r.rate, 1), lo: pct(r.lo, 1), hi: pct(r.hi, 1), r: pct(r.p.r, 1), few: small(r.soFew), top: pct(r.top || 0, 1), rule: pct(3 / r.p.n, 1) }));
  }
  const S = reg($('#c3Cv'), () => {
    const { c, w, h } = fit($('#c3Cv')), n = r.p.n, mu = n * r.p.r, X = Math.min(n, Math.max(6, Math.ceil(mu + 4 * Math.sqrt(mu + 1)), r.p.k + 2)), q = []; for (let k = 0; k <= X; k++) q.push(100 * M.pmf(k, n, r.p.r));
    const m = Math.max(...q), st = [5, 10, 20, 25].find(s => m / s <= 5) || 20, top = Math.ceil(m / st) * st, f = frame(w, h, [30, 18, 44, 40], -0.6, X + 0.6, 0, top), ys = [], xs = [], sx = [1, 2, 5, 10, 20, 50].find(s => X / s <= 8) || 50;
    for (let y = 0; y <= top; y += st) ys.push(y); for (let x = 0; x <= X; x += sx) xs.push(x);
    grid(c, f, xs, ys, t('ch3.cv.x'), t('ch3.cv.y')); const bw = Math.max(1, (f.R - f.L) / (X + 1.2) * 0.72);
    q.forEach((v, k) => { c.fillStyle = k <= r.p.k ? C.red : '#5b6a86'; c.fillRect(f.X(k) - bw / 2, f.Y(v), bw, f.B - f.Y(v)); });
  });
  on(['c3N', 'c3K', 'c3R'], 'input', () => { sync(); S.dirty = true; }); langHooks.push(sync);
})();

/* ch5: a test as a sieve */
(() => {
  function sync() {
    const r = M.sieve({ b: num('c5B') / 100, n: num('c5N'), k: num('c5K') }), v = { a: r.good, b: r.bad, c: r.p.b - r.good, d: 1 - r.p.b - r.bad }, none = r.pass < 0.0005;
    put('c5Bo', pct(r.p.b)); put('c5No', u('people', fmt(r.p.n))); put('c5Ko', u('people', r.p.k));
    html('c5Bars', Object.keys(v).map(k => `<div><span>${t('ch5.bar.' + k)}</span><i class="${k}" style="width:${(100 * v[k]).toFixed(1)}%"></i><b>${fmt(1000 * v[k])}</b></div>`).join(''));
    put('c5Pass', none ? '\u2013' : pct(r.ifPass)); put('c5Fail', small(r.ifFail)); put('c5Hit', small(r.hit)); put('c5Slip', small(r.slip));
    html('c5Say', t('ch5.say.' + (none ? 'none' : r.ifPass < 0.5 ? 'half' : 'more'), { p: pct(r.ifPass), f: small(r.ifFail) }));
  }
  on(['c5B', 'c5N', 'c5K'], 'input', sync); langHooks.push(sync);
})();

/* ch6: peeking */
(() => {
  let seed = 11, r, lines;
  const up = () => $('input[name="c6d"]:checked').value === '1';
  function sync() {
    const o = { b: up() ? 0.025 : 0.02, n: num('c6N'), looks: num('c6L') }; r = M.peek(o); lines = M.runs(o, 20, seed);
    put('c6No', u('people', fmt(o.n))); put('c6Lo', u('looks', o.looks)); put('c6Once', pct(r.once.any)); put('c6Many', pct(r.many.any)); put('c6Pic', lines.filter(x => x.stop >= 0).length + ' / 20');
    html('c6Say', t('ch6.say.' + (up() ? 'up' : o.looks === 1 ? 'one' : 'same'), { once: pct(r.once.any), many: pct(r.many.any), l: o.looks, need: fmt(Math.round((r.need || 0) / 100) * 100) }));
  }
  const S = reg($('#c6Cv'), () => {
    const { c, w, h } = fit($('#c6Cv')), Y = up() ? 6 : 4, f = frame(w, h, [30, 18, 44, 34], 0, 100, -4, Y), L = r.p.looks, ys = []; for (let y = -4; y <= Y; y += 2) ys.push(y);
    grid(c, f, [0, 25, 50, 75, 100], ys, t('ch6.cv.x'), t('ch6.cv.y'), y => fmt(y));
    for (const z of [-M.Z, M.Z]) curve(c, f, [[0, z], [100, z]], C.mute, 1.2, [4, 4]);
    c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L + 8, f.B - f.T); c.clip();
    const order = lines.slice().sort((p, q) => (p.stop >= 0) - (q.stop >= 0));
    for (const x of order) { const hit = x.stop >= 0, col = !hit ? '#4d5a74' : up() && x.z[x.stop] > 0 ? C.gold : C.red, end = hit ? x.stop : L - 1; curve(c, f, [[0, 0], ...x.z.slice(0, end + 1).map((z, i) => [100 * (i + 1) / L, z])], col, hit ? 1.8 : 1.1); if (hit) dot(c, f.X(100 * (end + 1) / L), f.Y(x.z[end]), 4, col); }
    c.restore(); c.textAlign = 'right'; c.fillStyle = C.mute; c.fillText(t('ch6.cv.line'), f.R, f.Y(-M.Z) + 13);
  });
  const go = () => { sync(); S.dirty = true; };
  on(['c6N', 'c6L'], 'input', go); $$('input[name="c6d"]').forEach(e => e.addEventListener('change', go)); on(['c6Go'], 'click', () => { seed++; go(); }); langHooks.push(sync);
})();

/* ch7: many ideas or one */
(() => {
  let r = M.split();
  const val = n => Number($('input[name="' + n + '"]:checked').value);
  function sync() {
    r = M.split({ v: val('c7v'), a: val('c7t'), k: M.KS[num('c7K')] });
    const each = u('people', fmt(r.each)), near = r.share > 0.95;
    put('c7Ko', u('ideas', r.p.k)); put('c7Each', each); put('c7Share', pct(r.share)); put('c7Best', u('ideas', r.top.k));
    html('c7Say', t('ch7.say.' + (near ? 'near' : r.p.k > r.top.k ? 'few' : 'many'), { each, k: r.top.k }));
  }
  const S = reg($('#c7Cv'), () => {
    const { c, w, h } = fit($('#c7Cv')), f = frame(w, h, [36, 18, 44, 40], 0, Math.log10(200), 0, 100), lx = Math.log10;
    grid(c, f, [], [0, 25, 50, 75, 100], t('ch7.cv.x'), t('ch7.cv.y')); c.textAlign = 'center'; c.fillStyle = C.mute; for (const k of [1, 3, 10, 30, 100]) c.fillText(String(k), f.X(lx(k)), f.B + 14);
    curve(c, f, [[lx(r.top.k), 0], [lx(r.top.k), 100]], C.green, 1.2, [4, 4]); c.fillStyle = C.green; c.textAlign = r.top.k > 60 ? 'right' : 'left'; c.fillText(t('ch7.cv.top'), f.X(lx(r.top.k)) + (r.top.k > 60 ? -7 : 7), f.B - 12);
    curve(c, f, r.curve.map(p => [lx(p.k), 100 * p.y / r.top.y]), C.gold); dot(c, f.X(lx(r.p.k)), f.Y(100 * r.share), 6, C.cyan);
  });
  const go = () => { sync(); S.dirty = true; };
  on(['c7K'], 'input', go); $$('input[name="c7v"],input[name="c7t"]').forEach(e => e.addEventListener('change', go)); langHooks.push(sync);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
