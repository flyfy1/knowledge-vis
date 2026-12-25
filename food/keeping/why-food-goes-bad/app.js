/* Why does food spoil: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md).
   No model here takes a reader's own food or returns a verdict about it. */
(() => {
'use strict';
const M = window.KeepModels;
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

/* chart helpers */
function frame(w, h, m, x0, x1, y0, y1) {
  const L = m[3], R = w - m[1], T = m[0], B = h - m[2];
  const f = { L, R, T, B, x0, x1, y0, y1 };
  f.X = x => L + (R - L) * (x - f.x0) / (f.x1 - f.x0); f.Y = y => B - (B - T) * (y - f.y0) / (f.y1 - f.y0);
  return f;
}
function grid(c, f, xs, ys, xf, yf) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yf(y), f.L - 8, yy); }
  for (const x of xs) { const xx = f.X(x); c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke(); c.textAlign = 'center'; c.fillText(xf(x), xx, f.B + 14); }
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
}
function curve(c, f, pts, col, wid, dash) {
  if (pts.length < 2) return;
  c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T + 1); c.clip();
  c.strokeStyle = col; c.lineWidth = wid; if (dash) c.setLineDash(dash);
  c.beginPath(); pts.forEach((p, i) => { const x = f.X(p[0]), y = f.Y(p[1]); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); c.restore();
}
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const axisLabels = (c, f, xLab, yLab) => { c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 30); c.textAlign = 'left'; c.fillText(yLab, 4, 10); };
// a key inside the drawing only where it fits without crossing the curves
const key = (c, f, s) => { if (c.measureText(s).width > (f.R - f.L) - 12) return; c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(s, f.L + 4, f.T + 10); };
const days = v => isFinite(v) ? u('d', fmt(v, 1)) : t('na');

/* ───────── ch3: the same job, two published models ───────── */
(() => {
  const cv = $('#c3Cv');
  function sync() {
    const T = num('c3T'), N0 = num('c3N');
    const mine = M.shelf(T, N0), efsa = (T >= 1 && T <= 7) ? M.efsaDays(T, N0) : null;
    put('#c3To', u('deg', fmt(T, 1))); put('#c3No', u('log', fmt(N0, 1)));
    put('#c3r', u('logday', fmt(M.logsPerDay(T), 2))); put('#c3d', u('h', fmt(M.doubleHours(T), 1)));
    put('#c3m', days(mine)); put('#c3e', efsa ? days(efsa) : t('ch3.read.out'));
    const key = !efsa ? (T > 7 ? 'above' : 'below') : (mine / efsa > 1.8 ? 'far' : 'near');
    putHTML('#c3Say', t('ch3.say.' + key, { T: u('deg', fmt(T, 1)), m: days(mine), e: efsa ? days(efsa) : t('na'), x: fmt(efsa ? mine / efsa : 0, 1) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = frame(w, h, [20, 16, 44, 46], -1, 25, 0, 30);
      grid(c, f, [0, 5, 10, 15, 20, 25], [0, 10, 20, 30], x => fmt(x), y => String(y));
      axisLabels(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      const N0 = num('c3N'), a = [], b = [];
      for (let i = 0; i <= 260; i++) { const T = -1 + 26 * i / 260; const d = M.shelf(T, N0); if (isFinite(d)) a.push([T, Math.min(d, 40)]); }
      for (let i = 0; i <= 120; i++) { const T = 1 + 6 * i / 120; b.push([T, M.efsaDays(T, N0)]); }
      curve(c, f, a, C.gold, 3); curve(c, f, b, C.cyan, 3);
      const T = num('c3T'), x = f.X(T);
      c.strokeStyle = C.mute; c.lineWidth = 1; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(x, f.T); c.lineTo(x, f.B); c.stroke(); c.setLineDash([]);
      const dm = M.shelf(T, N0); if (isFinite(dm) && dm <= 30) dot(c, x, f.Y(dm), 6, C.gold);
      if (T >= 1 && T <= 7) dot(c, x, f.Y(M.efsaDays(T, N0)), 5, C.cyan);
    }
  });
  const go = () => { sync(); S.dirty = true; };
  ['c3T', 'c3N'].forEach(id => document.getElementById(id).addEventListener('input', go));
  langHooks.push(sync); sync();
})();

/* ───────── ch8: one date for a whole batch ───────── */
(() => {
  const cv = $('#c8Cv'); let seed = 23, P = [];
  function opts() { return { n0: 2, sdN0: num('c8S'), T: num('c8T'), sdT: 1.5 }; }
  function sync() {
    const d = num('c8D'), o = opts(), share = M.batch(d, o);
    P = M.packs(d, seed, 240, o);
    put('#c8Do', u('d', fmt(d))); put('#c8So', fmt(o.sdN0, 2)); put('#c8To', u('deg', fmt(o.T, 1)));
    put('#c8s', u('pct', fmt(share * 100, 1))); put('#c8c', fmt(P.filter(p => p.end >= 7).length) + ' / ' + fmt(P.length));
    put('#c8a', u('d', fmt(M.dateFor(0.01, o), 1))); put('#c8b', u('d', fmt(M.dateFor(0.05, o), 1)));
    const key = share < 0.005 ? 'tiny' : share > 0.5 ? 'most' : o.sdN0 < 0.1 ? 'uniform' : 'mid';
    putHTML('#c8Say', t('ch8.say.' + key, { s: u('pct', fmt(share * 100, 1)), d: fmt(d),   // the day numbers carry their unit in the sentence
      a: fmt(M.dateFor(0.01, o), 1), b: fmt(M.dateFor(0.05, o), 1) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), lo = 0, hi = 11, f = frame(w, h, [34, 14, 44, 24], lo, hi, 0, 1);
      grid(c, f, [0, 2, 4, 6, 8, 10], [], x => fmt(x), y => y);
      c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch8.cv.x'), f.R, f.B + 30);
      const step = 0.25, bins = {}; let most = 1;
      for (const p of P) { const b = Math.floor(p.end / step); (bins[b] = bins[b] || []).push(p); most = Math.max(most, bins[b].length); }
      const cw = (f.R - f.L) / (hi - lo) * step, r = Math.min(cw * 0.45, 5.5, (f.B - f.T) / most / 2);
      for (const b in bins) bins[b].forEach((p, i) => dot(c, f.X((Number(b) + 0.5) * step), f.B - r - 1 - i * r * 2, r * 0.9, p.end >= 7 ? C.red : C.dimfill));
      const x = f.X(7);
      c.strokeStyle = C.red; c.lineWidth = 2; c.beginPath(); c.moveTo(x, f.T - 12); c.lineTo(x, f.B); c.stroke();
      const lineLab = t('ch8.cv.line'), okLab = t('ch8.cv.ok');
      c.fillStyle = C.red; c.textAlign = 'right'; c.fillText(lineLab, x - 6, f.T - 18);
      // the "not there yet" label only where it cannot run into the line's own label
      if (f.L + 4 + c.measureText(okLab).width < x - 10 - c.measureText(lineLab).width) {
        c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(okLab, f.L + 4, f.T - 18);
      }
    }
  });
  const go = () => { sync(); S.dirty = true; };
  ['c8D', 'c8S', 'c8T'].forEach(id => document.getElementById(id).addEventListener('input', go));
  $('#c8Go').addEventListener('click', () => { seed += 11; go(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch9: a day in the life of one carton ───────── */
(() => {
  const cv = $('#c9Cv'); let R = null;
  function steps() {
    const bag = num('c9B'), warm = num('c9W'), fr = num('c9F');
    return [{ key: 'shop', T: 4, h: 0.5 }, { key: 'bag', T: warm, h: bag }, { key: 'door', T: Math.min(warm, fr + 5), h: 2 }, { key: 'fridge', T: fr, h: 44 }];
  }
  function sync() {
    const s = steps(); R = M.chain(s);
    const bagLogs = R.per[1].logs;
    put('#c9Bo', u('h', fmt(num('c9B'), 2))); put('#c9Wo', u('deg', fmt(num('c9W'), 0))); put('#c9Fo', u('deg', fmt(num('c9F'), 1)));
    put('#c9l', u('log', fmt(R.logs, 2))); put('#c9b', u('log', fmt(bagLogs, 2)));
    put('#c9e', u('h', fmt(bagLogs / M.logsPerDay(num('c9F')) * 24, 1)));
    put('#c9s', u('pct', fmt(R.ofShelf * 100, 0)));
    const share = R.logs > 0 ? bagLogs / R.logs : 0;
    const key = num('c9B') === 0 ? 'none' : share > 0.5 ? 'bagwins' : share > 0.2 ? 'bagbig' : 'fridgewins';
    const vars = { b: u('log', fmt(bagLogs, 2)), tot: u('log', fmt(R.logs, 2)),
      e: u('h', fmt(bagLogs / M.logsPerDay(num('c9F')) * 24, 1)), s: u('pct', fmt(share * 100, 0)),
      F: u('deg', fmt(num('c9F'), 1)) };
    // past the agencies' two hours, and past the temperature they require of a fridge, the reader is told so
    putHTML('#c9Say', t('ch9.say.' + key, vars) + (num('c9B') >= 2 ? ' ' + t('ch9.say.past', vars) : '')
      + (num('c9F') > 5 ? ' ' + t('ch9.say.warm', vars) : ''));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), tot = R.hours, f = frame(w, h, [24, 44, 44, 42], 0, tot, 0, 36);
      grid(c, f, [0, 12, 24, 36, 48].filter(x => x <= tot), [0, 10, 20, 30], x => fmt(x), y => String(y));
      axisLabels(c, f, t('ch9.cv.x'), t('ch9.cv.y'));
      let x = 0; const pts = [];
      for (const p of R.per) { pts.push([x, p.T]); x += p.h; pts.push([x, p.T]); }
      curve(c, f, pts, C.gold, 3);
      const maxLogs = Math.max(0.6, R.logs); let acc = 0, gx = 0; const g = [[0, 0]];
      for (const p of R.per) { acc += p.logs; gx += p.h; g.push([gx, acc / maxLogs * 36]); }
      curve(c, f, g, C.cyan, 2.4, [6, 4]);
      c.fillStyle = C.cyan; c.textAlign = 'right';
      c.fillText(u('log', fmt(R.logs, 2)), f.R - 2, f.Y(36) + 12);
      key(c, f, t('ch9.cv.key'));
    }
  });
  const go = () => { sync(); S.dirty = true; };
  ['c9B', 'c9W', 'c9F'].forEach(id => document.getElementById(id).addEventListener('input', go));
  langHooks.push(sync); sync();
})();

/* ───────── ch9b: the power goes off ───────── */
(() => {
  const cv = $('#cpCv'); let Q = null;
  function sync() {
    const hrs = num('cpH'), room = num('cpR'), tau = num('cpT');
    Q = M.outage(hrs, { Tout: room, tau: tau });
    put('#cpHo', u('h', fmt(hrs, 0))); put('#cpRo', u('deg', fmt(room, 0))); put('#cpTo', u('h', fmt(tau, 0)));
    put('#cpt', u('deg', fmt(Q.Tend, 1))); put('#cpl', u('log', fmt(Q.logsEnd, 2)));
    put('#cpe', u('h', fmt(Q.fridgeDays * 24, 1)));
    // "early" claims the inside is still cold, so it must agree with the thermometer as well as with the curve
    const key = Q.Tend > room - 1.5 ? 'arrived' : (Q.logsEnd < 0.3 && Q.Tend < 10) ? 'early' : 'rising';
    const vars = { T: u('deg', fmt(Q.Tend, 1)), l: u('log', fmt(Q.logsEnd, 2)),
      e: u('h', fmt(Q.fridgeDays * 24, 1)), h: u('h', fmt(hrs, 0)) };
    // once the FDA's four hours are up the reader is told so, whatever the curve says
    putHTML('#cpSay', t('ch9.b.say.' + key, vars) + (hrs >= 4 ? ' ' + t('ch9.b.say.past', vars) : ''));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), span = 36, f = frame(w, h, [24, 44, 44, 42], 0, span, 0, 36);
      grid(c, f, [0, 6, 12, 18, 24, 30, 36], [0, 10, 20, 30], x => fmt(x), y => String(y));
      axisLabels(c, f, t('ch9.b.cv.x'), t('ch9.b.cv.y'));
      const a = [], g = [], top = Math.max(1, Q.logs(span));
      for (let i = 0; i <= 200; i++) { const x = span * i / 200; a.push([x, Q.T(x)]); g.push([x, Q.logs(x) / top * 36]); }
      curve(c, f, a, C.red, 3); curve(c, f, g, C.cyan, 2.4, [6, 4]);
      const hrs = num('cpH'), x = f.X(hrs);
      c.strokeStyle = C.mute; c.lineWidth = 1; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(x, f.T); c.lineTo(x, f.B); c.stroke(); c.setLineDash([]);
      dot(c, x, f.Y(Q.Tend), 6, C.red); dot(c, x, f.Y(Q.logsEnd / top * 36), 5, C.cyan);
      key(c, f, t('ch9.b.cv.key', { l: fmt(top, 2) }));
    }
  });
  const go = () => { sync(); S.dirty = true; };
  ['cpH', 'cpR', 'cpT'].forEach(id => document.getElementById(id).addEventListener('input', go));
  langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
