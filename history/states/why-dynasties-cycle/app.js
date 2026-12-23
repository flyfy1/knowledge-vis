/* Why dynasties rise and fall: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.DynastyModels;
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

function grid(c, f, xs, ys, xl, yl) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yl(y), f.L - 8, yy); }
  for (const x of xs) { const xx = f.X(x); c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke(); c.textAlign = 'center'; c.fillText(xl(x), xx, f.B + 14); }
}
function curve(c, f, pts, x, y, col, w, dash) {
  c.strokeStyle = col; c.lineWidth = w || 2.4; if (dash) c.setLineDash(dash); c.beginPath(); let on = false;
  for (const p of pts) { const v = y(p); if (v == null) { on = false; continue; } const xx = f.X(x(p)), yy = f.Y(M.clamp(v, f.y0, f.y1)); on ? c.lineTo(xx, yy) : c.moveTo(xx, yy); on = true; }
  c.stroke(); c.setLineDash([]);
}
const pct = (x, d) => fmt(x * 100, d) + '%';
const MG = [46, 18, 40, 50];
// legend above the plot (up to two lines)
function key(c, f, items) { let x = 12, y = 12; c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) { const w = c.measureText(label).width + 34; if (x + w > f.R + 26 && x > 12) { x = 12; y += 18; } c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w; } }

/* ───────── ch1: lifespans ───────── */
(() => {
  const cv = $('#c1Cv'); if (!cv) return;
  const read = () => radio('c1set') || 'famous';
  function sync() {
    const k = read(), L = M.lives(k), B = L.bands;
    put('#c1N', fmt(L.n, 0)); put('#c1Mean', u('yrs', fmt(L.mean, 0))); put('#c1Med', u('yrs', fmt(L.median, Number.isInteger(L.median) ? 0 : 1)));
    B.forEach((b, i) => put('#c1B' + i, pct(b.risk, 2)));
    putHTML('#c1Say', t('ch1.say.' + k, { n: L.n, mean: fmt(L.mean, 0), b0: pct(B[0].risk, 2), b1: pct(B[1].risk, 2), b2: pct(B[2].risk, 2) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), L = M.lives(read()), f = frame(w, h, MG, 0, 300, 0, 1);
    grid(c, f, [0, 100, 200, 300], [0, 0.5, 1], String, v => fmt(v * 100, 0) + '%'); axes(c, f, t('ch1.cv.x'));
    const ts = Array.from({ length: 301 }, (_, i) => i);
    curve(c, f, ts, x => x, x => L.memo(x), C.gold, 2, [5, 4]);
    c.strokeStyle = C.cyan; c.lineWidth = 2.6; c.beginPath(); c.moveTo(f.X(0), f.Y(1)); let s = 1;
    for (const x of L.a) { c.lineTo(f.X(x), f.Y(s)); s = Math.max(0, s - 1 / L.n); c.lineTo(f.X(x), f.Y(s)); } c.stroke();
    key(c, f, [[C.cyan, t('ch1.cv.real')], [C.gold, t('ch1.cv.memo')]]);
  } });
  onRadio('c1set', () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch2 (and ch8): demographic-fiscal model ───────── */
(() => {
  const cv = $('#c2Cv'); if (!cv) return;
  const read = () => ({ r: num('c2R'), beta: num('c2B'), shock: num('c2S'), shockT: num('c2W'), restart: $('#c2X').checked, T: 1000 });
  let F;
  function sync() {
    const P = read(); F = M.fiscal(P); const B = M.fiscal({ r: P.r, beta: P.beta, T: 1000 });
    put('#c2Ro', pct(P.r, 1)); put('#c2Bo', fmt(P.beta, 2)); put('#c2So', fmt(P.shock, 0)); put('#c2Wo', u('nth', P.shockT));
    const dead = isFinite(F.life);
    put('#c2Life', dead ? u('yrs', fmt(F.life, 0)) : t('u.over', { v: '1,000' })); put('#c2St', u('nth', fmt(F.peakST, 0))); put('#c2Nt', u('nth', fmt(F.peakNT, 0))); put('#c2N', fmt(F.ends.length, 0));
    const hit = P.shock > 0 && P.shockT <= B.life, now = hit && Math.abs(F.life - P.shockT) < 0.2;
    const k = now ? 'dead' : hit ? 'blow' : P.restart ? 'again' : 'once';
    putHTML('#c2Say', t('ch2.say.' + k, { life: dead ? fmt(F.life, 0) : '1,000+', st: fmt(F.peakST, 0), nt: fmt(F.peakNT, 0), n: F.ends.length, s: P.shock, w: P.shockT, cut: fmt(B.life - F.life, 0), had: fmt(B.at(P.shockT).S, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), sm = Math.max(F.peakS * 1.05, 1);
    const X1 = F.p.restart ? 1000 : M.clamp(Math.ceil((isFinite(F.life) ? F.life : 1000) * 1.25 / 100) * 100, 300, 1000), st = X1 > 600 ? 200 : 100;
    const f = frame(w, h, MG, 0, X1, 0, 1), step = Math.max(1, Math.round(F.pts.length / 1200)), pts = F.pts.filter((p, i) => i % step === 0 && p.t <= X1);
    grid(c, f, Array.from({ length: Math.floor(X1 / st) + 1 }, (_, i) => i * st), [0, 0.5, 1], String, v => fmt(v * 100, 0) + '%'); axes(c, f, t('ch2.cv.x'));
    c.fillStyle = 'rgba(240,122,109,0.10)'; F.ends.forEach(e => { const to = F.p.restart ? e.at + F.p.gap : X1; if (e.at < X1) c.fillRect(f.X(e.at), f.T, f.X(Math.min(to, X1)) - f.X(e.at), f.B - f.T); });
    curve(c, f, pts, p => p.t, p => p.N / 4, C.cyan); curve(c, f, pts, p => p.t, p => p.S / sm, C.gold);
    key(c, f, [[C.cyan, t('ch2.cv.n')], [C.gold, t('ch2.cv.s')], ['rgba(240,122,109,0.5)', t('ch2.cv.none')]]);
  } });
  onIn(['c2R', 'c2B', 'c2S', 'c2W'], () => { sync(); S.dirty = true; }); $('#c2X').addEventListener('change', () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch3: tax roll ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return;
  const read = () => ({ mode: radio('c3mode') || 'quota', g: num('c3G'), kap: num('c3K'), survey: num('c3Y') });
  function sync() {
    const P = read(), R = M.roll(P), z = R.at(200);
    put('#c3Go', pct(P.g, 2)); put('#c3Ko', fmt(P.kap, 2)); put('#c3Yo', P.survey ? u('nth', P.survey) : t('u.never'));
    put('#c3U', z.broke ? t('u.gone') : pct(z.u, 0)); put('#c3Bu', z.broke ? t('u.gone') : u('x', fmt(z.burden, 1)));
    put('#c3D', R.dbl ? u('nth', fmt(R.dbl, 0)) : t('u.not300')); put('#c3X', R.broke ? u('nth', fmt(R.broke, 0)) : t('u.not300'));
    putHTML('#c3Say', t('ch3.say.' + (P.mode === 'rate' ? 'rate' : R.broke ? 'broke' : 'hold'), { rev: pct(R.at(300).rev, 0), y: R.broke ? fmt(R.broke, 0) : '', d: R.dbl ? fmt(R.dbl, 0) : '', b: fmt(R.at(300).burden, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), R = M.roll(read()), f = frame(w, h, MG, 0, 300, 0, 10), pts = R.pts.filter((p, i) => i % 5 === 0);
    grid(c, f, [0, 100, 200, 300], [0, 5, 10], String, v => fmt(v, 0) + '×'); axes(c, f, t('ch3.cv.x'));
    curve(c, f, pts, p => p.t, p => (p.broke ? null : p.burden), C.red); curve(c, f, pts, p => p.t, p => (p.broke ? null : p.u * 10), C.cyan);
    curve(c, f, pts, p => p.t, p => p.rev * 10, C.gold, 2, [5, 4]);
    key(c, f, [[C.red, t('ch3.cv.b')], [C.cyan, t('ch3.cv.u')], [C.gold, t('ch3.cv.rev')]]);
  } });
  onIn(['c3G', 'c3K', 'c3Y'], () => { sync(); S.dirty = true; }); onRadio('c3mode', () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch4: hopefuls ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return;
  const read = () => ({ g: num('c4G'), gp: num('c4P'), L: num('c4L') });
  function sync() {
    const P = read(), Q = M.queue(P);
    put('#c4Go', pct(P.g, 1)); put('#c4Po', pct(P.gp, 1)); put('#c4Lo', u('yrs', P.L));
    put('#c4Pop', u('x', fmt(Q.popX, 1))); put('#c4Wait', u('x', fmt(Q.waitX, 1))); put('#c4O0', pct(Q.odds0, 1)); put('#c4O1', Q.odds1 >= 1 ? '100%' : pct(Q.odds1, 1));
    putHTML('#c4Say', t('ch4.say.' + (Q.waitX > Q.popX * 1.2 ? 'more' : Q.waitX < 1 ? 'less' : 'same'), { pop: fmt(Q.popX, 1), wait: fmt(Q.waitX, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), Q = M.queue(read()), pts = Q.pts.filter((p, i) => i % 10 === 0), top = Math.max(4, Math.ceil(Math.max(...pts.map(p => Math.max(p.W / Q.start.W, p.E / 120))) / 4) * 4);
    const f = frame(w, h, MG, 0, 150, 0, top); grid(c, f, [0, 50, 100, 150], [0, top / 2, top], String, v => fmt(v, 0) + '×'); axes(c, f, t('ch4.cv.x'));
    curve(c, f, pts, p => p.t, p => p.W / Q.start.W, C.red); curve(c, f, pts, p => p.t, p => p.E / Q.start.E, C.cyan); curve(c, f, pts, p => p.t, p => p.P / Q.start.P, C.gold, 2, [5, 4]);
    key(c, f, [[C.red, t('ch4.cv.w')], [C.cyan, t('ch4.cv.e')], [C.gold, t('ch4.cv.p')]]);
  } });
  onIn(['c4G', 'c4P', 'c4L'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch5: complexity ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return;
  const read = () => ({ budget: num('c5B'), K: num('c5K') });
  function sync() {
    const P = read(), X = M.complexity(P), D = M.complexity({ K: P.K, budget: P.budget * 2 }), top = X.solved + 1 >= P.K;
    put('#c5Bo', fmt(P.budget, 0)); put('#c5Ko', fmt(P.K, 0)); put('#c5N', fmt(X.solved, 0)); put('#c5L', u('x', fmt(X.cost(X.solved), 1)));
    put('#c5X', top ? t('u.imposs') : u('x', fmt(X.next, 1))); put('#c5D', '+' + fmt(D.solved - X.solved, 0));
    putHTML('#c5Say', t('ch5.say.' + (top ? 'wall' : 'line'), { n: X.solved, next: fmt(X.next, 1), more: D.solved - X.solved }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), X = M.complexity(P), n = P.K - 1, top = Math.ceil(X.cost(n)), f = frame(w, h, MG, 0.4, n + 0.6, 0, top);
    const st = n > 16 ? 5 : n > 9 ? 2 : 1; grid(c, f, Array.from({ length: n }, (_, i) => i + 1).filter(i => i === 1 || i % st === 0), [0, top / 2, top], String, v => fmt(v, top % 2 ? 1 : 0) + '×'); axes(c, f, t('ch5.cv.x'));
    const bw = (f.R - f.L) / (n + 0.2) * 0.62;
    for (let i = 1; i <= n; i++) { c.fillStyle = i <= X.solved ? C.gold : C.dimfill; c.fillRect(f.X(i) - bw / 2, f.Y(X.cost(i)), bw, f.B - f.Y(X.cost(i))); }
    key(c, f, [[C.gold, t('ch5.cv.done')], [C.dimfill, t('ch5.cv.not')]]);
  } });
  onIn(['c5B', 'c5K'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch7: coincidence ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return;
  const read = () => ({ w: num('c7W'), eruptions: num('c7E') });
  function sync() {
    const P = read(), X = M.chance(P), real = P.w === 13 && P.eruptions === 156;
    put('#c7Wo', u('yrs', P.w)); put('#c7Eo', fmt(P.eruptions, 0)); put('#c7P', pct(X.hit, 0)); put('#c7X', t('u.of68', { v: fmt(X.exp, 0) })); put('#c7F', t('u.of68', { v: 62 })); put('#c7N', u('yrs', fmt(X.need, 0)));
    putHTML('#c7Say', t('ch7.say.' + (real ? 'real' : 'other'), { exp: fmt(X.exp, 0), w: P.w, need: fmt(X.need, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), X = M.shuffle(P), top = Math.max(...X.hist), f = frame(w, h, MG, 0, 68, 0, top * 1.08);
    grid(c, f, [0, 17, 34, 51, 68], [], String, String); axes(c, f, t('ch7.cv.x'));
    const bw = (f.R - f.L) / 69; X.hist.forEach((v, i) => { c.fillStyle = C.cyan; c.fillRect(f.X(i) - bw * 0.42, f.Y(v), bw * 0.84, f.B - f.Y(v)); });
    c.strokeStyle = C.red; c.lineWidth = 2.5; c.beginPath(); c.moveTo(f.X(62), f.T); c.lineTo(f.X(62), f.B); c.stroke();
    key(c, f, [[C.cyan, t('ch7.cv.sim')], [C.red, t('ch7.cv.real')]]);
  } });
  onIn(['c7W', 'c7E'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
