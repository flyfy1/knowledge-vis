/* How do kidneys work: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.KidneyModels;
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

const pc = (v, d = 0) => u('pct', fmt(v * 100, d)), one = v => fmt(v, Math.abs(v - Math.round(v)) < 0.05 ? 0 : 1);

/* ───────── ch1: two designs and a waste nobody has met ───────── */
(() => {
  const cv = $('#c1Cv'), B = M.BODY; let Q = null, dump = false;
  function sync() {
    dump = radio('c1d') === 'dump'; const F = num('c1F'); Q = M.stranger({ design: dump ? 'dump' : 'pick', F });
    put('#c1Fo', u('l', fmt(F))); document.getElementById('c1F').disabled = !dump;
    put('#c1e', fmt(Q.end)); put('#c1k', fmt(Q.known)); put('#c1b', dump ? u('l', fmt(Q.back)) : t('u.na')); put('#c1s', dump ? u('kg', fmt(Q.salt, 1)) : t('u.na'));
    putHTML('#c1Say', t('ch1.say.' + (dump ? 'dump' : 'pick'), { e: fmt(Q.end), p: fmt(Q.plateau), w: fmt(Q.back), s: fmt(Q.salt, 1) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = frame(w, h, [34, 14, 40, 46], 0, B.days, 0, dump ? 80 : 1250), p = [];
      grid(c, f, [0, 2, 4, 6, 8, 10, 12, 14], dump ? [0, 20, 40, 60, 80] : [0, 400, 800, 1200], x => fmt(x), y => fmt(y));
      c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch1.cv.x'), f.R, f.B + 30); c.textAlign = 'left'; c.fillText(t('ch1.cv.y'), 4, 12);
      for (let i = 0; i <= 280; i++) p.push([i / 20, Q.at(i / 20)]);
      curve(c, f, [[0, Q.known], [B.days, Q.known]], C.green, 2.4); curve(c, f, p, C.red, 3);
      legend(c, { L: f.L, R: w, T: f.T }, [[C.green, t('ch1.cv.old')], [C.red, t('ch1.cv.new')]]);
    }
  });
  const go = () => { sync(); S.dirty = true; }; onRadio('c1d', go); onIn(['c1F'], go); langHooks.push(sync); sync();
})();

/* ───────── ch4: filtered, taken back, pushed in ───────── */
(() => {
  const cv = $('#c4Cv'); let Q = null;
  function sync() {
    const b = num('c4B') / 100, s = num('c4S') / 100; Q = M.streams({ back: b, push: s });
    const now = Object.keys(M.SUBST).find(k => Math.abs(M.SUBST[k].back - b) < 1e-9 && Math.abs(M.SUBST[k].push - s) < 1e-9); $$('input[name="c4p"]').forEach(e => { e.checked = e.value === now; });
    put('#c4Bo', pc(b)); put('#c4So', pc(s)); put('#c4f', one(Q.filtered)); put('#c4b', one(Q.returned)); put('#c4s', one(Q.pushed)); put('#c4c', u('ld', one(Q.clear)));
    const d = Q.clear - Q.gfr; putHTML('#c4Say', t('ch4.say.' + (Q.clear < 1e-9 ? 'zero' : Math.abs(d) < 0.5 ? 'equal' : d < 0 ? 'less' : 'more'), { c: one(Q.clear), g: fmt(Q.gfr) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), k = 0.36, th = v => (v <= 0.01 ? 0 : Math.max(1.5, v * k)), y1 = 34, y2 = h - 62, xf = w * 0.15, xb = w * 0.40, xs = w * 0.68, end = w - 10;
      const band = (x0, x1, y, v, col) => { c.fillStyle = col; c.fillRect(x0, y, x1 - x0, th(v)); }, blood = 'rgba(240,122,109,.75)', gold = 'rgba(233,185,73,.8)';
      const left = 100 - Q.filtered, mid = left + Q.returned;
      band(6, xf, y1, 100, blood); band(xf, xb, y1, left, blood); band(xb, xs, y1, mid, blood); band(xs, end, y1, Q.vein, blood);
      const in1 = Q.filtered - Q.returned; band(xf, xb, y2, Q.filtered, gold); band(xb, xs, y2, in1, gold); band(xs, end, y2, Q.out, gold);
      arrow(c, xf, y1 + th(left), xf, y2 + 1, C.gold, th(Q.filtered)); if (Q.returned > 0.01) arrow(c, xb, y2, xb, y1 + th(mid), C.cyan, th(Q.returned)); if (Q.pushed > 0.01) arrow(c, xs, y1 + th(Q.vein), xs, y2 + 1, C.violet, th(Q.pushed));
      const lab = (s, x, y, col, al) => { c.fillStyle = col; c.textAlign = al || 'left'; c.fillText(s, x, y); }, my = (y1 + 36 + y2) / 2;
      lab(t('ch4.cv.in'), 6, 16, C.red); lab(t('ch4.cv.vein', { v: one(Q.vein) }), end, 16, C.red, 'right'); lab(t('ch4.cv.f', { v: one(Q.filtered) }), xf + 9, my, C.gold);
      if (Q.returned > 0.01) lab(t('ch4.cv.b', { v: one(Q.returned) }), xb + 9, my, C.cyan); if (Q.pushed > 0.01) lab(t('ch4.cv.s', { v: one(Q.pushed) }), xs + th(Q.pushed) / 2 + 6, my, C.violet);
      lab(t('ch4.cv.out', { v: one(Q.out) }), end, y2 + 48, C.gold, 'right');
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c4B', 'c4S'], go);
  onRadio('c4p', () => { const q = M.SUBST[radio('c4p')]; setv('c4B', q.back * 100); setv('c4S', q.push * 100); go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch5: the hairpin, step by step ───────── */
(() => {
  const cv = $('#c5Cv'); let k = 0, s = null, hist = [], n = 4, d = 200;
  const tip = q => Math.max(q.d[q.n - 1], q.a[q.n - 1]);
  function sync() {
    n = num('c5N'); d = num('c5D'); s = M.loopNew(n); hist = [[0, 300]]; for (let i = 1; i <= k; i++) { s = M.loopStep(s, d); hist.push([i / 2, tip(s)]); }
    const T = tip(s), m = M.loopLimit(n, d); put('#c5Do', u('osm', fmt(d))); put('#c5No', fmt(n)); put('#c5r', t('ch5.rounds', { v: fmt(k / 2, k % 2) })); put('#c5t', u('osm', fmt(T))); put('#c5l', u('osm', fmt(m)));
    putHTML('#c5Say', t('ch5.say.' + (d === 0 ? 'zero' : k === 0 ? 'start' : T >= 300 + 0.95 * n * d ? 'near' : 'up'), { t: fmt(T), m: fmt(m), n: fmt(n), d: fmt(d), g: fmt(n * d) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), cw = Math.min(64, w * 0.17), x0 = 8, y0 = 30, H = h - y0 - 14, ch = H / n;
      const cell = (x, i, v) => { const q = Math.max(0, Math.min(1, (v - 150) / 1200)); c.fillStyle = `rgba(233,185,73,${(0.08 + 0.8 * q).toFixed(3)})`; c.fillRect(x, y0 + i * ch + 1, cw, ch - 2); c.fillStyle = q > 0.45 ? '#0c0e13' : C.ink; c.textAlign = 'center'; c.fillText(fmt(v), x + cw / 2, y0 + (i + 0.5) * ch); };
      for (let i = 0; i < n; i++) { cell(x0, i, s.d[i]); cell(x0 + cw + 4, i, s.a[i]); }
      c.fillStyle = C.cyan; c.textAlign = 'center'; c.fillText(t('ch5.cv.down'), x0 + cw / 2, 14); c.fillStyle = C.gold; c.fillText(t('ch5.cv.up'), x0 + cw * 1.5 + 4, 14);
      const L0 = x0 + cw * 2 + 12, m = M.loopLimit(n, d), xm = Math.max(10, Math.ceil(k / 20) * 10), f = frame(w, h, [50, 12, 40, L0 + 38], 0, xm, 200, 1600);
      grid(c, f, w < 420 ? [0, xm] : [0, xm / 2, xm], [300, 900, 1500], x => fmt(x), y => fmt(y)); c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch5.cv.x'), f.R, f.B + 29);
      curve(c, f, [[0, m], [xm, m]], C.cyan, 1.6, [5, 5]); curve(c, f, hist, C.gold, 2.8); const e = hist[hist.length - 1]; dot(c, f.X(e[0]), f.Y(e[1]), 4.5, C.gold);
      legend(c, { L: L0 + 4, R: w, T: 2 }, [[C.gold, t('ch5.cv.tip')], [C.cyan, t('ch5.cv.lim')]]);
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c5D', 'c5N'], go); $('#c5Step').addEventListener('click', () => { k = Math.min(k + 1, 400); go(); }); $('#c5Run').addEventListener('click', () => { k = Math.min(k + 20, 400); go(); }); $('#c5Reset').addEventListener('click', () => { k = 0; go(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch6: the collecting duct ───────── */
(() => {
  const cv = $('#c6Cv'); let Q = null, tip = 1200;
  function sync() {
    const h = num('c6H') / 100; tip = num('c6T'); Q = M.duct({ h, tip }); const full = Q.c > 0.96 * tip;
    const all = Q.urine + Q.back, x = v => fmt(v / 300, 1), left = pc(Q.urine / all), got = pc(Q.back / all); // shares and multiples of blood: nothing a reader can measure on themselves
    put('#c6Ho', pc(h)); put('#c6To', x(tip)); put('#c6u', left); put('#c6c', x(Q.c)); put('#c6b', got);
    putHTML('#c6Say', t('ch6.say.' + (h === 0 ? 'none' : full ? 'full' : 'part'), { b: got, u: left, c: x(Q.c), t: x(tip) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = frame(w, h, [34, 14, 82, 46], 0, 1, 0, 1300);
      grid(c, f, [], [0, 300, 600, 900, 1200], null, y => fmt(y / 300)); axes(c, f); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch6.cv.y'), 4, 12); c.textAlign = 'right'; c.fillText(t('ch6.cv.x'), f.R, f.B + 14);
      curve(c, f, Q.pts.map(p => [p[0], p[2]]), C.mute, 1.8, [6, 5]); curve(c, f, Q.pts.map(p => [p[0], p[1]]), C.gold, 3);
      const y = f.B + 58, k = 20 / 12; c.fillStyle = 'rgba(99,199,230,.75)'; c.beginPath(); Q.pts.forEach((p, i) => { const q = M.DUCT.waste / p[1] * k; i ? c.lineTo(f.X(p[0]), y - q) : c.moveTo(f.X(p[0]), y - q); }); for (let i = Q.pts.length - 1; i >= 0; i--) c.lineTo(f.X(Q.pts[i][0]), y + M.DUCT.waste / Q.pts[i][1] * k * 0.1 + 0.5); c.closePath(); c.fill();
      c.fillStyle = C.cyan; c.textAlign = 'left'; c.fillText(t('ch6.cv.left'), f.L, f.B + 28);
      legend(c, { L: f.L, R: w, T: f.T }, [[C.mute, t('ch6.cv.env')], [C.gold, t('ch6.cv.in')]]);
    }
  });
  onIn(['c6H', 'c6T'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch9: nephrons switched off ───────── */
(() => {
  const cv = $('#c9Cv'), N = 200, order = []; { let r = 7; const a = Array.from({ length: N }, (_, i) => i); for (let i = N - 1; i > 0; i--) { r = (r * 16807) % 2147483647; const j = r % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } a.forEach((v, i) => { order[v] = i; }); }
  let s = 1, on = true, Q = null;
  const step = q => M.reserve({ share: q - 0.05, harder: on }).level - M.reserve({ share: q, harder: on }).level;
  function sync() {
    s = num('c9S') / 20; on = $('#c9H').checked; Q = M.reserve({ share: s, harder: on }); const end = s < 0.06, more = end ? 0 : step(s) / step(1), m = u('x', fmt(more, more < 9.95 ? 1 : 0));
    put('#c9So', u('bat', fmt(s * 20))); put('#c9e', '+' + pc(Q.extra)); put('#c9l', end ? t('u.na') : m);
    putHTML('#c9Say', t('ch9.say.' + (s > 0.99 ? 'all' : end ? 'last' : step(s) >= 0.5 ? 'steep' : 'some'), { s: fmt(s * 20), n: m }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), col = 40, g = (w - 16) / col, r = Math.min(g * 0.34, 5) , live = Math.round(s * N), gy = Math.min(g, 15);
      for (let i = 0; i < N; i++) { const x = 8 + (i % col + 0.5) * g, y = 6 + (Math.floor(i / col) + 0.5) * gy; dot(c, x, y, order[i] < live ? r * (1 + Q.extra * 0.5) : r * 0.8, order[i] < live ? C.gold : C.dimfill); }
      const top = 6 + 5 * gy + 40, f = frame(w, h, [top, 18, 42, 18], 1, 0.05, 0, 20), p = []; grid(c, f, [1, 0.75, 0.5, 0.25, 0.05], [], x => fmt(x * 20), null); axes(c, f);
      c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch9.cv.y'), 4, top - 18); c.textAlign = 'right'; c.fillText(t('ch9.cv.x'), f.R, f.B + 32);
      for (let i = 0; i <= 190; i++) { const q = 1 - i * 0.005; p.push([q, M.reserve({ share: q, harder: on }).level]); } curve(c, f, [[1, 1], [0.05, 1]], C.mute, 1.4, [5, 5]); curve(c, f, p, C.red, 3); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch9.cv.start'), f.L + 8, f.Y(1) - 24); dot(c, f.X(s), f.Y(Q.level), 6, C.gold);
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c9S'], go); $('#c9H').addEventListener('change', go); langHooks.push(sync); sync();
})();

/* ───────── ch10: one session, one week ───────── */
(() => {
  const cv = $('#c10Cv'); let Q = null, wk = false;
  function sync() {
    const k = num('c10K'), o = { K: M.DIAL.K * k, link: M.DIAL[radio('c10w')] }; wk = radio('c10v') === 'week'; Q = wk ? M.week(o) : M.dialyse(o); put('#c10Ko', u('x', fmt(k, 1)));
    (wk ? ['m', 'kd'] : ['g', 'r']).forEach((n, i) => put('#c10l' + 'ab'[i], t('ch10.read.' + n)));
    /* ratios only: "percent of the start" is what dialysis patients get on their own reports (urea reduction) */
    const r = wk ? 0 : Q.pts.reduce((a, p) => (Math.abs(p[0] - 5) < Math.abs(a[0] - 5) ? p : a))[1], v = wk ? [u('h', fmt(3 * M.DIAL.hours)), u('h', fmt(168))] : [u('x', fmt(Q.end.t / Q.end.b, 1)), pc((r - Q.end.b) / (100 - Q.end.b))]; v.forEach((x, i) => put('#c10' + 'ab'[i], x));
    putHTML('#c10Say', wk ? t('ch10.say.week') : t('ch10.say.one', { g: v[0], r: v[1] }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = frame(w, h, [54, 14, 40, 40], 0, wk ? 7 : 6, 0, 105);
      if (!wk) { c.fillStyle = 'rgba(99,199,230,.09)'; c.fillRect(f.X(0), f.T, f.X(4) - f.X(0), f.B - f.T); }
      grid(c, f, wk ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 1, 2, 3, 4, 5, 6], [0, 25, 50, 75, 100], x => fmt(x), () => ''); c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t(wk ? 'ch10.cv.xd' : 'ch10.cv.xh'), f.R, f.B + 30); c.textAlign = 'left'; c.fillText(t('ch10.cv.y'), 4, 12);
      if (!wk) { c.fillStyle = C.cyan; c.textAlign = 'left'; c.fillText(t('ch10.cv.on'), f.X(0) + 8, f.B - 12); }
      curve(c, f, Q.pts.map(p => [p[0], p[2]]), C.gold, 2.4); curve(c, f, Q.pts.map(p => [p[0], p[1]]), C.red, 2.8); if (wk) curve(c, f, [[0, Q.kidney], [7, Q.kidney]], C.green, 2.4, [6, 5]);
      legend(c, { L: 0, R: w, T: 22 }, [[C.red, t('ch10.cv.b')], [C.gold, t('ch10.cv.t')]].concat(wk ? [[C.green, t('ch10.cv.k')]] : []));
    }
  });
  const go = () => { sync(); S.dirty = true; }; onRadio('c10w', go); onRadio('c10v', go); onIn(['c10K'], go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
