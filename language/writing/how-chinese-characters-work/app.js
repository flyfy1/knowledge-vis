/* How Chinese characters work: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); every Han character on the labs comes from hanzi-data.js. The
   runtime head follows language/statistics/why-a-few-words-do-most-of-the-work/app.js. */
(() => {
'use strict';
const M = window.HanziModels;
const D = window.HANZI_DATA;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb' };
const FONT = '12px -apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif';
const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
const bits = (x, d) => t('u.bits', { v: fmt(x, d == null ? 1 : d) });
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
function pressGroup(els, on) { els.forEach(b => b.setAttribute('aria-pressed', String(b === on))); }
function group(ids, fn) {
  ids.forEach(id => document.getElementById(id).addEventListener('click', () => {
    ids.forEach(j => document.getElementById(j).setAttribute('aria-pressed', String(j === id)));
    fn(id);
  }));
}
const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
function makeButtons(host, labels, cls, onPick) {
  const els = labels.map((s, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn' + (cls ? ' ' + cls : ''); b.textContent = s; b.setAttribute('aria-pressed', String(i === 0)); b.addEventListener('click', () => { pressGroup(els, b); onPick(i); }); host.appendChild(b); return b; });
  return els;
}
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
function lineTo(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }

const K = M.book(D);
const BG = M.bigramTable(D);
const PASSAGE = D.book.passage;

/* ───────── ch3: phonetic families ───────── */
{
  let fi = 0;
  const all = M.famStats(D.fam);
  makeButtons($('#c3Btns'), D.fam.map(f => f[0]), '', i => { fi = i; text(); });
  function text() {
    const [p, ppy, ms] = D.fam[fi], S = M.famStats([D.fam[fi]]);
    putHTML('#c3Tiles', `<span class="tile ph"><b>${esc(p)}</b><small>${esc(ppy)}</small></span>` + ms.map(([c, py]) => { const k = M.matchClass(ppy, py); return `<span class="tile ${k}" title="${esc(t('ch3.cls.' + k))}"><b>${esc(c)}</b><small>${esc(py)}</small></span>`; }).join(''));
    put('#c3Syl', `${S.n.same + S.n.tone}/${S.tot}`); put('#c3Same', `${S.n.same}/${S.tot}`);
    put('#c3All', pct(all.syl)); put('#c3None', pct(all.none));
    putHTML('#c3Say', t('ch3.say.fam', { p: esc(p), py: esc(ppy), n: S.tot, s: S.n.same + S.n.tone, e: S.n.same, r: S.n.rhyme, x: S.n.none + S.n.initial }));
  }
  langHooks.push(text);
}

/* ───────── ch4: radicals ───────── */
{
  const show = Object.keys(D.radShow).map(Number);
  const order = M.radicalTable(D).map(x => x[0]).filter(r => show.includes(r)).slice(0, 12);
  let ri = 0;
  const allMean = M.allBucketMean(D);
  makeButtons($('#c4Btns'), order.map(r => D.radShow[r]), '', i => { ri = i; setMax(); text(); });
  const sl = $('#c4S');
  function setMax() { const R = M.radical(D, order[ri]); sl.max = String(Math.max(...R.res)); if (num('c4S') > Number(sl.max)) sl.value = sl.max; }
  function text() {
    const r = order[ri], R = M.radical(D, r), B = M.bucketStats(R), s = num('c4S');
    const k = R.res.filter(x => x === s).length;
    put('#c4So', String(s));
    putHTML('#c4Tiles', R.chars.map((c, i) => `<span class="tile ${R.res[i] === s ? 'on' : 'off'}"><b>${esc(c)}</b></span>`).join(''));
    if (effLang() === 'en') putHTML('#c4Gloss', esc(t('ch4.gloss')) + ' ' + R.chars.slice(0, 10).filter(c => D.defs[c]).map(c => `${esc(c)} ${esc(D.defs[c])}`).join(' · '));
    else putHTML('#c4Gloss', '');
    put('#c4N', fmt(R.chars.length)); put('#c4Page', fmt(k)); put('#c4Mean', fmt(B.mean, 1)); put('#c4All', fmt(allMean, 1));
    putHTML('#c4Say', t('ch4.say.rad', { r: esc(D.radShow[r]), n: fmt(R.chars.length), b: B.buckets, s, k, m: B.maxAt, mx: B.max }));
  }
  onIn(['c4S'], text);
  setMax();
  langHooks.push(text);
}

/* ───────── ch6: simplified to traditional ───────── */
{
  let si = 0, phr = false;
  makeButtons($('#c6Btns'), D.simp.conv.map(x => x[0]), 'sent', i => { si = i; text(); });
  group(['c6Char', 'c6Phr'], id => { phr = id === 'c6Phr'; text(); });
  function text() {
    const [s, gold] = D.simp.conv[si], out = Array.from(M.toTrad(D, s, phr)), G = Array.from(gold), S = Array.from(s);
    put('#c6S', s);
    putHTML('#c6O', out.map((c, i) => c !== G[i] ? `<span class="bad">${esc(c)}</span>` : esc(c)).join(''));
    putHTML('#c6T', G.map((c, i) => c !== S[i] ? `<span class="chg">${esc(c)}</span>` : esc(c)).join(''));
    const sc = M.convScore(D, phr);
    put('#c6W', `${out.filter((c, i) => c !== G[i]).length}/${G.length}`); put('#c6All', `${sc.wrong}/${sc.tot}`); put('#c6Chg', `${sc.changed}/${sc.tot}`);
    putHTML('#c6Say', t('ch6.say.' + (phr ? 'phr' : 'char'), { w: sc.wrong }));
  }
  langHooks.push(text);
}

/* ───────── ch7: coverage ───────── */
{
  const cv = $('#c7Cv'); let mode = 'rank';
  const curve = []; for (let n = 1; n <= K.seen; n = Math.max(n + 1, Math.round(n * 1.04))) curve.push([n, M.coverTest(K, n)]); curve.push([K.seen, M.coverTest(K, K.seen)]);
  const lvCov = { 1: M.coverLevel(K, 1), 2: M.coverLevel(K, 2) };
  const nOf = () => Math.min(K.seen, Math.round(Math.pow(10, num('c7N'))));
  const known = () => mode === 'rank' ? M.knownByRank(K, nOf()) : M.knownByLevel(K, mode === 'l1' ? 1 : 2);
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = frame(0, 0, w, h, [26, 16, 40, 46], 0, 3.9, 0, 1);
      axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
      c.fillStyle = C.mute; c.textAlign = 'center';
      for (const e of [0, 1, 2, 3]) { const x = f.X(e); c.fillText(fmt(Math.pow(10, e)), x, f.B + 13); c.strokeStyle = C.grid; c.beginPath(); c.moveTo(x, f.T); c.lineTo(x, f.B); c.stroke(); }
      c.textAlign = 'right'; for (const y of [0, 0.5, 1]) c.fillText(pct(y), f.L - 6, f.Y(y));
      for (const y of [0.8, 0.9, 0.99]) { lineTo(c, [[f.L, f.Y(y)], [f.R, f.Y(y)]], C.grid, 1, [4, 4]); c.textAlign = 'right'; c.fillStyle = C.mute; c.fillText(pct(y), f.R, f.Y(y) + (y === 0.99 ? -7 : 8)); }
      lineTo(c, curve.map(([n, y]) => [f.X(Math.log10(n)), f.Y(y)]), C.gold, 2.4);
      // published figures of the 1988 list (cited, not computed): 2,500 characters 97.97%, 3,500 characters 99.48%
      c.strokeStyle = C.cyan; c.lineWidth = 1.6;
      for (const [n, y] of [[2500, 0.9797], [3500, 0.9948]]) { c.beginPath(); c.arc(f.X(Math.log10(n)), f.Y(y), 4.5, 0, 7); c.stroke(); }
      c.fillStyle = C.cyan; c.textAlign = 'right'; c.fillText(t('ch7.cv.pub'), f.X(Math.log10(2500)) - 10, f.Y(0.9797) + 30);
      let px, py;
      if (mode === 'rank') { const n = nOf(); px = f.X(Math.log10(n)); py = f.Y(M.coverTest(K, n)); }
      else { const L = mode === 'l1' ? 1 : 2; px = f.X(Math.log10(L === 1 ? 3500 : 6500)); py = f.Y(lvCov[L]); }
      c.fillStyle = C.gold; c.beginPath(); c.arc(px, py, 6, 0, 7); c.fill();
    },
    text() {
      const kn = known(), cov = mode === 'rank' ? M.coverTest(K, nOf()) : lvCov[mode === 'l1' ? 1 : 2];
      const cells = M.maskText(PASSAGE, kn), len = cells.filter(x => !x.punct).length, miss = cells.filter(x => !x.punct && !x.known).length;
      putHTML('#c7Txt', cells.map(x => x.punct || x.known ? esc(x.c) : '<span class="unk">□</span>').join(''));
      put('#c7No', fmt(nOf())); put('#c7K', fmt(mode === 'rank' ? nOf() : (mode === 'l1' ? 3500 : 6500)));
      put('#c7Cov', pct(cov, 1)); put('#c7Miss', `${miss}/${len}`); put('#c7New', pct(M.unseenTest(K), 1));
      if (mode === 'rank') putHTML('#c7Say', t('ch7.say.rank', { n: fmt(nOf()), c: pct(cov, 1), len, m: miss }));
      else putHTML('#c7Say', t('ch7.say.level', { lv: t('ch7.lv.' + (mode === 'l1' ? 1 : 2)), c: pct(cov, 1), len, m: miss }));
    }
  });
  onIn(['c7N'], () => { if (mode !== 'rank') { mode = 'rank'; pressGroup([$('#c7Rank'), $('#c7L1'), $('#c7L2')], $('#c7Rank')); } sim.text(); sim.dirty = true; });
  group(['c7Rank', 'c7L1', 'c7L2'], id => { mode = id === 'c7Rank' ? 'rank' : id === 'c7L1' ? 'l1' : 'l2'; sim.text(); sim.dirty = true; });
  langHooks.push(() => sim.text());
}

/* ───────── ch8: bits per character ───────── */
{
  const H0 = Math.log2(K.V), testCache = {};
  const heat = b => { const a = Math.max(0, Math.min(1, b / 17)); return `rgba(233,185,73,${(0.08 + 0.8 * a).toFixed(2)})`; };
  function text() {
    const lam = num('c8L'), S = M.surprisal(K, BG, PASSAGE, lam), hz = S.filter(x => !x.punct);
    const mean = hz.reduce((a, x) => a + x.bits, 0) / hz.length;
    let mx = hz[0]; for (const x of hz) if (x.bits > mx.bits) mx = x;
    const key = lam.toFixed(2); if (testCache[key] == null) testCache[key] = M.bitsPerChar(K, BG, D.book.testText, lam);
    putHTML('#c8Txt', S.map(x => x.punct ? esc(x.c) : `<span style="background:${heat(x.bits)}" title="${fmt(x.bits, 1)}">${esc(x.c)}</span>`).join(''));
    put('#c8Lo', fmt(lam, 2)); put('#c8Pass', bits(mean)); put('#c8Test', bits(testCache[key])); put('#c8Max', `${mx.c} ${bits(mx.bits)}`); put('#c8H0', bits(H0, 2));
    putHTML('#c8Say', t('ch8.say.' + (lam > 0 ? 'bi' : 'uni'), { b: bits(mean) }));
  }
  onIn(['c8L'], text);
  langHooks.push(text);
}

/* ───────── ch9: pinyin input ───────── */
{
  const IM = M.imeModel(K, D), sel = $('#c9Sel');
  D.ime.forEach((x, i) => { const o = document.createElement('option'); o.value = String(i); o.textContent = `${x.py}  →  ${x.text}${x.kind === 't' ? '  *' : ''}`; sel.appendChild(o); });
  function text() {
    const x = D.ime[Number(sel.value)], lam = num('c9L'), V = M.viterbi(IM, x, lam), out = Array.from(V.text), T = Array.from(x.text), syl = x.py.split(' ');
    const cols = syl.map((s, i) => {
      const R = M.ranked(IM, x, i, i ? out[i - 1] : null, lam), top = R.slice(0, 5);
      if (!top.some(r => r.c === out[i])) top.push(R.find(r => r.c === out[i]));
      if (!top.some(r => r.c === T[i])) top.push(R.find(r => r.c === T[i]));
      return `<div class="col"><span class="py">${esc(s)}</span>` + top.map(r => `<span class="cd${r.c === out[i] ? ' pick' : ''}${r.c === T[i] ? ' gold' : ''}">${esc(r.c)}<small>${fmt(100 * r.p, 1)}</small></span>`).join('') + `<span class="more">${R.length}</span></div>`;
    });
    putHTML('#c9Lat', cols.join(''));
    const k = out.filter((c, i) => c === T[i]).length, S = M.imeScore(IM, D, lam, 't');
    put('#c9Lo', fmt(lam, 2)); put('#c9Out', V.text); put('#c9Ok', `${k}/${T.length}`); put('#c9Held', `${S.ok}/${S.tot} (${pct(S.acc)})`); put('#c9Whole', `${S.sent}/${S.ns}`);
    putHTML('#c9Say', t('ch9.say.' + (lam > 0 ? 'bi' : 'uni'), { o: esc(V.text), k, n: T.length }));
  }
  sel.addEventListener('change', text);
  onIn(['c9L'], text);
  langHooks.push(text);
}

applyLang();
if (reduced) sims.forEach(s => { s.dirty = true; });
requestAnimationFrame(loop);
window.__essayReady = true;
})();
