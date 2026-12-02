/* Why a few words do most of the work: i18n runtime, wiring and drawing. All visible text comes from copy.*.js
   (generated from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials
   (figures/dg-*.html). The runtime head follows society/networks/how-small-choices-become-big-patterns/app.js. */
(() => {
'use strict';
const M = window.ZipfModels;
const CORP = { en: window.LANG_CORPUS_EN, zh: window.LANG_CORPUS_ZH };
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254', grey: '#5a6478' };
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
const pct = (x, d) => t('u.pct', { v: fmt(x * 100, d == null ? 0 : d) });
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
function loop() { for (const s of sims) if (s.vis && s.dirty) { s.dirty = false; s.draw(); } requestAnimationFrame(loop); }
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
function group(ids, fn) {
  ids.forEach(id => document.getElementById(id).addEventListener('click', () => {
    ids.forEach(j => document.getElementById(j).setAttribute('aria-pressed', String(j === id)));
    fn(id);
  }));
}
const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

/* chart helpers: log–log frames take log10 bounds */
function frame(L0, T0, w, h, m, x0, x1, y0, y1) {
  const L = L0 + m[3], R = L0 + w - m[1], T = T0 + m[0], B = T0 + h - m[2];
  return { L, R, T, B, x0, x1, y0, y1, X: x => L + (R - L) * (x - x0) / (x1 - x0), Y: y => B - (B - T) * (y - y0) / (y1 - y0) };
}
function axes(c, f, xLab, yLab) {
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.fillStyle = C.mute; c.font = FONT;
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 30); }
}
const sup = n => String(n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
const powLab = e => e <= 3 ? fmt(Math.pow(10, e)) : '10' + sup(e);
function logTicks(c, f, axis) {
  c.fillStyle = C.mute; c.font = FONT;
  const lo = Math.ceil(axis === 'x' ? f.x0 : f.y0 - 1e-9), hi = Math.floor(axis === 'x' ? f.x1 : f.y1 + 1e-9);
  for (let e = lo; e <= hi; e++) {
    if (axis === 'x') { const px = f.X(e); c.textAlign = 'center'; c.fillText(powLab(e), px, f.B + 13); c.strokeStyle = C.grid; c.beginPath(); c.moveTo(px, f.T); c.lineTo(px, f.B); c.stroke(); }
    else { const py = f.Y(e); c.textAlign = 'right'; c.fillText(powLab(e), f.L - 6, py); c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, py); c.lineTo(f.R, py); c.stroke(); }
  }
}
function lineTo(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
function legend(c, f, items) { c.font = FONT; c.textAlign = 'left'; let y = f.T + 8; for (const [s, col, dash] of items) { const x = f.R - 150; lineTo(c, [[x, y], [x + 18, y]], col, 2.4, dash); c.fillStyle = C.ink; c.fillText(s, x + 24, y); y += 18; } }
function rankFreq(c, f, counts, color, r) { c.fillStyle = color; for (let i = 0; i < counts.length; i++) { c.fillRect(f.X(Math.log10(i + 1)) - r / 2, f.Y(Math.log10(counts[i])) - r / 2, r, r); } }

/* corpora, computed once */
const cache = {};
const tokens = l => cache['t' + l] || (cache['t' + l] = M.tokensOf(CORP, l));
const table = l => cache['T' + l] || (cache['T' + l] = M.freqTable(tokens(l)));

/* ───────── ch1: rank–frequency ───────── */
{
  const cv = $('#c1Cv'); let L = 'en';
  const range = () => { const T = table(L); let a = Math.round(Math.pow(10, num('c1A'))), b = Math.min(T.V, Math.round(Math.pow(10, num('c1B')))); if (b < a + 4) b = Math.min(T.V, a + 4); if (b - a < 4) a = Math.max(1, b - 4); return [a, b]; };
  const sim = reg(cv, {
    draw() {
      const T = table(L), [a, b] = range(), F = M.zipfFit(T, a, b), { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [26, 16, 40, 46], 0, Math.log10(T.V) + 0.05, 0, Math.log10(T.counts[0]) + 0.15);
      axes(c, f, t('ch1.cv.x'), t('ch1.cv.y')); logTicks(c, f, 'x'); logTicks(c, f, 'y');
      rankFreq(c, f, T.counts, C.cyan, 2.4);
      c.fillStyle = C.gold; for (let r = a; r <= b; r++) c.fillRect(f.X(Math.log10(r)) - 1.5, f.Y(Math.log10(T.counts[r - 1])) - 1.5, 3, 3);
      lineTo(c, [[f.X(0), f.Y(Math.log10(T.counts[0]))], [f.X(Math.log10(T.V)), f.Y(Math.log10(T.counts[0]) - Math.log10(T.V))]], C.mute, 1.4, [5, 4]);
      const y = x => F.icpt + F.slope * x;
      lineTo(c, [[f.X(Math.log10(a)), f.Y(y(Math.log10(a)))], [f.X(Math.log10(b)), f.Y(y(Math.log10(b)))]], C.gold, 2.6);
      c.font = FONT; c.textAlign = 'left'; c.fillStyle = C.ink;
      for (let i = 0; i < 5; i++) c.fillText(T.types[i], f.X(Math.log10(i + 1)) + 6, f.Y(Math.log10(T.counts[i])) - 8 + (i % 2) * 2);
      legend(c, f, [[t('ch1.cv.ideal'), C.mute, [5, 4]]]);
    },
    text() {
      const T = table(L), [a, b] = range(), F = M.zipfFit(T, a, b);
      put('#c1Ao', fmt(a)); put('#c1Bo', fmt(b));
      put('#c1Slope', fmt(F.slope, 2)); put('#c1R2', fmt(F.r2, 3)); put('#c1Top', pct(M.topShare(T, 100))); put('#c1Half', fmt(M.typesFor(T, 0.5)));
      const key = a < 5 && b >= T.V * 0.8 ? 'all' : b <= 30 ? 'head' : a >= 200 ? 'tail' : 'mid';
      putHTML('#c1Say', t('ch1.say.fit', { a: fmt(a), b: fmt(b), s: fmt(F.slope, 2), note: t('ch1.note.' + key) }));
    }
  });
  onIn(['c1A', 'c1B'], () => { sim.text(); sim.dirty = true; });
  group(['c1En', 'c1Zh'], id => { L = id === 'c1Zh' ? 'zh' : 'en'; sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch2: vocabulary growth ───────── */
{
  const cv = $('#c2Cv'); let mode = 'en';
  const zipfCache = {};
  function data() {
    if (mode !== 'zipf') { const k = 'G' + mode; return cache[k] || (cache[k] = { toks: tokens(mode), G: M.growth(tokens(mode)) }); }
    const a = num('c2A'), k = a.toFixed(2);
    if (!zipfCache[k]) { const toks = M.zipfSample(26665, 1e6, a, 1); zipfCache[k] = { toks, G: M.growth(toks) }; }
    return zipfCache[k];
  }
  const nAt = (N) => Math.max(10, Math.min(N, Math.round(Math.pow(10, 1 + (Math.log10(N) - 1) * num('c2N') / 1000))));
  const sim = reg(cv, {
    draw() {
      const D = data(), G = D.G, N = G.N, n = nAt(N), H = M.heapsFit(G, 1000), { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [26, 16, 40, 46], 0, Math.log10(N) + 0.05, 0, Math.log10(G.V[N]) + 0.2);
      axes(c, f, t('ch2.cv.x'), t('ch2.cv.y')); logTicks(c, f, 'x'); logTicks(c, f, 'y');
      const pts = []; for (let e = 0; e <= Math.log10(N) + 1e-9; e += 0.02) { const k = Math.min(N, Math.round(Math.pow(10, e))); pts.push([f.X(Math.log10(k)), f.Y(Math.log10(G.V[k]))]); }
      lineTo(c, pts, C.grey, 2);
      lineTo(c, pts.filter(p => p[0] <= f.X(Math.log10(n)) + 0.5), C.cyan, 2.6);
      const y = x => Math.log10(H.K) + H.beta * x;
      lineTo(c, [[f.X(3), f.Y(y(3))], [f.X(Math.log10(N)), f.Y(y(Math.log10(N)))]], C.gold, 1.6, [6, 4]);
      c.fillStyle = C.gold; c.beginPath(); c.arc(f.X(Math.log10(n)), f.Y(Math.log10(G.V[n])), 5, 0, 7); c.fill();
    },
    text() {
      const D = data(), G = D.G, N = G.N, n = nAt(N), H = M.heapsFit(G, 1000);
      document.getElementById('c2ARow').hidden = mode !== 'zipf';
      const unit = mode === 'zh' ? 'u.chars' : 'u.words';
      put('#c2No', fmt(n)); put('#c2Ao', fmt(num('c2A'), 2));
      put('#c2Read', t(unit, { v: fmt(n) })); put('#c2V', fmt(G.V[n])); put('#c2New', pct(M.newRate(G, n, 1000))); put('#c2Beta', fmt(H.beta, 2));
      const a = Math.max(0, n - (mode === 'zh' ? 90 : 45)), parts = [];
      for (let i = a; i < n; i++) { const w = mode === 'zipf' ? '#' + (D.toks[i] + 1) : D.toks[i]; parts.push(G.isNew[i] ? `<span class="nw">${esc(w)}</span>` : esc(w)); }
      putHTML('#c2Txt', (a > 0 ? '… ' : '') + parts.join(mode === 'zh' ? '' : ' '));
      if (mode === 'zipf') putHTML('#c2Say', t('ch2.say.zipf', { a: fmt(num('c2A'), 2), b: fmt(H.beta, 2), inv: fmt(1 / num('c2A'), 2) }));
      else putHTML('#c2Say', t('ch2.say.book', { n: t(unit, { v: fmt(n) }), v: fmt(G.V[n]), nw: pct(M.newRate(G, n, 1000)), b: fmt(H.beta, 2) }));
    }
  });
  onIn(['c2N', 'c2A'], () => { sim.text(); sim.dirty = true; });
  group(['c2En', 'c2Zh', 'c2Zipf'], id => { mode = id === 'c2Zh' ? 'zh' : id === 'c2Zipf' ? 'zipf' : 'en'; sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch3: word length and frequency ───────── */
{
  const cv = $('#c3Cv'); let mode = 'act';
  let S = null, lens = null;
  function prep() {
    if (S) return; const T = table('en'); S = M.lengthStats(T);
    const r = M.rng(11), perm = S.len.slice(); for (let i = perm.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)), x = perm[i]; perm[i] = perm[j]; perm[j] = x; }
    const opt = T.counts.map((n, i) => i < 26 ? 1 : i < 26 + 676 ? 2 : 3);
    const jit = T.counts.map(() => (r() - 0.5) * 0.6);
    lens = { act: S.len, shuf: perm, opt, jit };
  }
  const sim = reg(cv, {
    draw() {
      prep(); const T = table('en'), L = lens[mode], { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [26, 16, 40, 40], 0, Math.log10(T.V) + 0.05, 0, 15);
      axes(c, f, t('ch3.cv.x'), t('ch3.cv.y')); logTicks(c, f, 'x');
      c.fillStyle = C.mute; c.textAlign = 'right'; for (const y of [1, 5, 10, 15]) { c.fillText(String(y), f.L - 6, f.Y(y)); c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); }
      const col = mode === 'act' ? C.cyan : mode === 'shuf' ? C.red : C.green;
      c.globalAlpha = 0.55; c.fillStyle = col;
      for (let i = 0; i < T.V; i++) c.fillRect(f.X(Math.log10(i + 1)) - 1.2, f.Y(L[i] + lens.jit[i]) - 1.2, 2.4, 2.4);
      c.globalAlpha = 1;
      const pts = []; for (let e = 0; e < Math.log10(T.V); e += 0.25) { const lo = Math.round(Math.pow(10, e)), hi = Math.min(T.V, Math.round(Math.pow(10, e + 0.25))); let s = 0, k = 0; for (let i = lo; i <= hi; i++) { s += L[i - 1]; k++; } pts.push([f.X(Math.log10(Math.sqrt(lo * hi))), f.Y(s / k)]); }
      lineTo(c, pts, C.gold, 2.8);
      legend(c, f, [[t('ch3.cv.mean'), C.gold]]);
    },
    text() {
      prep();
      put('#c3A', t('u.letters', { v: fmt(S.actual, 2) })); put('#c3S', t('u.letters', { v: fmt(S.shuffled, 2) })); put('#c3O', t('u.letters', { v: fmt(S.optimal, 2) })); put('#c3R', fmt(S.r, 2));
      const v = mode === 'act' ? S.actual : mode === 'shuf' ? S.shuffled : S.optimal;
      putHTML('#c3Say', t('ch3.say.' + mode, { v: t('u.letters', { v: fmt(v, 2) }) }));
    }
  });
  group(['c3Act', 'c3Shuf', 'c3Opt'], id => { mode = id === 'c3Shuf' ? 'shuf' : id === 'c3Opt' ? 'opt' : 'act'; sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch4: erase and restore ───────── */
{
  let L = 'en', seed = 1;
  const R = {}; const model = l => R[l] || (R[l] = M.restoreModel(CORP, l));
  function update() {
    const Rm = model(L), f = num('c4F'), len = L === 'zh' ? 72 : 36;
    const span = Rm.test.length - len - 1, from = 1 + ((seed * 7919) % span);
    const mask = M.makeMask(Rm, f, 100 + seed, from, from + len), res = M.restore(Rm, mask, from);
    let a = '', b = '';
    for (let k = 0; k < len; k++) {
      const truth = Rm.test[from + k], got = res.out[k];
      if (L === 'zh') {
        if (!mask[k]) { a += esc(truth); b += esc(truth); continue; }
        a += '<span class="gap">□</span>'; b += `<span class="${got === truth ? 'ok' : 'bad'}">${esc(got)}</span>`;
      } else {
        const m = mask[k]; let wa = '', wb = '';
        for (let j = 0; j < truth.length; j++) {
          if (!m[j]) { wa += truth[j]; wb += truth[j]; continue; }
          wa += '<span class="gap">_</span>'; wb += `<span class="${got[j] === truth[j] ? 'ok' : 'bad'}">${esc(got[j] || '?')}</span>`;
        }
        a += wa + ' '; b += wb + ' ';
      }
    }
    putHTML('#c4Mask', a); putHTML('#c4Out', b);
    put('#c4Fo', pct(f));
    put('#c4Er', t(L === 'zh' ? 'u.chars' : 'u.letters', { v: fmt(res.erased) }));
    put('#c4Good', res.erased ? pct(res.acc) : '—');
    const rand = L === 'zh' ? 1 / Rm.cands.length : 1 / 26;
    put('#c4Rand', pct(rand, L === 'zh' ? 2 : 1));
    putHTML('#c4Say', t('ch4.say.' + L, { f: pct(f), g: res.erased ? pct(res.acc) : '—', r: pct(rand, L === 'zh' ? 2 : 1) }));
  }
  onIn(['c4F'], update);
  group(['c4En', 'c4Zh'], id => { L = id === 'c4Zh' ? 'zh' : 'en'; update(); });
  $('#c4Seed').addEventListener('click', () => { seed++; update(); });
  langHooks.push(update);
}

/* ───────── ch5: random typing ───────── */
{
  const cv = $('#c5Cv'); let eng = false, seed = M.CH5.seed, memo = { key: '' };
  let shares = null;
  function cur() {
    const m = num('c5M'), ps = num('c5Ps'), key = [m, ps, eng, seed].join('/');
    if (memo.key !== key) { shares = shares || M.letterShares(CORP); const T = M.freqTable(M.monkey({ m, ps, english: eng, seed }, shares)); memo = { key, m, ps, T, F: M.zipfFit(T, 1, Math.min(1000, T.V)) }; }
    return memo;
  }
  const sim = reg(cv, {
    draw() {
      const G = cur(), T = G.T, B = table('en'), { c, w, h } = fit(cv);
      const xMax = Math.log10(Math.max(T.V, B.V)) + 0.05, yMax = Math.log10(Math.max(T.counts[0], B.counts[0])) + 0.15;
      const f = frame(0, 0, w, h, [26, 16, 40, 46], 0, xMax, 0, yMax);
      axes(c, f, t('ch5.cv.x'), t('ch5.cv.y')); logTicks(c, f, 'x'); logTicks(c, f, 'y');
      rankFreq(c, f, B.counts, C.grey, 2.4); rankFreq(c, f, T.counts, C.gold, 2.4);
      // the theory line passes through the stair corners: rank m (last one-letter word), count N·ps/m
      const al = M.millerAlpha(G.m, G.ps), x0 = Math.log10(G.m), y0 = Math.log10(M.CH5.words * G.ps / G.m);
      const xa = Math.max(0, x0 - (yMax - y0) / al), xb = Math.min(xMax, x0 + y0 / al);
      lineTo(c, [[f.X(xa), f.Y(y0 - al * (xa - x0))], [f.X(xb), f.Y(y0 - al * (xb - x0))]], C.cyan, 1.6, [6, 4]);
      legend(c, f, [[t('ch5.cv.monkey'), C.gold], [t('ch5.cv.book'), C.grey], [t('ch5.cv.theory'), C.cyan, [6, 4]]]);
    },
    text() {
      const G = cur(), T = G.T;
      put('#c5Mo', String(G.m)); put('#c5Pso', fmt(G.ps, 2));
      put('#c5Slope', fmt(G.F.slope, 2)); put('#c5Book', fmt(M.zipfFit(table('en'), 1, 1000).slope, 2)); put('#c5Alpha', fmt(-M.millerAlpha(G.m, G.ps), 2)); put('#c5V', fmt(T.V));
      putHTML('#c5Say', t('ch5.say.' + (eng ? 'eng' : 'eq'), { top: T.types.slice(0, 5).map(esc).join(', ') }));
    }
  });
  onIn(['c5M', 'c5Ps'], () => { sim.text(); sim.dirty = true; });
  group(['c5Eq', 'c5Eng'], id => { eng = id === 'c5Eng'; sim.text(); sim.dirty = true; });
  $('#c5Seed').addEventListener('click', () => { seed++; sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch6: BPE ───────── */
{
  const cv = $('#c6Cv'); let B = null;
  const SAMPLE = ['the', 'alice', 'said', 'queen', 'curiouser', 'caterpillar', 'beautiful', 'hippopotamus'];
  const run = () => B || (B = M.bpe(table('en'), 3000, 50, SAMPLE));
  const at = () => { const k = num('c6K'), b = run(); let i = b.stats.findIndex(s => s.k === k); if (i < 0) i = b.stats.length - 1; return i; };
  const sim = reg(cv, {
    draw() {
      const b = run(), i = at(), st = b.stats[i], W = table('en'), { c, w, h } = fit(cv);
      const f = frame(0, 0, w, h, [26, 16, 40, 46], 0, Math.log10(Math.max(W.V, st.counts.length)) + 0.05, 0, Math.log10(Math.max(W.counts[0], st.counts[0])) + 0.15);
      axes(c, f, t('ch6.cv.x'), t('ch6.cv.y')); logTicks(c, f, 'x'); logTicks(c, f, 'y');
      rankFreq(c, f, W.counts, C.grey, 2.4); rankFreq(c, f, st.counts, C.gold, 2.6);
      legend(c, f, [[t('ch6.cv.tokens'), C.gold], [t('ch6.cv.words'), C.grey]]);
    },
    text() {
      const b = run(), i = at(), st = b.stats[i], W = table('en');
      put('#c6Ko', fmt(st.k)); put('#c6Voc', fmt(st.vocab)); put('#c6Per', fmt(st.perWord, 2)); put('#c6Whole', pct(st.whole)); put('#c6Hap', pct(st.hapax, 1));
      putHTML('#c6Seg', b.segs[i].map(s => '<span class="w">' + s.map(x => `<span class="t">${esc(x)}</span>`).join('') + '</span>').join(''));
      if (st.k === 0) putHTML('#c6Say', t('ch6.say.k0', { p: fmt(st.perWord, 2) }));
      else putHTML('#c6Say', t('ch6.say.k', { k: fmt(st.k), p: fmt(st.perWord, 2), w: pct(st.whole), h: pct(st.hapax, 1), hw: pct(M.hapaxShare(W)) }));
    }
  });
  onIn(['c6K'], () => { sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
