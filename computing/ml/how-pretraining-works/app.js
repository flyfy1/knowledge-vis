/* What pretraining teaches a language model: i18n runtime, wiring and drawing. All visible text comes from copy.*.js
   (generated from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials
   (figures/dg-*.html). The runtime head follows psychology/decision/why-we-choose-badly/app.js. */
(() => {
'use strict';
const M = window.PretrainModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254' };
const FONT = '12px -apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif';
const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 28); }
}
function xTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'center'; let lastR = -Infinity;
  for (const [x, s] of items) { const px = f.X(x), w = c.measureText(s).width, cx = Math.min(Math.max(px, f.L + w / 2), f.R - w / 2); if (cx - w / 2 < lastR + 8) continue; c.fillText(s, cx, f.B + 12); lastR = cx + w / 2; c.strokeStyle = C.line; c.beginPath(); c.moveTo(px, f.B); c.lineTo(px, f.B + 4); c.stroke(); }
}
function yTicks(c, f, items) {
  c.fillStyle = C.mute; c.font = FONT; c.textAlign = 'right'; let lastY = Infinity;
  for (const [y, s] of items) { const py = f.Y(y); if (py > lastY - 14 || py < f.T - 2) continue; c.fillText(s, f.L - 6, py); lastY = py; c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, py); c.lineTo(f.R, py); c.stroke(); }
}
function line(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
function dot(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function label(c, s, x, y, color, placed, f, align) {
  c.font = FONT; const w = c.measureText(s).width, h = 14;
  let lx = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
  lx = Math.max(f.L + 2, Math.min(f.R - w - 2, lx));
  let ly = Math.max(f.T + h / 2, Math.min(f.B - h / 2, y));
  for (let k = 0; k < 12; k++) {
    const hit = placed.find(b => lx < b.x + b.w + 4 && lx + w + 4 > b.x && ly - h / 2 < b.y + b.h / 2 && ly + h / 2 > b.y - b.h / 2);
    if (!hit) break; ly = hit.y + (k % 2 ? -1 : 1) * (h + 2) * Math.ceil((k + 1) / 2); ly = Math.max(f.T + h / 2, Math.min(f.B - h / 2, ly));
  }
  placed.push({ x: lx, y: ly, w, h });
  c.fillStyle = 'rgba(15,18,25,.82)'; c.fillRect(lx - 2, ly - h / 2, w + 4, h);
  c.fillStyle = color; c.textAlign = 'left'; c.fillText(s, lx, ly);
}
const lg = Math.log10;
const sup = k => String(k).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
const pow10 = k => (k >= 3 ? '10' + sup(k) : String(Math.pow(10, k)));
const sci = x => { const e = Math.floor(lg(x) + 1e-9), m = x / Math.pow(10, e); return fmt(m, 1) + ' × 10' + sup(e); };
// a token id as text in the current language (numbers are language-neutral; the tok.* keys are in page.json dynamicKeys)
const word = id => { const w = M.VOCAB[id]; return w[0] === 'n' ? w.slice(1) : t('tok.' + w); };

/* ───────── ch2: the toy world, trained by counting ───────── */
{
  const R = M.worldRun(), F = M.floorBits(), cv = $('#w1Cv');
  let seed = 1, timer = null;
  const st = () => ({ o: Number(radio('w1o')), k: num('w1T') });
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), S = st();
      const f = frame(w, h, [26, 16, 40, 40], lg(M.CHECKPOINTS[0]), lg(M.WORLD.train), 0, 6.6);
      axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
      yTicks(c, f, [0, 1, 2, 3, 4, 5, 6].map(v => [v, String(v)]));
      xTicks(c, f, [2, 3, 4, 5].map(k => [k, pow10(k)]));
      line(c, [[f.L, f.Y(M.RAW_BITS)], [f.R, f.Y(M.RAW_BITS)]], C.mute, 1, [2, 4]);
      line(c, [[f.L, f.Y(F.rate)], [f.R, f.Y(F.rate)]], C.green, 1.5, [6, 4]);
      for (let o = 1; o <= 5; o++) if (o !== S.o) line(c, R.rows.map(r => [f.X(lg(r.T)), f.Y(r.order[o - 1].bits)]), C.dimfill, 1.5);
      line(c, R.rows.map(r => [f.X(lg(r.T)), f.Y(r.order[S.o - 1].bits)]), C.gold, 2.5);
      const r = R.rows[S.k], x = f.X(lg(r.T));
      line(c, [[x, f.T], [x, f.B]], C.line, 1);
      dot(c, x, f.Y(r.order[S.o - 1].bits), 4.5, C.gold);
      const placed = [];
      label(c, t('ch2.cv.raw'), f.R, f.Y(M.RAW_BITS) - 10, C.mute, placed, f, 'right');
      label(c, t('ch2.cv.floor'), f.R, f.Y(F.rate) - 10, C.green, placed, f, 'right');
    },
  });
  function sample() {
    const S = st(), m = M.worldModel(R.rows[S.k].T), ids = M.sampleText(m, S.o, 3, seed);
    put('#w1SampleT', ids.map(word).join(' '));
  }
  function update() {
    const S = st(), r = R.rows[S.k], o = r.order[S.o - 1];
    put('#w1To', fmt(r.T));
    put('#w1Rt', fmt(r.T)); put('#w1Rb', t('u.bits', { v: fmt(o.bits, 2) })); put('#w1Rf', t('u.bits', { v: fmt(o.fact, 2) }));
    put('#w1Rs', t('u.bits', { v: fmt(o.sum, 2) })); put('#w1Rr', t('u.x', { v: fmt(M.RAW_BITS / o.bits, 1) }));
    const m = M.worldModel(r.T), bits = M.probeBits(m, S.o);
    const html = M.PROBE.ids.map((id, i) => { const b = bits[i], cls = b < 0.5 ? 'b0' : b < 3 ? 'b1' : 'b2'; return `<span class="${cls}">${word(id)}<small>${fmt(b, 1)}</small></span>`; }).join('');
    putHTML('#w1Toks', html);
    const gap = o.bits - F.rate, vars = { o: String(S.o - 1), T: fmt(r.T), b: fmt(o.bits, 2), f: fmt(F.rate, 2), g: fmt(gap, 2) };
    putHTML('#w1Say', gap > 0.25 ? t('ch2.say.hi', vars) : t('ch2.say.lo', vars));
    sample();
    sim.dirty = true;
  }
  function stop() { if (timer) { clearTimeout(timer); timer = null; } }
  onRadio('w1o', update); onIn(['w1T'], () => { stop(); update(); });
  $('#w1Samp').addEventListener('click', () => { seed++; sample(); });
  $('#w1Play').addEventListener('click', () => {
    stop(); const el = $('#w1T');
    if (REDUCED) { el.value = 20; update(); return; }
    el.value = 0; update();
    const step = () => { if (Number(el.value) >= 20) { timer = null; return; } el.value = Number(el.value) + 1; update(); timer = setTimeout(step, 220); };
    timer = setTimeout(step, 220);
  });
  langHooks.push(update); update();
}

/* ───────── ch4: learning-rate schedules on the noisy quadratic ───────── */
{
  const cv = $('#q2Cv'), BS = [1, 2, 4, 8, 16, 32, 64], KINDS = ['const', 'cos', 'wsd'];
  const st = () => ({ kind: radio('q2k'), eta: num('q2Eta'), B: BS[num('q2B')] });
  let runs = {};
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), S = st();
      const split = h * 0.72;
      const f = frame(w, split + 6, [26, 16, 22, 48], 0, M.NQM.T, -3, 1);
      axes(c, f, null, t('ch4.cv.y'));
      yTicks(c, f, [-3, -2, -1, 0, 1].map(k => [k, k >= 0 ? String(Math.pow(10, k)) : '10⁻' + '⁰¹²³'[-k]]));
      const Y = v => f.Y(M.clamp(lg(Math.max(v, 1e-4)), -3, 1));
      const path = loss => { const p = []; for (let i = 0; i <= M.NQM.T; i += 4) p.push([f.X(i), Y(loss[i])]); return p; };
      for (const k of KINDS) if (k !== S.kind) line(c, path(runs[k].loss), C.dimfill, 1.5);
      line(c, path(runs[S.kind].loss), runs[S.kind].diverged ? C.red : C.gold, 2.5);
      const fl = M.nqmFloor(S.eta, S.B);
      if (isFinite(fl)) line(c, [[f.L, Y(fl)], [f.R, Y(fl)]], C.red, 1, [5, 4]);
      // learning-rate strip
      const g = frame(w, h, [split + 22, 16, 30, 48], 0, M.NQM.T, 0, 2.3);
      c.strokeStyle = C.line; c.beginPath(); c.moveTo(g.L, g.B); c.lineTo(g.R, g.B); c.stroke();
      const lr = runs[S.kind].lr, p = []; for (let i = 0; i < M.NQM.T; i += 4) p.push([g.X(i), g.Y(lr[i])]);
      line(c, p, C.cyan, 1.5);
      c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch4.cv.lr'), g.L + 6, g.T - 8);
      xTicks(c, g, [0, 250, 500, 750, 1000].map(v => [v, fmt(v)]));
      c.textAlign = 'right'; c.fillStyle = C.mute; c.fillText(t('ch4.cv.x'), g.R, g.B + 24);
    },
  });
  function update() {
    const S = st(); runs = {};
    for (const k of KINDS) runs[k] = M.nqmRun({ kind: k, eta: S.eta, B: S.B });
    const r = runs[S.kind], fl = M.nqmFloor(S.eta, S.B), names = { const: t('ch4.opt.const'), cos: t('ch4.opt.cos'), wsd: t('ch4.opt.wsd') };
    put('#q2Etao', fmt(S.eta, 2)); put('#q2Bo', String(S.B));
    put('#q2Rf', r.diverged ? t('na') : fmt(r.final, 3)); put('#q2Rn', isFinite(fl) ? fmt(fl, 3) : t('na'));
    put('#q2Rv', r.diverged || runs.const.diverged ? t('na') : t('u.x', { v: fmt(runs.const.final / r.final, 1) }));
    put('#q2Rs', r.diverged ? t('ch4.st.bad') : t('ch4.st.ok'));
    if (r.diverged) putHTML('#q2Say', t('ch4.say.bad', { e: fmt(S.eta, 2), m: fmt(M.nqmMaxStable(), 0) }));
    else if (S.kind === 'const') putHTML('#q2Say', t('ch4.say.const', { f: fmt(fl, 3) }));
    else putHTML('#q2Say', t('ch4.say.ok', { k: names[S.kind], l: fmt(r.final, 3), f: fmt(fl, 3) }));
    sim.dirty = true;
  }
  onRadio('q2k', update); onIn(['q2Eta', 'q2B'], update);
  langHooks.push(update); update();
}

/* ───────── ch5: scaling, with the serving bill ───────── */
{
  const cv = $('#s3Cv');
  const st = () => { const k = num('s3I'); return { C: Math.pow(10, num('s3C')), I: k === 0 ? 0 : Math.pow(10, 10 + (k - 1) * 0.1) }; };
  // parameters in the reader's unit: 亿 (10⁸) in Chinese, billions in English
  // (亿 above 10 billion is rounded to the nearest 10, like the prose: 96 billion = 960 亿)
  const nUnit = N => effLang() === 'zh' ? (N < 1e10 ? fmt(N / 1e8, 1) : fmt(Math.round(N / 1e9) * 10)) : fmt(N / 1e9, N < 1e10 ? 2 : 0);
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), S = st();
      const a = M.curve(S.C, 0), b = S.I ? M.curve(S.C, S.I) : [];
      const best0 = M.bestSplit(S.C, 0), bestI = S.I ? M.bestSplit(S.C, S.I) : null;
      const lo = best0.L, f = frame(w, h, [26, 16, 40, 52], 7, 13, lo - 0.03, lo + 0.5);
      axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
      const ys = []; for (let k = 0; k <= 5; k++) ys.push(lo - 0.03 + k * 0.1);
      yTicks(c, f, ys.map(v => [v, fmt(v, 2)]));
      xTicks(c, f, [7, 8, 9, 10, 11, 12, 13].map(k => [k, pow10(k)]));
      const P = pts => pts.filter(([N]) => lg(N) >= 7 && lg(N) <= 13).map(([N, L]) => [f.X(lg(N)), f.Y(Math.min(L, lo + 0.5))]);
      line(c, P(a), C.gold, 2.2);
      if (b.length) line(c, P(b), C.cyan, 2.2);
      const placed = [];
      dot(c, f.X(lg(best0.N)), f.Y(best0.L), 5, C.gold); label(c, t('ch5.cv.train'), f.X(lg(best0.N)) + 8, f.Y(best0.L) + 14, C.gold, placed, f);
      if (bestI) { dot(c, f.X(lg(bestI.N)), f.Y(Math.min(bestI.L, lo + 0.5)), 5, C.cyan); label(c, t('ch5.cv.serve'), f.X(lg(bestI.N)) - 8, f.Y(Math.min(bestI.L, lo + 0.5)) - 14, C.cyan, placed, f, 'right'); }
    },
  });
  function update() {
    const S = st(), b0 = M.bestSplit(S.C, 0), bI = S.I ? M.bestSplit(S.C, S.I) : b0, U = S.I ? M.chinUnderServing(S.C, S.I) : null;
    put('#s3Co', sci(S.C));
    const Itxt = S.I >= 1e12 ? t('u.tri', { v: fmt(S.I / 1e12, 1) }) : t('u.bn', { v: effLang() === 'zh' ? fmt(S.I / 1e8, 0) : fmt(S.I / 1e9, 0) });
    put('#s3Io', S.I ? Itxt : t('ch5.none'));
    put('#s3R0', t('u.b', { v: nUnit(b0.N) })); put('#s3RI', t('u.b', { v: nUnit(bI.N) }));
    put('#s3Rr', fmt(bI.r, 0)); put('#s3Rd', U && S.I ? fmt(U.L - bI.L, 3) : t('na'));
    const vars = { I: Itxt, n0: nUnit(b0.N), ni: nUnit(bI.N), r: fmt(bI.r, 0), d: U ? fmt(U.L - bI.L, 3) : '' };
    if (!S.I) putHTML('#s3Say', t('ch5.say.none', Object.assign(vars, { r: fmt(b0.r, 0) })));
    else if (!U) putHTML('#s3Say', t('ch5.say.over', vars));
    else putHTML('#s3Say', t('ch5.say.serve', vars));
    sim.dirty = true;
  }
  onIn(['s3C', 's3I'], update);
  langHooks.push(update); update();
}

/* ───────── ch6: the key–value memory ───────── */
{
  const cv = $('#m4Cv');
  let res = null, pending = 0;
  const st = () => ({ d: num('m4D'), n: num('m4N'), s: num('m4S'), avg: num('m4A') });
  const sim = reg(cv, {
    draw() {
      if (!res) return;
      const { c, w, h } = fit(cv);
      const f = frame(w, h, [26, 16, 40, 44], 0, 10, 0, 1);
      axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
      yTicks(c, f, [0, 0.25, 0.5, 0.75, 1].map(v => [v, fmt(v * 100) + '%']));
      const bw = (f.R - f.L) / 10;
      res.bands.forEach((v, i) => { if (!isFinite(v)) return; const x = f.L + i * bw + bw * 0.15, y = f.Y(v); c.fillStyle = i < 2 ? C.green : i >= 5 ? C.red : C.gold; c.globalAlpha = 0.85; c.fillRect(x, y, bw * 0.7, f.B - y); c.globalAlpha = 1; });
      line(c, [[f.L, f.Y(res.chance)], [f.R, f.Y(res.chance)]], C.mute, 1, [5, 4]);
      label(c, t('ch6.cv.chance'), f.R, f.Y(res.chance) - 10, C.mute, [], f, 'right');
    },
  });
  function compute() {
    const S = st(); res = M.memTrain(S);
    put('#m4Ra', pct(res.acc)); put('#m4Rt', pct(res.top)); put('#m4Rb', pct(res.bottom)); put('#m4Ro', pct(res.once));
    const vars = { n: fmt(S.n), d: fmt(S.d), t: pct(res.top), b: pct(res.bottom) };
    putHTML('#m4Say', res.acc > 0.95 ? t('ch6.say.fit', vars) : t('ch6.say.crowd', vars));
    sim.dirty = true;
  }
  function update() {
    const S = st(); put('#m4Do', fmt(S.d)); put('#m4No', fmt(S.n)); put('#m4So', fmt(S.s, 1)); put('#m4Ao', fmt(S.avg));
    clearTimeout(pending); pending = setTimeout(compute, 40);
  }
  onIn(['m4D', 'm4N', 'm4S', 'm4A'], update);
  langHooks.push(() => { if (res) compute(); });
  update(); compute();
}

/* ───────── ch9: adding facts to the memory ───────── */
{
  const cv = $('#a5Cv');
  let res = null;
  const st = () => ({ how: radio('a5h'), m: num('a5M'), passes: num('a5P') });
  const sim = reg(cv, {
    draw() {
      if (!res) return;
      const { c, w, h } = fit(cv);
      const f = frame(w, h, [18, 16, 34, 44], 0, 2, 0, 1);
      yTicks(c, f, [0, 0.5, 1].map(v => [v, fmt(v * 100) + '%']));
      c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
      const gw = (f.R - f.L) / 2;
      [[res.before, res.after, t('ch9.cv.old')], [res.newBefore, res.newAfter, t('ch9.cv.new')]].forEach(([a, b, lab], g) => {
        const x0 = f.L + g * gw + gw * 0.18, bw = gw * 0.3;
        c.fillStyle = C.dimfill; c.fillRect(x0, f.Y(a), bw, f.B - f.Y(a));
        c.fillStyle = g ? C.cyan : C.gold; c.fillRect(x0 + bw + 4, f.Y(b), bw, f.B - f.Y(b));
        c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(lab, x0 + bw + 2, f.B + 14);
      });
      c.textAlign = 'left'; c.fillStyle = C.mute;
      const lx = f.L + 6; c.fillStyle = C.dimfill; c.fillRect(lx, f.T - 14, 10, 10); c.fillStyle = C.mute; c.fillText(t('ch9.cv.before'), lx + 14, f.T - 9);
      const w2 = c.measureText(t('ch9.cv.before')).width; c.fillStyle = C.gold; c.fillRect(lx + 30 + w2, f.T - 14, 10, 10); c.fillStyle = C.mute; c.fillText(t('ch9.cv.after'), lx + 44 + w2, f.T - 9);
    },
  });
  function update() {
    const S = st(); res = M.addKnowledge(S);
    put('#a5Mo', fmt(S.m)); put('#a5Po', fmt(S.passes));
    put('#a5Ro', pct(res.after)); put('#a5Rn', pct(res.newAfter)); put('#a5Rd', t('u.pct', { v: fmt((res.before - res.after) * 100) }));
    const vars = { p: fmt(S.passes), nw: pct(res.newAfter), o0: pct(res.before), o1: pct(res.after) };
    putHTML('#a5Say', S.how === 'ft' ? t('ch9.say.ft', vars) : S.how === 'mix' ? t('ch9.say.mix', vars) : t('ch9.say.ctx', vars));
    $('#a5P').disabled = S.how === 'ctx';
    sim.dirty = true;
  }
  onRadio('a5h', update); onIn(['a5M', 'a5P'], update);
  langHooks.push(update); update();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
