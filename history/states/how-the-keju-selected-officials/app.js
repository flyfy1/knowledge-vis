/* How the imperial examinations selected officials: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.KejuModels;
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

/* ───────── ch2: one exam, two pass rates ───────── */
(() => {
  const cv = $('#c2Cv'); if (!cv) return;
  const read = () => ({ p: num('c2P') / 100, r: num('c2R') / 100, A: num('c2A') });
  let R;
  function sync() {
    const P = read(); R = M.attempts(P);
    put('#c2Po', pct(P.p, 1)); put('#c2Ro', pct(P.r, 0)); put('#c2Ao', u('tries', P.A));
    put('#c2Per', pct(R.per, 1)); put('#c2Ever', pct(R.ever, 1)); put('#c2Sit', fmt(R.sittings, 1));
    putHTML('#c2Say', t('ch2.say.' + (R.ratio < 1.15 ? 'same' : 'gap'), { per: pct(R.per, 1), ever: pct(R.ever, 1), x: fmt(R.ratio, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), A = R.q.A, f = frame(w, h, MG, 0.4, A + 0.6, 0, 1), xs = R.rows.map(r => r.k).filter(k => k === 1 || k % (A > 8 ? 5 : 1) === 0), bw = (f.R - f.L) / (A + 0.2) * 0.7;
    grid(c, f, xs, [0, 0.5, 1], String, v => fmt(v * 100, 0) + '%'); axes(c, f, t('ch2.cv.x'));
    for (const r of R.rows) { c.fillStyle = 'rgba(99,199,230,0.45)'; c.fillRect(f.X(r.k) - bw / 2, f.Y(r.sit), bw, f.B - f.Y(r.sit)); c.fillStyle = C.green; c.fillRect(f.X(r.k) - bw / 2, f.Y(r.pass), bw, f.B - f.Y(r.pass)); }
    curve(c, f, R.rows, r => r.k, r => r.ever, C.gold, 2.6); for (const r of R.rows) { c.fillStyle = C.gold; c.beginPath(); c.arc(f.X(r.k), f.Y(r.ever), 3, 0, 7); c.fill(); }
    key(c, f, [[C.cyan, t('ch2.cv.sit')], [C.green, t('ch2.cv.pass')], [C.gold, t('ch2.cv.ever')]]);
  } });
  onIn(['c2P', 'c2R', 'c2A'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch5: ability and luck ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return;
  const SH = [0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2];
  const read = () => ({ rel: num('c5Q') / 100, s: SH[num('c5S')], k: num('c5K') });
  let one, many;
  function sync() {
    const P = read(); many = M.select(P); one = P.k === 1 ? many : M.select({ rel: P.rel, s: P.s, k: 1 });
    put('#c5Qo', pct(P.rel, 0)); put('#c5So', pct(P.s, P.s < 0.01 ? 1 : 0)); put('#c5Ko', fmt(P.k, 0));
    put('#c5One', pct(one.hit, 0)); put('#c5Many', pct(many.hit, 0)); put('#c5Out', pct(1 - many.hit, 0));
    putHTML('#c5Say', t('ch5.say.' + (P.k === 1 ? 'one' : 'many'), { s: pct(P.s, P.s < 0.01 ? 1 : 0), a: pct(one.hit, 0), b: pct(many.hit, 0), out: pct(1 - many.hit, 0), k: P.k }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, MG, 0, 4, 0, 1), xs = Array.from({ length: 161 }, (_, i) => i / 40);
    grid(c, f, [0, 1, 2, 3, 4], [0, 0.5, 1], v => (v ? '+' + v : '0'), v => fmt(v * 100, 0) + '%'); axes(c, f, t('ch5.cv.x'));
    c.strokeStyle = C.mute; c.lineWidth = 1.8; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(f.X(0), f.Y(0)); c.lineTo(f.X(many.zTop), f.Y(0)); c.lineTo(f.X(many.zTop), f.Y(1)); c.lineTo(f.X(4), f.Y(1)); c.stroke(); c.setLineDash([]);
    curve(c, f, xs, x => x, x => one.at(x), C.gold); if (many !== one) curve(c, f, xs, x => x, x => many.at(x), C.cyan);
    key(c, f, [[C.gold, t('ch5.cv.one')], [C.cyan, t('ch5.cv.many')], [C.mute, t('ch5.cv.ideal')]]);
  } });
  onIn(['c5Q', 'c5S', 'c5K'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch6: regional quotas ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return;
  const read = () => ({ policy: radio('c6pol') || 'pooled', gap: num('c6G') / 100, p: num('c6P') / 100, south: num('c6C') / 100 });
  let R;
  function sync() {
    const P = read(); R = M.regions(P);
    put('#c6Co', fmt(P.south * 100, 0)); put('#c6Go', pct(P.gap, 0)); put('#c6Po', pct(P.p, 0));
    put('#c6S', pct(R.rate.south, 1)); put('#c6N', pct(R.rate.north, 1)); put('#c6W', pct(R.rate.west, 1)); put('#c6M', fmt(R.moved * 100, 0));
    putHTML('#c6Say', t('ch6.say.' + P.policy, { s: pct(R.share.south, 0), n: pct(R.share.north, 0), w: pct(R.share.west, 0), m: fmt(R.moved * 100, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), L = 14, Rr = w - 14, rowH = (h - 34) / 3, X = x => L + (Rr - L) * (x + 3.6) / 7.2;
    M.IDS.forEach((id, i) => {
      const y1 = 8 + rowH * (i + 1) - 6, amp = rowH - 32, dens = x => Math.exp(-Math.pow(x - R.mu[id], 2) / 2);
      const area = (from, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(X(from), y1); for (let x = from; x <= 3.6; x += 0.05) c.lineTo(X(x), y1 - amp * dens(x)); c.lineTo(X(3.6), y1); c.closePath(); c.fill(); };
      area(-3.6, 'rgba(99,199,230,0.28)'); area(R.cut[id], C.gold);
      c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(L, y1); c.lineTo(Rr, y1); c.stroke();
      c.strokeStyle = C.red; c.lineWidth = 2; c.beginPath(); c.moveTo(X(R.cut[id]), y1); c.lineTo(X(R.cut[id]), y1 - amp - 4); c.stroke();
      c.font = FONT; c.textAlign = 'left'; c.fillStyle = C.ink; c.fillText(t('ch6.cv.' + id, { v: pct(R.share[id], 0) }), L, y1 - amp - 14);
    });
    c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch6.cv.x'), Rr, h - 10);
  } });
  onRadio('c6pol', () => { sync(); S.dirty = true; }); onIn(['c6C', 'c6G', 'c6P'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch9: which families count, and how many of them there were ───────── */
(() => {
  const cv = $('#c9Cv'); if (!cv) return;
  const read = () => ({ dyn: radio('c9dyn') || 'ming', def: radio('c9def') || 'AB', w: num('c9W') / 100 });
  let F;
  function sync() {
    F = M.families(read());
    put('#c9Wo', pct(F.q.w, 1)); put('#c9C', pct(F.common, 0)); put('#c9E', pct(F.elite, 0)); put('#c9X', u('x', fmt(F.odds, 0)));
    putHTML('#c9Say', t('ch9.say.both', { c: pct(F.common, 0), x: fmt(F.odds, 0), w: pct(F.q.w, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), L = 14, W = w - 28, bh = Math.min(44, h * 0.17);
    const bar = (y, e, lab) => { c.font = FONT; c.textAlign = 'left'; c.fillStyle = C.ink; c.fillText(lab, L, y - 14); c.fillStyle = C.cyan; c.fillRect(L, y, W, bh); c.fillStyle = C.gold; c.fillRect(L + W * (1 - e), y, W * e, bh); };
    bar(76, F.q.w, t('ch9.cv.pop')); bar(76 + bh + 50, F.elite, t('ch9.cv.jin'));
    key(c, { R: w - 26 }, [[C.cyan, t('ch9.cv.c')], [C.gold, t('ch9.cv.e')]]);
  } });
  onRadio('c9dyn', () => { sync(); S.dirty = true; }); onRadio('c9def', () => { sync(); S.dirty = true; }); onIn(['c9W'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch9: how many relatives are checked ───────── */
(() => {
  const cv = $('#c9kCv'); if (!cv) return;
  const read = () => ({ k: num('c9kK'), rho: num('c9kR') / 100 });
  let K;
  function sync() {
    K = M.kin(read());
    put('#c9kKo', fmt(K.q.k, 0)); put('#c9kRo', fmt(K.q.rho, 2)); put('#c9kN', pct(K.now, 0)); put('#c9kB', pct(K.at(3), 0));
    putHTML('#c9kSay', t('ch9.k.say.' + (K.q.k === 3 ? 'three' : 'more'), { k: K.q.k, b: pct(K.at(3), 0), n: pct(K.now, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, MG, 0, 30, 0, 0.6), ks = Array.from({ length: 28 }, (_, i) => i + 3);
    grid(c, f, [3, 10, 20, 30], [0, 0.2, 0.4, 0.6], String, v => fmt(v * 100, 0) + '%'); axes(c, f, t('ch9.k.cv.x'));
    curve(c, f, ks, k => k, k => K.at(k), C.cyan);
    const dot = (k, col) => { c.fillStyle = col; c.beginPath(); c.arc(f.X(k), f.Y(K.at(k)), 6, 0, 7); c.fill(); }; dot(3, C.gold); if (K.q.k !== 3) dot(K.q.k, C.red);
    key(c, f, [[C.gold, t('ch9.k.cv.ho')], [C.red, t('ch9.k.cv.now')], [C.cyan, t('ch9.k.cv.curve')]]);
  } });
  onIn(['c9kK', 'c9kR'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
