/* The raven paradox: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.RavenModels;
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
const tint = (sel, k) => { const e = $(sel); if (e) e.className = k; };
const num = id => Number(document.getElementById(id).value);
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));

/* chart helpers */
function frame(w, h, m, x0, x1, y0, y1) {
  const L = m[3], R = w - m[1], T = m[0], B = h - m[2];
  return { L, R, T, B, X: x => L + (R - L) * (x - x0) / (x1 - x0), Y: y => B - (B - T) * (y - y0) / (y1 - y0) };
}
function legend(c, x0, y, right, items) {
  let x = x0; c.textAlign = 'left';
  for (const [col, label] of items) {
    const w = c.measureText(label).width + 30; if (x + w > right && x > x0) { x = x0; y += 18; }
    c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w;
  }
  return y;                                                                  // the last row, so that the chart can start below it
}
const dot = (c, x, y, col, r = 4) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const path = (c, pts, col, w = 2.4, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]); };
const KIND = { for: C.green, none: C.mute, against: C.red, out: C.red };
const TONE = { for: 'n', none: '', against: 'r', out: 'r' };
const X = f => u('x', M.times(f.num, f.den)), X2 = ([a, b]) => u('x', M.times(a, b)), tone2 = ([a, b]) => TONE[M.side(a, b)];
/* a plain ratio above 1, never shown as 1 */
const ratio = x => (x >= 100 ? M.group(x) : x >= 1.1 ? M.trim(fmt(x, 1)) : M.trim(fmt(x, 3)));
const P = (p, left) => u('pct', M.pct(p, left));
/* the numbers under an axis that grows tenfold at each mark */
function tens(c, f, top, step) {
  c.lineWidth = 1; for (let e = 0; e <= top; e++) { c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.X(e), f.T); c.lineTo(f.X(e), f.B); c.stroke(); }
  c.fillStyle = C.mute; c.textAlign = 'center'; for (let e = 0; e <= top; e += step) c.fillText(e === 6 ? t('u.mil') : e === 9 ? t('u.bil') : M.group(10 ** e), f.X(e) - (e === top ? 14 : 0), f.B + 14);
}
function levels(c, f, ys) { c.lineWidth = 1; ys.forEach(y => { c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(Math.round(y * 100) + '%', f.L - 7, f.Y(y)); }); }

/* ───────── ch4: what one find is worth ───────── */
(() => {
  let R, N, f, s, w; const read = () => { R = M.RS[num('c4R')]; N = M.NS[num('c4N')]; f = M.FS[num('c4F')]; s = M.SURE[num('c4S')]; w = M.worth(R, N, f); };
  function sync() {
    read(); put('#c4Ro', M.group(R)); put('#c4No', M.group(N)); put('#c4Fo', u('pct', f)); put('#c4So', P(s)); put('#c4A', X2(w.raven)); put('#c4B', X2(w.apple)); put('#c4C', M.group(M.need(s, w.lr))); put('#c4D', M.group(M.need(s, w.la)));
    putHTML('#c4Say', t('ch4.say.' + w.more, { x: ratio(w.more === 'apple' ? 1 / w.perRaven : w.perRaven) }));
  }
  const S = reg($('#c4Cv'), { draw() {
    read(); const { c, w: W, h } = fit($('#c4Cv')), low = legend(c, 8, 31, W, [[C.gold, t('ch4.cv.raven')], [C.green, t('ch4.cv.apple')]]), F = frame(W, h, [low + 21, 16, 44, 46], 0, 10, 0.5, 1); levels(c, F, [0.5, 0.75, 1]); tens(c, F, 10, 3);
    c.textAlign = 'right'; c.fillStyle = C.mute; c.fillText(t('ch4.cv.x'), F.R, F.B + 32); c.textAlign = 'left'; c.fillText(t('ch4.cv.y'), 6, 11);
    path(c, [[F.L, F.Y(s)], [F.R, F.Y(s)]], C.violet, 1.4, [5, 4]);
    [[w.la, C.green, 4], [w.lr, C.gold, 2.2]].forEach(([l, col, th]) => { const p = []; for (let i = 0; i <= 200; i++) p.push([F.X(i / 20), F.Y(M.belief(10 ** (i / 20), l))]); path(c, p, col, th); const n = M.need(s, l); dot(c, F.X(Math.min(10, Math.log10(n))), F.Y(M.belief(n, l)), col, 5); });
  } });
  onIn(['c4R', 'c4N', 'c4F', 'c4S'], () => { sync(); S.dirty = true; }); langHooks.push(sync);
})();

/* ───────── ch5: the same finds, four ways of looking ───────── */
(() => {
  const WORLD = { big: [100, 1000000, 100000], small: [10, 40, 20] }; let how, keep, Q;
  const read = () => { how = radio('c5H'); keep = radio('c5K'); const [R, N, K] = WORLD[radio('c5Z')]; Q = M.finds(R, N, K, R * num('c5F') / 100, how, keep); };
  function sync() {
    read(); put('#c5Fo', u('pct', num('c5F'))); $$('input[name="c5K"]').forEach(e => { e.disabled = how !== 'all'; });
    [['#c5A', 'apple'], ['#c5B', 'black'], ['#c5C', 'cat']].forEach(([id, k]) => { put(id, Q[k] ? X(Q[k]) : t('ch5.never')); tint(id, Q[k] ? TONE[Q[k].side] : ''); });
    putHTML('#c5Say', t('ch5.say.' + (how === 'all' ? keep : how)));
  }
  const S = reg($('#c5Cv'), { draw() {
    read(); const { c, w, h } = fit($('#c5Cv')), g = 8, bw = (w - 3 * g) / 2, bh = (h - 3 * g) / 2;
    [['black', 0, 0], ['white', 1, 0], ['cat', 0, 1], ['apple', 1, 1]].forEach(([k, i, j]) => {
      const x = g + i * (bw + g), y = g + j * (bh + g), q = Q[k], col = q ? KIND[q.side] : C.dimfill; c.setLineDash(q ? [] : [5, 5]); c.strokeStyle = col; c.lineWidth = q ? 2 : 1.4; c.fillStyle = q ? '#1a1f2b' : C.bg; c.fillRect(x, y, bw, bh); c.strokeRect(x, y, bw, bh); c.setLineDash([]);
      c.textAlign = 'center'; const m = x + bw / 2, n = y + bh / 2; c.fillStyle = q ? C.ink : C.mute; c.fillText(t('kind.' + k), m, n - 34);
      if (!q) { c.fillText(t('ch5.never'), m, n + 4); return; }
      c.font = FONT.replace('12px', (bw < 170 ? '600 17px' : '600 22px')); c.fillStyle = col === C.mute ? C.ink : col; c.fillText(X(q), m, n); c.font = FONT; c.fillText(t('ch5.cv.' + q.side), m, n + 30);
    });
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c5F'], go); ['c5H', 'c5K', 'c5Z'].forEach(k => onRadio(k, go)); langHooks.push(sync);
})();

/* ───────── ch6: Good's two worlds ───────── */
(() => {
  let B, W, how, Q; const read = () => { B = M.GB[num('c6B')]; W = M.GW[num('c6W')]; how = radio('c6H'); Q = M.good(B, W, how); };
  function sync() {
    read(); put('#c6Bo', M.group(B)); put('#c6Wo', M.group(W)); [['#c6A', Q.crow], ['#c6D', Q.black], ['#c6E', Q.both]].forEach(([id, q]) => { put(id, X2(q)); tint(id, tone2(q)); }); put('#c6I', X2([Q.both[1], Q.both[0]]));
    putHTML('#c6Say', t('ch6.say.' + (how === 'crows' ? 'crows' : Q.side)));
  }
  const S = reg($('#c6Cv'), { draw() {
    read(); const { c, w, h } = fit($('#c6Cv')), top = 3, f = frame(w, h, [32, 14, 10, 14], -top, top, 0, 3), mid = f.X(0); c.lineWidth = 1;
    for (let e = -top; e <= top; e++) { c.strokeStyle = e ? C.grid : C.dimfill; c.beginPath(); c.moveTo(f.X(e), f.T); c.lineTo(f.X(e), f.B); c.stroke(); }
    c.fillStyle = C.red; c.textAlign = 'left'; c.fillText('← ' + t('ch6.cv.left'), f.L, 14); c.fillStyle = C.green; c.textAlign = 'right'; c.fillText(t('ch6.cv.right') + ' →', f.R, 14);
    [['crow', Q.crow], ['black', Q.black], ['sum', Q.both]].forEach(([k, q], i) => {
      const y = f.T + 6 + i * (f.B - f.T) / 3, x = f.X(Math.log10(q[0] / q[1])), col = KIND[M.side(q[0], q[1])], lab = t('ch6.cv.' + k) + '  ' + X2(q), tw = c.measureText(lab).width; c.fillStyle = C.bg; c.fillRect(mid - tw / 2 - 4, y - 1, tw + 8, 18); c.textAlign = 'center'; c.fillStyle = C.ink; c.fillText(lab, mid, y + 8);
      c.fillStyle = col; c.fillRect(Math.min(mid, x) - 1, y + 21, Math.max(2, Math.abs(x - mid)), 18);
    });
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c6B', 'c6W'], go); onRadio('c6H', go); langHooks.push(sync);
})();

/* ───────── ch7: which side to check ───────── */
(() => {
  let k, cost, money, Q; const read = () => { k = radio('c7K'); cost = M.COSTS[num('c7C')]; money = M.BUDGETS[num('c7B')]; Q = M.budget(k, cost, money); };
  function sync() {
    read(); put('#c7Co', M.group(cost)); put('#c7Bo', M.group(money)); put('#c7P', t('ch7.n', { p: P(Q.p1, Q.left1), n: M.group(Q.n1) })); put('#c7Q', t('ch7.n', { p: P(Q.p2, Q.left2), n: M.group(Q.n2) }));
    put('#c7E', Q.even < 1 ? t('ch7.under') : t('ch7.even', { v: M.group(Q.even) })); putHTML('#c7Say', t('ch7.say.' + Q.ahead));
  }
  const S = reg($('#c7Cv'), { draw() {
    read(); const { c, w, h } = fit($('#c7Cv')), low = legend(c, 8, 31, w, [[C.gold, t('ch7.cv.' + k + '1')], [C.green, t('ch7.cv.' + k + '2')]]), f = frame(w, h, [low + 21, 16, 44, 46], 0, 6, 0, 1); levels(c, f, [0, 0.5, 1]); tens(c, f, 6, 2);
    c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch7.cv.x'), f.R, f.B + 32); c.textAlign = 'left'; c.fillText(t('ch7.cv.y'), 6, 11);
    const m = Math.log10(money); path(c, [[f.X(m), f.T], [f.X(m), f.B]], C.violet, 1.4, [5, 4]);
    [['p2', C.green, 4], ['p1', C.gold, 2.2]].forEach(([q, col, th]) => { const p = []; for (let i = 0; i <= 360; i++) p.push([f.X(i / 60), f.Y(M.budget(k, cost, 10 ** (i / 60) + 1e-9)[q])]); path(c, p, col, th); dot(c, f.X(m), f.Y(Q[q]), col, 5); });
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c7C', 'c7B'], go); langHooks.push(sync);
  onRadio('c7K', () => { const trip = radio('c7K') === 'trip'; document.getElementById('c7C').value = trip ? 0 : 5; document.getElementById('c7B').value = trip ? 1 : 5; go(); });
})();

/* ───────── ch8: reports of white ravens ───────── */
(() => {
  let n, q, e, k, Q; const read = () => { n = M.SEEN[num('c8N')]; q = M.QS[num('c8Q')]; e = M.ES[num('c8E')]; k = num('c8K'); Q = M.reports(n, q, e, k); };
  const kind = () => (k === 0 ? 'zero' : Q.strict === 0 ? 'out' : Math.abs(Q.strict - 0.5) < 0.02 ? 'even' : Q.strict > 0.5 ? 'strict' : 'loose');
  function sync() {
    read(); put('#c8No', M.group(n)); put('#c8Qo', t('ch8.one', { v: M.group(q) })); put('#c8Eo', e ? t('ch8.err', { v: M.group(e) }) : t('ch8.never')); put('#c8Ko', String(k));
    put('#c8S', P(Q.strict, Q.loose)); put('#c8L', P(Q.loose, Q.strict)); const [a, b] = Q.odds; put('#c8W', X2([a, b])); tint('#c8W', tone2([a, b])); putHTML('#c8Say', t('ch8.say.' + kind()));
  }
  const S = reg($('#c8Cv'), { draw() {
    read(); const { c, w, h } = fit($('#c8Cv')), f = frame(w, h, [48, 14, 44, 46], -0.5, 5.5, 0, 1); levels(c, f, [0, 0.5, 1]); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch8.cv.y'), 6, 11); c.textAlign = 'right'; c.fillText(t('ch8.cv.x'), f.R, f.B + 32);
    const bw = (f.R - f.L) / 6 * 0.6; for (let i = 0; i <= 5; i++) { const r = M.reports(n, q, e, i), y = Math.min(f.Y(r.strict), f.B - 2); c.fillStyle = i === k ? C.gold : C.dimfill; c.fillRect(f.X(i) - bw / 2, y, bw, f.B - y); c.textAlign = 'center'; c.fillStyle = i === k ? C.gold : C.mute; c.fillText(String(i), f.X(i), f.B + 14); if (i === k) { c.fillStyle = C.ink; c.fillText(P(r.strict, r.loose), f.X(i), y - 11); } }
  } });
  onIn(['c8N', 'c8Q', 'c8E', 'c8K'], () => { sync(); S.dirty = true; }); langHooks.push(sync);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
