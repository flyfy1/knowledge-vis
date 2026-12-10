/* How children learn to talk: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows psychology/decision/why-we-choose-badly/app.js. */
(() => {
'use strict';
const M = window.TalkModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254' };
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
let lastT = 0;
function loop(now) {
  const dt = lastT ? Math.min(0.1, (now - lastT) / 1000) : 0; lastT = now;
  for (const s of sims) { if (s.vis && s.step) s.step(dt); if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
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

/* ───────── ch1: find the words ───────── */
{
  const cv = $('#c1Cv'), cv2 = $('#c1Cv2');
  let seed = 11, play = null; // play: heard count while the stream is "playing"
  const P = () => ({ n: Number(radio('c1n')), k: num('c1K'), show: $('#c1Show').checked });
  const curves = {};
  const curve = n => { if (!curves[n]) { const a = []; for (let k = 2; k <= 60; k++) a.push([k, M.meanRecall(n, k, 120)]); curves[n] = a; } return curves[n]; };
  function heard() { const p = P(); return play != null ? Math.min(p.k, Math.floor(play)) : p.k; }
  const sim = reg([cv, cv2], {
    step(dt) { if (play == null) return; play += dt * 3; this.dirty = true; if (play >= P().k) { play = null; } update(); },
    draw() {
      const p = P(), k = Math.max(2, heard()), R = M.runStream(p.n, k, seed);
      { // the stream: the last syllables heard, with estimated TP bars and the learner's cuts
        const { c, w, h } = fit(cv);
        const perRow = w < 520 ? 12 : 18, rows = 3, show = Math.min(R.syl.length, perRow * rows);
        const start = R.syl.length - show;
        const cell = (w - 24) / perRow, rowH = (h - 20) / rows;
        c.font = '15px ui-monospace,Menlo,Consolas,monospace'; c.textAlign = 'center';
        for (let j = 0; j < show; j++) {
          const i = start + j, row = Math.floor(j / perRow), col = j % perRow;
          const x = 12 + col * cell + cell / 2, y = 10 + row * rowH + rowH * 0.28;
          c.fillStyle = C.ink; c.fillText(R.syl[i], x, y);
          if (i < R.tp.length) {
            const v = R.tp[i], bx = x + cell / 2, bh = rowH * 0.42, by = y + rowH * 0.62;
            c.fillStyle = C.dimfill; c.fillRect(bx - 3, by - bh, 6, bh);
            c.fillStyle = R.cut[i] ? C.gold : C.cyan; c.fillRect(bx - 3, by - bh * v, 6, bh * v);
            if (R.cut[i]) { c.strokeStyle = C.gold; c.lineWidth = 2; c.beginPath(); c.moveTo(bx, y - 12); c.lineTo(bx, y + 10); c.stroke(); }
            if (p.show && (i + 1) % 3 === 0) { c.fillStyle = C.green; c.beginPath(); c.moveTo(bx - 4, y - 16); c.lineTo(bx + 4, y - 16); c.lineTo(bx, y - 11); c.fill(); }
          }
        }
        c.font = FONT;
      }
      { // recall against words heard (mean of 120 streams), with the current point
        const { c, w, h } = fit(cv2);
        const f = frame(w, h, [22, 14, 34, 46], 0, 60, 0, 1);
        axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
        xTicks(c, f, [0, 10, 20, 30, 40, 50, 60].map(v => [v, String(v)]));
        yTicks(c, f, [0, 0.5, 1].map(v => [v, pct(v)]));
        line(c, curve(p.n).map(([x, y]) => [f.X(x), f.Y(y)]), C.cyan, 2);
        dot(c, f.X(Math.min(60, k)), f.Y(R.recall), 5, C.gold);
      }
    },
  });
  function update() {
    const p = P(), k = Math.max(2, heard()), R = M.runStream(p.n, k, seed), E = M.tpExact(p.n);
    put('#c1Ko', t('ch1.u.words', { v: p.k }));
    let inS = 0, inN = 0, acS = 0, acN = 0;
    R.tp.forEach((v, i) => { if ((i + 1) % 3 === 0) { acS += v; acN++; } else { inS += v; inN++; } });
    put('#c1Heard', t('ch1.u.heard', { w: k, s: fmt(k / (M.SAFFRAN.tokens / (M.SAFFRAN.minutes * 60)), 0) }));
    put('#c1In', inN ? fmt(inS / inN, 2) : t('na'));
    put('#c1Ac', acN ? fmt(acS / acN, 2) : t('na'));
    put('#c1Rec', pct(R.recall));
    put('#c1Found', t('ch1.u.found', { a: R.correctWords, b: p.n }));
    const key = p.n === 2 ? 'two' : R.recall >= 0.999 ? 'all' : R.recall >= 0.5 ? 'most' : 'few';
    putHTML('#c1Say', t('ch1.say.' + key, { k, r: pct(R.recall), a: fmt(E.across, 2), n: p.n, c: R.correctWords }));
    sim.dirty = true;
  }
  onIn(['c1K'], () => { play = null; update(); });
  onRadio('c1n', () => { play = null; update(); });
  $('#c1Show').addEventListener('change', update);
  $('#c1New').addEventListener('click', () => { seed++; play = null; update(); });
  $('#c1Play').addEventListener('click', () => { if (reduced) { play = null; } else { play = 2; } update(); });
  langHooks.push(update); update();
}

/* ───────── ch3: no explosion needed ───────── */
{
  const cv = $('#c3Cv');
  const P = () => ({ shape: radio('c3shape'), s: num('c3S'), mu: M.CH3.mu });
  const st = () => { const p = P(); if (Math.abs(p.s - M.CH3.s) < 0.06) p.s = M.CH3.s; return p; };
  const sim = reg(cv, {
    draw() {
      const p = st(), { c, w, h } = fit(cv);
      const f = frame(w, h, [22, 50, 34, 50], 8, 40, 0, M.CH3.N);
      axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      xTicks(c, f, [8, 12, 16, 20, 24, 28, 32, 36, 40].map(v => [v, String(v)]));
      yTicks(c, f, [0, 200, 400, 600].map(v => [v, String(v)]));
      // words per month as bars, on the right scale (max 120)
      const rmax = 120;
      for (let m = 8; m < 40; m++) { const r = M.rate(p, m + 0.5), bh = (f.B - f.T) * Math.min(1, r / rmax); c.fillStyle = 'rgba(179,157,251,.35)'; c.fillRect(f.X(m) + 1, f.B - bh, f.X(m + 1) - f.X(m) - 2, bh); }
      c.fillStyle = C.violet; c.textAlign = 'right'; c.fillText(t('ch3.cv.rate') + ' (0–' + rmax + ')', f.R, f.T - 8);
      c.textAlign = 'left'; c.fillText(String(rmax), f.R + 4, f.T + 4);
      const pts = []; for (let x = 8; x <= 40; x += 0.25) pts.push([f.X(x), f.Y(M.vocab(p, x))]);
      line(c, pts, C.gold, 2.5);
      if (p.shape === 'normal' && Math.abs(p.s - M.CH3.s) < 1e-9) M.WB.en.rows.forEach(r => dot(c, f.X(r[0]), f.Y(r[4]), 3.5, C.cyan));
      const placed = [];
      label(c, t('ch3.cv.words'), f.X(33), f.Y(M.vocab(p, 33)) + 22, C.gold, placed, f, 'right');
      if (p.shape === 'normal' && Math.abs(p.s - M.CH3.s) < 1e-9) label(c, t('ch3.cv.wb'), f.X(16), f.Y(200), C.cyan, placed, f);
    },
  });
  function update() {
    const p = st(), r16 = M.rate(p, 16), r24 = M.rate(p, 24);
    put('#c3So', t('u.mo', { v: fmt(p.s, 1) }));
    put('#c3V18', fmt(M.vocab(p, 18), 0)); put('#c3V24', fmt(M.vocab(p, 24), 0));
    put('#c3R16', t('u.wpm', { v: fmt(r16, 0) })); put('#c3R24', t('u.wpm', { v: fmt(r24, 0) }));
    putHTML('#c3Say', t('ch3.say.' + p.shape, { a: fmt(r16, 0), b: fmt(r24, 0), x: r16 > 0 ? fmt(r24 / r16, 1) : t('na') }));
    sim.dirty = true;
  }
  onIn(['c3S'], update); onRadio('c3shape', update);
  langHooks.push(update); update();
}

/* ───────── ch4: where is a child on the chart ───────── */
{
  const cv = $('#c4Cv');
  const P = () => ({ lang: radio('c4lang'), age: num('c4Age'), words: $('#c4W').value === '' ? null : Number($('#c4W').value) });
  const sim = reg(cv, {
    draw() {
      const p = P(), D = M.WB[p.lang], { c, w, h } = fit(cv);
      const f = frame(w, h, [22, 14, 34, 50], 16, 30, 0, D.items);
      axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      xTicks(c, f, [16, 18, 20, 22, 24, 26, 28, 30].map(v => [v, String(v)]));
      yTicks(c, f, [0, 200, 400, 600, 800].filter(v => v <= D.items).map(v => [v, String(v)]));
      const band = (i, j, col) => { c.fillStyle = col; c.beginPath(); D.rows.forEach((r, k) => { const x = f.X(r[0]), y = f.Y(r[i]); k ? c.lineTo(x, y) : c.moveTo(x, y); }); for (let k = D.rows.length - 1; k >= 0; k--) c.lineTo(f.X(D.rows[k][0]), f.Y(D.rows[k][j])); c.closePath(); c.fill(); };
      band(2, 6, 'rgba(99,199,230,.14)'); band(3, 5, 'rgba(99,199,230,.22)');
      line(c, D.rows.map(r => [f.X(r[0]), f.Y(r[4])]), C.cyan, 2);
      line(c, [[f.X(p.age), f.T], [f.X(p.age), f.B]], C.line, 1, [3, 4]);
      const placed = [];
      const last = D.rows[D.rows.length - 1];
      label(c, t('ch4.cv.p90'), f.X(30), f.Y(last[6]) - 10, C.mute, placed, f, 'right');
      label(c, t('ch4.cv.p50'), f.X(30), f.Y(last[4]) + 12, C.cyan, placed, f, 'right');
      label(c, t('ch4.cv.p10'), f.X(30), f.Y(last[2]) + 12, C.mute, placed, f, 'right');
      if (p.words != null && isFinite(p.words)) dot(c, f.X(p.age), f.Y(M.clamp(p.words, 0, D.items)), 6, C.gold);
    },
  });
  function update() {
    const p = P(), r = M.wbRow(p.lang, p.age);
    put('#c4Ageo', t('u.mo', { v: p.age }));
    put('#c4P10', fmt(r[2], 0)); put('#c4P50', fmt(r[4], 0)); put('#c4P90', fmt(r[6], 0));
    let out = t('na'), key = 'none';
    if (p.words != null && isFinite(p.words) && p.words >= 0) {
      const q = M.percentileOf(p.lang, p.age, p.words);
      if (q.band === 'below') { out = t('ch4.below'); key = 'below'; }
      else if (q.band === 'above') { out = t('ch4.above'); key = 'above'; }
      else { out = t('ch4.pctl', { v: fmt(q.p, 0) }); key = 'in'; }
      if (p.words > M.WB[p.lang].items) key = 'max';
    }
    put('#c4Pct', out);
    putHTML('#c4Say', t('ch4.say.' + key, { a: p.age, w: p.words, p: out, lo: fmt(r[2], 0), hi: fmt(r[6], 0), n: fmt(r[1], 0), max: M.WB[p.lang].items }));
    sim.dirty = true;
  }
  onIn(['c4Age', 'c4W'], update); onRadio('c4lang', update);
  langHooks.push(update); update();
}

/* ───────── ch5: speech to the child or speech nearby ───────── */
{
  const cv = $('#c5Cv');
  let seed = 3;
  const P = () => ({ n: Number(radio('c5n')), k: num('c5K') });
  let cache = null;
  const sample = (n) => { const key = n + '|' + seed; if (!cache || cache.key !== key) cache = { key, S: M.wfSample(n, seed) }; return cache.S; };
  const L = M.twoPredictors(M.WF.rYD, M.WF.rYO, M.WF.rDO);
  const sim = reg(cv, {
    draw() {
      const p = P(), S = sample(p.n), { c, w, h } = fit(cv);
      const f = frame(w, h, [22, 14, 34, 46], -3, 3, -3, 3);
      axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
      xTicks(c, f, [-2, -1, 0, 1, 2].map(v => [v, fmt(v, 0)]));
      yTicks(c, f, [-2, -1, 0, 1, 2].map(v => [v, fmt(v, 0)]));
      const rad = p.n > 500 ? 1.6 : p.n > 100 ? 2.4 : 3.6;
      c.globalAlpha = p.n > 500 ? 0.45 : 0.8;
      S.forEach(s => { if (Math.abs(s.D) < 3 && Math.abs(s.Y) < 3) dot(c, f.X(s.D), f.Y(s.Y), rad, C.cyan); });
      c.globalAlpha = 1;
      const b = M.WF.rYD; // simple slope of vocabulary on directed speech in standard units = r
      line(c, [[f.X(-3), f.Y(-3 * b)], [f.X(3), f.Y(3 * b)]], C.gold, 2.5);
    },
  });
  function update() {
    const p = P(), S = sample(p.n), B = M.sampleBetas(S), left = M.leftAfter(M.WF.rYD, p.k);
    put('#c5Ko', fmt(p.k, 2));
    put('#c5Bd', fmt(L.bD, 2)); put('#c5Bo', fmt(L.bO, 2));
    put('#c5Sd', fmt(B.bD, 2)); put('#c5So', fmt(B.bO, 2)); put('#c5Left', fmt(left, 2));
    const vars = { bd: fmt(L.bD, 2), bo: fmt(L.bO, 2), n: fmt(p.n, 0), sd: fmt(B.bD, 2), so: fmt(B.bO, 2), k: fmt(p.k, 2), l: fmt(left, 2) };
    putHTML('#c5Say', t(p.k > 0 ? 'ch5.say' : 'ch5.say0', vars));
    sim.dirty = true;
  }
  onIn(['c5K'], update); onRadio('c5n', update);
  $('#c5Redraw').addEventListener('click', () => { seed++; update(); });
  langHooks.push(update); update();
}

/* ───────── ch6: two languages, one child ───────── */
{
  const cv = $('#c6Cv');
  const val = id => { const v = Number(document.getElementById(id).value); return isFinite(v) && v >= 0 ? v : 0; };
  const P = () => ({ age: num('c6Age'), eng: val('c6E'), other: val('c6O'), both: val('c6B') });
  const preset = () => { const v = radio('c6pre'); return v == null ? null : M.corePreset(Number(v)); };
  const sim = reg(cv, {
    draw() {
      const p = P(), R = M.countBoth(p), pre = preset(), { c, w, h } = fit(cv);
      const mono = pre && pre.age === p.age ? pre.mono : M.wbRow('en', p.age)[4];
      const bars = [[t('ch6.cv.mono'), mono, C.dimfill], [t('ch6.cv.eng'), R.eng, C.cyan], [t('ch6.cv.other'), R.other, C.violet], [t('ch6.cv.total'), R.total, C.gold], [t('ch6.cv.concept'), R.concept, C.green]];
      const xmax = Math.max(700, R.total * 1.1);
      const lw = Math.min(150, w * 0.34);
      const f = frame(w, h, [10, 56, 10, lw], 0, xmax, 0, bars.length);
      const bh = (f.B - f.T) / bars.length;
      c.textAlign = 'right';
      bars.forEach(([name, v, col], i) => {
        const y = f.T + i * bh + bh * 0.2, hh = bh * 0.6;
        c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(name, f.L - 8, y + hh / 2);
        c.fillStyle = col; c.fillRect(f.L, y, f.X(v) - f.L, hh);
        c.fillStyle = C.ink; c.textAlign = 'left'; c.fillText(fmt(v, 0), f.X(v) + 6, y + hh / 2);
      });
      // Wordbank English median at this age, for reference
      const med = M.wbRow('en', p.age)[4]; line(c, [[f.X(med), f.T], [f.X(med), f.B]], C.line, 1, [3, 4]);
    },
  });
  const ps = q => q.band === 'below' ? t('ch4.below') : q.band === 'above' ? t('ch4.above') : t('ch4.pctl', { v: fmt(q.p, 0) });
  function update() {
    const p = P(), R = M.countBoth(p), pre = preset();
    put('#c6Ageo', t('u.mo', { v: p.age }));
    put('#c6Tot', fmt(R.total, 0)); put('#c6Con', fmt(R.concept, 0));
    put('#c6PE', ps(R.pEng)); put('#c6PT', ps(R.pTotal)); put('#c6PC', ps(R.pConcept));
    let s = t('ch6.say', { a: p.age, e: fmt(R.eng, 0), pe: ps(R.pEng), t: fmt(R.total, 0), pt: ps(R.pTotal), c: fmt(R.concept, 0), pc: ps(R.pConcept) });
    if (pre && pre.age === p.age && pre.eng === R.eng && pre.other === R.other && pre.both === R.both) s += ' ' + t('ch6.say.core', { a: p.age, pm: ps(M.percentileOf('en', p.age, pre.mono)) });
    putHTML('#c6Say', s);
    sim.dirty = true;
  }
  function applyPreset() { const q = preset(); if (!q) return; $('#c6Age').value = q.age; $('#c6E').value = q.eng; $('#c6O').value = q.other; $('#c6B').value = q.both; update(); }
  onIn(['c6Age', 'c6E', 'c6O', 'c6B'], () => { const q = preset(); if (q && (num('c6Age') !== q.age || val('c6E') !== q.eng || val('c6O') !== q.other || val('c6B') !== q.both)) $$('input[name="c6pre"]').forEach(e => { e.checked = false; }); update(); });
  onRadio('c6pre', applyPreset);
  langHooks.push(update); update();
}

/* ───────── ch9: how big is a difference ───────── */
{
  const cv = $('#c9Cv');
  const P = () => ({ d: num('c9D') });
  const sim = reg(cv, {
    draw() {
      const p = P(), { c, w, h } = fit(cv);
      const f = frame(w, h, [18, 14, 34, 14], -4, 4.5, 0, 0.45);
      c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
      const curveAt = (m, col, fill) => { const pts = []; for (let x = -4; x <= 4.5; x += 0.05) pts.push([f.X(x), f.Y(M.phi(x - m))]); c.fillStyle = fill; c.beginPath(); c.moveTo(f.X(-4), f.B); pts.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(f.X(4.5), f.B); c.closePath(); c.fill(); line(c, pts, col, 2); };
      curveAt(0, C.cyan, 'rgba(99,199,230,.14)'); curveAt(p.d, C.gold, 'rgba(233,185,73,.14)');
      line(c, [[f.X(0), f.T], [f.X(0), f.B]], C.cyan, 1, [3, 4]); line(c, [[f.X(p.d), f.T], [f.X(p.d), f.B]], C.gold, 1, [3, 4]);
      const placed = [];
      label(c, t('ch9.cv.a'), f.X(-1.4), f.Y(0.3), C.cyan, placed, f, 'right');
      label(c, t('ch9.cv.b'), f.X(p.d + 1.4), f.Y(0.3), C.gold, placed, f);
    },
  });
  function update() {
    const p = P(), O = M.overlap(p.d);
    put('#c9Do', fmt(p.d, 2));
    put('#c9U3', pct(O.u3)); put('#c9Ps', pct(O.ps)); put('#c9Ovl', pct(O.ovl));
    putHTML('#c9Say', t('ch9.say', { d: fmt(p.d, 2), u: pct(O.u3), s: pct(O.ps), o: pct(O.ovl), k: fmt(O.ps * 100, 0) }));
    sim.dirty = true;
  }
  onIn(['c9D'], () => { $$('input[name="c9pre"]').forEach(e => { e.checked = false; }); update(); });
  const usePreset = () => { const v = radio('c9pre'); if (v != null) { $('#c9D').value = M.PRESETS[v]; } update(); };
  onRadio('c9pre', usePreset);
  langHooks.push(update); usePreset();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
