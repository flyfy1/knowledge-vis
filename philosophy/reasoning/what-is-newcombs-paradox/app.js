/* Newcomb's paradox: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.NewcombModels;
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
const click = (sel, fn) => $(sel).addEventListener('click', fn);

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
}
const dot = (c, x, y, col, r = 4) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const path = (c, pts, col, w = 2.4, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]); };
const trim = s => s.replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
const share = (x, d = 1) => u('pct', trim(fmt(x * 100, d))), bare = (x, d = 1) => trim(fmt(x * 100, d));
const usd = x => u('usd', M.group(x));
const SIDE = { one: 'g', both: 'c', tie: '' };

/* ───────── ch1: a predictor that only counts. The guesses and choices live in the variable g and nowhere else ───────── */
(() => {
  let g = M.game(), runs = 0;
  const mean = x => (x == null ? t('ch1.none') : M.average(x));
  function sync() {
    const T = M.tally(g.rounds), r = g.rounds[g.rounds.length - 1];
    put('#c1H', T.n ? t(T.n < M.JUDGE ? 'ch1.few' : 'ch1.hit', { h: T.hits, n: T.n, p: fmt(T.hits / T.n * 100, 0) }) : t('ch1.none')); put('#c1A', mean(T.avgOne)); put('#c1B', mean(T.avgBoth)); put('#c1L', T.n ? String(T.left) : t('ch1.none'));
    putHTML('#c1Say', r ? t('ch1.say.' + (r.full ? 'full' : 'empty'), { n: T.n, g: t('ch1.name.' + r.guess.say), w: t('ch1.why.' + (r.guess.k == null ? 'no' : 'k' + r.guess.k), { m: r.guess.hit, o: r.guess.of }), c: t('ch1.name.' + r.choice), p: M.group(r.got), q: M.group(r.else_) }) : t('ch1.say.zero'));
  }
  const S = reg($('#c1Cv'), { draw() {
    const { c, w, h } = fit($('#c1Cv')), step = 19, a = 15, x0 = 10 + Math.max(c.measureText(t('ch1.cv.guess')).width, c.measureText(t('ch1.cv.you')).width) + 12, y1 = h / 2 - 34, y2 = h / 2 + 18, fits = Math.max(1, Math.floor((w - 10 - x0) / step)), L = g.rounds.slice(-fits);
    c.fillStyle = C.mute; c.textAlign = 'left';
    if (!L.length) { c.fillText(t('ch1.cv.none'), 10, h / 2); return; }
    c.fillText(t('ch1.cv.guess'), 10, y1 + a / 2); c.fillText(t('ch1.cv.you'), 10, y2 + a / 2);
    L.forEach((r, i) => { const x = x0 + i * step, q = k => (k === 'one' ? C.gold : C.cyan); if (r.hit) path(c, [[x + a / 2, y1 + a], [x + a / 2, y2]], C.mute, 1.5); c.strokeStyle = q(r.guess.say); c.lineWidth = 2; c.strokeRect(x + 1, y1 + 1, a - 2, a - 2); c.fillStyle = q(r.choice); c.fillRect(x, y2, a, a); });
  } });
  const go = () => { sync(); S.dirty = true; };
  click('#c1One', () => { g.play('one'); go(); }); click('#c1Both', () => { g.play('both'); go(); }); click('#c1Again', () => { g = M.game(); go(); });
  $$('[data-auto]').forEach(b => b.addEventListener('click', () => { runs++; g = M.auto(b.dataset.auto, 50, 7919 * runs); go(); })); langHooks.push(sync);
})();

/* ───────── ch4: two averages and where they cross ───────── */
(() => {
  let a, m, R; const read = () => { a = num('c4A') / 100; m = M.SMALLS[num('c4T')]; R = M.odds(a, m); };
  function sync() {
    read(); put('#c4Ao', share(a)); put('#c4To', usd(m)); put('#c4O', usd(R.one)); put('#c4B', usd(R.both)); put('#c4E', share(R.even, 2));
    putHTML('#c4Say', t('ch4.say.' + R.best, { x: fmt(a * 100, 0), y: fmt((1 - a) * 100, 0) }));
  }
  const S = reg($('#c4Cv'), { draw() {
    read(); const { c, w, h } = fit($('#c4Cv')), top = 1600000, f = frame(w, h, [48, 18, 44, 70], 0.5, 1, 0, top); c.lineWidth = 1;
    [0, 500000, 1000000, 1500000].forEach(y => { c.strokeStyle = y ? C.grid : C.dimfill; c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(M.group(y), f.L - 8, f.Y(y)); });
    c.textAlign = 'center'; (w < 420 ? [50, 75, 100] : [50, 60, 70, 80, 90, 100]).forEach(v => c.fillText(v + '%', f.X(v / 100) - (v === 100 ? 8 : 0), f.B + 13)); c.textAlign = 'right'; c.fillText(t('ch4.cv.x'), f.R, f.B + 32); c.textAlign = 'left'; c.fillText(t('ch4.cv.y'), 6, 11); legend(c, 8, 31, w, [[C.gold, t('ch4.cv.one')], [C.cyan, t('ch4.cv.both')]]);
    const at = q => M.odds(q, m); path(c, [[f.X(0.5), f.Y(at(0.5).both)], [f.X(1), f.Y(at(1).both)]], C.cyan); path(c, [[f.X(0.5), f.Y(at(0.5).one)], [f.X(1), f.Y(at(1).one)]], C.gold);
    const y = f.Y(at(R.even).one); path(c, [[f.X(R.even), y], [f.X(R.even), f.B]], C.ink, 1.2, [4, 4]); dot(c, f.X(R.even), y, C.ink, 4); dot(c, f.X(a), f.Y(R.both), C.cyan, 6); dot(c, f.X(a), f.Y(R.one), C.gold, 6);
  } });
  onIn(['c4A', 'c4T'], () => { sync(); S.dirty = true; }); langHooks.push(sync);
})();

/* ───────── ch5: one table, two rules ───────── */
(() => {
  let a, s, R; const read = () => { a = num('c5A') / 100; s = num('c5S') / 100; R = M.rules(a, s); };
  function sync() {
    read(); put('#c5Ao', share(a)); put('#c5So', share(s)); put('#c5Q', share(R.q)); put('#c5E', t('ch5.v.' + R.sign.best)); tint('#c5E', SIDE[R.sign.best]); put('#c5C', t('ch5.v.' + R.cause.best)); tint('#c5C', SIDE[R.cause.best]);
    putHTML('#c5Say', t('ch5.say.' + (R.sign.best === 'one' ? 'split' : 'same'), { x: bare(a), y: bare(1 - a), q: bare(R.q) }));
  }
  const S = reg($('#c5Cv'), { draw() {
    read(); const { c, w, h } = fit($('#c5Cv')), half = h / 2, full = w - 20;
    [['sign', R.sign], ['cause', R.cause]].forEach(([k, r], i) => {
      const y0 = i * half + 14; c.textAlign = 'left'; c.fillStyle = C.ink; c.fillText(t('ch5.cv.' + k), 10, y0);
      [['one', C.gold], ['both', C.cyan]].forEach(([q, col], j) => { const y = y0 + 23 + j * 38; c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch5.cv.' + q), 10, y); c.textAlign = 'right'; c.fillStyle = col; c.fillText(usd(r[q]), w - 10, y); c.fillStyle = C.grid; c.fillRect(10, y + 9, full, 10); c.fillStyle = col; c.fillRect(10, y + 9, full * r[q] / (M.BIG + M.SMALL), 10); });
    });
    path(c, [[10, half - 4], [w - 10, half - 4]], C.line, 1);
  } });
  onIn(['c5A', 'c5S'], () => { sync(); S.dirty = true; }); langHooks.push(sync);
})();

/* ───────── ch6: a habit, a nuisance and a wish ───────── */
(() => {
  let k, r, R; const read = () => { r = num('c6R') / 100; k = num('c6K') / 100; R = M.habit(k, r); }, tone = { do: 'g', not: 'c', tie: '' };
  function sync() {
    read(); const d = trim(fmt((R.pDo - R.pNot) * 100, 1)); put('#c6Ro', share(r)); put('#c6Ko', share(k)); put('#c6G', t('ch6.gap', { v: d })); put('#c6E', t('ch6.v.' + R.sign)); tint('#c6E', tone[R.sign]); put('#c6C', t('ch6.v.do')); tint('#c6C', 'g');
    putHTML('#c6Say', t('ch6.say.' + (R.pDo - R.pNot < 1e-9 ? 'none' : R.sign), { g: d }));
  }
  const S = reg($('#c6Cv'), { draw() {
    read(); const { c, w, h } = fit($('#c6Cv')), full = w - 20, x = q => 10 + full * q; c.textAlign = 'left'; c.fillStyle = C.ink; c.fillText(t('ch6.cv.top'), 10, 16);
    const Y = [46, 46 + (h - 56) / 2]; path(c, [[x(R.pNot), 40], [x(R.pNot), h - 10]], C.violet, 1.2, [4, 4]);
    [['do', R.pDo, C.gold], ['not', R.pNot, C.cyan]].forEach(([q, p, col], i) => { const y = Y[i]; c.textAlign = 'left'; c.fillStyle = C.bg; c.fillRect(8, y - 9, c.measureText(t('ch6.cv.' + q)).width + 6, 18); c.fillStyle = C.mute; c.fillText(t('ch6.cv.' + q), 10, y); const v = share(p); c.fillStyle = C.bg; c.fillRect(w - 14 - c.measureText(v).width, y - 9, c.measureText(v).width + 8, 18); c.textAlign = 'right'; c.fillStyle = col; c.fillText(v, w - 10, y); c.fillStyle = C.grid; c.fillRect(10, y + 12, full, 14); c.fillStyle = col; c.fillRect(10, y + 12, full * p, 14); });
    if (R.pDo > R.pNot) { c.fillStyle = C.violet; c.globalAlpha = 0.75; c.fillRect(x(R.pNot), Y[0] + 12, x(R.pDo) - x(R.pNot), 14); c.globalAlpha = 1; }
  } });
  onIn(['c6R', 'c6K'], () => { sync(); S.dirty = true; }); langHooks.push(sync);
})();

/* ───────── ch9: thinking again ───────── */
(() => {
  const P0 = 0.9; let a, cost, how, H = [P0];
  const read = () => { a = num('c9A') / 100; cost = num('c9C'); how = radio('c9H'); };
  const look = p => { const d = M.lean(p, a, cost).gap; return Math.abs(d) < 1e-6 ? 'tie' : d > 0 ? 'stay' : 'flee'; };
  function sync() {
    read(); const p = H[H.length - 1], q = M.rest(a, cost), now = M.lean(p, a, cost), at = look(p), still = q.kind === 'mix' && (at === 'tie' || (how === 'lean' && Math.abs(p - q.p) < 0.005)), b = still ? 'tie' : at;
    put('#c9Ao', share(a)); put('#c9Co', String(cost)); put('#c9P', share(p)); put('#c9D', share(now.here)); put('#c9L', t('ch9.v.' + b)); tint('#c9L', b === 'tie' ? '' : b === 'stay' ? 'g' : 'c'); put('#c9R', q.kind === 'any' ? t('ch9.rest.any') : share(q.p));
    putHTML('#c9Say', t('ch9.say.' + (q.kind === 'any' ? 'flat' : q.kind === 'stay' ? 'stable' : still ? 'rest' : H.length === 1 ? 'start' : 'move'), { p: bare(p), h: bare(now.here), b: t('ch9.v.' + b), r: q.p == null ? '' : bare(q.p) }));
  }
  const S = reg($('#c9Cv'), { draw() {
    read(); const { c, w, h } = fit($('#c9Cv')), n = Math.max(20, H.length - 1), from = Math.max(0, H.length - 1 - 40), L = H.slice(from), f = frame(w, h, [34, 18, 42, 46], from, from + Math.min(n, 40), 0, 1), q = M.rest(a, cost); c.lineWidth = 1;
    [0, 0.5, 1].forEach(y => { c.strokeStyle = y ? C.grid : C.dimfill; c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(Math.round(y * 100) + '%', f.L - 8, f.Y(y)); });
    c.textAlign = 'center'; const span = Math.min(n, 40), st = span > 20 ? 10 : 5; for (let i = Math.ceil(from / st) * st; i <= from + span; i += st) c.fillText(String(i), f.X(i), f.B + 13); c.textAlign = 'right'; c.fillText(t('ch9.cv.x'), f.R, f.B + 31); c.textAlign = 'left'; c.fillText(t('ch9.cv.y'), 6, 12);
    if (q.p != null) { path(c, [[f.L, f.Y(q.p)], [f.R, f.Y(q.p)]], C.violet, 1.6, [5, 4]); const s = t('ch9.cv.rest'), y = f.Y(q.p) + (q.p > 0.85 ? 13 : -11), x = f.R - 4; c.textAlign = 'right'; c.fillStyle = C.violet; if (L.length < 12) c.fillText(s, x, y); }
    path(c, L.map((p, i) => [f.X(from + i), f.Y(p)]), C.gold, 2); L.forEach((p, i) => dot(c, f.X(from + i), f.Y(p), C.gold, i === L.length - 1 ? 6 : 2.6));
  } });
  const go = () => { sync(); S.dirty = true; }, fresh = () => { H = [P0]; go(); }, more = k => { for (let i = 0; i < k; i++) H.push(M.think(H[H.length - 1], a, cost, how)); go(); };
  onIn(['c9A', 'c9C'], fresh); onRadio('c9H', fresh); click('#c9One', () => more(1)); click('#c9Many', () => more(20)); click('#c9Reset', fresh); langHooks.push(sync);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
