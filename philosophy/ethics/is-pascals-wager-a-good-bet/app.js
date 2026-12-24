/* Pascal's wager: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.WagerModels;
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

/* percent grid shared by two charts */
function grid(c, f, ticks) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.fillStyle = C.mute; c.textAlign = 'right';
  for (const y of ticks) { c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.fillText(Math.round(y * 100) + '%', f.L - 8, f.Y(y)); }
}
const dot = (c, x, y, col, r = 4) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const path = (c, pts, col, w = 2.4, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]); };

const list = L => L.join(t('u.sep'));
const trim = s => s.replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
/* a readable size for numbers that run over many powers of ten */
function size(x) {
  const a = Math.abs(x); if (a === 0) return '0';
  if (a >= 0.001 && a < 1e6) return (x < 0 ? '−' : '') + (a >= 1000 ? M.group(a) : trim(fmt(a, a >= 10 ? 1 : a >= 0.1 ? 2 : 4)));
  let e = Math.floor(Math.log10(a) + 1e-9), m = trim(fmt(a / 10 ** e, 1)); if (m === '10') { m = '1'; e++; }
  return (x < 0 ? '−' : '') + (m === '1' ? '' : m + ' × ') + M.pow10(e);
}

/* ───────── ch3: a table with four finite boxes ───────── */
(() => {
  const read = () => ({ p: num('c3P') / 100, gain: num('c3G'), cost: num('c3C'), miss: num('c3M') }); let o = read(), R = M.bet(o);
  const two = x => trim(fmt(x, 2)), share = x => u('pct', trim(fmt(x * 100, 1)));
  const same = q => ['p', 'gain', 'cost', 'miss'].every(k => Math.abs(M.PRESETS[q][k] - o[k]) < 1e-9);
  function sync() {
    o = read(); R = M.bet(o); put('#c3Po', pct(o.p)); put('#c3Go', String(o.gain)); put('#c3Co', String(o.cost)); put('#c3Mo', String(o.miss));
    put('#c3A', two(R.act)); put('#c3L', two(R.leave)); put('#c3E', R.even == null ? t('ch3.even.none') : share(R.even));
    putHTML('#c3Say', t('ch3.say.' + (R.even == null ? 'zero' : Math.abs(R.diff) < 1e-9 ? 'even' : R.diff > 0 ? 'act' : 'leave'), { e: R.even == null ? '' : share(R.even) }));
    $$('[data-pre]').forEach(b => b.setAttribute('aria-pressed', String(same(b.dataset.pre))));
  }
  const S = reg($('#c3Cv'), { draw() {
    const { c, w, h } = fit($('#c3Cv')), top = Math.max(1, o.gain) * 1.1, low = -Math.max(1, o.cost, o.miss) * 1.1, f = frame(w, h, [w < 420 ? 62 : 54, 16, 40, 44], 0, 1, low, top);
    const step = [1, 2, 5, 10, 20].find(q => (top - low) / q <= 6) || 20; c.textAlign = 'right'; c.lineWidth = 1;
    for (let y = Math.ceil(low / step) * step; y <= top; y += step) { c.strokeStyle = y === 0 ? C.dimfill : C.grid; c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.fillStyle = C.mute; c.fillText(fmt(y, 0), f.L - 8, f.Y(y)); }
    axes(c, f, t('ch3.cv.x'), ''); c.textAlign = 'center'; [0, 25, 50, 75, 100].forEach(v => c.fillText(v + '%', f.X(v / 100) - (v === 100 ? 10 : 0), f.B + 11));
    c.textAlign = 'left'; c.fillText(t('ch3.cv.y'), 6, 10); legend(c, { L: 0, R: w - 4, T: 18 }, [[C.gold, t('ch3.cv.act')], [C.cyan, t('ch3.cv.leave')]]);
    const at = p => M.bet({ ...o, p }); path(c, [[f.X(0), f.Y(at(0).leave)], [f.X(1), f.Y(at(1).leave)]], C.cyan); path(c, [[f.X(0), f.Y(at(0).act)], [f.X(1), f.Y(at(1).act)]], C.gold);
    if (R.even != null) { const y = f.Y(at(R.even).act); path(c, [[f.X(R.even), y], [f.X(R.even), f.B]], C.ink, 1.2, [4, 4]); dot(c, f.X(R.even), y, C.ink, 4); }
    dot(c, f.X(o.p), f.Y(R.leave), C.cyan, 6); dot(c, f.X(o.p), f.Y(R.act), C.gold, 6);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c3P', 'c3G', 'c3C', 'c3M'], go); $$('[data-pre]').forEach(b => b.addEventListener('click', () => { const q = M.PRESETS[b.dataset.pre]; $('#c3P').value = q.p * 100; $('#c3G').value = q.gain; $('#c3C').value = q.cost; $('#c3M').value = q.miss; go(); })); langHooks.push(sync);
})();

/* ───────── ch4: prizes of 10 to 10^15 and one that is infinite; chances of 1 to 10^-15 and one that is exactly 0 ───────── */
(() => {
  const read = () => { const k = num('c4K'), j = num('c4J'); return { k: k === 16 ? null : k, j: j === 16 ? null : j }; }; let o = read(), R = M.big(o);
  function sync() {
    o = read(); R = M.big(o); const G = o.k === null ? t('ch4.k.inf') : size(10 ** o.k), e = R.even == null ? '' : size(R.even);
    put('#c4Ko', G); put('#c4Jo', o.j === null ? t('ch4.j.zero') : size(10 ** -o.j)); put('#c4V', R.kind === 'inf' ? '∞' : size(R.ev));
    put('#c4E', o.j === null && o.k === null ? t('ch4.even.never') : R.even == null ? t('ch4.even.none') : size(R.even)); put('#c4T', t('ch4.v.' + (R.take ? 'yes' : 'no')));
    putHTML('#c4Say', t('ch4.say.' + (o.j === null ? 'zero' : o.k === null ? 'inf' : R.take ? 'yes' : 'no'), { g: G, e }));
  }
  const S = reg($('#c4Cv'), { draw() {
    const { c, w, h } = fit($('#c4Cv')), L = 46, Tp = 58, B = h - 44, Rr = w - 10, col = 44, row = 30, x1 = Rr - col - 12, y1 = B - row - 10, X = k => L + (x1 - L) * (k - 0.5) / 15, Y = j => Tp + (y1 - Tp) * (j + 0.5) / 16;
    const yes = 'rgba(233,185,73,.20)', no = 'rgba(99,199,230,.10)', cut = j => j + 0.5;       // the bet pays when j <= k: the boundary runs between j = k and j = k + 1
    c.fillStyle = no; c.fillRect(L, Tp, x1 - L, y1 - Tp); c.fillStyle = yes; c.beginPath(); c.moveTo(X(0.5), Tp); c.lineTo(X(0.5), Y(cut(0.5))); c.lineTo(X(15.5), Y(cut(15.5))); c.lineTo(X(15.5), Tp); c.save(); c.clip(); c.fillRect(L, Tp, x1 - L, y1 - Tp); c.restore();
    c.fillStyle = yes; c.fillRect(Rr - col, Tp, col, y1 - Tp); c.fillStyle = no; c.fillRect(L, B - row, x1 - L, row); c.fillRect(Rr - col, B - row, col, row);
    path(c, [[X(0.5), Y(cut(0.5))], [X(15), Y(cut(15))]], C.ink, 1.6, [5, 4]);
    c.fillStyle = C.mute; c.textAlign = 'center'; [1, 5, 10, 15].forEach(k => c.fillText(M.pow10(k), X(k), B + 12)); c.fillStyle = C.gold; c.fillText('∞', Rr - col / 2, B + 12);
    c.fillStyle = C.mute; c.textAlign = 'right'; [0, 5, 10, 15].forEach(j => c.fillText(j ? M.pow10(-j) : '1', L - 6, Y(j))); c.fillStyle = C.cyan; c.fillText('0', L - 6, B - row / 2);
    c.fillStyle = C.mute; c.fillText(t('ch4.cv.x'), Rr, B + 32); c.textAlign = 'left'; c.fillText(t('ch4.cv.y'), 6, 10);
    let x = 6; [[C.gold, t('ch4.cv.yes')], [C.cyan, t('ch4.cv.no')]].forEach(([q, s]) => { const n = c.measureText(s).width + 18; c.fillStyle = q; c.globalAlpha = 0.6; c.fillRect(x, 28, 12, 12); c.globalAlpha = 1; c.fillStyle = C.mute; c.fillText(s, x + 17, 35); x += n + 14; });
    dot(c, o.k === null ? Rr - col / 2 : X(o.k), o.j === null ? B - row / 2 : Y(o.j), C.ink, 7); dot(c, o.k === null ? Rr - col / 2 : X(o.k), o.j === null ? B - row / 2 : Y(o.j), R.take ? C.gold : C.cyan, 4.5);
  } });
  onIn(['c4K', 'c4J'], () => { sync(); S.dirty = true; }); langHooks.push(sync);
})();

/* ───────── ch5: five plans in order ───────── */
(() => {
  function val(x) {
    if (x.t === 'inf') return '∞'; if (x.t === 'und') return t('u.und');
    if (x.w > 0) { const r = Math.round(1 / x.w); return (r === 1 ? 'ω' : r >= 1e6 ? size(x.w) + ' ω' : 'ω/' + M.group(r)) + (Math.abs(x.v) < 1e-12 ? '' : ' − ' + size(Math.abs(x.v))); }
    const s = size(x.v); return x.near ? t('ch5.near', { v: s }) : s;
  }
  function sync() {
    const prize = radio('c5Z'), chance = radio('c5C'), R = M.plans(prize, chance), ids = Object.keys(M.PLANS);
    putHTML('#c5T', ids.map(i => { const hit = R.top && R.top.includes(i), k = R.top === null ? (R.val[i].t === 'und' ? 'und' : '') : hit ? (R.top.length > 1 ? 'tie' : 'top') : ''; return `<li data-plan="${i}" class="${hit ? 'chg' : ''}"><span class="r">${t('ch5.plan.' + i)}</span><span class="v ${hit ? 'big' : 'ok'}">${val(R.val[i])}</span><span class="y">${k ? t('ch5.rank.' + k) : ''}</span></li>`; }).join(''));
    putHTML('#c5Say', t('ch5.say.' + (R.top === null ? 'und' : R.top.length > 1 ? 'tie' : R.top[0] === 'none' ? (prize === 'shrink' && chance === 'eps' ? 'eps' : 'none') : prize === 'shrink' ? 'shrink' : 'num')));
  }
  onRadio('c5Z', sync); onRadio('c5C', sync); langHooks.push(sync);
})();

/* ───────── ch6: three invented teachings ───────── */
(() => {
  const read = () => ({ a: num('c6A'), b: num('c6B'), c: num('c6C') }); let o = read(), rule = 'own', R = M.many(o, rule);
  const names = L => (L.length ? list(L.map(r => t('ch6.row.' + r))) : t('ch6.none')), EV = { inf: '∞', neg: '−∞', und: null, fin: null };
  function sync() {
    o = read(); rule = radio('c6R'); R = M.many(o, rule); put('#c6Ao', String(o.a)); put('#c6Bo', String(o.b)); put('#c6Co', String(o.c));
    put('#c6N', names(R.tied)); put('#c6B2', names(R.lead)); const n = R.tied.length;
    const k = R.best === 0 ? 'none' : rule === 'loss' ? (R.und ? 'und' : 'neg') : rule === 'open' && o.a > 0 ? 'open' : rule === 'sincere' && o.c > 0 ? 'sincere' : n === 1 ? 'one' : 'tie';
    putHTML('#c6Say', t('ch6.say.' + k, { n, l: names(R.lead) }));
  }
  const S = reg($('#c6Cv'), { draw() {
    const { c, w, h } = fit($('#c6Cv')), top = 30, row = (h - top - 6) / 4, side = 84, full = w - 16 - side; c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch6.cv.top'), 8, 13);
    M.ROWS.forEach((r, i) => { const y = top + row * i, q = R.rows[r], on = R.lead.includes(r); c.textAlign = 'left'; c.fillStyle = C.ink; c.fillText(t('ch6.row.' + r) + '  ' + u('pct', fmt(q.win * 100, 0)), 8, y + 12);
      c.fillStyle = C.grid; c.fillRect(8, y + 24, full, 14); c.fillStyle = on ? C.gold : C.cyan; c.fillRect(8, y + 24, full * q.win, 14);
      c.textAlign = 'right'; c.fillStyle = q.ev === 'inf' ? C.gold : q.ev === 'fin' ? C.mute : C.violet; c.fillText(EV[q.ev] || t('u.' + q.ev), w - 8, y + 31); });
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c6A', 'c6B', 'c6C'], go); onRadio('c6R', go); langHooks.push(sync);
})();

/* ───────── ch8: a promise that grows ───────── */
(() => {
  const read = () => ({ n: num('c8N'), alpha: num('c8A') / 10, cap: radio('c8V') === 'cap' }); let o = read(), R = M.promise(o);
  const ten = x => { const r = Math.round(x); return Math.abs(x - r) < 1e-9 && (r >= 6 || r <= -4) ? M.pow10(r) : size(10 ** x); }, days = x => t('ch8.days', { v: ten(x) });
  function sync() {
    o = read(); R = M.promise(o); put('#c8No', days(o.n)); put('#c8Ao', trim(fmt(10 ** o.alpha, 1))); put('#c8C', ten(R.logC)); put('#c8E', days(R.logE)); put('#c8T', t('ch8.v.' + (R.take ? 'yes' : 'no')));
    const pk = M.promisePeak(o), x = M.promiseCross(o.alpha);
    putHTML('#c8Say', o.cap ? t('ch8.say.' + (pk.logE > 1e-9 ? 'capyes' : 'capno'), { x: ten(pk.logE) }) : t('ch8.say.' + (Math.abs(o.alpha - 1) < 1e-9 ? 'edge' : o.alpha < 1 ? 'cross' : 'below'), { x: x == null ? '' : ten(x) }));
  }
  const S = reg($('#c8Cv'), { draw() {
    const { c, w, h } = fit($('#c8Cv')), f = frame(w, h, [w < 420 ? 34 : 34, 16, 42, 46], 0, 30, -12, 12); c.lineWidth = 1;
    [-12, -6, 0, 6, 12].forEach(y => { c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(y ? M.pow10(y) : '1', f.L - 6, f.Y(y)); });
    axes(c, f, t('ch8.cv.x'), ''); c.textAlign = 'center'; [0, 6, 12, 18, 24, 30].forEach(v => c.fillText(v ? M.pow10(v) : '1', f.X(v) - (v === 30 ? 8 : 0), f.B + 12)); c.textAlign = 'left'; c.fillText(t('ch8.cv.y'), 6, 12);
    path(c, [[f.L, f.Y(0)], [f.R, f.Y(0)]], C.cyan, 1.6, [5, 4]);
    c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T); c.clip(); const pts = []; for (let i = 0; i <= 150; i++) { const n = i / 5; pts.push([f.X(n), f.Y(M.promise({ ...o, n }).logE)]); } path(c, pts, C.gold); c.restore();
    const lab = t('ch8.cv.stake'), up = M.promise({ ...o, n: 24 }).logE > -0.2 && M.promise({ ...o, n: 24 }).logE < 4; c.fillStyle = C.cyan; c.textAlign = 'right'; const ly = up ? f.Y(0) + 13 : f.Y(0) - 12; c.fillText(lab, f.R - 2, ly);
    const x = f.X(o.n), y = f.Y(R.logE), col = R.take ? C.gold : C.cyan;
    if (y >= f.T && y <= f.B) { dot(c, x, y, C.ink, 7); dot(c, x, y, col, 4.5); }
    else { const s = y > f.B ? 1 : -1, e = s > 0 ? f.B - 3 : f.T + 3; c.fillStyle = col; c.beginPath(); c.moveTo(x, e); c.lineTo(x - 7, e - s * 12); c.lineTo(x + 7, e - s * 12); c.fill(); }   // off the chart: an arrow at the edge
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c8N', 'c8A'], go); onRadio('c8V', go); langHooks.push(sync);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
