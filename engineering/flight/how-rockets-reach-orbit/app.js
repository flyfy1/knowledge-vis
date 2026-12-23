/* How rockets reach orbit: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.RocketModels;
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 26); }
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
const pct = (x, d) => fmt(x * 100, d) + '%';
const GREY = '#5b647a';

const kms = (v, d) => fmt(v / 1000, d == null ? 2 : d);
const press = (sel, key, val) => $$(sel).forEach(b => b.setAttribute('aria-pressed', String(b.dataset[key] === val)));

/* ───────── ch1, ch2: throwing mass ───────── */
(() => {
  const cv = $('#c1Cv'), read = () => ({ n: num('c1N'), R: num('c1R'), c: num('c1C') * 1000 });
  function sync() {
    const P = read(), T = M.throws(P);
    put('#c1No', u('fl', fmt(P.n, 0))); put('#c1Ro', fmt(P.R, 1)); put('#c1Co', u('kms', kms(P.c, 1)));
    put('#c1V', u('kms', kms(T.v))); put('#c1L', u('kms', kms(T.ideal))); put('#c1S', pct(T.v / T.ideal, 0)); put('#c1T', pct(1 - 1 / P.R, 0));
    putHTML('#c1Say', t('ch1.say.' + (T.v / T.ideal < 0.93 ? 'few' : T.v > P.c * 1.005 ? 'over' : 'many'), { n: fmt(P.n, 0), v: kms(T.v), l: kms(T.ideal), c: kms(P.c, 1) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), P = read(), T = M.throws(P), ym = T.ideal / 1000 * 1.3, f = frame(w, h, [28, 20, 42, 44], 1, 0, 0, ym);
      grid(c, f, [1, 0.8, 0.6, 0.4, 0.2, 0], ticks(ym, 5), x => pct(x, 0), y => fmt(y, ym < 3 ? 1 : 0)); axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
      const g = []; for (let i = 0; i <= 200; i++) { const m = 1 - (1 - 1 / P.R) * i / 200; g.push([m, -P.c / 1000 * Math.log(m)]); } curve(c, f, g, C.gold, 3);
      const s = []; T.steps.forEach((q, i) => { if (i) s.push([q[0], T.steps[i - 1][1] / 1000]); s.push([q[0], q[1] / 1000]); }); curve(c, f, s, C.cyan, 2);
      dot(c, f.X(T.m), f.Y(T.v / 1000), 5.5, C.cyan); legend(c, f, [[C.cyan, t('ch1.cv.step')], [C.gold, t('ch1.cv.lim')]]);
    }
  });
  onIn(['c1N', 'c1R', 'c1C'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch4: staging ───────── */
(() => {
  const a = $('#c4Cv'), b = $('#c4Bar'), COL = [C.red, C.gold, C.cyan, C.violet];
  const read = () => ({ n: Number(radio('c4n')), v: num('c4V') * 1000, c: num('c4C') * 1000, e: num('c4E') / 100 });
  function sync() {
    const P = read(), X = M.stages(P), lim = M.stageLimit(P.n, P.c, P.e), ok = X.pay > 0;
    put('#c4Vo', u('kms', kms(P.v, 1))); put('#c4Co', u('kms', kms(P.c, 1))); put('#c4Eo', pct(P.e, 0));
    put('#c4P', pct(X.pay, 1)); put('#c4Pr', ok ? pct(X.prop, 1) : '—'); put('#c4D', ok ? pct(X.dry, 1) : '—'); put('#c4K', ok ? u('kgkg', fmt(X.per, 0)) : '—'); put('#c4L', u('kms', kms(lim, 1)));
    putHTML('#c4Say', t('ch4.say.' + (ok ? 'ok' : 'zero'), { n: P.n, l: kms(lim, 1), p: fmt(X.pay * 100, 1), k: fmt(X.per, 0) }));
  }
  const S = reg([a, b], {
    draw() {
      const P = read();
      { const { c, w, h } = fit(a), f = frame(w, h, [28, 20, 42, 48], 3, 12, 0, 0.3); grid(c, f, [4, 6, 8, 10, 12], [0, 0.1, 0.2, 0.3], x => fmt(x, 0), y => pct(y, 0)); axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
        for (const n of [1, 2, 3, 4]) { const p = []; for (let v = 3; v <= 12; v += 0.05) p.push([v, M.stages({ n, v: v * 1000, c: P.c, e: P.e }).pay]); curve(c, f, p, COL[n - 1], n === P.n ? 3.4 : 1.6); }
        vline(c, f, P.v / 1000, C.mute); dot(c, f.X(P.v / 1000), f.Y(Math.min(0.3, M.stages(P).pay)), 6, COL[P.n - 1]);
        c.textAlign = 'right'; [1, 2, 3, 4].forEach((n, i) => { const s = t('ch4.cv.s', { n }), y = f.T + 14 + i * 20; c.fillStyle = C.mute; c.fillText(s, f.R - 6, y); const x = f.R - 14 - c.measureText(s).width; c.strokeStyle = COL[i]; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x - 14, y); c.lineTo(x, y); c.stroke(); }); }
      { const { c, w } = fit(b), X = M.stages(P), L = 12, W = w - 24, y = 20, H = 54; let x = L; const box = (s, col) => { c.fillStyle = col; c.fillRect(x, y, Math.max(0, s * W), H); x += s * W; };
        X.bars.forEach(q => { if (q.prop + q.dry <= 0) return; box(q.prop, C.gold); box(q.dry, C.red); c.fillStyle = C.bg; c.fillRect(x - 1, y, 1.5, H); }); box(X.pay, C.green);
        let lx = L; const ly = y + H + 26; c.textAlign = 'left'; for (const [col, k] of [[C.gold, 'prop'], [C.red, 'dry'], [C.green, 'pay']]) { const s = t('ch4.cv.' + k); c.fillStyle = col; c.fillRect(lx, ly - 5, 11, 11); c.fillStyle = C.mute; c.fillText(s, lx + 16, ly); lx += c.measureText(s).width + 34; } }
    }
  });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c4V', 'c4C', 'c4E'], go); onRadio('c4n', go); langHooks.push(sync); sync();
})();

/* ───────── ch5: ascent ───────── */
(() => {
  const a = $('#c5Cv'), b = $('#c5Bar');
  // Apollo 11, flight evaluation report: ground distance and height (km) at the engine cut-offs
  const FLOWN = [[46.4, 44.0], [93.6, 66.1], [1114.3, 180.2], [1617, 187.3], [2634, 191.1]];
  const PRE = { def: [14, 33.5, 0], up: [90, 90, 90], flat: [5, 15, 0], steep: [60, 60, 20] };
  const read = () => ({ tilt: num('c5T'), up: num('c5U'), end: num('c5E') });
  let key = '', A = null, D = null; const run = () => { const P = read(), k = JSON.stringify(P); if (k !== key) { key = k; A = M.ascent(P); } return A; };
  function sync() {
    const P = read(), X = run(), fell = X.out === 'fell', n = v => (fell ? '—' : u('ms', fmt(v, 0)));
    put('#c5To', u('deg', fmt(P.tilt, 0))); put('#c5Uo', u('deg', fmt(P.up, P.up % 1 ? 1 : 0))); put('#c5Eo', u('deg', fmt(P.end, 0)));
    put('#c5V', n(X.vi)); put('#c5Z', u('km', fmt(X.z / 1000, 0))); put('#c5G', n(X.L.grav)); put('#c5D', n(X.L.drag)); put('#c5S', n(X.L.steer)); put('#c5L', fell ? '—' : u('t', fmt(X.left / 1000, 1)));
    const m = Object.keys(PRE).find(k => PRE[k][0] === P.tilt && PRE[k][1] === P.up && PRE[k][2] === P.end); press('#lab5 .btn', 'pre', m);
    putHTML('#c5Say', t('ch5.say.' + X.out, { p: fmt(X.peri / 1000, 0), a: fmt(X.apo / 1000, 0), l: fmt(X.left / 1000, 1), v: kms(X.vi, 1), t: fmt(X.t, 0) }));
  }
  const S = reg([a, b], {
    draw() {
      const X = run(); D = D || M.ascent();
      { const { c, w, h } = fit(a), zm = Math.max(240, Math.max(...X.tr.map(p => p.z)) / 1000 * 1.2), f = frame(w, h, [28, 20, 42, 48], 0, 2900, 0, zm);
        grid(c, f, [0, 1000, 2000], ticks(zm, 5), x => fmt(x, 0), y => fmt(y, 0)); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
        curve(c, f, X.tr.map(p => [p.x / 1000, p.z / 1000]), C.gold, 3); for (const p of FLOWN) dot(c, f.X(p[0]), f.Y(p[1]), 5, C.red);
        const e = X.tr[X.tr.length - 1]; dot(c, Math.max(f.L, f.X(e.x / 1000)), f.Y(e.z / 1000), 6, X.out === 'orbit' ? C.green : C.mute);
        legend(c, f, [[C.gold, t('ch5.cv.mod')], [C.red, t('ch5.cv.act')]]); }
      { const { c, w } = fit(b), L = 12, W = w - 24, y = 44, H = 44, T = X.L.ideal; c.textAlign = 'left';
        if (X.out === 'fell') { c.fillStyle = C.mute; c.fillText(t('ch5.cv.none'), L, 20); return; }
        c.fillStyle = C.ink; c.fillText(t('ch5.cv.total', { v: fmt(T, 0) }), L, 20); let x = L, lx = L, ly = y + H + 22;
        for (const [k, v, col] of [['got', X.v, C.green], ['grav', X.L.grav, C.red], ['steer', X.L.steer, C.violet], ['press', X.L.press, GREY], ['air', X.L.drag, C.cyan]]) { const q = Math.max(1, v / T * W); c.fillStyle = col; c.fillRect(x, y, q, H); x += v / T * W;
          const s = t('ch5.cv.' + k) + ' ' + fmt(v, 0), sw = c.measureText(s).width + 32; if (lx + sw > w - 4 && lx > L) { lx = L; ly += 20; } c.fillRect(lx, ly - 5, 11, 11); c.fillStyle = C.mute; c.fillText(s, lx + 16, ly); lx += sw; } }
    }
  });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c5T', 'c5U', 'c5E'], go); $$('#lab5 .btn').forEach(q => q.addEventListener('click', () => { const p = PRE[q.dataset.pre]; setv('c5T', p[0]); setv('c5U', p[1]); setv('c5E', p[2]); go(); }));
  langHooks.push(sync); sync();
})();

/* ───────── ch6: nozzle ───────── */
(() => {
  const cv = $('#c6Cv'), REF = M.nozzle({ e: 16, h: 0 }).cf, read = () => ({ e: 2 * Math.pow(100, num('c6E') / 100), h: num('c6H') * 1000 });
  const best = []; for (let k = 0; k <= 60; k += 1) best.push([k, M.nozzle({ e: M.bestBell({ h: k * 1000 }), h: k * 1000 }).cf / REF * 100]);
  function sync() {
    const P = read(), N = M.nozzle(P), B = M.bestBell({ h: P.h }), r = N.pe / N.pa;
    put('#c6Eo', fmt(P.e, P.e < 10 ? 1 : 0)); put('#c6Ho', u('km', fmt(P.h / 1000, 0)));
    put('#c6Pe', u('kpa', fmt(N.pe / 1000, 1))); put('#c6Pa', u('kpa', fmt(N.pa / 1000, N.pa < 1000 ? 2 : 1))); put('#c6F', fmt(N.cf / REF * 100, 0)); put('#c6Fv', fmt(N.vac / REF * 100, 0)); put('#c6B', B > 200 ? t('ch6.big') : fmt(B, 0));
    putHTML('#c6Say', t('ch6.say.' + (r < 0.4 ? 'sep' : r < 0.85 ? 'over' : r <= 1.18 ? 'match' : 'under'), { r: fmt(r * 100, 0) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), P = read(), f = frame(w, h, [28, 20, 42, 44], 0, 60, 0, 160);
      grid(c, f, [0, 10, 20, 30, 40, 50, 60], [0, 40, 80, 120, 160], x => fmt(x, 0), y => fmt(y, 0)); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
      curve(c, f, best, C.green, 2, [6, 5]); const good = [], bad = []; for (let k = 0; k <= 60; k += 0.25) { const N = M.nozzle({ e: P.e, h: k * 1000 }), q = [k, N.cf / REF * 100]; (N.pe / N.pa < 0.4 ? bad : good).push(q); }
      if (bad.length) curve(c, f, bad.concat(good.slice(0, 1)), C.gold, 2, [2, 4]); curve(c, f, good, C.gold, 3);
      vline(c, f, P.h / 1000, C.mute); const y = M.nozzle(P).cf / REF * 100; if (y >= 0) dot(c, f.X(P.h / 1000), f.Y(y), 6, C.gold);
      c.textAlign = 'right'; c.fillStyle = C.green; c.fillText(t('ch6.cv.best'), f.R - 8, f.Y(30)); c.fillStyle = C.gold; c.fillText(t('ch6.cv.you'), f.R - 8, f.Y(14));
    }
  });
  onIn(['c6E', 'c6H'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch7: transfer ───────── */
(() => {
  const a = $('#c7Cv'), b = $('#c7Bn'), LO = 300, HI = 378029, PRE = { iss: 400, geo: 35786, moon: HI };
  let H = PRE.geo; const pos = k => Math.log(k / LO) / Math.log(HI / LO) * 1000;
  const T = () => M.transfer({ h2: H * 1000 });
  const where = () => { const X = T(), th = num('c7P') / 100 * Math.PI, s = (X.a + X.b) / 2, e = (X.b - X.a) / (X.a + X.b), r = s * (1 - e * e) / (1 + e * Math.cos(th)); return { X, th, r, s, e, v: M.vOn(r, X.a, X.b) }; };
  function sync() {
    const W = where(), X = W.X, hr = X.half / 3600;
    put('#c7Ho', u('km', fmt(H, 0))); put('#c7Po', pct(num('c7P') / 100, 0)); press('#lab7 .btn', 'pre', Object.keys(PRE).find(k => PRE[k] === H));
    put('#c7A', u('kms', kms(X.d1))); put('#c7B', u('kms', kms(X.d2))); put('#c7S', u('kms', kms(X.sum))); put('#c7T', hr < 1.5 ? u('min', fmt(hr * 60, 0)) : hr < 48 ? u('h', fmt(hr, 1)) : u('day', fmt(hr / 24, 1))); put('#c7V', u('kms', kms(W.v))); put('#c7F', pct(X.fuel, 0));
    putHTML('#c7Say', t('ch7.say.line', { a: kms(X.v1), b: kms(X.vp), c: kms(X.va), d: kms(X.v2) }));
  }
  const S = reg([a, b], {
    draw() {
      const W = where(), X = W.X;
      { const { c, w, h } = fit(a), k = Math.min(w, h) / 2 * 0.92 / X.b, cx = w / 2, cy = h / 2, ring = (r, col, d) => { c.strokeStyle = col; c.lineWidth = 1.5; c.setLineDash(d || []); c.beginPath(); c.arc(cx, cy, r * k, 0, Math.PI * 2); c.stroke(); c.setLineDash([]); };
        dot(c, cx, cy, Math.max(1.5, M.RE * k), '#2f5f7c'); ring(X.a, C.cyan); ring(X.b, C.mute, [5, 5]);
        const at = th => { const r = W.s * (1 - W.e * W.e) / (1 + W.e * Math.cos(th)); return [cx + r * k * Math.cos(th), cy - r * k * Math.sin(th)]; };
        c.strokeStyle = C.gold; c.lineWidth = 2.5; c.beginPath(); for (let i = 0; i <= 160; i++) { const q = at(Math.PI * i / 160); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); } c.stroke();
        const q = at(W.th); dot(c, q[0], q[1], 6, C.red); }
      { const { c, w, h } = fit(b), f = frame(w, h, [28, 20, 42, 40], Math.log10(LO), Math.log10(HI), 0, 5.6); grid(c, f, [3, 4, 5], [0, 1, 2, 3, 4, 5], x => fmt(Math.pow(10, x), 0), y => fmt(y, 0)); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
        const p = [[], [], []]; for (let i = 0; i <= 120; i++) { const lg = f.x0 + (f.x1 - f.x0) * i / 120, Y = M.transfer({ h2: Math.pow(10, lg) * 1000 }); [Y.d1, Y.d2, Y.sum].forEach((v, j) => p[j].push([lg, v / 1000])); }
        curve(c, f, p[0], C.gold, 2); curve(c, f, p[1], C.cyan, 2); curve(c, f, p[2], C.green, 3); const x = Math.log10(H); vline(c, f, x, C.mute); [[X.d1, C.gold], [X.d2, C.cyan], [X.sum, C.green]].forEach(([v, col]) => dot(c, f.X(x), f.Y(v / 1000), 5, col));
        legend(c, f, [[C.gold, t('ch7.cv.b1')], [C.cyan, t('ch7.cv.b2')], [C.green, t('ch7.cv.sum')]]); }
    }
  });
  const go = () => { sync(); S.dirty = true; };
  $('#c7H').addEventListener('input', () => { const k = LO * Math.pow(HI / LO, num('c7H') / 1000); H = k >= HI - 1 ? HI : k < 1000 ? Math.round(k / 10) * 10 : Math.round(k / 100) * 100; go(); }); onIn(['c7P'], go);
  $$('#lab7 .btn').forEach(q => q.addEventListener('click', () => { H = PRE[q.dataset.pre]; setv('c7H', pos(H)); go(); })); setv('c7H', pos(H));
  langHooks.push(sync); sync();
})();

/* ───────── ch9: reuse ───────── */
(() => {
  const cv = $('#c9Cv'), read = () => ({ share: num('c9S') / 100, loss: num('c9L') / 100, fix: num('c9F') / 100, n: num('c9N') });
  function sync() {
    const P = read(), R = M.reuse(P);
    put('#c9So', pct(P.share, 0)); put('#c9Lo', pct(P.loss, 0)); put('#c9Fo', pct(P.fix, 0)); put('#c9No', u('fl', fmt(P.n, 0)));
    put('#c9A', fmt(R.per, 0)); put('#c9K', fmt(R.now, 0)); put('#c9E', R.even == null ? t('ch9.never') : fmt(R.even, 0)); put('#c9Fl', fmt(R.floor, 0));
    putHTML('#c9Say', t('ch9.say.' + (R.even == null ? 'never' : R.now < 100 ? 'good' : 'bad'), { n: fmt(P.n, 0), k: fmt(R.now, 0), f: fmt(R.floor, 0), e: R.even == null ? '' : fmt(R.even, 0) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), P = read(), R = M.reuse(P), ym = Math.max(160, R.kg(1) * 1.25), f = frame(w, h, [28, 20, 42, 44], 1, 50, 0, ym);
      grid(c, f, [1, 10, 20, 30, 40, 50], ticks(ym, 5), x => fmt(x, 0), y => fmt(y, 0)); axes(c, f, t('ch9.cv.x'), t('ch9.cv.y'));
      curve(c, f, [[1, 100], [50, 100]], C.red, 2); curve(c, f, [[1, R.floor], [50, R.floor]], C.green, 2, [6, 5]);
      const p = []; for (let n = 1; n <= 50; n++) p.push([n, R.kg(n)]); curve(c, f, p, C.gold, 3); dot(c, f.X(P.n), f.Y(R.now), 6, C.gold);
      legend(c, f, [[C.gold, t('ch9.cv.you')], [C.red, t('ch9.cv.old')], [C.green, t('ch9.cv.floor')]]);
    }
  });
  onIn(['c9S', 'c9L', 'c9F', 'c9N'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
