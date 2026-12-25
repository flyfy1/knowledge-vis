/* Is math invented or discovered?: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.MathModels;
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

const pct = x => u('pct', fmt(x * 100, 0));
const dot = (c, x, y, col, r = 4) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const path = (c, pts, col, w = 2.4, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]); };
const range = (n, f) => [...Array(n).keys()].map(f);
const narrow = w => w < 420;

const keep = (c, s, x, w) => { const m = c.measureText(s).width / 2 + 4; return M.clamp(x, m, w - m); };
/* sentences are joined with a space in English and without one in Chinese */
const gap = () => (effLang() === 'zh' ? '' : ' ');
const join = L => L.filter(Boolean).join(gap());

/* ───────── ch3: choose the rules, then fill the table ───────── */
(() => {
  const SIGN = 'ABCDE', box = $('#c3Grid'); let fills = {}, last = null;
  const read = () => ({ n: Number(radio('c3N')), law: radio('c3L'), fills });
  function build() {
    const { n } = read(); box.style.gridTemplateColumns = `auto repeat(${n}, auto)`; box.textContent = '';
    const add = (tag, cls, txt) => { const e = document.createElement(tag); e.className = cls; e.textContent = txt; box.appendChild(e); return e; };
    add('span', 'hd top', '∘'); for (let c = 0; c < n; c++) add('span', 'top', SIGN[c]);
    for (let r = 0; r < n; r++) { add('span', 'hd', SIGN[r]); for (let c = 0; c < n; c++) { if (!r || !c) { add('span', 'fix', SIGN[r || c]); continue; } const b = add('button', '', ''), k = r * n + c; b.type = 'button'; b.dataset.k = k; b.addEventListener('click', () => { const v = fills[k]; last = k; if (v === undefined) fills[k] = 0; else if (v === n - 1) delete fills[k]; else fills[k] = v + 1; sync(); }); } }
  }
  function sync() {
    const o = read(), R = M.table(o), n = o.n;
    $$('#c3Grid button').forEach(b => { const k = Number(b.dataset.k), m = k in fills, f = k in R.forced, v = m ? fills[k] : R.forced[k]; b.textContent = m || f ? SIGN[v] : '?'; b.className = m ? (R.clash && k === last ? 'bad' : 'mine') : f ? 'forced' : '';
      b.setAttribute('aria-label', t('ch3.cell', { r: SIGN[Math.floor(k / n)], c: SIGN[k % n], v: m || f ? SIGN[v] : t('ch3.blank') })); });
    put('#c3T', fmt(R.total, 0)); put('#c3F', fmt(R.left, 0)); put('#c3K', R.kinds === null ? t('ch3.uncounted') : String(R.kinds)); put('#c3C', t('ch3.split', { a: R.mine, b: R.nForced }));
    const v = { k: R.mine, f: R.nForced, n: fmt(R.left, 0), p: R.kinds };
    const s = R.clash ? 'clash' : o.law === 'id' ? (R.done ? 'idfull' : R.mine ? 'id' : 'id0') : R.done ? (R.mine === 0 ? 'only' : R.nForced ? 'done' : 'full') : R.mine === 0 ? 'start' : R.nForced ? 'some' : 'none';
    putHTML('#c3Say', join([t('ch3.say.' + s, v), R.kinds && R.left > 1 ? t(R.kinds === 1 ? 'ch3.say.same' : 'ch3.say.kinds', v) : '']));
  }
  const fresh = () => { fills = {}; last = null; build(); sync(); };
  onRadio('c3N', fresh); onRadio('c3L', sync); $('#c3New').addEventListener('click', fresh); $('#c3Two').addEventListener('click', () => { const n = Number(radio('c3N')); fills = {}; last = null; fills[n + 1] = 2; if (n > 3) fills[n + 2] = 3; sync(); });
  build(); langHooks.push(sync);
})();

/* ───────── ch4: one triangle, three geometries ───────── */
(() => {
  const read = () => ({ geo: radio('c4G'), q: num('c4S') });
  function sync() {
    const o = read(), R = M.triangle(o), d = v => u('deg', fmt(v, 2));
    put('#c4So', t('u.rad', { v: fmt(R.s, 2) })); put('#c4A', d(R.angle)); put('#c4T', d(R.sum)); put('#c4D', o.geo === 'plane' ? d(0) : (R.off > 0 ? '+' : '') + d(R.off)); put('#c4E', fmt(R.area, 3));
    putHTML('#c4Say', join([t('ch4.say.' + o.geo, { v: fmt(R.sum, 2), d: fmt(Math.abs(R.off), 2) }), o.geo === 'sphere' && o.q === 100 ? t('ch4.say.octant') : '', o.geo !== 'plane' && Math.abs(R.off) < 1 ? t('ch4.say.small') : '']));
  }
  const S = reg($('#c4Cv'), { draw() {
    const { c, w, h } = fit($('#c4Cv')), o = read(), R = M.triangle(o), P = M.corners(o.geo, R.s), rad = Math.min(h / 2 - 34, w / 2 - 16), cx = w / 2, cy = h / 2 + 4;
    const pr = p => (o.geo === 'hyper' ? [cx + rad * p[0] / (1 + p[2]), cy + rad * p[1] / (1 + p[2])] : [cx + rad * p[0] * (o.geo === 'plane' ? 0.72 : 1), cy + rad * p[1] * (o.geo === 'plane' ? 0.72 : 1)]);
    if (o.geo === 'plane') { for (let i = -5; i <= 5; i++) { path(c, [[cx + i * rad / 5, cy - rad], [cx + i * rad / 5, cy + rad]], C.grid, 1); path(c, [[cx - rad, cy + i * rad / 5], [cx + rad, cy + i * rad / 5]], C.grid, 1); } }
    else {
      c.fillStyle = o.geo === 'sphere' ? '#141b2a' : '#121826'; c.beginPath(); c.arc(cx, cy, rad, 0, Math.PI * 2); c.fill(); c.strokeStyle = C.dimfill; c.lineWidth = 1.5; c.stroke();
      if (o.geo === 'sphere') { for (let k = 0; k < 6; k++) { const a = k * Math.PI / 6; path(c, range(41, i => { const f = -Math.PI / 2 + i * Math.PI / 40, x = Math.cos(f) * Math.cos(a), y = Math.sin(f), z = Math.cos(f) * Math.sin(a), T = 0.6; return [cx + rad * x, cy + rad * (y * Math.cos(T) - z * Math.sin(T))]; }), C.line, 1); } }
      else for (const s of [0.5, 1, 1.5, 2]) { c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.arc(cx, cy, rad * Math.tanh(s / 2), 0, Math.PI * 2); c.stroke(); }
    }
    const pts = [0, 1, 2].flatMap(i => range(31, k => pr(M.side(o.geo, R.s, P[i], P[(i + 1) % 3], k / 30))));
    c.fillStyle = 'rgba(233,185,73,.16)'; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); path(c, pts, C.gold, 2.6);
    c.textAlign = 'center'; P.forEach((p, i) => { const [x, y] = pr(p), a = -Math.PI / 2 + i * 2 * Math.PI / 3, r = Math.hypot(x - cx, y - cy) + 24, s = u('deg', fmt(R.angle, 1)); dot(c, x, y, C.gold, 4); c.fillStyle = C.ink; c.fillText(s, keep(c, s, cx + r * Math.cos(a), w), M.clamp(cy + r * Math.sin(a), 9, h - 9)); });
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c4S'], go); onRadio('c4G', go); langHooks.push(sync);
})();

/* ───────── ch5: five small worlds, one undecided statement ───────── */
(() => {
  let at = 0; const w0 = () => radio('c5W');
  const cur = () => { const V = M.views(w0()); return V[at % V.length]; };
  function sync() {
    const w = w0(), R = M.rules(w), [l, p] = cur(), L = M.look(w, l, p), k = L.miss.length;
    put('#c5R', t('ch5.hold')); put('#c5N', t('ch5.size', { a: R.n, b: R.lines })); put('#c5M', String(k)); put('#c5P', t(k === 1 ? 'ch5.true' : 'ch5.false'));
    putHTML('#c5Say', join([t('ch5.say.' + (k === 0 ? 'zero' : k === 1 ? 'one' : 'two'), { t: L.through.length }), t('ch5.say.all')]));
  }
  const S = reg($('#c5Cv'), { draw() {
    const { c, w, h } = fit($('#c5Cv')), key = w0(), W = M.WORLDS[key], [l, p] = cur(), L = M.look(key, l, p), tall = key === 'w9' ? 1.7 : key === 'w5' ? 1.81 : 1.5, r = Math.min((h - 68) / tall, w / 2 - 20), cx = w / 2, cy = 14 + r * (key === 'w9' ? 0.85 : 1), at2 = i => [cx + r * W.pts[i][0], cy + r * W.pts[i][1]];
    const stroke = (i, col, lw, dash) => { const q = W.lines[i]; if (key === 'w7' && i === 6) { c.strokeStyle = col; c.lineWidth = lw; c.setLineDash(dash || []); c.beginPath(); c.arc(cx, cy, r / 2, 0, Math.PI * 2); c.stroke(); c.setLineDash([]); } else { c.lineJoin = 'round'; path(c, q.map(at2), col, lw, dash); } };
    W.lines.forEach((_, i) => { if (i !== l && !L.through.includes(i)) stroke(i, C.line, 1.2); });
    L.meet.forEach(i => stroke(i, C.mute, 2, [5, 4])); L.miss.forEach(i => stroke(i, C.green, 3.6)); stroke(l, C.gold, 3.6);
    W.pts.forEach((_, i) => { const [x, y] = at2(i); dot(c, x, y, C.bg, 9); dot(c, x, y, i === p ? C.cyan : W.lines[l].includes(i) ? C.gold : C.ink, i === p ? 7.5 : 6); });
    legend(c, { L: 0, R: w, T: h - 46 }, [[C.gold, t('ch5.cv.line')], [C.cyan, t('ch5.cv.point')], [C.green, t('ch5.cv.miss')], [C.mute, t('ch5.cv.meet')]]);
  } });
  const go = () => { sync(); S.dirty = true; };
  onRadio('c5W', () => { at = 0; go(); }); $('#c5Next').addEventListener('click', () => { at = (at + 11) % M.views(w0()).length; go(); }); langHooks.push(sync);   // 11 shares no factor with 3, 12, 30, 28 or 72, so every pair comes up
})();

/* ───────── ch6: two roads, one circle ───────── */
(() => {
  const read = () => ({ start: radio('c6P'), k: num('c6K'), terms: num('c6N'), fix: radio('c6F') });
  function sync() {
    const o = read(), a = M.roadA(o).at(-1), b = M.roadB(o).at(-1), k = M.agree(a.half, b), ea = Math.abs(a.half - Math.PI), eb = Math.abs(b - Math.PI);
    put('#c6Ko', t('ch6.sides', { v: fmt(a.n, 0) })); put('#c6No', String(o.terms)); put('#c6A', a.half.toFixed(9)); put('#c6B', b.toFixed(9)); put('#c6D', Math.abs(a.half - b).toFixed(9)); put('#c6G', k < 1 ? t('ch6.none') : t('ch6.places', { v: k }));
    putHTML('#c6Say', join([t(k < 1 ? 'ch6.say.far' : k === 1 ? 'ch6.say.near1' : 'ch6.say.near', { v: k }), t(ea > eb ? 'ch6.say.a' : 'ch6.say.b')]));
  }
  const S = reg($('#c6Cv'), { draw() {
    const { c, w, h } = fit($('#c6Cv')), o = read(), A = M.roadA(o), B = M.roadB(o), f = frame(w, h, [40, 16, 34, 34], 0, 1, 2.4, 4.1); axes(c, f, t('ch6.cv.x'), '');
    c.textAlign = 'right'; c.fillStyle = C.mute; [2.5, 3, 3.5, 4].forEach(v => c.fillText(v.toFixed(1), f.L - 6, f.Y(v)));
    path(c, B.map((v, i) => [f.X(i / (B.length - 1)), f.Y(v)]), C.gold, 1.8); path(c, A.map((v, i) => [f.X(A.length < 2 ? 0 : i / (A.length - 1)), f.Y(v.half)]), C.cyan, 2.6); A.forEach((v, i) => dot(c, f.X(A.length < 2 ? 0 : i / (A.length - 1)), f.Y(v.half), C.cyan, 3.4));
    dot(c, f.R, f.Y(B.at(-1)), C.gold, 4);
    const r = Math.min(34, (f.Y(3.4) - f.T) / 2 - 2), x = f.R - r - 4, y = f.T + r + 2, n = A.at(-1).n; c.strokeStyle = C.dimfill; c.lineWidth = 1; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke(); path(c, range(n + 1, i => [x + r * Math.cos(2 * Math.PI * i / n - Math.PI / 2), y + r * Math.sin(2 * Math.PI * i / n - Math.PI / 2)]), C.cyan, 1.6);
    legend(c, { L: -4, R: w, T: 4 }, [[C.cyan, t('ch6.cv.a')], [C.gold, t('ch6.cv.b')]]);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c6K', 'c6N'], go); onRadio('c6P', go); onRadio('c6F', go); langHooks.push(sync);
})();

/* ───────── ch8: five claims, not all can stay ───────── */
(() => {
  const el = k => document.getElementById('c8' + k), NAMED = { '': 'all', truth: 'truth', face: 'face', know: 'know', apart: 'apart', link: 'link', 'truth+know': 'fict' };
  function sync() {
    const R = M.trilemma(M.CLAIMS.filter(k => el(k).checked)), key = NAMED[R.drop.join('+')];
    put('#c8V', t(R.ok ? 'ch8.ok' : 'ch8.clash')); put('#c8E', t('ch8.e.' + (R.exist || 'none'))); put('#c8R', t('ch8.r.' + (R.reach || 'none')));
    $('#c8V').className = R.ok ? 'n' : 'r'; putHTML('#c8Say', t('ch8.say.' + (key || 'more')));
  }
  M.CLAIMS.forEach(k => el(k).addEventListener('change', sync)); $('#c8All').addEventListener('click', () => { M.CLAIMS.forEach(k => { el(k).checked = true; }); sync(); }); langHooks.push(sync);
})();

/* ───────── ch10: Kepler's nested solids ───────── */
(() => {
  let seed = 1; const K = [0, 1, 2, 3, 4], el = i => document.getElementById('c10g' + i), order = K.map(i => M.KEPLER[i]);
  const read = () => ({ order: [...order], mode: radio('c10M'), seed });
  const name = (i, made) => (made ? t('ch10.gapn', { v: i + 1 }) : t('ch10.gap.' + i));
  const pct1 = v => u('pct', fmt(v * 100, 1));
  function sync() {
    const o = read(), R = M.nest(o), made = o.mode === 'made', kep = order.every((k, i) => k === M.KEPLER[i]);
    K.forEach(i => { el(i).value = order[i]; put('#c10n' + i, name(i, made)); }); $('#c10New').hidden = !made;
    put('#c10A', pct1(R.miss)); put('#c10W', name(R.worst, made) + ' · ' + pct1(Math.abs(R.off[R.worst]))); put('#c10R', t('ch10.rank', { a: R.rank, b: R.of })); put('#c10B', pct1(R.bestMiss));
    putHTML('#c10Say', join([t('ch10.say.' + (made ? 'made' : kep ? 'kepler' : 'other'), { v: fmt(R.miss * 100, 1), r: R.rank }), made ? t(R.bestMiss <= M.nest({}).miss ? 'ch10.say.lucky' : 'ch10.say.unlucky', { v: fmt(R.bestMiss * 100, 1) }) : t('ch10.say.' + o.mode)]));
  }
  const S = reg($('#c10Cv'), { draw() {
    const { c, w, h } = fit($('#c10Cv')), o = read(), R = M.nest(o), made = o.mode === 'made', top = 34, dy = (h - top - 6) / 5, hi = Math.max(3.6, ...R.G), L = 10, X = v => (w - L - 48) * v / hi;
    legend(c, { L: 0, R: w, T: 4 }, [[C.gold, t(made ? 'ch10.cv.made' : 'ch10.cv.real')], [C.cyan, t('ch10.cv.solid')]]);
    K.forEach(i => { const y = top + i * dy; c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(name(i, made) + ' · ' + t('ch10.solid.' + order[i]), L, y + 8);
      const b = Math.min(12, (dy - 22) / 2); [[R.G[i], C.gold], [M.SOLID[order[i]], C.cyan]].forEach(([v, k], j) => { const yy = y + 18 + j * (b + 2); c.fillStyle = k; c.fillRect(L, yy, X(v), b); c.fillStyle = C.ink; c.fillText(fmt(v, 2), L + X(v) + 6, yy + b / 2); }); });
  } });
  const go = () => { sync(); S.dirty = true; }, load = p => { p.forEach((k, i) => { order[i] = k; }); go(); };
  K.forEach(i => el(i).addEventListener('change', () => { const v = el(i).value, j = order.indexOf(v); order[j] = order[i]; order[i] = v; go(); }));
  onRadio('c10M', go); $('#c10Kep').addEventListener('click', () => load(M.KEPLER)); $('#c10Best').addEventListener('click', () => load(M.nest(read()).best)); $('#c10New').addEventListener('click', () => { seed = seed % 60 + 1; go(); }); langHooks.push(sync);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
