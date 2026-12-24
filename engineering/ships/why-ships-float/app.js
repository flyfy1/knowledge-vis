/* Why ships float: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.ShipModels;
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

const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function arrow(c, x1, y1, x2, y2, col, w) {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 5 + w * 1.4;
  if (Math.hypot(x2 - x1, y2 - y1) < 1.5) return;
  c.strokeStyle = c.fillStyle = col; c.lineWidth = w;
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - h * 0.6 * Math.cos(a), y2 - h * 0.6 * Math.sin(a)); c.stroke();
  c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - h * Math.cos(a - 0.42), y2 - h * Math.sin(a - 0.42)); c.lineTo(x2 - h * Math.cos(a + 0.42), y2 - h * Math.sin(a + 0.42)); c.closePath(); c.fill();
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

const quiet = (x, d) => fmt(Math.abs(x) < 0.5 * Math.pow(10, -d) ? 0 : x, d);
const poly = (c, P, X, Y) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(X(p), Y(p)) : c.moveTo(X(p), Y(p)))); c.closePath(); };
const WATER = 'rgba(99,199,230,.16)', LOOSE = 'rgba(99,199,230,.55)';
const tag = (c, s, x, y, col, al) => { c.font = FONT; c.textAlign = al || 'left'; const w = c.measureText(s).width, x0 = c.textAlign === 'right' ? x - w : c.textAlign === 'center' ? x - w / 2 : x; c.fillStyle = 'rgba(15,18,25,.78)'; c.fillRect(x0 - 3, y - 8, w + 6, 16); c.fillStyle = col; c.fillText(s, x, y); };
/* a cross-section seen from behind, heeled to starboard (right) by φ; the waterline is level. o: { P, phi, T, x, y, k } with y the waterline on the canvas */
function section(c, o) {
  const X = p => o.x + o.k * M.across([p[0], p[1] - o.T], o.phi), Y = p => o.y - o.k * (M.rise(p, o.phi) - o.h);
  c.fillStyle = '#232a38'; poly(c, o.P, X, Y); c.fill();
  if (o.under) { c.fillStyle = 'rgba(99,199,230,.20)'; poly(c, o.under, X, Y); if (o.under.length) c.fill(); }
  c.strokeStyle = C.ink; c.lineWidth = 2; poly(c, o.P, X, Y); c.stroke(); return { X, Y };
}
function sea(c, w, h, y) { c.fillStyle = WATER; c.fillRect(0, y, w, h - y); c.strokeStyle = C.cyan; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }

/* ───────── ch2: load a hull ───────── */
(() => {
  const cv = $('#c2Cv'), cv2 = $('#c2Cv2'); let R = null; const COL = { box: C.gold, ship: C.ink, wedge: C.violet };
  function sync() {
    const k = radio('c2f'), sw = radio('c2w'), rho = sw === 'sea' ? M.SEA : M.RIVER, cg = num('c2C'); R = M.load(k, cg, rho);
    put('#c2Co', u('t', fmt(cg))); put('#c2w', u('t', fmt(R.W))); put('#c2t', R.sunk ? t('na') : u('m', fmt(R.T, 2))); put('#c2fr', R.sunk ? t('na') : u('m', fmt(R.free, 2))); put('#c2p', R.sunk ? t('na') : u('t', fmt(R.tpc, 1)));
    const s = R.sunk ? 'sunk' : R.W > R.max + 1e-6 ? 'over' : R.T > M.LOAD.mark + 1e-9 ? 'fresh' : cg === 0 ? 'empty' : 'ok';
    putHTML('#c2Say', t('ch2.say.' + s, { w: fmt(R.W), v: fmt(R.disp), d: fmt(R.T, 2), left: fmt(R.max - R.W), over: fmt(R.W - R.max), f: fmt(R.Tf, 2) }));
  }
  const A = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = M.FORMS[radio('c2f')], k = Math.min((h - 24) / 17, (w - 90) / 22), T = R.sunk ? 13.2 : R.T, y = 16 + k * 3.2 + k * (12 - 9), keel = Math.min(h - 6, y + k * T), yy = keel - k * T;
    sea(c, w, h, yy); const q = section(c, { P, phi: 0, T, h: T, x: w / 2, y: yy, k, under: M.below(P, 0, Math.min(T, 12)) });
    const ym = yy - k * (M.LOAD.mark - T); c.strokeStyle = C.gold; c.lineWidth = 2; c.beginPath(); c.arc(w / 2, ym, k * 0.8, 0, 7); c.moveTo(w / 2 - k * 1.5, ym); c.lineTo(w / 2 + k * 1.5, ym); c.stroke();
    if (radio('c2w') === 'river') { const yf = yy - k * (R.Tf - T); c.beginPath(); c.moveTo(w / 2 + k * 2, yf); c.lineTo(w / 2 + k * 3.2, yf); c.moveTo(w / 2 + k * 2, yf); c.lineTo(w / 2 + k * 2, ym); c.stroke(); tag(c, 'F', w / 2 + k * 3.2 + 6, yf, C.gold); }
    tag(c, t('ch2.cv.mark'), 8, 14, C.gold); if (!R.sunk) { const x = Math.max(16, w / 2 - k * 12.2); arrow(c, x, (yy + keel) / 2, x, keel, C.cyan, 1.5); arrow(c, x, (yy + keel) / 2, x, yy, C.cyan, 1.5); if (x > 100) tag(c, t('ch2.cv.t'), x - 10, (yy + keel) / 2, C.cyan, 'right'); else tag(c, t('ch2.cv.t'), 8, h - 12, C.cyan); }
  } });
  const B = reg(cv2, { draw() {
    const { c, w, h } = fit(cv2), f = frame(w, h, [w < 340 ? 48 : 30, 26, 40, 34], 0, 20000, 0, 12), rho = radio('c2w') === 'sea' ? M.SEA : M.RIVER; grid(c, f, w < 420 ? [0, 10000, 20000] : [0, 5000, 10000, 15000, 20000], [0, 3, 6, 9, 12], x => fmt(x), y => String(y)); axes(c, f, t('ch2.cv2.x'), '');
    c.strokeStyle = C.gold; c.setLineDash([5, 4]); c.lineWidth = 1.5; c.beginPath(); c.moveTo(f.L, f.Y(9)); c.lineTo(f.R, f.Y(9)); c.stroke(); c.setLineDash([]);
    for (const k of ['box', 'ship', 'wedge']) { const p = []; for (let g = 0; g <= 20000; g += 250) { const r = M.load(k, g, rho); if (r.sunk) break; p.push([g, r.T]); } curve(c, f, p, COL[k], radio('c2f') === k ? 3.2 : 1.4); }
    if (!R.sunk) dot(c, f.X(num('c2C')), f.Y(R.T), 5, C.cyan); c.fillStyle = C.mute; c.textAlign = 'left'; legend(c, { L: f.L - 26, R: w, T: 4 }, [[COL.box, t('ch2.f.box')], [COL.ship, t('ch2.f.ship')], [COL.wedge, t('ch2.f.wedge')]]);
  } });
  const go = () => { sync(); A.dirty = B.dirty = true; }; onIn(['c2C'], go); onRadio('c2f', go); onRadio('c2w', go); langHooks.push(sync); sync();
})();

/* ───────── ch4: righting arm ───────── */
(() => {
  const cv = $('#c4Cv'), cv2 = $('#c4Cv2'); let s = null, cur = [], van = null, rest = null, g0 = 0, key = '', run = null, last = null, hold = 0;
  function sync() {
    const kg = num('c4K'), b = num('c4B'), a = num('c4A'), k = kg + '|' + b; if (k !== key) { key = k; s = M.hull(b, kg); cur = M.curve(s, 90, 1); g0 = M.gm(s); rest = M.rest(s, 90); van = rest == null ? null : M.vanish(s, rest + 0.5, 90); }
    const H = M.heel(s, M.rad(a)), max = Math.max(...cur.map(p => p[1])); put('#c4Ko', u('m', fmt(kg, 1))); put('#c4Bo', u('m', fmt(b, 1))); put('#c4Ao', u('deg', fmt(a)));
    put('#c4gm', u('m', quiet(g0, 2))); put('#c4gz', u('m', quiet(H.gz, 2))); put('#c4mx', max > 0.005 ? u('m', fmt(max, 2)) : t('ch4.none')); put('#c4va', van == null ? t('ch4.none') : van >= 89.9 ? t('ch4.past') : u('deg', fmt(van)));
    const key2 = rest == null ? 'never' : a < 0.5 ? (rest > 0 ? 'toploll' : 'top') : rest > 0 && a < rest - 0.75 ? 'loll' : rest > 0 && Math.abs(a - rest) <= 0.75 ? 'atloll' : H.gz > 0 ? (rest > 0 ? 'backloll' : 'back') : 'over';
    putHTML('#c4Say', t('ch4.say.' + key2, { gz: fmt(Math.abs(H.gz), 2), a: fmt(a), r: rest ? fmt(rest) : '', v: van != null ? fmt(van) : '', m: fmt(s.W * Math.abs(H.gz)) }));
  }
  const A = reg(cv, {
    step(now) { if (last == null) last = now; const dt = Math.min(0.05, (now - last) / 1000); last = now; if (!run) return; run.step(dt * 2.5); hold = Math.abs(run.v) < 0.0008 && Math.abs(M.heel(s, run.phi).gz) < 0.02 ? hold + dt : 0; if (Math.abs(run.phi) >= Math.PI / 2 - 1e-6 || hold > 0.6) { setv('c4A', Math.min(80, Math.round(Math.abs(M.deg(run.phi))))); run = null; } sync(); A.dirty = B.dirty = true; },
    draw() {
      const { c, w, h } = fit(cv), phi = run ? run.phi : M.rad(num('c4A')), H = M.heel(s, phi), k = Math.min(h / 30, w / 34), y = h * 0.52; sea(c, w, h, y);
      const q = section(c, { P: s.sec, phi, T: s.T, h: H.B.h, x: w / 2, y, k, under: H.B.poly }), P = p => [q.X(p), q.Y(p)], G = P([0, s.KG]), Bq = P(H.B.c), top = P([0, 12]), bot = P([0, 0]);
      c.strokeStyle = C.mute; c.lineWidth = 1; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(bot[0], bot[1]); c.lineTo(top[0], top[1]); c.stroke(); c.setLineDash([]);
      arrow(c, G[0], G[1], G[0], Math.min(h - 6, G[1] + 74), C.gold, 3); arrow(c, Bq[0], Bq[1], Bq[0], Math.max(8, Bq[1] - 84), C.cyan, 3);
      if (Math.abs(Bq[0] - G[0]) > 3) { c.strokeStyle = H.gz * Math.sign(phi || 1) >= 0 ? C.green : C.red; c.lineWidth = 4; c.beginPath(); c.moveTo(G[0], G[1]); c.lineTo(Bq[0], G[1]); c.stroke(); }
      const right = Bq[0] >= G[0]; dot(c, G[0], G[1], 6, C.gold); dot(c, Bq[0], Bq[1], 6, C.cyan); tag(c, 'G', G[0] + (right ? -12 : 12), G[1] + 2, C.gold, right ? 'right' : 'left'); tag(c, 'B', Bq[0] + (right ? 12 : -12), Bq[1] + 4, C.cyan, right ? 'left' : 'right');
      c.fillStyle = C.gold; c.textAlign = 'left'; c.fillText(t('ch4.cv.g'), 8, 14); c.fillStyle = C.cyan; c.fillText(t('ch4.cv.b'), 8, 32);
    }
  });
  const B = reg(cv2, { draw() {
    const { c, w, h } = fit(cv2), hi = Math.max(0.5, ...cur.map(p => p[1])), lo = Math.min(-0.2, ...cur.map(p => p[1])), f = frame(w, h, [28, 14, 38, 44], 0, 90, lo * 1.08, hi * 1.1), st = ticks(hi - lo, 4)[1]; const ys = []; for (let v = Math.ceil(lo / st) * st; v <= hi * 1.1; v += st) ys.push(Math.abs(v) < 1e-9 ? 0 : v);
    grid(c, f, [0, 30, 60, 90], ys, x => x + '°', y => fmt(y, st < 1 ? (st * 10 % 1 > 1e-9 ? 2 : 1) : 0)); c.strokeStyle = C.mute; c.beginPath(); c.moveTo(f.L, f.Y(0)); c.lineTo(f.R, f.Y(0)); c.stroke(); axes(c, f, t('ch4.cv2.x'), ''); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch4.cv2.y'), 6, 12);
    for (const [col, y0, y1] of [[C.green, 0, f.Y(0)], [C.red, f.Y(0), h]]) { c.save(); c.beginPath(); c.rect(0, y0, w, y1 - y0); c.clip(); curve(c, f, cur, col, 3); c.restore(); } const a = run ? Math.abs(M.deg(run.phi)) : num('c4A'); dot(c, f.X(a), f.Y(M.heel(s, M.rad(a)).gz), 6, C.gold);
  } });
  const go = () => { run = null; sync(); A.dirty = B.dirty = true; }; onIn(['c4K', 'c4B', 'c4A'], go);
  $('#c4Hi').addEventListener('click', () => { setv('c4K', 9); setv('c4B', 20); setv('c4A', 10); go(); }); $('#c4Low').addEventListener('click', () => { setv('c4K', 6); setv('c4B', 20); setv('c4A', 30); go(); });
  $('#c4Go').addEventListener('click', () => { run = M.roller(s, M.rad(Math.max(1, num('c4A')))); hold = 0; if (still) { for (let i = 0; i < 3000; i++) run.step(0.1); setv('c4A', Math.min(80, Math.round(Math.abs(M.deg(run.phi))))); run = null; } sync(); A.dirty = B.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch5: rolling ───────── */
(() => {
  const cv = $('#c5Cv'), cv2 = $('#c5Cv2'), SPAN = 60; let clock = still ? 0 : 0, last = null; const val = () => ({ mode: radio('c5m'), b: num('c5B'), g: num('c5G'), tw: num('c5T') });
  function sync() {
    const o = val(), R = M.response(o.b, o.g, o.tw), calm = o.mode === 'calm', w0 = 2 * Math.PI / R.T0, A = calm ? 10 : R.A, acc = calm ? R.h * M.rad(10) * w0 * w0 : R.acc;
    put('#c5Go', u('m', fmt(o.g, 1))); put('#c5Bo', u('m', fmt(o.b))); put('#c5To', u('s', fmt(o.tw, 1))); document.getElementById('c5T').disabled = calm; document.getElementById('c5T').closest('label').style.opacity = calm ? 0.45 : 1;
    const big = !calm && A > 25; put('#c5t', u('s', fmt(R.T0, 1))); put('#c5am', big ? t('ch5.big') : u('deg', fmt(A, 1))); put('#c5ac', big ? t('na') : u('acc', fmt(acc, 2)));
    const k = calm ? (R.T0 < 10 ? 'quick' : R.T0 > 20 ? 'slow' : 'mid') : big ? 'big' : Math.abs(R.r - 1) < 0.2 ? 'near' : R.r < 1 ? 'follow' : 'lag';
    putHTML('#c5Say', t('ch5.say.' + k, { t: fmt(R.T0, 1), n: fmt(60 / R.T0, 1), g: fmt(acc / M.G * 100), tw: fmt(o.tw, 1), a: fmt(A, 1) }));
  }
  const at = (o, x) => { const v = M.rollAt(o.mode, o.b, o.g, o.tw, x); return M.clamp(v, -45, 45); };
  const S = reg(cv, { step(now) { if (last == null) last = now; const dt = Math.min(0.05, (now - last) / 1000); last = now; if (still) return; clock = (clock + dt * 3) % SPAN; if (radio('c5m') === 'sea' && clock < dt * 3) base += SPAN; S.dirty = Z.dirty = true; }, draw() {
    const { c, w, h } = fit(cv), o = val(), a = M.rad(at(o, clock + base)), T = o.b * 0.3, P = [[-0.42, 0], [0.42, 0], [0.5, 0.14], [0.5, 0.52], [-0.5, 0.52], [-0.5, 0.14]].map(p => [p[0] * o.b, p[1] * o.b]), y = h * 0.6, k = Math.min(w * 0.42, h * 1.05) / o.b * (0.55 + 0.45 * o.b / 60), f = M.fill(P, a, o.b * T * 0.95);
    let tilt = 0; if (o.mode === 'sea') tilt = M.rad(3) * Math.sin(2 * Math.PI * (clock + base) / o.tw); c.save(); c.translate(w / 2, y); c.rotate(tilt); c.fillStyle = WATER; c.fillRect(-w, 0, 2 * w, 2 * h); c.strokeStyle = C.cyan; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-w, 0); c.lineTo(w, 0); c.stroke(); c.restore();
    const q = section(c, { P, phi: a, T, h: f.h, x: w / 2, y, k }), house = [[-0.2, 0.52], [0.2, 0.52], [0.2, 0.75], [-0.2, 0.75]].map(p => [p[0] * o.b, p[1] * o.b]); c.fillStyle = '#232a38'; poly(c, house, q.X, q.Y); c.fill(); c.stroke(); const D = [0, 0.75 * o.b]; dot(c, q.X(D), q.Y(D), 5, C.red); tag(c, t('ch5.cv.deck'), 8, 14, C.red); if (o.mode === 'sea') tag(c, t('ch5.cv.slope'), 8, h - 12, C.cyan);
  } });
  let base = 0;
  const Z = reg(cv2, { draw() {
    const { c, w, h } = fit(cv2), o = val(), f = frame(w, h, [26, 12, 38, 40], 0, SPAN, -30, 30); grid(c, f, [0, 20, 40, 60], [-30, -15, 0, 15, 30], x => String(x), y => fmt(y) + '°'); axes(c, f, t('ch5.cv2.x'), ''); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch5.cv2.y'), 6, 11);
    const p = []; for (let x = 0; x <= SPAN; x += 0.1) p.push([x, at(o, x + base)]); curve(c, f, p, C.gold, 2.5); dot(c, f.X(clock), f.Y(M.clamp(at(o, clock + base), -30, 30)), 5, C.red);
  } });
  const go = () => { clock = 0; base = 0; sync(); S.dirty = Z.dirty = true; }; onIn(['c5G', 'c5B', 'c5T'], () => { sync(); S.dirty = Z.dirty = true; }); onRadio('c5m', go);
  $('#c5S').addEventListener('click', () => { setv('c5G', 6); setv('c5B', 30); go(); }); $('#c5N').addEventListener('click', () => { setv('c5G', 0.6); setv('c5B', 30); go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch6: water on the car deck ───────── */
(() => {
  const cv = $('#c6Cv'); let R = null, a = null, last = null, key = '';
  function sync() {
    const d = num('c6D') / 100, n = Number(radio('c6n')), k = d + '|' + n; if (k !== key) { key = k; R = M.ferryRest(d, n); if (a == null || still) a = goal(); } put('#c6Do', u('cm', fmt(d * 100))); put('#c6t', u('t', fmt(R.tons))); put('#c6gm', u('m', quiet(R.GM, 2))); put('#c6a', R.lost ? t('ch6.lost') : u('deg', fmt(R.angle, 1)));
    putHTML('#c6Say', t('ch6.say.' + (d === 0 ? 'dry' : R.lost ? 'lost' : R.angle === 0 ? 'up' : R.angle < 3 ? 'slight' : 'loll'), { t: fmt(R.tons), a: R.angle ? fmt(R.angle, R.angle < 3 ? 1 : 0) : '', g: fmt(Math.abs(R.GM), 2), d: fmt(d * 100), p: fmt(R.tons / M.FERRY.W * 100, R.tons / M.FERRY.W < 0.1 ? 1 : 0) }));
  }
  const goal = () => (R.angle == null ? 40 : R.angle);
  const S = reg(cv, { step(now) { if (last == null) last = now; const dt = Math.min(0.05, (now - last) / 1000); last = now; const g = goal(); if (still || Math.abs(a - g) < 0.02) { if (a !== g) { a = g; S.dirty = true; } return; } a += (g - a) * Math.min(1, dt * 2.2); S.dirty = true; }, draw() {
    const { c, w, h } = fit(cv), F = M.FERRY, phi = M.rad(a), H = M.heel(R.s, phi), k = Math.min(h / 25, w / 32), y = h * 0.56; sea(c, w, h, y); const q = section(c, { P: R.s.sec, phi, T: F.T, h: H.B.h, x: w / 2, y, k, under: H.B.poly }), L = (p, r, col, wd) => { c.strokeStyle = col; c.lineWidth = wd; c.beginPath(); c.moveTo(q.X(p), q.Y(p)); c.lineTo(q.X(r), q.Y(r)); c.stroke(); };
    c.fillStyle = LOOSE; for (const f of H.wet) if (f.poly.length) { poly(c, f.poly, q.X, q.Y); c.fill(); } L([-11, F.deck], [11, F.deck], C.gold, 3); const n = Number(radio('c6n')); for (let i = 1; i < n; i++) L([-11 + 22 * i / n, F.deck], [-11 + 22 * i / n, F.D], C.green, 3);
    c.setLineDash([3, 5]); L([-11, M.WINDOW], [11, M.WINDOW], C.mute, 1.5); c.setLineDash([]); c.textAlign = 'left'; c.fillStyle = C.gold; c.fillText(t('ch6.cv.deck'), 8, 14); c.fillStyle = C.mute; c.fillText(t('ch6.cv.win'), 8, 32); if (n > 1) { c.fillStyle = C.green; c.fillText(t('ch6.cv.div'), 8, 50); }
  } });
  onIn(['c6D'], () => { sync(); S.dirty = true; }); onRadio('c6n', () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch7: a barge in compartments ───────── */
(() => {
  const cv = $('#c7Cv'); let R = null; const boxes = [1, 2, 3, 4, 5, 6, 7, 8].map(i => document.getElementById('c7k' + i));
  function sync() {
    const o = boxes.map(b => b.checked), H = num('c7H'); R = M.bargeRun(o, H); put('#c7Ho', u('m', fmt(H, 2))); const L = R.last, ok = !R.lost; put('#c7n', String(R.n1)); put('#c7b', ok ? u('m', fmt(L.fore, 2)) : t('na')); put('#c7s', ok ? u('m', fmt(L.aft, 2)) : t('na')); put('#c7m', ok ? u('m', fmt(R.margin, 2)) : t('ch7.lost'));
    putHTML('#c7Say', t('ch7.say.' + (R.n0 === 0 ? 'dry' : ok ? 'ok' : R.spill ? 'spill' : 'lost'), { n: R.n0, m: fmt(R.margin, 2), j: R.spill ? String(R.R.steps[1].open.findIndex((v, i) => v !== R.R.steps[0].open[i]) + 1) : '' }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), B = M.BARGE, m = 14, kx = (w - 2 * m) / B.L, kz = (h - 70) / 13, y0 = h - 24, X = x => m + x * kx, Y = z => y0 - z * kz, W = R.first.ok ? R.first : null, l = B.L / B.n, H = num('c7H'), o = R.R.steps[0].open;
    const lev = x => (W ? W.at(x) : B.D + 1.2); c.fillStyle = WATER; c.beginPath(); c.moveTo(0, h); c.lineTo(0, Y(lev(-m / kx))); c.lineTo(w, Y(lev(B.L + m / kx))); c.lineTo(w, h); c.closePath(); c.fill();
    c.fillStyle = '#232a38'; c.fillRect(X(0), Y(B.D), B.L * kx, B.D * kz); for (let i = 0; i < B.n; i++) { const x0 = i * l, x1 = x0 + l, late = !o[i] && R.R.end[i]; if (o[i]) { c.fillStyle = 'rgba(99,199,230,.5)'; c.beginPath(); c.moveTo(X(x0), Y(0)); c.lineTo(X(x0), Y(Math.min(B.D, lev(x0)))); c.lineTo(X(x1), Y(Math.min(B.D, lev(x1)))); c.lineTo(X(x1), Y(0)); c.closePath(); c.fill(); } else if (late) { c.fillStyle = 'rgba(240,122,109,.28)'; c.fillRect(X(x0), Y(B.D), l * kx, B.D * kz); } c.fillStyle = C.ink; c.textAlign = 'center'; c.fillText(String(i + 1), X(x0 + l / 2), Y(0.9)); }
    c.strokeStyle = C.ink; c.lineWidth = 2; c.strokeRect(X(0), Y(B.D), B.L * kx, B.D * kz); c.strokeStyle = C.gold; c.lineWidth = 3; for (let i = 1; i < B.n; i++) { c.beginPath(); c.moveTo(X(i * l), Y(0)); c.lineTo(X(i * l), Y(H)); c.stroke(); }
    c.strokeStyle = C.cyan; c.lineWidth = 2; c.beginPath(); c.moveTo(0, Y(lev(-m / kx))); c.lineTo(w, Y(lev(B.L + m / kx))); c.stroke(); c.textAlign = 'left'; c.fillStyle = C.gold; c.fillText(t('ch7.cv.top'), 8, 12); c.fillStyle = C.mute; c.fillText(t('ch7.cv.sc'), 8, h - 9);
    if (!W) tag(c, t('ch7.cv.none'), w / 2, 32, C.red, 'center');
  } });
  const go = () => { sync(); S.dirty = true; }, set = a => { boxes.forEach((b, i) => { b.checked = a.includes(i + 1); }); go(); }; boxes.forEach(b => b.addEventListener('change', go)); onIn(['c7H'], go); $('#c7Mid').addEventListener('click', () => set([4, 5])); $('#c7End').addEventListener('click', () => set([1, 2])); $('#c7No').addEventListener('click', () => set([])); langHooks.push(sync); sync();
})();

/* ───────── ch8: the Titanic, simplified ───────── */
(() => {
  const cv = $('#c8Cv'); let R = null, k = 0; const nm = i => t('ch8.c.' + M.TIT.names[i]);
  function calc() { R = M.titanicRun(num('c8N'), radio('c8t')); k = 0; sync(); }
  const cur = () => R.R.steps[Math.min(k, R.R.steps.length - 1)];
  function sync() {
    const n = num('c8N'), S = cur(), w = S.w, open = S.open.filter(Boolean).length, more = k < R.R.steps.length - 1; put('#c8No', String(n)); put('#c8w', w.ok ? u('t', fmt(Math.round(w.in / 100) * 100)) : t('na')); put('#c8b', w.ok ? u('m', fmt(w.fore - M.TIT.T, 1)) : t('na')); put('#c8o', String(open));
    const j = open - 1, mg = w.ok && open ? R.S.top[j] - w.at(R.S.ends[j]) : NaN; put('#c8m', open && w.ok ? u('m', fmt(mg, 1)) : t('na')); document.getElementById('c8Nx').disabled = !more;
    putHTML('#c8Say', t('ch8.say.' + (n === 0 ? 'dry' : !R.lost ? 'ok' : more ? 'spill' : 'gone'), { n: open, m: fmt(Math.abs(mg), 1), to: more ? nm(R.R.steps[k + 1].open.findIndex((v, i) => v !== S.open[i])) : '' }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), T = M.TIT, m = 10, kx = (w - 2 * m) / T.L, z1 = 46, kz = (h - 46) / z1, y0 = h - 22, X = x => m + x * kx, Y = z => y0 - z * kz, D = R.S.decks, st = cur(), W = st.w, first = R.R.steps[0].open, lev = x => (W.ok ? W.at(x) : 60);
    const hull = (a, b, z) => { c.beginPath(); c.moveTo(X(a), Y(0)); for (let i = 0; i <= 12; i++) { const x = a + (b - a) * i / 12; c.lineTo(X(x), Y(Math.min(z(x), D.C(x)))); } c.lineTo(X(b), Y(0)); c.closePath(); };
    c.fillStyle = WATER; c.beginPath(); c.moveTo(0, h); c.lineTo(0, Y(lev(-m / kx))); c.lineTo(w, Y(lev(T.L + m / kx))); c.lineTo(w, h); c.closePath(); c.fill(); c.fillStyle = '#232a38'; hull(0, T.L, D.C); c.fill();
    T.ends.forEach((e, i) => { if (!st.open[i]) return; c.fillStyle = first[i] ? 'rgba(99,199,230,.5)' : 'rgba(240,122,109,.45)'; hull(i ? T.ends[i - 1] : 0, e, x => Math.max(0, lev(x))); c.fill(); });
    c.strokeStyle = C.ink; c.lineWidth = 2; hull(0, T.L, D.C); c.stroke(); c.strokeStyle = C.gold; c.lineWidth = 2.5; R.S.top.forEach((z, i) => { c.beginPath(); c.moveTo(X(T.ends[i]), Y(0)); c.lineTo(X(T.ends[i]), Y(z)); c.stroke(); });
    c.strokeStyle = C.mute; c.lineWidth = 1; c.setLineDash([3, 5]); c.beginPath(); c.moveTo(0, Y(T.T)); c.lineTo(w, Y(T.T)); c.stroke(); c.setLineDash([]); c.strokeStyle = C.cyan; c.lineWidth = 2; c.beginPath(); c.moveTo(0, Y(lev(-m / kx))); c.lineTo(w, Y(lev(T.L + m / kx))); c.stroke();
    c.textAlign = 'right'; c.fillStyle = C.gold; c.fillText(t('ch8.cv.top'), w - 8, 14); c.fillStyle = C.cyan; c.fillText(t('ch8.cv.wl'), w - 8, 32); c.fillStyle = C.mute; c.fillText(t('ch8.cv.old'), w - 8, 50); c.textAlign = 'left'; c.fillText(t('ch8.cv.bow'), 8, h - 9); c.textAlign = 'right'; c.fillText(t('ch8.cv.stern'), w - 8, h - 9);
  } });
  const go = () => { calc(); S.dirty = true; }; onIn(['c8N'], go); onRadio('c8t', go); $('#c8Nx').addEventListener('click', () => { k = Math.min(k + 1, R.R.steps.length - 1); sync(); S.dirty = true; }); $('#c8Rs').addEventListener('click', go); langHooks.push(sync); calc();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
