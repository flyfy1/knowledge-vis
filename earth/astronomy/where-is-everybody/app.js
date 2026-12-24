/* Where Is Everybody: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.FermiModels;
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 30); }
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
}
function legend(c, f, items) {
  let x = f.L + 8, y = f.T + 10;
  c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) {
    const w = c.measureText(label).width + 26;
    if (x + w > f.R && x > f.L + 8) { x = f.L + 8; y += 18; }
    c.clearRect(x - 3, y - 9, w - 4, 18);                                     // a curve passing behind the key must not strike through it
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
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const sig = x => (x >= 100 ? fmt(Number(x.toPrecision(3)), 0) : x >= 10 ? fmt(x, 0) : x >= 1 ? fmt(x, 1) : x >= 0.1 ? fmt(x, 2) : fmt(x, 3));

const hline = (c, f, y, col) => { c.strokeStyle = col; c.lineWidth = 1.3; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.setLineDash([]); };
const label = (c, s, x, y, col, al) => { c.fillStyle = col; c.font = FONT; c.textAlign = al || 'left'; c.fillText(s, x, y); };

const say = (id, key, v) => putHTML(id, t(key, v));
const lg = Math.log10, ten = id => Math.pow(10, num(id)), zh = () => effLang() === 'zh';
const sup = p => String(p).replace(/-/g, '⁻').replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
const two = x => { const p = Number(x.toPrecision(2)); return fmt(p, p >= 10 || Number.isInteger(p) ? 0 : p >= 1 ? 1 : 2); };
const years = y => { const [a, b, c, d] = zh() ? [1e4, 1e8, 'wan', 'yi'] : [1e6, 1e9, 'wan', 'yi']; return y < a * 0.995 ? u('yr', two(y)) : y < b * 0.995 ? u(c, two(y / a)) : u(d, two(y / b)); };
const big = n => { const [a, b] = zh() ? [1e4, 1e8] : [1e6, 1e9]; if (n >= b * 0.995) return u('b', two(n / b)); if (n >= a * 0.995) return u('m', two(n / a)); if (n >= 0.01) return two(n); return tiny(n); };
const tiny = x => { let e = Math.floor(lg(x) + 1e-9), m = Math.round(x / Math.pow(10, e)); if (m === 10) { m = 1; e++; } return (m === 1 ? '' : m + ' × ') + '10' + sup(e); };
const part = x => (x >= 0.0995 ? u('pct', fmt(x * 100, 0)) : x >= 0.00995 ? u('pct', fmt(x * 100, 1)) : x > 1.01e-4 ? u('one', two(1 / x)) : tiny(x));
const chance = p => u('pct', p > 0.9994 ? '> 99.9' : p < 0.001 ? '< 0.1' : fmt(p * 100, p < 0.0995 || p > 0.9905 ? 1 : 0));
const hollow = (c, x, y, r, col) => { c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); };

/* ───────── ch2: seven numbers ───────── */
(() => {
  const cv = $('#c2Cv'); if (!cv) return;
  const ID = ['c2R', 'c2P', 'c2E', 'c2F', 'c2I', 'c2C', 'c2Y'], K = ['r', 'p', 'e', 'l', 'i', 'c', 'y'], COL = [C.green, C.green, C.gold, C.red, C.red, C.red, C.red]; let q = null;
  function sync() {
    q = M.drake(ID.map(num)); put('#c2Ro', u('peryr', two(ten('c2R')))); ['c2P', 'c2E', 'c2F', 'c2I', 'c2C'].forEach(id => put(`#${id}o`, part(ten(id)))); put('#c2Yo', years(ten('c2Y')));
    put('#c2N', big(q.N)); put('#c2Z', chance(q.none)); say('#c2Say', 'ch2.say.' + (q.N < 1 ? 'none' : q.N < 1000 ? 'few' : 'many'), { n: big(q.N) });
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), lo = Math.min(-2, Math.floor(Math.min(...q.run) / 2) * 2), f = frame(w, h, [10, 16, 44, 78], lo, 10, 0, 7), st = f.x1 - lo > 16 || w < 520 ? 4 : 2, xs = []; for (let x = Math.ceil(lo / st) * st; x <= 10; x += st) xs.push(x);
      grid(c, f, xs, [], v => (v ? '10' + sup(v) : '1'), String); axes(c, f, t('ch2.cv.x'), ''); const row = (f.B - f.T) / 7; let was = 0;
      c.strokeStyle = C.mute; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(f.X(0), f.T); c.lineTo(f.X(0), f.B); c.stroke(); c.setLineDash([]);
      q.run.forEach((v, i) => { const y = f.T + row * (i + 0.5), a = f.X(was), b = f.X(v); c.fillStyle = COL[i]; c.fillRect(Math.min(a, b), y - 7, Math.max(2, Math.abs(b - a)), 14); if (i < 6) { c.strokeStyle = C.mute; c.lineWidth = 1; c.beginPath(); c.moveTo(b, y + 7); c.lineTo(b, y + row - 7); c.stroke(); } label(c, t('ch2.cv.' + K[i]), f.L - 8, y, C.ink, 'right'); was = v; });
      dot(c, f.X(q.run[6]), f.T + row * 6.5, 6, C.ink);
    }
  });
  const go = () => { sync(); S.dirty = true; }, fill = v => { ID.forEach((id, i) => setv(id, v[i])); go(); }; const first = ID.map(num);
  onIn(ID, go); $('#c2A').addEventListener('click', () => fill([0, 0, 0, 0, 0, 0, 4])); $('#c2B').addEventListener('click', () => fill(first)); langHooks.push(sync); sync();
})();

/* ───────── ch4: ranges ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return;
  const P = [['c4L0', 'c4L1'], ['c4I0', 'c4I1'], ['c4Y0', 'c4Y1']]; let s = null;
  function sync() {
    const paper = radio('c4k') === 'paper', [fl, fi, L] = P.map(p => p.map(num)); P[0].forEach(id => { document.getElementById(id).disabled = paper; });
    s = M.spread({ fl, fi, L, paper }); [...P[0], ...P[1]].forEach(id => put(`#${id}o`, part(ten(id)))); P[2].forEach(id => put(`#${id}o`, years(ten(id))));
    put('#c4P', chance(s.below)); put('#c4M', big(s.mean)); put('#c4D', big(s.median)); put('#c4Z', chance(s.none));
    say('#c4Say', 'ch4.say.' + (s.below >= 0.65 ? 'empty' : s.below >= 0.35 ? 'half' : s.below >= 0.05 ? 'some' : 'full'), { p: chance(s.below).replace('%', '') });
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), a0 = Math.max(-120, Math.floor(s.quant(0.004))), b0 = Math.max(2, Math.ceil(s.quant(0.998)) + 1), span = b0 - a0, bw = span > 80 ? 3 : span > 40 ? 1.5 : span > 20 ? 1 : 0.5, a = Math.min(-2, Math.floor(a0 / bw) * bw), b = Math.ceil(b0 / bw) * bw, rows = M.bars(s, a, b, bw), top = Math.max(...rows.map(r => r[1])) * 1.12;
      const f = frame(w, h, [34, 14, 44, 14], a, b, 0, top), st = [2, 5, 10, 20, 40].find(k => (b - a) / k <= (w > 560 ? 10 : 6)) || 40, xs = []; for (let x = Math.ceil(a / st) * st; x <= b; x += st) xs.push(x);
      grid(c, f, xs, [], v => (v === 0 ? '1' : '10' + sup(v)), String); axes(c, f, t('ch4.cv.x'), '');
      for (const [x, p] of rows) { c.fillStyle = x < -1e-9 ? C.red : C.cyan; const x0 = f.X(x), y = f.Y(p); c.fillRect(x0 + 0.5, y, f.X(x + bw) - x0 - 1, f.B - y); }
      const z = f.X(0); c.strokeStyle = C.ink; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(z, f.T - 6); c.lineTo(z, f.B); c.stroke(); c.setLineDash([]); c.font = FONT;
      const s2 = t('ch4.cv.hi') + ' →', tight = z + 8 + c.measureText(s2).width > w - 2; const s1 = '← ' + t('ch4.cv.lo'), cram = z - 8 - c.measureText(s1).width < 2;     // near an edge the two labels take a row each
      label(c, s1, cram ? 4 : z - 8, f.T - (cram ? 26 : tight ? 9 : 18), C.red, cram ? 'left' : 'right'); label(c, s2, tight ? w - 4 : z + 8, f.T - (cram ? 9 : tight ? 26 : 18), C.cyan, tight ? 'right' : 'left');
    }
  });
  const go = () => { sync(); S.dirty = true; };
  P.forEach(([lo, hi]) => { onIn([lo], () => { if (num(lo) > num(hi)) setv(hi, num(lo)); go(); }); onIn([hi], () => { if (num(hi) < num(lo)) setv(lo, num(hi)); go(); }); }); onRadio('c4k', go); langHooks.push(sync); sync();
})();

/* a galaxy seen at a slant: even scatter over a disc of radius 1 */
const U0 = M.rng(20261224), STARS = Array.from({ length: 1400 }, () => { const r = Math.sqrt(U0()), a = 2 * Math.PI * U0(); return [r * Math.cos(a), r * Math.sin(a)]; });
function disc(w, h) { const ry = h / 2 - 12, rx = Math.min(w / 2 - 10, ry * 1.8), k = Math.min(ry, rx); return { X: x => w / 2 + x * rx, Y: y => h / 2 + y * k, rx, ry: k }; }

/* ───────── ch5: the frontier ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return;
  let q = null, r = 0;
  function sync() {
    const v = ten('c5V'), d = ten('c5D'), wait = ten('c5W'), tt = ten('c5T'); q = M.settle(v, d, wait, $('#c5M').checked); r = q.eff * tt / M.GAL * 2; const s = M.reached(q.eff, tt), k = M.EARTH / q.cross, pc = x => u('c', x < 0.0995 ? String(Number((x).toPrecision(2))) : two(x));
    put('#c5Vo', pc(v * 100)); put('#c5Do', u('ly', two(d))); put('#c5Wo', years(wait)); put('#c5To', years(tt)); put('#c5E', pc(q.eff * 100)); put('#c5X', years(q.cross)); put('#c5K', k < 1 ? u('under', '') : u('trips', two(k))); put('#c5S', s >= 0.9999 ? u('pct', '100') : chance(s));
    say('#c5Say', 'ch5.say.' + (q.carried ? 'carry' : k >= 10 ? 'quick' : k >= 1 ? 'slow' : 'never'));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), g = disc(w, h); c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.ellipse(g.X(0), g.Y(0), g.rx, g.ry, 0, 0, 7); c.stroke();
      for (const [x, y] of STARS) { const on = Math.hypot(x + 1, y) <= r; dot(c, g.X(x), g.Y(y), on ? 2 : 1.4, on ? C.gold : '#5b6478'); }
      c.save(); c.beginPath(); c.ellipse(g.X(0), g.Y(0), g.rx, g.ry, 0, 0, 7); c.clip(); c.strokeStyle = C.gold; c.lineWidth = 2; c.beginPath(); c.ellipse(g.X(-1), g.Y(0), g.rx * r, g.ry * r, 0, 0, 7); c.stroke(); c.restore(); dot(c, g.X(-1) + 5, g.Y(0), 5, C.red);
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c5V', 'c5D', 'c5W', 'c5T'], go); $('#c5M').addEventListener('change', go); langHooks.push(sync); sync();
})();

/* ───────── ch6: time, distance, attention ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return;
  let q = null, d = 0;
  function sync() {
    const m = ten('c6M'), L = ten('c6L'), p = ten('c6P'); d = ten('c6D'); q = M.listen(m, L, d, p); q.m = m;
    put('#c6Mo', big(m)); put('#c6Lo', years(L)); put('#c6Do', u('ly', big(d))); put('#c6Po', p > 0.999 ? u('pct', '100') : part(p)); put('#c6N', big(q.now)); put('#c6U', big(q.mu)); put('#c6S', chance(q.some)); put('#c6Q', chance(q.quiet));
    say('#c6Say', 'ch6.say.' + (q.quiet < 0.05 ? 'loud' : q.quiet < 0.5 ? 'some' : q.some > 0.5 ? 'missed' : 'apart'));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), g = disc(w, h), sx = M.SUN / M.RAD, R = d / M.RAD; c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.ellipse(g.X(0), g.Y(0), g.rx, g.ry, 0, 0, 7); c.stroke();
      const on = Math.min(400, Math.round(q.now)), off = Math.min(400, Math.round(Math.max(0, q.m - q.now))); for (let i = 0; i < off; i++) dot(c, g.X(STARS[i + 400][0]), g.Y(STARS[i + 400][1]), 1.5, '#5b6478');
      for (let i = 0; i < on; i++) { const [x, y] = STARS[i], near = Math.hypot(x - sx, y) <= R; dot(c, g.X(x), g.Y(y), near ? 3.4 : 2.6, near ? C.gold : C.cyan); }
      c.save(); c.beginPath(); c.ellipse(g.X(0), g.Y(0), g.rx, g.ry, 0, 0, 7); c.clip(); c.strokeStyle = C.gold; c.lineWidth = 1.6; c.setLineDash([5, 4]); c.beginPath(); c.ellipse(g.X(sx), g.Y(0), Math.max(5, g.rx * R), Math.max(5, g.ry * R), 0, 0, 7); c.stroke(); c.restore(); c.setLineDash([]);
      const x = g.X(sx), y = g.Y(0); hollow(c, x, y, 4, C.red); const s = t('ch6.cv.us'); c.font = '600 ' + FONT; const W = c.measureText(s).width; c.fillStyle = 'rgba(15,18,25,.85)'; c.fillRect(x - W / 2 - 4, y + 9, W + 8, 18); c.fillStyle = C.red; c.textAlign = 'center'; c.fillText(s, x, y + 18);
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c6M', 'c6L', 'c6D', 'c6P'], go); langHooks.push(sync); sync();
})();

/* ───────── ch8: one example ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return;
  let q = null, a = 0, b = 0, p = 0; const U = M.rng(8), J = Array.from({ length: 70 }, () => [U(), U()]);
  function sync() {
    a = ten('c8A'); b = num('c8B'); p = num('c8P') / 100; const mode = radio('c8m'); a = Math.min(a, b); q = M.oneCase(a, b, p, mode); const bare = v => chance(v).replace('%', '');
    put('#c8Ao', years(a * 1e9)); put('#c8Bo', years(b * 1e9)); put('#c8Po', chance(p)); put('#c8L', u('odds', big(q.lr))); put('#c8Q0', chance(p)); put('#c8Q1', chance(q.post));
    say('#c8Say', 'ch8.say.' + (mode !== 'cond' ? mode : q.lr < 1.5 ? 'weak' : q.lr < 30 ? 'mid' : 'strong'), { a: bare(p), b: bare(q.post) });
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), k = zh() ? 10 : 1, top = b * 1.04, L = 14, R = w - 14, X = x => L + (R - L) * x / top, lane = h > 350 ? 58 : 48, y1 = 30, y2 = y1 + lane + 38, base = y2 + lane + 2;
      label(c, t('ch8.cv.easy'), L, y1 - 14, C.green); label(c, t('ch8.cv.hard'), L, y2 - 14, C.gold);
      for (const [x, y] of J) { dot(c, X(0.012 * b * x), y1 + 4 + (lane - 12) * y, 2.4, C.green); dot(c, X(b * x), y2 + 4 + (lane - 12) * y, 2.4, C.gold); }
      c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(L, base); c.lineTo(R, base); c.stroke(); const st = [0.02, 0.05, 0.1, 0.2, 0.5, 1].find(s => top / s <= 5.5) || 1; for (let i = 0; i * st <= top; i++) label(c, i === 0 ? '0' : fmt(i * st * k, k === 1 && st < 1 ? (st < 0.1 ? 2 : 1) : k === 10 && st < 0.1 ? 1 : 0), X(i * st), base + 12, C.mute, i ? 'center' : 'left');
      label(c, t('ch8.cv.t'), R, base + 30, C.mute, 'right'); const xa = X(a); c.strokeStyle = C.red; c.lineWidth = 2; c.beginPath(); c.moveTo(xa, y1 - 4); c.lineTo(xa, y1 + lane - 4); c.moveTo(xa, y2 - 4); c.lineTo(xa, base); c.stroke();
      const s = t('ch8.cv.now'); c.font = FONT; const W = c.measureText(s).width, right = xa + W + 24 < R; if (right) label(c, '← ' + s, xa + 5, y1 + lane + 1, C.red); else label(c, s + ' →', xa - 5, y1 + lane + 1, C.red, 'right');
      const x0 = L + Math.max(c.measureText(t('ch8.cv.before')).width, c.measureText(t('ch8.cv.after')).width) + 10, B = (y, v, key, col) => { label(c, t(key), L, y + 9, C.mute); c.fillStyle = '#262d3b'; c.fillRect(x0, y, R - x0, 18); c.fillStyle = col; c.fillRect(x0, y, Math.max(2, (R - x0) * v), 18); };
      B(base + 48, p, 'ch8.cv.before', C.mute); B(base + 76, q.post, 'ch8.cv.after', C.green);
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c8A'], () => { if (ten('c8A') > num('c8B')) setv('c8B', Math.min(4, Math.ceil(ten('c8A') * 10) / 10)); go(); }); onIn(['c8B'], () => { if (ten('c8A') > num('c8B')) setv('c8A', lg(num('c8B'))); go(); }); onIn(['c8P'], go); onRadio('c8m', go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
