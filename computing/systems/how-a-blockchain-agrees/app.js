/* How a blockchain agrees: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows engineering/structures/why-bridges-stand/app.js. */
(() => {
'use strict';
const M = window.ChainModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254' };
const FONT = '12px -apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif';
const MONO = '12px ui-monospace,Menlo,Consolas,monospace';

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
const pct = (x, d) => t('u.pct', { v: fmt(x * 100, d == null ? 1 : d) });
/* a probability that may be tiny: keep two significant digits */
function pctSig(x) {
  if (x >= 0.9995) return t('u.pct', { v: '100' });
  if (x <= 0) return t('u.pct', { v: '0' });
  const v = x * 100, e = Math.floor(Math.log10(v));
  return t('u.pct', { v: fmt(v, Math.max(0, 1 - e)) });
}
function dur(s) {
  if (s < 120) return t('u.s', { v: fmt(s, s < 10 ? 1 : 0) });
  if (s < 7200) return t('u.min', { v: fmt(s / 60, 1) });
  if (s < 2 * 86400) return t('u.h', { v: fmt(s / 3600, 1) });
  return t('u.day', { v: fmt(s / 86400, 1) });
}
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
  for (const s of sims) if (s.vis && s.dirty) { s.dirty = false; s.draw(); }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
function group(ids, init, fn) {
  let cur = init;
  const set = v => { cur = v; ids.forEach(([id, val]) => document.getElementById(id).setAttribute('aria-pressed', String(val === v))); fn(v); };
  ids.forEach(([id, val]) => document.getElementById(id).addEventListener('click', () => set(val)));
  ids.forEach(([id, val]) => document.getElementById(id).setAttribute('aria-pressed', String(val === init)));
  return { get: () => cur, set };
}

/* chart helpers */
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
function xTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'center'; let lastR = -Infinity;
  for (const [x, s] of items) { const px = f.X(x), w = c.measureText(s).width, cx = Math.min(Math.max(px, f.L + w / 2), f.R - w / 2); if (cx - w / 2 < lastR + 8) continue; c.fillText(s, cx, f.B + 13); lastR = cx + w / 2; c.strokeStyle = C.line; c.beginPath(); c.moveTo(px, f.B); c.lineTo(px, f.B + 4); c.stroke(); }
}
function yTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'right'; let lastY = Infinity;
  for (const [y, s] of items) { const py = f.Y(y); if (py > lastY - 14 || py < f.T - 2 || py > f.B + 2) continue; c.fillText(s, f.L - 6, py); lastY = py; c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, py); c.lineTo(f.R, py); c.stroke(); }
}
function line(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
function dot(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function vline(c, f, x, color, dash) { line(c, [[f.X(x), f.T], [f.X(x), f.B]], color, 1.5, dash || [4, 4]); }
function label(c, s, x, y, color, placed, f, align) {
  c.font = FONT; const w = c.measureText(s).width, h = 14;
  let lx = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
  lx = Math.max(f.L + 2, Math.min(f.R - w - 2, lx));
  let ly = Math.max(f.T + h / 2, Math.min(f.B - h / 2, y));
  for (let k = 0; k < 12; k++) {
    const hit = placed.find(b => lx < b.x + b.w + 4 && lx + w + 4 > b.x && ly - h / 2 < b.y + b.h / 2 && ly + h / 2 > b.y - b.h / 2);
    if (!hit) break; ly = hit.y + (k % 2 ? -1 : 1) * (h + 2) * Math.ceil((k + 1) / 2); ly = Math.max(f.T + h / 2, Math.min(f.B - h / 2, ly));
  }
  placed.push({ x: lx, y: ly, w, h }); c.fillStyle = color; c.textAlign = 'left'; c.fillText(s, lx, ly);
}
/* legend row at the top of a chart: [[colour, text], …] */
function legend(c, items, x, y, rightEdge) {
  c.font = FONT; c.textAlign = 'left';
  let lx = rightEdge == null ? x : rightEdge - items.reduce((s, [, txt]) => s + 30 + c.measureText(txt).width, 0) + 11;
  for (const [col, s] of items) { c.fillStyle = col; c.fillRect(lx, y - 3, 14, 6); c.fillStyle = C.mute; c.fillText(s, lx + 19, y); lx += 30 + c.measureText(s).width; }
}
const supNum = n => (n < 0 ? '⁻' : '') + String(Math.abs(n)).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('');

/* ───────── ch1: the chain ───────── */
{
  const box = $('#c1Chain');
  const cache = {};
  const base = k => cache[k] || (cache[k] = M.buildChain(M.CHAIN.data, k));
  let k = M.CHAIN.k, blocks = base(k).map(b => Object.assign({}, b)), lastTries = 0, mined = false, mineFrom = 1;
  const short = h => h.slice(0, 10) + '…';
  function build() {
    box.innerHTML = '';
    blocks.forEach((b, i) => {
      const d = document.createElement('div'); d.className = 'blk'; d.id = 'c1B' + i;
      d.innerHTML = '<div class="bn"></div><input type="text" spellcheck="false" autocomplete="off">' +
        '<span class="lt"></span><span class="hx nonce"></span><span class="lt"></span><span class="hx prev"></span><span class="lt"></span><span class="hx hash"></span>';
      const inp = d.querySelector('input'); inp.value = b.data; inp.id = 'c1In' + i;
      inp.addEventListener('input', () => { blocks[i].data = inp.value; mined = false; update(); });
      box.appendChild(d);
    });
    labels(); update();
  }
  function labels() {
    blocks.forEach((b, i) => {
      const d = document.getElementById('c1B' + i); if (!d) return;
      d.querySelector('.bn').textContent = t('ui.blk', { v: i + 1 });
      d.querySelector('input').setAttribute('aria-label', t('ch1.blk.aria', { i: i + 1 }));
      const lt = d.querySelectorAll('.lt'); lt[0].textContent = t('ch1.blk.nonce'); lt[1].textContent = t('ch1.blk.prev'); lt[2].textContent = t('ch1.blk.hash');
    });
  }
  function update() {
    const chk = M.checkChain(blocks, k);
    chk.forEach((r, i) => {
      const d = document.getElementById('c1B' + i); if (!d) return;
      d.className = 'blk ' + (r.ok ? 'ok' : 'bad');
      d.querySelector('.nonce').textContent = String(blocks[i].nonce);
      const pv = d.querySelector('.prev'); pv.textContent = short(blocks[i].prev); pv.className = 'hx prev ' + (r.linkOk ? '' : 'bad');
      const hs = d.querySelector('.hash'); hs.textContent = short(r.hash); hs.className = 'hx hash ' + (r.powOk ? 'ok' : 'bad');
    });
    const bad = chk.filter(r => !r.ok).length;
    put('#c1Bad', t('u.n', { v: bad }));
    put('#c1Tries', t('u.tries', { v: fmt(lastTries, 0) }));
    put('#c1All', t('u.tries', { v: fmt(base(k).reduce((s, b) => s + b.tries, 0), 0) }));
    let say;
    if (!bad) say = mined ? t('ch1.say.mined', { i: mineFrom, n: fmt(lastTries, 0) }) : t('ch1.say.ok', { k });
    else {
      let i = chk.findIndex(r => !r.powOk); if (i < 0) i = chk.findIndex(r => !r.linkOk) - 1;
      say = i === blocks.length - 1 ? t('ch1.say.last', { k }) : t('ch1.say.bad', { i: i + 1, j: i + 2, k });
    }
    putHTML('#c1Say', say);
  }
  document.getElementById('c1Mine').addEventListener('click', () => {
    const chk = M.checkChain(blocks, k);
    let from = chk.findIndex(r => !r.powOk);
    const link = chk.findIndex(r => !r.linkOk); if (from < 0 || (link >= 0 && link - 1 < from)) from = link >= 0 ? Math.max(0, link - 1) : from;
    if (from < 0) return;
    const r = M.remineFrom(blocks, from, k); blocks = r.blocks; lastTries = r.tries; mined = true; mineFrom = from + 1;
    blocks.forEach((b, i) => { const inp = document.getElementById('c1In' + i); if (inp && inp.value !== b.data) inp.value = b.data; });
    update();
  });
  document.getElementById('c1Reset').addEventListener('click', () => { blocks = base(k).map(b => Object.assign({}, b)); lastTries = 0; mined = false; build(); });
  group([['c1K2', 2], ['c1K3', 3], ['c1K4', 4]], M.CHAIN.k, v => { if (v === k) return; k = v; blocks = base(k).map(b => Object.assign({}, b)); lastTries = 0; mined = false; build(); });
  build();
  langHooks.push(() => { labels(); update(); });
}

/* ───────── ch2: Merkle proof ───────── */
{
  const cv = $('#c2Cv'), sl = document.getElementById('c2I');
  let n = 8, tamper = false;
  const state = () => {
    const txs = M.txList(n), i = Math.min(num('c2I'), n - 1), root = M.merkleRoot(txs), proof = M.merkleProof(txs, i);
    const leaf = tamper ? txs[i] + '!' : txs[i];
    // recompute the path from the (possibly tampered) leaf
    let h = M.leafHash(leaf); const pathH = [h];
    for (const s of proof) { h = s.side === 'L' ? M.pairHash(s.hash, h) : M.pairHash(h, s.hash); pathH.push(h); }
    return { txs, i, root, proof, got: h, ok: h === root, pathH };
  };
  const sim = reg(cv, {
    draw() {
      const S = state(), { c, w, h } = fit(cv), lv = M.merkleLevels(S.txs), L = lv.length;
      const f = { L: 18, R: w - 18, T: 38, B: h - 34 };
      const lx = i => f.L + (f.R - f.L) * (i + 0.5) / n;
      const pos = (l, j) => { const a = j << l, b = Math.min(((j + 1) << l), n) - 1; return [(lx(a) + lx(Math.max(a, b))) / 2, f.B - (f.B - f.T) * l / (L - 1)]; };
      // edges
      c.lineWidth = 1.2; c.strokeStyle = C.dimfill;
      for (let l = 1; l < L; l++) for (let j = 0; j < lv[l].length; j++) {
        const [x, y] = pos(l, j);
        for (const ch of [2 * j, 2 * j + 1]) { if (ch >= lv[l - 1].length) continue; const [x2, y2] = pos(l - 1, ch); c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke(); }
      }
      // the path
      const pathPts = []; for (let l = 0; l < L; l++) pathPts.push(pos(l, S.i >> l));
      line(c, pathPts, S.ok ? C.cyan : C.red, 3);
      const r = Math.max(4, Math.min(9, (f.R - f.L) / n / 3));
      for (let l = 0; l < L; l++) for (let j = 0; j < lv[l].length; j++) {
        const [x, y] = pos(l, j), onPath = (S.i >> l) === j;
        const sib = l < L - 1 && ((S.i >> l) ^ 1) === j;
        c.fillStyle = onPath ? (S.ok || l === 0 ? (l === 0 && !S.ok ? C.red : C.cyan) : C.red) : '#1a1f2b';
        c.strokeStyle = sib ? C.gold : onPath ? 'transparent' : C.mute; c.lineWidth = sib ? 3 : 1.2;
        c.beginPath(); c.arc(x, y, l === L - 1 ? r + 2 : r, 0, 7); c.fill(); c.stroke();
      }
      // a level whose last node has no sibling pairs with itself: mark it
      for (let l = 0; l < L - 1; l++) {
        const j = S.i >> l;
        if ((j ^ 1) >= lv[l].length) { const [x, y] = pos(l, j); c.strokeStyle = C.gold; c.lineWidth = 2; c.setLineDash([3, 3]); c.beginPath(); c.arc(x, y, r + 5, 0, 7); c.stroke(); c.setLineDash([]); c.fillStyle = C.gold; c.font = FONT; c.textAlign = 'center'; c.fillText(t('ch2.cv.dup'), x, y - r - 13); }
      }
      // labels: selected leaf, header root
      c.font = MONO; c.textAlign = 'center'; c.fillStyle = S.ok ? C.cyan : C.red;
      const [sx] = pos(0, S.i); c.fillText('tx' + S.i + (tamper ? '!' : ''), Math.max(f.L + 16, Math.min(f.R - 16, sx)), f.B + 20);
      const [rx, ry] = pos(L - 1, 0); c.fillStyle = C.ink; c.fillText(S.root.slice(0, 8) + '…', rx, ry - r - 14);
    }
  });
  function text() {
    const S = state();
    put('#c2Io', 'tx' + S.i);
    put('#c2Len', t('u.hashes', { v: S.proof.length }));
    put('#c2Bytes', t('u.bytes', { v: fmt(S.proof.length * M.HASH_BYTES, 0) }));
    put('#c2Ok', S.ok ? t('u.ok') : t('u.bad'));
    $('#c2Ok').className = S.ok ? 'c' : 'r';
    put('#c2Root', S.root.slice(0, 8));
    putHTML('#c2Say', S.ok ? t('ch2.say.ok', { tx: 'tx' + S.i, n: S.proof.length, b: t('u.bytes', { v: fmt(S.proof.length * M.HASH_BYTES, 0) }) })
      : t('ch2.say.bad', { got: S.got.slice(0, 8), root: S.root.slice(0, 8) }));
  }
  const refresh = () => { text(); sim.dirty = true; };
  group([['c2N8', 8], ['c2N13', 13], ['c2N16', 16]], 8, v => { n = v; sl.max = String(n - 1); if (num('c2I') > n - 1) sl.value = String(n - 1); refresh(); });
  document.getElementById('c2Tamper').addEventListener('click', e => { tamper = !tamper; e.currentTarget.setAttribute('aria-pressed', String(tamper)); refresh(); });
  onIn(['c2I'], refresh);
  text(); langHooks.push(text);
}

/* ───────── ch3: proof of work, retargeting, forks ───────── */
{
  const cv = $('#c3Cv');
  const JUMPS = [0.25, 0.5, 1, 2, 4, 8, 16];
  let T = 600, seed = 7, run = null, key = '';
  const st = () => ({ j: JUMPS[num('c3J')], d: num('c3D') });
  const getRun = () => { const P = st(), k2 = P.j + '|' + T + '|' + seed; if (k2 !== key) { run = M.retargetRun({ jump: P.j, T, seed }); key = k2; } return run; };
  const sim = reg(cv, {
    draw() {
      const R = getRun(), { c, w, h } = fit(cv), W = M.POW.W, N = R.length * W;
      const lo = Math.log10(T / 200), hi = Math.log10(T * 30);
      const f = frame(0, 0, w, h, [30, 14, 40, 54], 0, N, lo, hi);
      axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      const ticks = []; for (const s of [1, 5, 10, 30, 60, 120, 300, 600, 1800, 3600, 7200, 18000]) { const L = Math.log10(s); if (L >= lo && L <= hi) ticks.push([L, s < 60 ? s + 's' : s < 3600 ? (s / 60) + 'm' : (s / 3600) + 'h']); }
      yTicks(c, f, ticks);
      xTicks(c, f, R.map((_, k) => [k * W, String(k * W)]).concat([[N, String(N)]]));
      for (let k = 1; k < R.length; k++) line(c, [[f.X(k * W), f.T], [f.X(k * W), f.B]], C.grid, 1);
      // samples
      R.forEach((p, k) => p.sample.forEach((g, s) => { const y = Math.log10(Math.max(g, T / 200)); if (y <= hi) dot(c, f.X(k * W + s * 48 + 24), f.Y(y), 2, 'rgba(163,170,184,.55)'); }));
      // target
      line(c, [[f.L, f.Y(Math.log10(T))], [f.R, f.Y(Math.log10(T))]], C.cyan, 1.5, [6, 5]);
      // period means
      R.forEach((p, k) => line(c, [[f.X(k * W), f.Y(Math.log10(p.mean))], [f.X((k + 1) * W), f.Y(Math.log10(p.mean))]], C.gold, 3.5));
      c.fillStyle = C.cyan; c.textAlign = 'right'; c.font = FONT; c.fillText(t('ch3.cv.tgt'), f.R - 4, f.Y(Math.log10(T)) - 10);
    }
  });
  function text() {
    const P = st(), R = getRun(), E = M.retargetExpected({ jump: P.j, T });
    put('#c3Jo', t('u.x', { v: fmt(P.j, P.j < 1 ? 2 : 0) }));
    put('#c3Do', t('u.s', { v: P.d }));
    put('#c3M1', dur(R[0].mean));
    put('#c3Days', dur(R[0].mean * M.POW.W));
    put('#c3M3', dur(R[2].mean));
    put('#c3Fork', pct(M.forkRate(P.d, T), 1));
    const note = Math.abs(E[1].mean / T - 1) < 0.01 ? t('ch3.note.one') : t('ch3.note.clamp');
    const vars = { j: fmt(P.j, P.j < 1 ? 2 : 0), m1: dur(R[0].mean), d: dur(R[0].mean * M.POW.W), note };
    putHTML('#c3Say', P.j > 1 ? t('ch3.say.up', vars) : P.j < 1 ? t('ch3.say.down', vars) : t('ch3.say.same'));
  }
  const refresh = () => { text(); sim.dirty = true; };
  group([['c3T600', 600], ['c3T60', 60], ['c3T12', 12]], 600, v => { T = v; refresh(); });
  document.getElementById('c3Run').addEventListener('click', () => { seed += 1; refresh(); });
  onIn(['c3J', 'c3D'], refresh);
  text(); langHooks.push(text);
}

/* ───────── ch4: the double-spend race ───────── */
{
  const cv = $('#c4Cv');
  let mc = null, mcSeed = 21;
  const st = () => ({ q: num('c4Q') / 100, z: num('c4Z') });
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv), Z = 20, lo = -8;
      const f = frame(0, 0, w, h, [30, 14, 40, 56], 0, Z, lo, 0);
      axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      yTicks(c, f, [-8, -7, -6, -5, -4, -3, -2, -1, 0].map(e => [e, e === 0 ? '1' : e === -1 ? '0.1' : '10' + supNum(e)]));
      xTicks(c, f, [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20].map(z => [z, String(z)]));
      line(c, [[f.L, f.Y(-3)], [f.R, f.Y(-3)]], C.dimfill, 1, [3, 4]);
      const curve = fn => { const pts = []; for (let z = 0; z <= Z; z++) { const v = fn(P.q, z); pts.push([f.X(z), f.Y(Math.max(lo, Math.log10(Math.max(v, 1e-12))))]); } return pts; };
      line(c, curve(M.nakamoto), C.gold, 2.5);
      line(c, curve(M.exactRace), C.cyan, 2.5);
      vline(c, f, P.z, C.ink);
      dot(c, f.X(P.z), f.Y(Math.max(lo, Math.log10(Math.max(M.exactRace(P.q, P.z), 1e-12)))), 5, C.cyan);
      dot(c, f.X(P.z), f.Y(Math.max(lo, Math.log10(Math.max(M.nakamoto(P.q, P.z), 1e-12)))), 5, C.gold);
      if (mc != null && mc > 0) dot(c, f.X(P.z), f.Y(Math.max(lo, Math.log10(mc))), 4, C.violet);
      legend(c, [[C.gold, t('ch4.cv.nk')], [C.cyan, t('ch4.cv.ex')]], 0, f.T - 12, f.R);
    }
  });
  function text() {
    const P = st(), nk = M.nakamoto(P.q, P.z), ex = M.exactRace(P.q, P.z);
    put('#c4Qo', t('u.pct', { v: Math.round(P.q * 100) })); put('#c4Zo', t('u.blocks', { v: P.z }));
    put('#c4Nk', pctSig(nk)); put('#c4Ex', pctSig(ex));
    put('#c4Mcr', mc == null ? t('ch4.read.mcNone') : pctSig(mc));
    if (P.q >= 0.5) { put('#c4Need', t('u.never')); putHTML('#c4Say', t('ch4.say.half')); return; }
    put('#c4Need', t('u.blocks', { v: fmt(M.zFor(P.q, 0.001), 0) + ' / ' + fmt(M.zFor(P.q, 0.001, M.exactRace), 0) }));
    const r = M.exactRace(P.q, P.z + 1) / Math.max(1e-300, ex);
    putHTML('#c4Say', t('ch4.say.low', { z: P.z, p: pctSig(ex), r: fmt(r, 2) }));
  }
  const refresh = () => { mc = null; text(); sim.dirty = true; };
  document.getElementById('c4Mc').addEventListener('click', () => { const P = st(); mc = P.q >= 0.5 ? 1 : M.raceMC(P.q, P.z, 20000, mcSeed++); text(); sim.dirty = true; });
  onIn(['c4Q', 'c4Z'], refresh);
  text(); langHooks.push(text);
}

/* ───────── ch5: Byzantine quorums ───────── */
{
  const cv = $('#c5Cv'), bs = document.getElementById('c5B');
  let mode = 'maj';
  const st = () => { const n = num('c5N'), b = Math.min(num('c5B'), n); return { n, b, q: mode === 'maj' ? M.majority(n) : M.twoThirds(n) }; };
  const sim = reg(cv, {
    draw() {
      const P = st(), r = M.bft(P.n, P.q, P.b), { c, w, h } = fit(cv);
      const cols = Math.min(P.n, Math.max(8, Math.floor((w - 24) / 26))), rows = Math.ceil(P.n / cols), cell = Math.min(26, (w - 24) / cols);
      const dotsH = rows * cell, x0 = (w - cols * cell) / 2 + cell / 2, y0 = 18 + cell / 2;
      for (let i = 0; i < P.n; i++) {
        const col = i < r.g1 ? C.cyan : i < r.g1 + r.g2 ? C.gold : C.violet;
        dot(c, x0 + (i % cols) * cell, y0 + Math.floor(i / cols) * cell, cell * 0.36, col);
      }
      // bars
      const f = { L: 64, R: w - 16 }, top = 26 + dotsH, bh = Math.min(22, (h - top - 26) / 2 - 6), X = v => f.L + (f.R - f.L) * v / P.n;
      const bar = (y, v, col, lab) => {
        c.fillStyle = C.grid; c.fillRect(f.L, y, f.R - f.L, bh);
        c.fillStyle = col; c.fillRect(f.L, y, X(v) - f.L, bh);
        c.fillStyle = C.mute; c.textAlign = 'right'; c.font = FONT; c.fillText(lab, f.L - 8, y + bh / 2);
        c.fillStyle = C.ink; c.textAlign = 'left'; const s = String(v), tw = c.measureText(s).width; c.fillText(s, Math.min(X(v) + 6, f.R - tw - 2), y + bh / 2);
      };
      bar(top + 6, r.A, C.cyan, t('ch5.cv.a'));
      bar(top + 14 + bh, r.B, C.gold, t('ch5.cv.b'));
      const qx = X(P.q); line(c, [[qx, top], [qx, top + 20 + 2 * bh]], C.red, 2, [4, 3]);
      c.fillStyle = C.red; c.textAlign = qx > f.R - 40 ? 'right' : 'center'; c.fillText(t('ch5.cv.q') + ' ' + P.q, qx, Math.min(h - 8, top + 32 + 2 * bh));
    }
  });
  function text() {
    const P = st(), r = M.bft(P.n, P.q, P.b);
    put('#c5No', t('u.n', { v: P.n })); put('#c5Bo', t('u.n', { v: P.b }));
    put('#c5Q', String(P.q)); put('#c5Ov', String(Math.max(0, r.overlap))); put('#c5A', String(r.A)); put('#c5Bv', String(r.B));
    put('#c5Safe', (r.safe ? '✓' : '✗') + ' / ' + (r.live ? '✓' : '✗'));
    $('#c5Safe').className = r.safe && r.live ? 'n' : 'r';
    const v = { a: r.A, bv: r.B, q: P.q, ov: Math.max(0, r.overlap), b: P.b, h: P.n - P.b };
    const cls = r.safe && r.live ? 'safe' : !r.safe && r.live ? 'conflict' : r.safe ? 'stuck' : 'both';
    putHTML('#c5Say', t('ch5.say.' + cls, v));
  }
  const refresh = () => { text(); sim.dirty = true; };
  group([['c5Maj', 'maj'], ['c5Two', 'two']], 'maj', v => { mode = v; refresh(); });
  onIn(['c5N'], () => { const n = num('c5N'); bs.max = String(Math.floor(n / 2) + 1); if (num('c5B') > Number(bs.max)) bs.value = bs.max; refresh(); });
  onIn(['c5B'], refresh);
  bs.max = String(Math.floor(num('c5N') / 2) + 1);
  text(); langHooks.push(text);
}

/* ───────── ch6: selfish mining ───────── */
{
  const cv = $('#c6Cv');
  let mc = null, seed = 5;
  const st = () => ({ a: num('c6A') / 100, g: num('c6G') / 100 });
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv), f = frame(0, 0, w, h, [30, 14, 40, 52], 0, 0.5, 0, 1);
      axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
      xTicks(c, f, [0, 0.1, 0.2, 0.3, 0.4, 0.5].map(x => [x, Math.round(x * 100) + '%']));
      yTicks(c, f, [0, 0.25, 0.5, 0.75, 1].map(y => [y, Math.round(y * 100) + '%']));
      line(c, [[f.X(0), f.Y(0)], [f.X(0.5), f.Y(0.5)]], C.mute, 1.5, [5, 4]);
      const pts = []; for (let i = 0; i <= 100; i++) { const a = 0.5 * i / 100; pts.push([f.X(a), f.Y(Math.max(0, Math.min(1, M.selfishRevenue(a, P.g))))]); }
      line(c, pts, C.gold, 2.5);
      const th = M.selfishThreshold(P.g); vline(c, f, th, C.red);
      vline(c, f, P.a, C.ink, [2, 3]);
      dot(c, f.X(P.a), f.Y(Math.max(0, M.selfishRevenue(P.a, P.g))), 5, C.gold);
      if (mc != null) dot(c, f.X(P.a), f.Y(mc), 4, C.violet);
      legend(c, [[C.mute, t('ch6.cv.honest')], [C.gold, t('ch6.cv.selfish')], [C.red, t('ch6.cv.th')]], f.L + 6, f.T + 12);
    }
  });
  function text() {
    const P = st(), r = Math.max(0, M.selfishRevenue(P.a, P.g)), th = M.selfishThreshold(P.g);
    put('#c6Ao', t('u.pct', { v: Math.round(P.a * 100) })); put('#c6Go', t('u.pct', { v: Math.round(P.g * 100) }));
    put('#c6R', pct(r)); put('#c6Th', pct(th));
    put('#c6Gain', P.a > 0 ? t('u.pct', { v: fmt((r / P.a - 1) * 100, 1) }) : t('u.pct', { v: '0' }));
    put('#c6Mc', mc == null ? t('ch6.read.mcNone') : pct(mc));
    putHTML('#c6Say', t(r > P.a ? 'ch6.say.above' : 'ch6.say.below', { a: pct(P.a, 0), th: pct(th), r: pct(r) }));
  }
  const refresh = () => { mc = null; text(); sim.dirty = true; };
  document.getElementById('c6Sim').addEventListener('click', () => { const P = st(); mc = M.selfishSim(P.a, P.g, 200000, seed++); text(); sim.dirty = true; });
  onIn(['c6A', 'c6G'], refresh);
  text(); langHooks.push(text);
}

/* ───────── ch6: cost of a majority attack ───────── */
{
  const cv = $('#c6xCv');
  let curveKey = '', curve = null;
  const st = () => ({ s: num('c6xS') / 100, z: num('c6xZ') });
  const costs = s => { const k2 = String(s); if (k2 !== curveKey) { curve = []; for (let z = 1; z <= 100; z++) curve.push(M.attackCost(M.ratioOf(s), z)); curveKey = k2; } return curve; };
  const sim = reg(cv, {
    draw() {
      const P = st(), cs = costs(P.s), { c, w, h } = fit(cv), ymax = Math.max(50, Math.ceil(Math.max(...cs) / 50) * 50);
      const f = frame(0, 0, w, h, [30, 14, 40, 52], 1, 100, 0, ymax);
      axes(c, f, t('ch6.x.cv.x'), t('ch6.x.cv.y'));
      xTicks(c, f, [1, 20, 40, 60, 80, 100].map(z => [z, String(z)]));
      const step = ymax / 5; yTicks(c, f, [0, 1, 2, 3, 4, 5].map(k => [k * step, fmt(k * step, 0)]));
      line(c, cs.map((v, i) => [f.X(i + 1), f.Y(v)]), C.gold, 2.5);
      vline(c, f, P.z, C.ink);
      dot(c, f.X(P.z), f.Y(cs[P.z - 1]), 5, C.gold);
    }
  });
  function text() {
    const P = st(), tt = M.attackTime(M.ratioOf(P.s), P.z), cost = M.attackCost(M.ratioOf(P.s), P.z);
    put('#c6xSo', t('u.pct', { v: Math.round(P.s * 100) })); put('#c6xZo', t('u.blocks', { v: P.z }));
    put('#c6xT', dur(tt * M.POW.T)); put('#c6xC', t('u.br', { v: fmt(cost, 1) })); put('#c6xV', t('u.br', { v: fmt(cost, 1) }));
    putHTML('#c6xSay', t('ch6.x.say.v', { s: pct(P.s, 0), z: P.z, t: dur(tt * M.POW.T), c: t('u.br', { v: fmt(cost, 1) }) }));
  }
  const refresh = () => { text(); sim.dirty = true; };
  onIn(['c6xS', 'c6xZ'], refresh);
  text(); langHooks.push(text);
}

/* ───────── ch7: order changes the state ───────── */
{
  const ORD = { U: ['U'], FUS: ['F', 'U', 'S'], UFS: ['U', 'F', 'S'] };
  let ord = 'FUS';
  const st = () => ({ front: num('c7F'), tol: num('c7Tol') / 100 });
  function text() {
    const P = st(), r = M.runOrder(ORD[ord], P), q = M.quote(M.AMM);
    put('#c7Fo', fmt(P.front, 0) + ' A'); put('#c7Tolo', t('u.pct', { v: Math.round(P.tol * 100) }));
    const uRev = r.log.some(l => l.tx === 'U' && !l.ok);
    const ol = document.getElementById('c7Log'); ol.innerHTML = '';
    let fIn = P.front;
    for (const l of r.log) {
      const li = document.createElement('li');
      let s;
      if (l.tx === 'U') { s = l.ok ? t('ch7.log.U', { n: fmt(M.AMM.user, 0), out: fmt(l.out, 2) }) : t('ch7.log.Urev', { out: fmt(l.out, 2), min: fmt(r.minOut, 2) }); li.className = l.ok ? 'u' : 'rev'; }
      else if (l.tx === 'F') { s = t('ch7.log.F', { n: fmt(fIn, 0), out: fmt(l.out, 2) }); li.className = 'f'; }
      else { const prevF = r.log.find(x => x.tx === 'F'); s = t('ch7.log.S', { n: fmt(prevF ? prevF.out : 0, 2), out: fmt(l.out, 2) }); li.className = 'f'; }
      li.textContent = s; ol.appendChild(li);
    }
    if (!r.log.length) { const li = document.createElement('li'); li.textContent = t('ch7.log.none'); ol.appendChild(li); }
    put('#c7UB', uRev ? t('u.rev') : fmt(r.st.uB, 2) + ' B');
    put('#c7FG', ord === 'U' ? '0 A' : fmt(r.fGain, 2) + ' A');
    put('#c7Pool', fmt(r.st.x, 1) + ' / ' + fmt(r.st.y, 1));
    put('#c7Hash', r.stateHash.slice(0, 8));
    let say;
    if (ord === 'U') say = t('ch7.say.alone', { ub: fmt(r.st.uB, 2) });
    else if (ord === 'UFS') say = t('ch7.say.after', { ub: fmt(r.st.uB, 2), fl: fmt(-r.fGain, 2) });
    else if (uRev) say = t('ch7.say.rev', { out: fmt(r.log.find(l => l.tx === 'U').out, 2), fl: fmt(-r.fGain, 2) });
    else say = t('ch7.say.sand', { ub: fmt(r.st.uB, 2), loss: fmt(q - r.st.uB, 2) + ' B', fg: fmt(r.fGain, 2) });
    putHTML('#c7Say', say);
  }
  group([['c7U', 'U'], ['c7FUS', 'FUS'], ['c7UFS', 'UFS']], 'FUS', v => { ord = v; text(); });
  onIn(['c7F', 'c7Tol'], text);
  text(); langHooks.push(text);
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
