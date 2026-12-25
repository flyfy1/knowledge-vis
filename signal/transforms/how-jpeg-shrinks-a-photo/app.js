/* How JPEG shrinks a photo: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md by
   scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html); all arithmetic is in models.js.
   The runtime head follows arts/film/how-animation-works/app.js. Nothing moves by itself, and no picture leaves or enters the page. */
(() => {
'use strict';
const M = window.JpegModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', dim: '#4a5470', card: '#1a1f2b' };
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
  const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.font = FONT; c.textBaseline = 'middle'; c.imageSmoothingEnabled = false;
  c.clearRect(0, 0, r.width, r.height);
  return { c, w: r.width, h: r.height };
}
const sims = [];
const io = new IntersectionObserver(es => es.forEach(e => { for (const s of sims) if (s.box === e.target) { s.vis = e.isIntersecting; s.dirty = true; } }), { rootMargin: '60px' });
function reg(cv, o) { o.cv = cv; o.box = cv.closest('figure'); o.vis = false; o.dirty = true; sims.push(o); io.observe(o.box); return o; }
window.addEventListener('resize', () => sims.forEach(s => { s.dirty = true; }));
function loop() { for (const s of sims) if (s.vis && s.dirty) { s.dirty = false; s.draw(); } requestAnimationFrame(loop); }
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
function group(ids, onChange) {
  let cur = null;
  const set = id => { cur = document.getElementById(id).dataset.v; ids.forEach(j => document.getElementById(j).setAttribute('aria-pressed', String(j === id))); };
  ids.forEach(id => { const b = document.getElementById(id); if (b.getAttribute('aria-pressed') === 'true') cur = b.dataset.v; b.addEventListener('click', () => { set(id); onChange(); }); });
  return () => cur;
}

/* drawing helpers */
function line(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
function dot(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function box(c, x, y, w, h, color, lw) { c.strokeStyle = color; c.lineWidth = lw || 1; c.strokeRect(x, y, w, h); }
function say(c, s, x, y, color, align) { c.font = FONT; c.fillStyle = color; c.textAlign = align || 'left'; c.fillText(s, x, y); }
// a small picture kept on a canvas of its own, one canvas pixel per dot, then drawn enlarged without smoothing
function tiny(w, h, at) { const o = document.createElement('canvas'); o.width = w; o.height = h; const x = o.getContext('2d'), im = x.createImageData(w, h); for (let i = 0; i < w * h; i++) { const k = at(i); im.data[i * 4] = k[0]; im.data[i * 4 + 1] = k[1]; im.data[i * 4 + 2] = k[2]; im.data[i * 4 + 3] = 255; } x.putImageData(im, 0, 0); return o; }
const colour = p => p.tiny || (p.tiny = tiny(p.w, p.h, i => [p.d[i * 3], p.d[i * 3 + 1], p.d[i * 3 + 2]]));
const greys = a => tiny(8, 8, i => [a[i], a[i], a[i]]);
const show = (c, o, x, y, w, h) => { c.imageSmoothingEnabled = false; c.drawImage(o, x, y, w, h); };

/* ───────── lab 1 (ch3): a block from 64 patterns ───────── */
{
  const cv = $('#l1Cv'), k = () => num('l1K'); let pick, S, at = 1; const area = { x: 0, y: 0, s: 1 };
  const pats = Array.from({ length: 64 }, (_, i) => { const T = new Array(64).fill(0); T[i] = i ? 460 : 600; const b = M.idct(T); return greys(Array.from(b, v => Math.max(0, Math.min(255, v + 128)))); });
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), B = M.build(S, k()), wide = w >= 560, G = wide ? Math.min(h - 30, w * 0.5) : Math.min(w, h - 176), gx = wide ? 4 : (w - G) / 2, gy = 24, s = G / 8, kept = new Set(M.ZZ.slice(0, k()));
      Object.assign(area, { x: gx, y: gy, s }); say(c, t('ch3.cv.pats'), gx, 11, C.mute);
      for (let i = 0; i < 64; i++) { const x = gx + (i % 8) * s, y = gy + (i >> 3) * s, on = kept.has(i); c.globalAlpha = on ? 1 : 0.22; show(c, pats[i], x + 3, y + 3, s - 6, s - 6); c.globalAlpha = 1; if (S[i] && on) box(c, x + 2, y + 2, s - 4, s - 4, C.cyan, 1.5); }
      box(c, gx + (at % 8) * s + 1, gy + (at >> 3) * s + 1, s - 2, s - 2, C.gold, 3);
      const q = wide ? Math.min(h - 60, (w - G - 48) / 2) : Math.min((w - 14) / 2, h - gy - G - 34), x1 = wide ? gx + G + 24 : w / 2 - 7 - q, x2 = wide ? x1 + q + 20 : w / 2 + 7, y = wide ? 24 + (G - q) / 2 : gy + G + 28;
      say(c, t('ch3.cv.one'), x1, y - 11, C.gold); show(c, pats[at], x1, y, q, q); say(c, t('ch3.cv.sum'), x2, y - 11, C.ink); show(c, greys(B.dots), x2, y, q, q); box(c, x2, y, q, q, C.line);
    },
    text() {
      const B = M.build(S, k()), v = S[at], n = S.filter(x => x).length, z = M.ZZ.indexOf(at) + 1; put('#l1Which', t('ch3.which', { r: (at >> 3) + 1, c: (at % 8) + 1, z })); put('#l1So', fmt(v)); put('#l1Ko', t('ch3.of', { n: k() })); put('#l1U', t('ch3.of', { n: B.used })); put('#l1M', fmt(B.miss)); put('#l1B', B.clip ? t('ch3.clipped') : fmt(B.back, 1));
      const kind = !n ? 'none' : B.clip ? 'clip' : !B.used ? 'lost' : B.miss > 0 ? 'cut' : n === 1 && S[0] ? 'flat' : n === 1 ? 'one' : 'all'; putHTML('#l1Say', t('ch3.say.' + kind, { n: B.used, m: fmt(B.miss), k: k() }));
    }
  });
  const go = () => { sim.text(); sim.dirty = true; }, sync = () => { document.getElementById('l1S').value = S[at]; go(); }, sel = i => { at = i; sync(); };
  pick = group(['l1empty', 'l1slope', 'l1edge', 'l1boat'], () => { S = M.startOf(pick()); sync(); }); S = M.startOf(pick());
  onIn(['l1S'], () => { S[at] = num('l1S'); go(); }); onIn(['l1K'], go);
  const move = d => () => sel(M.ZZ[(M.ZZ.indexOf(at) + d + 64) % 64]); $('#l1prev').addEventListener('click', move(-1)); $('#l1next').addEventListener('click', move(1));
  cv.addEventListener('click', e => { const r = cv.getBoundingClientRect(), x = Math.floor((e.clientX - r.left - area.x) / area.s), y = Math.floor((e.clientY - r.top - area.y) / area.s); if (x >= 0 && x < 8 && y >= 0 && y < 8) sel(y * 8 + x); });
  langHooks.push(sync);
}

/* ───────── lab 2 (ch4): divide and round ───────── */
{
  const cv = $('#l2Cv'), F = [0.25, 0.5, 1, 2, 4, 8, 16], f = () => F[num('l2F')]; let pick, view, D;
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), wide = w >= 560, q = wide ? Math.min(136, (h - 60) / 2) : Math.min((w - 14) / 2, 120), x1 = wide ? 4 : w / 2 - 7 - q, y1 = 24, x2 = wide ? 4 : w / 2 + 7, y2 = wide ? y1 + q + 30 : y1;
      say(c, t('ch4.cv.before'), x1, y1 - 12, C.mute); show(c, greys(Array.from(D.b, v => v + 128)), x1, y1, q, q); say(c, t('ch4.cv.after'), x2, y2 - 12, C.gold); show(c, greys(D.r), x2, y2, q, q);
      const tx = wide ? q + 36 : 0, ty = wide ? 6 : y1 + q + 14, cw = Math.min(64, (w - tx) / 8), ch = (h - ty - 4) / 8, v = view(), A = v === 'S' ? Array.from(D.S, Math.round) : v === 'Q' ? D.Q : v === 'N' ? D.N : M.dequantise(D.N, D.Q);
      for (let i = 0; i < 64; i++) { const x = tx + (i % 8) * cw, y = ty + (i >> 3) * ch, live = v === 'Q' || (v === 'S' ? true : D.N[i]); if (v !== 'Q' && D.N[i]) { c.fillStyle = C.card; c.fillRect(x + 1, y + 1, cw - 2, ch - 2); } box(c, x + 0.5, y + 0.5, cw - 1, ch - 1, C.grid); const n = A[i] || 0; say(c, fmt(n).replace(',', ''), x + cw / 2, y + ch / 2 + 1, !live ? C.dim : v === 'Q' ? C.ink : D.N[i] ? C.gold : C.mute, 'center'); }
    },
    text() {
      put('#l2Fo', t('u.x', { v: String(f()) })); put('#l2L', t('ch4.of', { n: D.left })); put('#l2A', fmt(D.mean, 1)); put('#l2X', fmt(D.max));
      const only = D.left === 1 && D.N[0]; putHTML('#l2Say', t('ch4.say.' + (!D.left ? 'zero' : only ? 'one' : D.left <= 12 ? 'few' : D.left <= 32 ? 'some' : 'many'), { n: D.left, z: 64 - D.left, m: fmt(D.mean, 1) }));
    }
  });
  const go = () => { D = M.divide(pick(), f()); sim.text(); sim.dirty = true; }, redraw = () => { sim.dirty = true; };
  pick = group(['l2sky', 'l2boat', 'l2grass', 'l2line', 'l2letter'], go); view = group(['l2v1', 'l2v2', 'l2v3', 'l2v4'], redraw); onIn(['l2F'], go); D = M.divide(pick(), f()); langHooks.push(go);
}

/* two pictures side by side, or one above the other on a narrow screen: a and b are { o, sx, sy, sw, sh, label, color } */
function pair(c, w, h, a, b) {
  const wide = w >= 560, aw = wide ? (w - 14) / 2 : w, ah = wide ? h - 26 : (h - 56) / 2, k = Math.min(aw / 4, ah / 3), W = k * 4, H = k * 3, x1 = wide ? w / 2 - 7 - W : (w - W) / 2, x2 = wide ? w / 2 + 7 : x1, y1 = 24, y2 = wide ? 24 : 24 + H + 28;
  [[a, x1, y1], [b, x2, y2]].forEach(([p, x, y]) => { say(c, p.label, x, y - 12, p.color); c.imageSmoothingEnabled = false; c.drawImage(p.o, p.sx || 0, p.sy || 0, p.sw || p.o.width, p.sh || p.o.height, x, y, W, H); }); return { x1, y1, x2, y2, W, H };
}

/* ───────── lab 3 (ch5): coarser brightness, coarser colour ───────── */
{
  const cv = $('#l3Cv'), Q = 75; let pick, ys, cs, R; const memo = {};
  const calc = (n, y, k) => { const id = n + y + k; if (!memo[id]) { const p = M.picture(n), e = M.encode(p, { q: Q, ys: y, cs: k }), r = M.rebuild(e.an); memo[id] = { p, r, size: e.size, mean: M.compare(p, r).mean, luma: M.lumaError(p, r), nums: p.w * p.h * (1 / (y * y) + 2 / (k * k)) }; } return memo[id]; };
  const sim = reg(cv, {
    draw() { const { c, w, h } = fit(cv); pair(c, w, h, { o: colour(R.p), label: t('ch5.cv.before'), color: C.mute }, { o: colour(R.r), label: t('ch5.cv.after'), color: C.gold }); },
    text() {
      const A = calc(pick(), 1, 1), y = Number(ys()), k = Number(cs()); put('#l3N', fmt(R.nums)); put('#l3F', t('u.bytes', { v: fmt(R.size) })); put('#l3L', fmt(R.luma, 1)); put('#l3M', fmt(R.mean, 1));
      putHTML('#l3Say', t('ch5.say.' + (y === 1 && k === 1 ? 'full' : y === 1 ? 'col' : k === 1 ? 'bri' : 'both'), { s: fmt(R.size), a: fmt(A.size), p: fmt((1 - R.size / A.size) * 100), l: fmt(R.luma, 1), l1: fmt(A.luma, 1) }));
    }
  });
  const go = () => { R = calc(pick(), Number(ys()), Number(cs())); sim.text(); sim.dirty = true; };
  pick = group(['l3photo', 'l3drawing', 'l3text'], go); ys = group(['l3y1', 'l3y2', 'l3y4'], go); cs = group(['l3c1', 'l3c2', 'l3c4'], go); langHooks.push(go);
}

/* ───────── lab 4 (ch6): zigzag, runs of zeros, codes ───────── */
{
  const cv = $('#l4Cv'), sl = $('#l4T'); let pick, N, P;
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), wide = w >= 560, i = num('l4T') - 1, p = P[i], size = wide ? h - 8 : Math.min(w, h - 78), s = size / 8, gx = wide ? 4 : (w - size) / 2, gy = 4, X = z => gx + (z % 8 + 0.5) * s, Y = z => gy + ((z >> 3) + 0.5) * s, last = p.kind === 'eob' ? 63 : p.k, first = p.kind === 'dc' ? 0 : p.kind === 'eob' ? 64 - p.run : p.kind === 'zrl' ? p.k - 16 : p.k - p.run;
      const from = p.kind === 'zrl' ? P.slice(0, i).reduce((a, q) => q.kind === 'zrl' ? a + 16 : q.k + 1, 0) : first, to = p.kind === 'zrl' ? from + 15 : last;
      M.ZZ.forEach((z, k) => { if (k >= from && k <= to) { c.fillStyle = 'rgba(233,185,73,.17)'; c.fillRect(gx + (z % 8) * s + 1, gy + (z >> 3) * s + 1, s - 2, s - 2); } box(c, gx + (z % 8) * s + 0.5, gy + (z >> 3) * s + 0.5, s - 1, s - 1, C.grid); });
      line(c, M.ZZ.map(z => [X(z), Y(z)]), C.line, 1.5); line(c, M.ZZ.slice(0, to + 1).map(z => [X(z), Y(z)]), C.dim, 2.5);
      N.forEach((v, z) => { const sx = fmt(v), k = M.ZZ.indexOf(z), done = k <= to; c.font = FONT; const tw = c.measureText(sx).width + 6; c.fillStyle = k >= from && k <= to ? '#3a3423' : '#0f1219'; c.fillRect(X(z) - tw / 2, Y(z) - 8, tw, 16); say(c, sx, X(z), Y(z) + 1, v ? (done ? C.gold : C.ink) : C.mute, 'center'); });
      // 512 little squares: the bits of the block before; the lit ones: the bits it needs now
      const bx = wide ? gx + size + 34 : 0, bw = wide ? w - bx - 4 : w, by = wide ? h / 2 - 46 : gy + size + 26, cw = bw / 64, chh = wide ? 11 : 5, n = P.map(q => q.len + q.n), a = n.slice(0, i).reduce((x, y) => x + y, 0), tot = M.bitsOf(P); say(c, t('ch6.cv.bits'), bx, by - 12, C.mute);
      for (let k = 0; k < 512; k++) { c.fillStyle = k < tot ? (k >= a && k < a + n[i] ? C.gold : C.cyan) : C.line; c.fillRect(bx + (k % 64) * cw, by + (k >> 6) * chh, Math.max(1, cw - 1), chh - 1); }
    },
    text() {
      const i = num('l4T') - 1, p = P[i], tot = M.bitsOf(P); put('#l4To', t('ch6.nth', { i: i + 1, n: P.length })); put('#l4P', p.kind === 'eob' ? t('ch6.p.eob') : p.kind === 'zrl' ? t('ch6.p.zrl') : p.kind === 'dc' ? t('ch6.p.dc', { v: fmt(p.v) }) : t('ch6.p.ac', { r: p.run, v: fmt(p.v) }));
      put('#l4C', M.bin(p.code, p.len) + (p.n ? ' ' + M.bin(M.extra(p.v, p.n), p.n) : '')); put('#l4B', t('u.bits', { v: tot })); put('#l4X', t('u.bits', { v: 512 }));
      putHTML('#l4Say', t('ch6.say.' + p.kind, { r: p.run, v: fmt(p.v), a: M.bin(p.code, p.len), b: p.n ? M.bin(M.extra(p.v, p.n), p.n) : '', l: p.len, x: p.n }) + (p.kind === 'ac' && !p.run ? ' ' + t('ch6.say.norun') : ''));
    }
  });
  const load = first => { N = M.divide(pick(), 1).N; P = M.symbols(N, 0, 'Y'); sl.max = P.length; if (first) sl.value = 2; go(); }, go = () => { sim.text(); sim.dirty = true; };
  pick = group(['l4sky', 'l4boat', 'l4grass', 'l4line', 'l4letter'], () => load(true)); onIn(['l4T'], go); langHooks.push(() => load(false));
}

/* ───────── lab 5 (ch8): save it again ───────── */
{
  const cv = $('#l5Cv'), g = () => num('l5G'); let pick; const memo = {}, sizes = {}, get = m => memo[m] || (memo[m] = M.chain(M.picture('photo'), m));
  const sizeOf = (m, n) => { const id = m + n; if (sizes[id] == null) { const r = get(m), before = n === 1 ? M.picture('photo') : r[n - 2].img, off = r[n - 1].off - (n > 1 ? r[n - 2].off : 0), src = off ? M.crop(before, off, off) : before; sizes[id] = M.encode(src, { q: m === 'turn' ? M.TURN[(n - 1) % M.TURN.length] : M.Q0, cs: 2 }).size; } return sizes[id]; };
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), r = get(pick()), now = r[g() - 1], wide = w >= 560, H = wide ? h - 28 : Math.min(w * 0.75, h - 150), k = H / 96, W = 128 * k, x = wide ? 0 : (w - W) / 2, y = 24;
      say(c, t('ch8.cv.pic', { g: g() }), x, 12, C.gold); c.fillStyle = C.grid; c.fillRect(x, y, W, H); show(c, colour(now.img), x + now.off * k, y + now.off * k, now.img.w * k, now.img.h * k);
      const L = wide ? W + 50 : 28, R = w - 10, T = wide ? 34 : y + H + 34, B = h - 24, top = 18, X = i => L + (R - L) * (i - 1) / (M.SAVES - 1), Y = v => B - (B - T) * v / top; say(c, t('ch8.cv.err'), L - 20, T - 16, C.mute);
      [0, 6, 12, 18].forEach(v => { line(c, [[L, Y(v)], [R, Y(v)]], v ? C.grid : C.mute, 1); say(c, String(v), L - 7, Y(v), C.mute, 'right'); }); say(c, t('ch8.cv.saves'), R, B + 14, C.mute, 'right');
      line(c, r.map((q, i) => [X(i + 1), Y(q.mean)]), C.dim, 1.5); line(c, r.slice(0, g()).map((q, i) => [X(i + 1), Y(q.mean)]), C.gold, 2.5); dot(c, X(g()), Y(now.mean), 5, C.gold);
    },
    text() {
      const m = pick(), n = g(), r = get(m), a = r[n - 1], p = a.changed * 100; put('#l5Go', t('u.times', { v: n })); put('#l5M', fmt(a.mean, 1)); put('#l5C', p > 0 && p < 0.05 ? t('ch8.tiny') : t('u.pct', { v: fmt(p, 1) })); put('#l5F', t('u.bytes', { v: fmt(sizeOf(m, n)) }));
      const cut = n === 2 && m === 'once' ? 'cut' : n === 2 && m === 'sixteen' ? 'cut16' : null; putHTML('#l5Say', t('ch8.say.' + (n === 1 ? 'first' : m === 'each' ? 'each' : m === 'turn' ? 'turn' : cut || (a.changed === 0 ? 'still' : 'almost')), { n, m: fmt(a.mean, 1), m1: fmt(r[0].mean, 1), p: fmt(p, 1), q: M.TURN[(n - 1) % M.TURN.length] }));
    }
  });
  const go = () => { sim.text(); sim.dirty = true; }; pick = group(['l5same', 'l5sixteen', 'l5once', 'l5each', 'l5turn'], go); onIn(['l5G'], go);
  // the thirty saves are worked out only when the lab comes near the screen
  let near = false; new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { near = true; o.disconnect(); go(); } }, { rootMargin: '600px' }).observe(cv); const draw = sim.draw; sim.draw = () => { if (near) draw(); }; langHooks.push(() => { if (near) sim.text(); });
}

/* ───────── lab 6 (ch9): JPEG or PNG ───────── */
{
  const cv = $('#l6Cv'), q = () => num('l6Q'), ZOOM = { photo: [22, 42], drawing: [66, 36], text: [80, 6] }, ZW = 40, ZH = 30; let pick, R; const memo = {};
  const calc = (n, k) => { const id = n + k; if (!memo[id]) { const p = M.picture(n), e = M.encode(p, { q: k, cs: 2 }), r = M.rebuild(e.an); memo[id] = { p, r, size: e.size, mean: M.compare(p, r).mean }; } return memo[id]; };
  const sim = reg(cv, {
    draw() { const { c, w, h } = fit(cv), [zx, zy] = ZOOM[pick()], b = pair(c, w, h, { o: colour(R.r), label: t('ch9.cv.all'), color: C.mute }, { o: colour(R.r), sx: zx, sy: zy, sw: ZW, sh: ZH, label: t('ch9.cv.zoom'), color: C.gold }), k = b.W / 128; box(c, b.x1 + zx * k, b.y1 + zy * k, ZW * k, ZH * k, C.gold, 2); },
    text() {
      const png = M.PNG[pick()], win = R.size < png; put('#l6Qo', String(q())); put('#l6J', t('u.bytes', { v: fmt(R.size) })); put('#l6P', t('u.bytes', { v: fmt(png) })); put('#l6M', fmt(R.mean, 1)); put('#l6E', '0');
      putHTML('#l6Say', t('ch9.say.' + (win ? 'jpg' : 'png'), { x: fmt(win ? png / R.size : R.size / png, 1), m: fmt(R.mean, 1) }) + (win ? '' : ' ' + t('ch9.say.' + pick())));
    }
  });
  const go = () => { R = calc(pick(), q()); sim.text(); sim.dirty = true; }; pick = group(['l6photo', 'l6drawing', 'l6text'], go); onIn(['l6Q'], go); langHooks.push(go);
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
