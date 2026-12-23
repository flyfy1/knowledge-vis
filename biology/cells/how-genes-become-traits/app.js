/* How genes become traits: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.GeneModels;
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

const chk = id => document.getElementById(id).checked;
const onChk = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('change', fn));
const click = (id, fn) => document.getElementById(id).addEventListener('click', fn);
const pct = (x, d) => u('pct', fmt(x * 100, d));
function grid(c, f, xs, ys, xf, yf) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yf(y), f.L - 8, yy); }
  for (const x of xs) { const xx = f.X(x); c.textAlign = 'center'; c.fillText(xf(x), xx, f.B + 13); }
}
function line(c, pts, col, w, dash) {
  c.strokeStyle = col; c.lineWidth = w || 2.4; c.setLineDash(dash || []); c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]);
}
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };

/* ───────── ch1: change one letter ───────── */
(() => {
  const cv = $('#c1Cv'); if (!cv) return;
  const NAME = { M: 'Met', V: 'Val', H: 'His', L: 'Leu', T: 'Thr', P: 'Pro', E: 'Glu', K: 'Lys', F: 'Phe', S: 'Ser', Y: 'Tyr', C: 'Cys', W: 'Trp', Q: 'Gln', R: 'Arg', I: 'Ile', N: 'Asn', A: 'Ala', D: 'Asp', G: 'Gly', '*': '■' };
  const CENSUS = M.census();
  const read = () => M.change(num('c1P'), radio('c1x'));
  const pick = x => { $$('input[name="c1x"]').forEach(e => { e.checked = e.value === x; }); };
  const names = d => M.codons(d).map(c => NAME[M.aa(c)]).join(' ');
  function sync() {
    const r = read(), p = num('c1P'), own = M.HBB[p - 1];
    put('#c1Po', fmt(p) + ' · ' + own); put('#c1C', r.c0 + ' → ' + r.c1); put('#c1A', NAME[r.a0] + ' → ' + (r.a1 === '*' ? t('ch1.kind.stop') : NAME[r.a1]));
    put('#c1K', t('ch1.kind.' + r.kind)); put('#c1N', r.kind === 'none' ? t('na') : fmt(CENSUS[r.kind]));
    const key = p === 20 && r.kind === 'swap' && r.a1 === 'V' ? 'sickle' : r.kind;
    putHTML('#c1Say', t('ch1.say.' + key, { p: names(M.HBB), i: fmt(r.k + 1), a: NAME[r.a0], b: NAME[r.a1] }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), r = read(), gw = Math.min(78, (w - 16) / 9), x0 = (w - gw * 9) / 2, mono = '600 ' + (gw > 44 ? 15 : 12) + 'px ui-monospace,Menlo,Consolas,monospace';
    [[M.HBB, 'ch1.cv.a', 0], [r.dna, 'ch1.cv.b', h / 2]].forEach(([dna, key, y0], row) => {
      c.font = FONT; c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t(key), Math.max(8, x0), y0 + 16);
      const D = M.codons(dna), N = M.codons(M.transcribe(M.template(dna))); let done = false; const dead = row && r.kind === 'start';
      N.forEach((cd, i) => {
        const x = x0 + gw * i, mid = x + gw / 2, hot = row && i === r.k && r.kind !== 'none', a = M.aa(cd), off = done || dead;
        if (hot) { c.fillStyle = 'rgba(240,122,109,.16)'; c.fillRect(x + 1, y0 + 28, gw - 2, h / 2 - 34); }
        c.globalAlpha = off && !hot ? .3 : 1; c.textAlign = 'center'; c.font = mono;
        c.fillStyle = hot ? C.red : C.mute; c.fillText(D[i], mid, y0 + 42); c.fillStyle = hot ? C.red : C.gold; c.fillText(cd, mid, y0 + 64);
        const by = y0 + 80, bh = Math.min(28, h / 2 - 88);
        if (!off || (hot && a === '*')) { c.fillStyle = hot ? C.red : C.cyan; c.fillRect(x + 2, by, gw - 4, bh); c.fillStyle = '#0c0e13'; c.font = '600 ' + (gw > 44 ? 14 : 11) + 'px -apple-system,system-ui,sans-serif'; c.fillText(NAME[a], mid, by + bh / 2 + 1); }
        c.globalAlpha = 1; if (a === '*') done = true;
      });
    });
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c1P'], go); onRadio('c1x', go);
  click('c1S', () => { setv('c1P', 20); pick('T'); go(); }); click('c1R', () => { pick(M.HBB[num('c1P') - 1]); go(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch3: two genes that hold each other down ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return;
  let G, need, shortest;
  const calc = () => { const a = num('c3A'), n = num('c3N'), L = num('c3L'); G = M.toggle(a, n, L); need = M.needed(n); shortest = M.shortest(a, n); };
  const two = q => fmt(q[1], 1) + ' / ' + fmt(q[2], 1);
  function sync() {
    calc(); const n = num('c3N'), L = num('c3L');
    put('#c3Ao', fmt(num('c3A'), 1)); put('#c3No', fmt(n, 1)); put('#c3Lo', u('life', fmt(L, 1)));
    put('#c3Need', need === Infinity ? t('ch3.never') : fmt(need, 1)); put('#c3Len', shortest == null ? t('na') : u('life', fmt(shortest, 1)));
    put('#c3Mid', two(G.mid)); put('#c3End', two(G.end));
    const k = n === 1 ? 'noco' : shortest == null ? 'weak' : G.kept ? 'keep' : 'short';
    putHTML('#c3Say', t('ch3.say.' + k, { m: fmt(need, 1), l: shortest == null ? '' : u('life', fmt(shortest, 1)) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), a = num('c3A'), L = num('c3L'), W = M.SWITCH, top = a * 1.3, f = frame(w, h, [44, 14, 40, 34], 0, W.T, 0, top);
    for (const on of [W.on1, W.on2]) { c.fillStyle = 'rgba(163,170,184,.17)'; c.fillRect(f.X(on), f.T, f.X(on + L) - f.X(on), f.B - f.T); }
    const st = top > 6 ? 2 : top > 2.5 ? 1 : .5, ys = []; for (let y = 0; y <= top; y += st) ys.push(y);
    grid(c, f, [0, 10, 20, 30, 40], ys, x => String(x), y => fmt(y, st < 1 ? 1 : 0)); axes(c, f, t('ch3.cv.x'), '');
    line(c, G.pts.map(q => [f.X(q[0]), f.Y(q[2])]), C.cyan, 2.4); line(c, G.pts.map(q => [f.X(q[0]), f.Y(q[1])]), C.gold, 2.4);
    f.T = 4; f.L = 6; legend(c, f, [[C.gold, t('ch3.cv.u')], [C.cyan, t('ch3.cv.v')], ['rgba(163,170,184,.5)', t('ch3.cv.s')]]);
  } });
  onIn(['c3A', 'c3N', 'c3L'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch5: many small pushes ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return;
  const NS = [1, 2, 3, 5, 10, 30, 100, 300]; let seed = 0, fam = null, P;
  const cm = (x, d = 0) => u('cm', fmt(x, d)), lo = a => Math.min(...a), hi = a => Math.max(...a);
  function sync() {
    const n = NS[num('c5N')], e = num('c5E'); P = M.crowd(n, e); fam = seed ? M.family(n, e, seed) : null;
    put('#c5No', fmt(n)); put('#c5Eo', pct(e, 0)); put('#c5K', fmt(P.kinds)); put('#c5G', pct(P.gap, P.gap < .01 ? 1 : 0));
    put('#c5M', fam ? cm(fam.mid) + ' / ' + cm(fam.mean) : t('na')); put('#c5R', fam ? fmt(lo(fam.P)) + '–' + cm(hi(fam.P)) : t('na'));
    putHTML('#c5Say', t('ch5.say.' + (fam ? 'fam' : e === 0 && n <= 30 ? 'zero' : P.gap < .03 ? 'many' : 'few'), { n: fmt(n), k: fmt(P.kinds), g: pct(P.gap, P.gap < .01 ? 1 : 0), m: fam && cm(fam.mid), a: fam && cm(lo(fam.P)), b: fam && cm(hi(fam.P)) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), kids = new Map(); if (fam) fam.P.forEach(x => { const k = Math.floor(x); kids.set(k, (kids.get(k) || 0) + 1 / fam.P.length); });
    const top = Math.max(...P.bins.map(b => Math.max(b.p, b.q)), ...kids.values()) * 1.12, f = frame(w, h, [32, 12, 40, 12], 145, 195, 0, top);
    c.font = FONT; c.fillStyle = C.mute; c.textAlign = 'center'; for (const x of [150, 160, 170, 180, 190]) c.fillText(String(x), f.X(x), f.B + 13);
    axes(c, f, t('ch5.cv.x'), '');
    P.bins.forEach(b => { const x = f.X(b.x), W = f.X(b.x + 1) - x - 1, y = f.Y(b.p); c.fillStyle = fam ? 'rgba(233,185,73,.30)' : 'rgba(233,185,73,.72)'; c.fillRect(x, y, W, f.B - y); });
    kids.forEach((p, k) => { if (k < 145 || k > 194) return; const x = f.X(k), W = f.X(k + 1) - x - 1, y = f.Y(p); c.fillStyle = 'rgba(99,199,230,.62)'; c.fillRect(x, y, W, f.B - y); });
    line(c, P.bins.map(b => [f.X(b.x + .5), f.Y(b.q)]), C.mute, 2);
    if (fam) for (const x of [fam.a, fam.b]) { const X = f.X(Math.max(145, Math.min(195, x))); c.fillStyle = C.ink; c.beginPath(); c.moveTo(X, f.B - 1); c.lineTo(X - 7, f.B - 14); c.lineTo(X + 7, f.B - 14); c.fill(); }
    f.T = 2; legend(c, f, [[C.gold, t('ch5.cv.a')], [C.mute, t('ch5.cv.b')]].concat(fam ? [[C.cyan, t('ch5.cv.c')]] : []));
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c5N', 'c5E'], go); click('c5F', () => { seed++; go(); }); click('c5O', () => { seed = 0; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch6: an association scan ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return;
  const NN = [1000, 3000, 10000, 30000, 100000, 300000], PP = [0.05, 0.01, 1e-3, 1e-4, 5e-6, 5e-8], TXT = ['0.05', '0.01', '0.001', '0.0001', '0.000005', '0.00000005'];
  const q = M.sites(); let seed = 1, z, o, key = '';
  function sync() {
    const ni = num('c6N'), N = NN[ni], p = PP[num('c6P')];
    if (key !== ni + '|' + seed) { key = ni + '|' + seed; z = M.study(q, N, seed * 101 + ni); z.again = M.study(q, N, seed * 101 + ni + 50); }
    o = M.judge(q, z, N, p, z.again); const real = M.SCAN.real;
    put('#c6No', fmt(N)); put('#c6Po', TXT[num('c6P')]); put('#c6H', fmt(o.hit) + ' / ' + fmt(real)); put('#c6F', fmt(o.fake));
    put('#c6C', pct(o.caught, 0) + ' / ' + pct(M.SCAN.total, 0)); put('#c6W', o.hit ? t('ch6.times', { v: fmt(o.est / o.caught, 1) }) : t('na')); put('#c6A', fmt(o.hit2 + o.fake2) + ' / ' + fmt(o.hit + o.fake));
    const k = o.hit + o.fake === 0 ? 'none' : o.fake > Math.max(4, o.hit * .1) ? 'loose' : o.caught > .32 ? 'many' : 'few';
    putHTML('#c6Say', t('ch6.say.' + k, { f: fmt(o.fake), f2: fmt(o.fake2), h: fmt(o.hit), c: pct(o.caught, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [w < 400 ? 64 : 48, 10, 26, 10], 0, q.length, 0, 1), H = v => f.B - (f.B - f.T) * Math.sqrt(Math.min(1, Math.abs(v) / 14));
    axes(c, f, '', ''); c.font = FONT; c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch6.cv.x'), f.R, f.B + 14); c.textAlign = 'left'; c.fillText(t('ch6.cv.y'), f.L + 4, 10);
    for (let i = 0; i < q.length; i++) { if (q[i] > 0) continue; const a = Math.abs(z[i]) > o.cut; if (!a && i % 3) continue; dot(c, f.X(i), H(z[i]), a ? 2.2 : 1, a ? C.red : 'rgba(163,170,184,.35)'); }
    for (let i = 0; i < q.length; i++) if (q[i] > 0) { const a = Math.abs(z[i]) > o.cut; dot(c, f.X(i), H(z[i]), a ? 2.8 : 1.7, a ? C.gold : 'rgba(233,185,73,.5)'); }
    const y = H(o.cut); line(c, [[f.L, y], [f.R, y]], C.ink, 1.4, [6, 4]);
    let x = f.L + 4, y1 = 28; for (const [col, k, r] of [[C.gold, 'r', 3.4], [C.red, 'f', 3], ['rgba(233,185,73,.5)', 'm', 2.4]]) { const s = t('ch6.cv.' + k); if (x + 14 + c.measureText(s).width > w - 4) { x = f.L + 4; y1 += 17; } dot(c, x + 4, y1, r, col); c.fillStyle = C.mute; c.fillText(s, x + 11, y1); x += c.measureText(s).width + 22; }
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c6N', 'c6P'], go); click('c6B', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch7: twins ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return;
  let W, D;
  const cm = x => u('cm', fmt(x, 1));
  function sync() {
    const o = { a: num('c7A'), c: num('c7C'), e: num('c7E'), lift: chk('c7L') ? 10 : 0, extra: chk('c7X') ? .05 : 0 }; W = M.twins(o); D = M.twinPairs(o, 5);
    put('#c7Ao', cm(o.a)); put('#c7Co', cm(o.c)); put('#c7Eo', cm(o.e)); put('#c7H', pct(W.h2, 0)); put('#c7Est', pct(W.est, 0)); put('#c7M', fmt(W.mz, 2)); put('#c7D', fmt(W.dz, 2)); put('#c7Mean', u('cm', fmt(W.mean))); put('#c7S', cm(W.sd));
    const k = o.a === 0 ? 'zero' : o.extra ? 'bias' : o.lift ? 'lift' : W.h2 < .6 ? 'low' : 'base';
    putHTML('#c7Say', t('ch7.say.' + k, { e: pct(W.est, 0), h: pct(W.h2, 0), a: fmt(o.a, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), wide = w > 560, bw = wide ? w / 2 : w, bh = wide ? h : h / 2;
    [[D.mz, 'mz', C.gold], [D.dz, 'dz', C.cyan]].forEach(([P, k, col], i) => {
      const ox = wide ? i * bw : 0, oy = wide ? 0 : i * bh, sz = Math.min(bw - 60, bh - 66), L = ox + (bw - sz) / 2 + 8, T = oy + 26, X = v => L + sz * (v - 145) / 60, Y = v => T + sz - sz * (v - 145) / 60;
      c.strokeStyle = C.line; c.lineWidth = 1; c.strokeRect(L, T, sz, sz); line(c, [[L, T + sz], [L + sz, T]], C.dimfill, 1.4, [5, 4]);
      c.save(); c.beginPath(); c.rect(L, T, sz, sz); c.clip(); P.forEach(([a, b]) => dot(c, X(a), Y(b), 2.4, col)); c.restore();
      c.font = FONT; c.fillStyle = C.ink; c.textAlign = 'left'; c.fillText(t('ch7.cv.' + k), L, oy + 12);
      c.fillStyle = C.mute; c.textAlign = 'center'; for (const v of [150, 175, 200]) c.fillText(String(v), X(v), T + sz + 12); c.textAlign = 'right'; for (const v of [150, 175, 200]) c.fillText(String(v), L - 6, Y(v));
      c.textAlign = 'right'; c.fillText(t('ch7.cv.x'), L + sz, T + sz + 29);
    });
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c7A', 'c7C', 'c7E'], go); onChk(['c7L', 'c7X'], go); langHooks.push(sync); sync();
})();

/* ───────── ch9: what a score moves ───────── */
(() => {
  const cv = $('#c9Cv'); if (!cv) return;
  const order = (() => { const R = M.rng(12), a = [...Array(100).keys()]; for (let i = 99; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; })();
  let r, K;
  function sync() {
    const p = num('c9P') / 100, r2 = num('c9R'); K = num('c9K'); r = M.risk(r2, K, p);
    put('#c9Po', pct(p, 0)); put('#c9Ro', pct(r2, 1)); put('#c9Ko', pct(K, 1)); put('#c9Risk', pct(r, 1)); put('#c9X', t('ch9.times', { v: fmt(r / K, 1) }));
    put('#c9T', pct(M.overBand(r2, K, .9, 1) * .1 / K, 0)); put('#c9A', pct(M.auc(r2, K, 500), 0));
    const n = Math.round(r * 100), lo = M.risk(r2, K, .01), hi = M.risk(r2, K, .99);
    putHTML('#c9Say', t('ch9.say.' + (r2 <= .015 ? 'flat' : r / K > 1.5 ? 'high' : r / K < .67 ? 'low' : 'mid'), { x: fmt(r / K, 1), n: n < 1 ? t('ch9.few') : fmt(n), m: fmt(100 - n), a: pct(lo, 1), b: pct(hi, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), wide = w > 560, bw = wide ? w * .6 : w, bh = wide ? h : h * .54, r2 = num('c9R'), top = Math.max(M.risk(r2, K, .995) * 1.12, K * 1.6), f = frame(bw, bh, [30, 16, 40, 44], 0, 100, 0, top);
    const st = [.01, .02, .05, .1, .2, .5].find(s => top / s <= 6) || .5, ys = []; for (let y = 0; y <= top; y += st) ys.push(y);
    grid(c, f, [0, 25, 50, 75, 100], ys, x => String(x), y => Math.round(y * 100) + '%'); axes(c, f, t('ch9.cv.x'), t('ch9.cv.y'));
    line(c, [[f.L, f.Y(K)], [f.R, f.Y(K)]], C.mute, 1.4, [6, 4]); c.font = FONT; c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch9.cv.avg'), f.L + 6, f.Y(K) - 10);
    const pts = []; for (let x = .5; x <= 99.5; x += .5) pts.push([f.X(x), f.Y(M.risk(r2, K, x / 100))]); line(c, pts, C.cyan, 2.6); dot(c, f.X(num('c9P')), f.Y(r), 6, C.gold);
    const ox = wide ? bw : 0, oy = wide ? 0 : bh, aw = w - ox, ah = h - oy, cell = Math.min((aw - 32) / 10, (ah - 46) / 10), x0 = ox + (aw - cell * 10) / 2, y0 = oy + 32, sick = new Set(order.slice(0, Math.round(r * 100)));
    c.font = FONT; c.textAlign = 'center'; c.fillStyle = C.mute; c.fillText(t('ch9.cv.dots'), ox + aw / 2, oy + 14);
    for (let i = 0; i < 100; i++) dot(c, x0 + cell * (i % 10 + .5), y0 + cell * (Math.floor(i / 10) + .5), cell * .34, sick.has(i) ? C.red : C.dimfill);
  } });
  onIn(['c9P', 'c9R', 'c9K'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
