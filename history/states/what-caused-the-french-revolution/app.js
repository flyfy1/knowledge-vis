/* What caused the French Revolution: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.RevolutionModels;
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
  const L = m[3], R = w - m[1], T = m[0] + (w < 300 ? 22 : 0), B = h - m[2]; // narrow charts: room for a third legend line
  const f = { L, R, T, B, x0, x1, y0, y1 };
  f.X = x => L + (R - L) * (x - f.x0) / (f.x1 - f.x0); f.Y = y => B - (B - T) * (y - f.y0) / (f.y1 - f.y0);
  return f;
}
function axes(c, f, xLab, yLab) {
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.fillStyle = C.mute; c.font = FONT;
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 31); }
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

const at = (id, f) => document.getElementById(id).addEventListener('change', f);
// a wheel of controls redraws one lab: sync the readouts, mark the canvas dirty, repeat on a language change
function wire(S, sync, ranges, radios = [], checks = []) { const go = () => { sync(); S.dirty = true; }; onIn(ranges, go); radios.forEach(r => onRadio(r, go)); checks.forEach(i => at(i, go)); langHooks.push(sync); sync(); }
const signed = (x, d) => (Number(x.toFixed(d)) > 0 ? '+' : '') + fmt(x, d);
const lv = v => (t('u.unit') === '100' ? u('bn', fmt(v / 100, 1)) : Math.abs(v) >= 1000 ? u('bn', fmt(v / 1000, 1)) : u('mn', fmt(v, 0)));
const date = d => (d > 31 ? u('aug', d - 31) : u('jul', d));
const hline = (c, f, y, col) => { c.strokeStyle = col; c.lineWidth = 1.5; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.setLineDash([]); };
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };

/* ───────── ch2: war loans, interest and a blocked tax ───────── */
(() => {
  const cv = $('#c2Cv'); if (!cv) return;
  const read = () => ({ war: num('c2W'), i: num('c2I'), extra: num('c2X') });
  function sync() {
    const P = read(), e = M.ledger(P), z = e.end;
    put('#c2Wo', lv(P.war)); put('#c2Io', pct(P.i, 1)); put('#c2Xo', P.extra ? lv(P.extra) : t('u.none'));
    put('#c2D', lv(z.debt)); put('#c2R', lv(z.interest)); put('#c2S', pct(z.share, 0)); put('#c2N', e.need > 0.5 ? lv(e.need) : '0');
    putHTML('#c2Say', t('ch2.say.' + (e.need > 0.5 ? (z.share > 1 ? 'over' : 'grow') : e.need < -0.5 ? 'fall' : 'flat'), { s: fmt(100 * z.share, 0), n: lv(Math.abs(e.need)), d: lv(z.debt) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), a = M.ledger(read()).rows, b = M.ledger({ i: num('c2I'), war: 0 }).rows, hi = Math.max(...a.map(r => r.debt), ...b.map(r => r.debt)), top = Math.max(4000, Math.ceil(hi / 2000) * 2000), f = frame(w, h, MG, 1775, 1789, 0, top);
    c.fillStyle = 'rgba(240,122,109,0.13)'; c.fillRect(f.X(1778), f.T, f.X(1783) - f.X(1778), f.B - f.T);
    grid(c, f, [1775, 1778, 1783, 1789], [0, top / 2, top], String, v => fmt(v / Number(t('u.axis')), 0)); axes(c, f, '');
    curve(c, f, b, r => r.y, r => r.debt, C.mute, 2, [6, 4]); curve(c, f, a, r => r.y, r => r.debt, C.gold, 3);
    key(c, f, [[C.gold, t('ch2.cv.debt')], [C.mute, t('ch2.cv.nowar')], ['rgba(240,122,109,0.6)', t('ch2.cv.war')]]);
  } });
  wire(S, sync, ['c2W', 'c2I', 'c2X']);
})();

/* ───────── ch4: the bread account ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return;
  const read = () => ({ wage: num('c4W'), price: num('c4P'), other: num('c4O') });
  const sous = v => u('sou', fmt(v, 1));
  function sync() {
    const P = read(), b = M.bread(P);
    put('#c4Wo', u('sou', fmt(P.wage))); put('#c4Po', sous(P.price)); put('#c4Oo', u('sou', fmt(P.other)));
    put('#c4I', sous(b.income)); put('#c4C', sous(b.cost)); put('#c4S', pct(b.share, 0)); put('#c4L', sous(b.left));
    putHTML('#c4Say', t('ch4.say.' + (b.left < -0.05 ? 'short' : b.share >= 0.5 ? 'tight' : 'room'), { s: fmt(100 * b.share, 0), l: fmt(Math.abs(b.left), 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), rows = [['you', P.wage, P.other], ...M.TRADES.map(([k, l]) => [k, 20 * l, 0])], names = rows.map(r => t('ch4.t.' + r[0])), L = Math.max(...names.map(n => c.measureText(n).width)) + 16, R = w - 48, T = 40, rh = (h - T - 8) / rows.length, x = v => L + (R - L) * Math.min(v, 1.25) / 1.25;
    rows.forEach(([k, wage, other], i) => { const s = M.bread({ wage, other, price: P.price }).share, y = T + i * rh; c.fillStyle = k === 'you' ? C.gold : s > 1 ? C.red : C.cyan; c.globalAlpha = 0.8; c.fillRect(L, y + 4, x(s) - L, rh - 8); c.globalAlpha = 1;
      c.fillStyle = k === 'you' ? C.gold : C.ink; c.textAlign = 'right'; c.fillText(names[i], L - 8, y + rh / 2); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(pct(s, 0), Math.max(x(s) + 6, Math.abs(x(s) - x(1)) < 40 ? x(1) + 6 : 0), y + rh / 2); });
    c.strokeStyle = C.red; c.lineWidth = 1.4; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(x(1), T - 2); c.lineTo(x(1), h - 6); c.stroke(); c.setLineDash([]);
    key(c, { R: w - 18 }, [[C.gold, t('ch4.t.you')], [C.red, t('ch4.cv.all')]]);
  } });
  wire(S, sync, ['c4W', 'c4P', 'c4O']);
})();

/* ───────── ch6: by order or by head ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return;
  const read = () => ({ clergy: num('c6C') / 100, nobles: num('c6N') / 100, third: num('c6T') / 100, size: [300, 300, radio('c6Z') === '300' ? 300 : 600] });
  const word = b => t(b ? 'ch6.pass' : 'ch6.fail');
  function sync() {
    const P = read(), v = M.vote(P);
    put('#c6Co', pct(P.clergy, 0)); put('#c6No', pct(P.nobles, 0)); put('#c6To', pct(P.third, 0));
    put('#c6O', t('ch6.o', { v: word(v.byOrder), a: v.orders, b: 3 - v.orders })); put('#c6H', t('ch6.h', { v: word(v.byHead), a: fmt(v.heads), b: fmt(v.total) })); put('#c6S', v.byHead ? '0' : fmt(v.short));
    putHTML('#c6Say', t('ch6.say.' + (v.byOrder === v.byHead ? (v.byHead ? 'yes' : 'no') : v.byHead ? 'head' : 'order'), { a: v.orders, h: fmt(v.heads), n: fmt(v.total), p: fmt(100 * v.heads / v.total, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), v = M.vote(read()), L = 14, R = w - 14, gap = 14, W = R - L - 2 * gap, T = 48, H = h - T - 40; let x = L; const n = v.total;
    ['clergy', 'nobles', 'third'].forEach((k, i) => { const bw = W * v.size[i] / n, y = H * v.yes[i] / v.size[i];
      c.fillStyle = C.dimfill; c.fillRect(x, T, bw, H); c.fillStyle = v.chamber[i] ? C.green : C.gold; c.globalAlpha = 0.85; c.fillRect(x, T + H - y, bw, y); c.globalAlpha = 1;
      c.fillStyle = C.ink; c.textAlign = 'center'; c.fillText(t('ch6.cv.' + k), x + bw / 2, h - 27); c.fillStyle = C.mute; c.fillText(v.yes[i] + '/' + v.size[i], x + bw / 2, h - 10); x += bw + gap; });
    c.strokeStyle = C.ink; c.lineWidth = 1.3; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(L, T + H / 2); c.lineTo(R, T + H / 2); c.stroke(); c.setLineDash([]);
    key(c, { R: w - 18 }, [[C.gold, t('ch6.cv.minor')], [C.green, t('ch6.cv.major')], [C.ink, t('ch6.cv.half')]]);
  } });
  const preset = { may: [100 * M.CLERGY_MAY, 100 * M.NOBLES_MAY], june: [100 * M.CLERGY_JUNE, 100 * M.NOBLES_MAY] };
  $$('input[name="c6P"]').forEach(e => e.addEventListener('click', () => { const p = preset[e.value]; setv('c6C', Math.round(p[0])); setv('c6N', Math.round(p[1])); setv('c6T', 100); sync(); S.dirty = true; }));
  onIn(['c6C', 'c6N', 'c6T'], () => $$('input[name="c6P"]').forEach(e => { e.checked = false; }));
  wire(S, sync, ['c6C', 'c6N', 'c6T'], ['c6Z']);
})();

/* ───────── ch7: the Great Fear, place by place ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return;
  const read = () => ({ d: num('c7D'), v: num('c7V'), view: radio('c7W') || 'real' });
  const known = M.TEST.concat(M.START);
  function sync() {
    const P = read(), F = M.fear(P.v), g = M.FEAR.guessErr, r = M.heard(P.d), m = known.filter(i => Math.floor(M.arrive(i, P.v)) <= P.d).length;
    put('#c7Do', date(P.d)); put('#c7Vo', u('kmd', fmt(P.v)));
    put('#c7R', t('u.of', { v: fmt(r), n: fmt(M.FEAR.dated) })); put('#c7M', t('u.of', { v: fmt(m), n: fmt(known.length) })); put('#c7E', u('days', fmt(F.err, 1))); put('#c7G', u('days', fmt(g, 1)));
    putHTML('#c7Say', t('ch7.say.' + (P.view === 'real' ? 'real' : F.err < g - 0.05 ? 'good' : F.err > g + 0.05 ? 'bad' : 'even'), { d: date(P.d), k: fmt(r), n: fmt(M.FEAR.dated), e: fmt(F.err, 1), g: fmt(g, 1), v: fmt(P.v) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), xs = M.OUTLINE.flat().map(p => p[0]), ys = M.OUTLINE.flat().map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), top = 46, k = Math.min((w - 20) / (x1 - x0), (h - top - 10) / (y1 - y0)), ox = (w - k * (x1 - x0)) / 2, X = x => ox + k * (x - x0), Y = y => top + k * (y1 - y);
    c.fillStyle = '#161b26'; c.strokeStyle = C.line; c.lineWidth = 1.2;
    c.beginPath(); for (const r of M.OUTLINE) { r.forEach((p, i) => (i ? c.lineTo(X(p[0]), Y(p[1])) : c.moveTo(X(p[0]), Y(p[1])))); c.closePath(); } c.fill('evenodd'); c.stroke();
    c.strokeStyle = 'rgba(163,170,184,0.28)'; c.lineWidth = 1; for (const [a, b] of M.LINKS) { c.beginPath(); c.moveTo(X(M.NODES[a][0]), Y(M.NODES[a][1])); c.lineTo(X(M.NODES[b][0]), Y(M.NODES[b][1])); c.stroke(); }
    const R = w < 420 ? 2.1 : 2.8, day = i => (P.view === 'real' ? M.NODES[i][2] || null : M.DIST[i] ? Math.floor(M.arrive(i, P.v)) : null);
    M.NODES.forEach((n, i) => { const d = day(i); if (d == null || d > P.d) dot(c, X(n[0]), Y(n[1]), R * 0.7, d == null ? C.dimfill : '#6b7486'); });
    M.NODES.forEach((n, i) => { const d = day(i); if (d != null && d <= P.d) dot(c, X(n[0]), Y(n[1]), d === P.d ? R * 1.35 : R, d === P.d ? C.red : C.gold); });
    c.strokeStyle = C.ink; c.lineWidth = 1.4; c.strokeRect(X(652) - 3.5, Y(6862) - 3.5, 7, 7); const pl = t('ch7.cv.paris'); c.textAlign = 'left'; c.fillStyle = 'rgba(15,18,25,0.85)'; c.fillRect(X(652) + 5, Y(6862) - 17, c.measureText(pl).width + 6, 17); c.fillStyle = C.ink; c.fillText(pl, X(652) + 8, Y(6862) - 8);
    key(c, { R: w - 18 }, [[C.red, t('ch7.cv.today')], [C.gold, t('ch7.cv.before')], ['#6b7486', t('ch7.cv.later')]]);
  } });
  wire(S, sync, ['c7D', 'c7V'], ['c7W']);
})();

/* ───────── ch8: who goes first ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return;
  const read = () => ({ town: radio('c8T') || 'a', shift: -num('c8S') });
  function sync() {
    const P = read(), X = M.crowd(P), k = -P.shift;
    put('#c8So', k === 0 ? t('ch8.s.same') : t('ch8.s.' + (k > 0 ? 'easy' : 'hard'), { v: Math.abs(k) }));
    put('#c8N', t('u.of', { v: X.out, n: 12 })); put('#c8R', fmt(X.steps.length - 1)); put('#c8A', fmt(X.sum));
    putHTML('#c8Say', t('ch8.say.' + (X.out === 0 ? 'none' : X.out === 12 ? 'all' : 'some'), { n: X.out, next: X.out < 12 ? Math.min(...X.need.filter(v => v > X.out)) : 0 }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), X = M.crowd(read()), f = frame(w, h, MG, 0, 12, 0, 14), bw = (f.R - f.L) / 12;
    grid(c, f, [], [0, 4, 8, 12], String, String); axes(c, f, t('ch8.cv.x'));
    X.need.forEach((v, i) => { const out = v <= X.out, x = f.L + i * bw + 3; c.fillStyle = out ? C.gold : C.dimfill; c.fillRect(x, f.Y(v) - 3, bw - 6, f.B - f.Y(v) + 3); });
    hline(c, f, X.out, C.red);
    key(c, f, [[C.gold, t('ch8.cv.out')], [C.dimfill, t('ch8.cv.home')], [C.red, t('ch8.cv.now')]]);
  } });
  wire(S, sync, ['c8S'], ['c8T']);
})();

/* ───────── ch10: the same map, another measure ───────── */
(() => {
  const cv = $('#c10Cv'); if (!cv) return;
  const read = () => ({ by: radio('c10B') || 'level', noBrittany: $('#c10X').checked });
  function sync() {
    const P = read(), X = M.link(P);
    put('#c10R', signed(X.r, 2)); put('#c10P', X.luck < 0.01 ? '<1%' : pct(X.luck, 0)); put('#c10N', fmt(X.n));
    putHTML('#c10Say', t('ch10.say.' + (Math.abs(X.r) < 0.15 ? 'none' : X.r > 0 ? 'up' : 'down'), { r: signed(X.r, 2), p: X.luck < 0.01 ? '<1' : fmt(100 * X.luck, 0) }));
  }
  const S = reg(cv, { draw() {
    const P = read(), X = M.link(P), { c, w, h } = fit(cv), lv89 = P.by === 'level', r = lv89 ? [30, 40] : P.by === 'rise' ? [0, 100] : [0, 80], f = frame(w, h, MG, r[0], r[1], 0, 25);
    grid(c, f, lv89 ? [30, 35, 40] : [r[0], r[1] / 2, r[1]], [0, 10, 20], v => (lv89 ? String(v) : v + '%'), String); axes(c, f, t(lv89 ? 'ch10.cv.xl' : 'ch10.cv.xr'));
    for (const q of X.rows) dot(c, f.X(q.x), f.Y(q.y), 4.5, q.k === 'rennes' ? C.red : C.cyan);
    const mx = M.mean(X.rows.map(q => q.x)), my = M.mean(X.rows.map(q => q.y)), sl = X.rows.reduce((s, q) => s + (q.x - mx) * (q.y - my), 0) / X.rows.reduce((s, q) => s + (q.x - mx) ** 2, 0);
    curve(c, f, [r[0], r[1]], x => x, x => my + sl * (x - mx), C.gold, 2, [6, 4]);
    key(c, f, [[C.cyan, t('ch10.cv.dot')], ...(P.noBrittany ? [] : [[C.red, t('ch10.cv.ren')]]), [C.gold, t('ch10.cv.line')]]);
  } });
  wire(S, sync, [], ['c10B'], ['c10X']);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
