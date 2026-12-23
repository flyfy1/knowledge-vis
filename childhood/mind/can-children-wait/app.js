/* Can children wait: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows why-children-melt-down/app.js. Canvases are static: each redraws only when its inputs
   change and it is on screen, so reduced motion needs no special case. */
(() => {
'use strict';
const M = window.WaitModels;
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
const pct = (x, d) => t('u.pct', { v: fmt(x * 100, d == null ? 0 : d) });
const chance = p => (p > 0 && p < 0.01 ? '<1%' : p < 1 && p > 0.99 ? '>99%' : pct(p));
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
// a label kept inside the plot and away from already placed boxes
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

/* ───────── ch2: what a small sample can show ───────── */
{
  const cv = $('#c2Cv'), st = () => ({ r: num('c2R'), n: num('c2N') });
  const sim = reg(cv, {
    draw() {
      const P = st(), R = M.rRange(P.r, P.n), { c, w, h } = fit(cv), pts = [];
      let top = 0; for (let x = -0.5; x <= 0.9; x += 0.004) { const y = M.rPdf(x, P.r, P.n); top = Math.max(top, y); pts.push([x, y]); }
      const f = frame(w, h, [48, 14, 40, 14], -0.5, 0.9, 0, top * 1.05);
      c.fillStyle = 'rgba(233,185,73,.3)'; c.beginPath(); c.moveTo(f.X(R.lo), f.B);
      for (const [x, y] of pts) if (x >= R.lo && x <= R.hi) c.lineTo(f.X(x), f.Y(y));
      c.lineTo(f.X(R.hi), f.B); c.closePath(); c.fill();
      line(c, pts.map(([x, y]) => [f.X(x), f.Y(y)]), C.gold, 2.2);
      c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
      xTicks(c, f, [-0.4, -0.2, 0, 0.2, 0.4, 0.6, 0.8].map(v => [v, fmt(v, 1)]));
      c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch2.cv.x'), f.R, f.B + 28);
      for (const [v, k, al, dx] of [[0.42, 'ch2.cv.a', 'right', 8], [0.57, 'ch2.cv.b', 'left', -8]]) { line(c, [[f.X(v), f.T], [f.X(v), f.B]], C.red, 1.4, [5, 4]); c.fillStyle = C.red; c.textAlign = al; c.fillText(t(k), f.X(v) + dx, f.T - 10); }
      line(c, [[f.X(P.r), f.T], [f.X(P.r), f.B]], C.cyan, 1.4); c.fillStyle = C.cyan; c.textAlign = 'center'; c.fillText(t('ch2.cv.true'), Math.max(40, Math.min(w - 40, f.X(P.r))), f.T - 30);
    },
  });
  function update() {
    const P = st(), R = M.rRange(P.r, P.n), v = { a: fmt(R.lo, 2), b: fmt(R.hi, 2) };
    put('#c2Ro', fmt(P.r, 2)); put('#c2No', t('u.kids', { v: P.n }));
    put('#c2Range', t('ch2.rng', v)); put('#c2P42', chance(M.rAbove(P.r, P.n, 0.42))); put('#c2P57', chance(M.rAbove(P.r, P.n, 0.57)));
    putHTML('#c2Say', t('ch2.say', Object.assign(v, { r: fmt(P.r, 2), n: P.n, p: chance(M.rAbove(P.r, P.n, 0.42)) })));
    sim.dirty = true;
  }
  onIn(['c2R', 'c2N'], update); langHooks.push(update); update();
}

/* ───────── ch3: one background behind two scores ───────── */
{
  const cv = $('#c3Cv'), st = () => ({ a: num('c3A'), g: num('c3G'), b: num('c3B'), arrow: radio('c3w') });
  const warm = T => { const u = M.clamp((T + 2) / 4, 0, 1), a = [99, 199, 230], b = [240, 122, 109]; return `rgba(${a.map((v, i) => Math.round(v + (b[i] - v) * u)).join(',')},.7)`; };
  const sim = reg(cv, {
    draw() {
      const P = st(), B = M.background(P), { c, w, h } = fit(cv), f = frame(w, h, [28, 14, 40, 16], -3, 3, -3, 3);
      axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      if (!B.valid) return;
      for (const p of M.children(P, 300, 7)) dot(c, f.X(M.clamp(p.W, -2.95, 2.95)), f.Y(M.clamp(p.A, -2.95, 2.95)), 2.4, warm(p.F));
      line(c, [[f.X(-3), f.Y(-3 * B.raw)], [f.X(3), f.Y(3 * B.raw)]], C.gold, 2.6);
      line(c, [[f.X(-3), f.Y(-3 * B.adj)], [f.X(3), f.Y(3 * B.adj)]], C.cyan, 2.6);
    },
  });
  function update() {
    const P = st(), B = M.background(P);
    put('#c3Ao', fmt(P.a, 2)); put('#c3Go', fmt(P.g, 2)); put('#c3Bo', fmt(P.b, 2));
    const no = t('na');
    put('#c3Raw', B.valid ? fmt(B.raw, 2) : no); put('#c3Adj', B.valid ? fmt(B.adj, 2) : no); put('#c3Share', B.valid && B.raw > 0.004 ? pct(B.share) : no); put('#c3Train', B.valid ? fmt(B.train, 2) : no);
    putHTML('#c3Say', B.valid ? t('ch3.say.' + P.arrow, { raw: fmt(B.raw, 2), adj: fmt(B.adj, 2), train: fmt(B.train, 2) }) : t('ch3.bad'));
    sim.dirty = true;
  }
  onIn(['c3A', 'c3G', 'c3B'], update); onRadio('c3w', update); langHooks.push(update); update();
}

/* ───────── ch4: when to stop waiting ───────── */
{
  const cv = $('#c4Cv'), st = () => ({ belief: radio('c4b'), k: num('c4K'), m: num('c4M'), delta: 1 - num('c4C') / 100 });
  const sim = reg(cv, {
    draw() {
      const P = st(), L = M.patience(P), q = M.quitTime(P), { c, w, h } = fit(cv), f = frame(w, h, [30, 14, 40, 34], 0, 20, 0, 24);
      yTicks(c, f, [0, 5, 10, 15, 20].map(v => [v, String(v)])); xTicks(c, f, [0, 5, 10, 15, 20].map(v => [v, String(v)]));
      axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      const pts = []; for (let x = 0; x <= 20; x += 0.1) { const y = M.remaining(x, P); if (y > 24) break; pts.push([f.X(x), f.Y(y)]); }
      const ly = Math.min(L, 23.8); line(c, [[f.L, f.Y(ly)], [f.R, f.Y(ly)]], C.cyan, 1.8, [6, 4]);
      line(c, pts, C.gold, 2.6);
      const placed = [];
      if (q > 0 && q <= 20) { line(c, [[f.X(q), f.Y(L)], [f.X(q), f.B]], C.red, 1.6, [3, 3]); dot(c, f.X(q), f.Y(L), 5, C.red); label(c, t('ch4.cv.quit'), f.X(q) + 8, (f.Y(L) + f.B) / 2, C.red, placed, f); }
      label(c, t('ch4.cv.limit'), f.R - 4, f.Y(ly) + (L > 20 ? 14 : 13), C.cyan, placed, f, 'right');
    },
  });
  function update() {
    const P = st(), L = M.patience(P), q = M.quitTime(P), five = M.remaining(5, P), mode = q === 0 ? 'zero' : isFinite(q) ? 'quit' : 'never';
    document.getElementById('c4K').disabled = P.belief === 'bell';
    put('#c4Ko', fmt(P.k, 2)); put('#c4Mo', fmt(P.m, 2)); put('#c4Co', pct(1 - P.delta));
    put('#c4Lim', t('u.min', { v: fmt(L, 1) })); put('#c4Five', t('u.min', { v: fmt(five, 1) }));
    put('#c4Quit', mode === 'quit' ? t('u.min', { v: fmt(q, 1) }) : t('ch4.q.' + mode));
    putHTML('#c4Say', t('ch4.say.' + mode, { q: fmt(q, 1), lim: fmt(L, 1) }));
    sim.dirty = true;
  }
  onIn(['c4K', 'c4M', 'c4C'], update); onRadio('c4b', update); langHooks.push(update); update();
}

/* ───────── ch6: the sorting game and the age curve ───────── */
{
  const N = 8, order = () => { const r = M.rng(Math.floor(performance.now()) + 1), a = []; for (let i = 0; i < 2 * N; i++) a.push(i > 1 && a[i - 1] === a[i - 2] ? 1 - a[i - 1] : r() < 0.5 ? 0 : 1); return a; };
  let G = null; // { cards, i, t0, times, errs }; card 0 is a red circle, card 1 a blue square; bins: 0 left (blue circle), 1 right (red square)
  const want = (card, i) => (i < N ? (card === 0 ? 1 : 0) : (card === 0 ? 0 : 1));
  const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
  function show() {
    const on = G && G.i < 2 * N, done = G && !on, card = on ? G.cards[G.i] : -1;
    put('#c6Rule', t('ch6.rule.' + (on ? (G.i < N ? 'colour' : 'shape') : done ? 'done' : 'idle')));
    $('#c6Rule').classList.toggle('new', !!(on && G.i >= N));
    $('#c6Rc').style.display = card === 1 ? 'none' : ''; $('#c6Bs').style.display = card === 1 ? '' : 'none';
    $('#c6Card').classList.toggle('off', !on); $('#c6Card').setAttribute('aria-label', t('ch6.cardname', { s: t(card === 1 ? 'ch6.sh.bs' : 'ch6.sh.rc') }));
    put('#c6Go', t(G ? 'ch6.again' : 'ch6.start'));
    if (!G) putHTML('#c6Res', t('ch6.g.none'));
    else if (on) putHTML('#c6Res', t('ch6.g.prog', { i: G.i + 1 }));
    else putHTML('#c6Res', t('ch6.g.res', { a: fmt(mean(G.times.slice(1, N)) / 1000, 2), b: fmt(mean(G.times.slice(N, N + 2)) / 1000, 2), e: G.errs }));
  }
  const put1 = side => { if (!G || G.i >= 2 * N) return; const now = performance.now(); G.times.push(now - G.t0); G.t0 = now; if (want(G.cards[G.i], G.i) !== side) G.errs++; G.i++; show(); };
  $('#c6Go').addEventListener('click', () => { G = { cards: order(), i: 0, t0: performance.now(), times: [], errs: 0 }; show(); });
  $('#c6L').addEventListener('click', () => put1(0)); $('#c6Rb').addEventListener('click', () => put1(1));
  langHooks.push(show); show();

  const cv = $('#c6Cv'), st = () => ({ age: num('c6A'), lab: $('#c6Lab').checked });
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv), f = frame(w, h, [28, 16, 40, 44], 30, 72, 0, 1);
      yTicks(c, f, [0, 0.25, 0.5, 0.75, 1].map(v => [v, fmt(v * 100, 0) + '%'])); xTicks(c, f, [36, 48, 60, 72].map(v => [v, String(v / 12)]));
      axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
      const curve = l => { const a = []; for (let x = 30; x <= 72; x += 0.5) a.push([f.X(x), f.Y(M.passSort(x, l))]); return a; };
      line(c, curve(false), C.gold, P.lab ? 1.6 : 2.8); line(c, curve(true), C.cyan, P.lab ? 2.8 : 1.6);
      const y = f.Y(M.passSort(P.age, P.lab)), x = f.X(P.age);
      line(c, [[x, f.B], [x, y], [f.L, y]], C.mute, 1, [3, 3]); dot(c, x, y, 6, P.lab ? C.cyan : C.gold);
      c.textAlign = 'right'; for (const [k, col, dy] of [['ch6.cv.plain', C.gold, 14], ['ch6.cv.label', C.cyan, 34]]) { const s = '— ' + t(k), tw = c.measureText(s).width; c.fillStyle = C.bg; c.fillRect(f.R - tw - 4, f.B - dy - 9, tw + 4, 18); c.fillStyle = col; c.fillText(s, f.R, f.B - dy); }
    },
  });
  function update() {
    const P = st(), a = M.passSort(P.age, P.lab), b = M.passSort(P.age, !P.lab), age = t('ch6.age', { y: Math.floor(P.age / 12), m: P.age % 12 });
    put('#c6Ao', age); put('#c6P', pct(a)); put('#c6O', pct(b)); put('#c6G', t('u.mon', { v: fmt(M.labelMonths, 0) }));
    putHTML('#c6Say', t('ch6.say', { age, p: fmt(a * 100, 0), q: fmt(b * 100, 0) }));
    sim.dirty = true;
  }
  onIn(['c6A'], update); $('#c6Lab').addEventListener('change', update); langHooks.push(update); update();
}

/* ───────── ch8: does a gain travel ───────── */
{
  const cv = $('#c8Cv'), st = () => ({ d: num('c8D'), s: num('c8S') / 100 });
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv), H = h / 2;
      [[P.d, 'ch8.cv.near', 0], [M.farGain(P.d, P.s), 'ch8.cv.far', H]].forEach(([d, k, y0]) => {
        const f = { X: x => 14 + (w - 28) * (x + 3) / 7, Y: y => y0 + H - 14 - (H - 52) * y / 0.42 };
        const curve = m => { const a = []; for (let x = -3; x <= 4; x += 0.05) a.push([f.X(x), f.Y(M.phi(x - m))]); return a; };
        c.strokeStyle = C.line; c.beginPath(); c.moveTo(14, f.Y(0)); c.lineTo(w - 14, f.Y(0)); c.stroke();
        line(c, curve(0), C.cyan, 2); line(c, curve(d), C.gold, 2.4);
        line(c, [[f.X(0), f.Y(0)], [f.X(0), f.Y(0.4)]], C.cyan, 1, [3, 3]); line(c, [[f.X(d), f.Y(0)], [f.X(d), f.Y(0.4)]], C.gold, 1, [3, 3]);
        c.fillStyle = C.ink; c.textAlign = 'left'; c.fillText(t(k), 14, y0 + 18); c.fillStyle = C.gold; c.textAlign = 'right'; c.fillText('+' + fmt(d, 2), w - 14, y0 + 18);
      });
    },
  });
  function update() {
    const P = st(), far = M.farGain(P.d, P.s), n = d => { const k = M.perGroup(d); return isFinite(k) && k < 1e5 ? t('u.kids', { v: fmt(k, 0) }) : t('na'); };
    put('#c8Do', fmt(P.d, 2)); put('#c8So', pct(P.s));
    put('#c8F', fmt(far, 2)); put('#c8P', pct(M.superiority(far))); put('#c8Nn', n(P.d)); put('#c8Nf', n(far));
    putHTML('#c8Say', t('ch8.say', { d: fmt(P.d, 2), s: pct(P.s), f: fmt(far, 2), p: pct(M.superiority(far)) }));
    sim.dirty = true;
  }
  onIn(['c8D', 'c8S'], update); langHooks.push(update); update();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
