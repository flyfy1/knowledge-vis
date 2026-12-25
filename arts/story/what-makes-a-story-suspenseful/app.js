/* What makes a story suspenseful: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); static diagrams are SVG partials written by tools/diagrams.cjs. The runtime
   head is the one shared by the essays of this round. Canvases are static: each redraws only when its inputs change and it is on
   screen, so reduced motion needs no special case. */
(() => {
'use strict';
const M = window.SuspenseModels;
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
const pts = (x, d) => fmt(x * 100, d == null ? 0 : d); // beliefs and swings are shown in percentage points
const P0 = [[0, '0'], [0.5, '50'], [1, '100']];

/* ───────── ch2: one scene, then the next ───────── */
{
  const cv = $('#c2Cv'); let past = [], last = null, r = M.rng(5);
  const st = () => M.fork(num('c2P') / 100, num('c2U') / 100, num('c2D') / 100);
  const sim = reg(cv, {
    draw() {
      const p = num('c2P') / 100, o = st(), { c, w, h } = fit(cv), f = frame(w, h, [38, 14, 26, 38], 0, 1, 0, 1), xr = f.R - 58, xm = f.L + (xr - f.L) * 0.5, over = p <= 0 || p >= 1;
      yTicks(c, f, P0); axes(c, f, '', t('ch2.cv.y'));
      const seq = past.slice(-6).concat(p), step = (xm - f.L - 12) / 6, X = i => xm - (seq.length - 1 - i) * step;
      line(c, seq.map((v, i) => [X(i), f.Y(v)]), C.gold, 2.4); seq.forEach((v, i) => dot(c, X(i), f.Y(v), i === seq.length - 1 ? 6 : 3.5, C.gold));
      if (o.suspense > 0) { const y1 = Math.max(f.T, f.Y(p + o.suspense)), y2 = Math.min(f.B, f.Y(p - o.suspense)); c.globalAlpha = 0.28; c.fillStyle = C.cyan; c.fillRect(xm + (xr - xm) * 0.3, y1, (xr - xm) * 0.4, Math.max(1, y2 - y1)); c.globalAlpha = 1; } // one standard deviation up and down
      if (!over) for (const [v, q] of [[o.h, o.q], [o.l, 1 - o.q]]) { line(c, [[xm, f.Y(p)], [xr, f.Y(v)]], C.gold, 1 + 3 * q, [6, 5]); dot(c, xr, f.Y(v), 5, C.gold); }
      c.textAlign = 'left'; c.fillStyle = C.ink; let yh = Math.max(f.T + 6, f.Y(o.h)), yl = Math.min(f.B - 6, f.Y(o.l)); if (yl - yh < 17) { const m = Math.min(f.B - 15, Math.max(f.T + 15, (yh + yl) / 2)); yh = m - 9; yl = m + 9; }
      if (!over) { c.fillText(t('ch2.cv.g', { v: pts(o.h) }), xr + 10, yh); c.fillText(t('ch2.cv.b', { v: pts(o.l) }), xr + 10, yl); }
      c.textAlign = 'center'; c.fillStyle = C.mute; c.fillText(t('ch2.cv.now'), xm, f.B + 14); c.fillText(t('ch2.cv.next'), xr, f.B + 14);
    },
  });
  function update() {
    const p = num('c2P') / 100, o = st(), end = p <= 0 || p >= 1;
    put('#c2Po', pct(p)); put('#c2Uo', t(num('c2U') ? 'u.up' : 'u.pt', { v: num('c2U') })); put('#c2Do', t(num('c2D') ? 'u.dn' : 'u.pt', { v: num('c2D') }));
    put('#c2S', t('u.pt', { v: pts(o.suspense) })); put('#c2Q', !end && o.a + o.b > 0 ? pct(o.q) : '—'); put('#c2J', t('u.pt', { v: pts(o.jump) }));
    putHTML('#c2Say', last ? t(last.good ? 'ch2.say.good' : 'ch2.say.bad', { a: pts(last.a), b: pts(last.b), j: Math.abs(pts(last.b) - pts(last.a)) }) : end ? t('ch2.say.end') : o.a === 0 || o.b === 0 ? t('ch2.say.one') : t('ch2.say.open', { u: pts(o.a), d: pts(o.b), s: pts(o.suspense) })); sim.dirty = true;
  }
  $('#c2Go').addEventListener('click', () => { const p = num('c2P') / 100, o = st(); if (o.a === 0 || o.b === 0) return; const good = r() < o.q, b = good ? o.h : o.l; past.push(p); last = { good, a: p, b }; $('#c2P').value = Math.round(b * 100); update(); });
  $('#c2Zero').addEventListener('click', () => { past = []; last = null; r = M.rng(5); $('#c2P').value = 50; $('#c2U').value = 30; $('#c2D').value = 30; update(); });
  onIn(['c2P'], () => { past = []; last = null; update(); }); onIn(['c2U', 'c2D'], () => { last = null; update(); }); langHooks.push(update); update();
}

/* ───────── ch5: five ways to pay out the news ───────── */
{
  const cv = $('#c5Cv'); let seed = 12; const st = () => ({ k: radio('c5k'), T: num('c5T'), p: num('c5P') / 100 });
  const sim = reg(cv, {
    draw() {
      const S = st(), path = M.tell(S.k, S.T, S.p, seed), { c, w, h } = fit(cv), f = frame(w, h, [38, 14, h * 0.43, 38], 0, S.T, 0, 1);
      yTicks(c, f, P0); axes(c, f, '', t('ch5.cv.y'));
      path.forEach((o, i) => { if (i && o.other != null) { line(c, [[f.X(i - 1), f.Y(path[i - 1].p)], [f.X(i), f.Y(o.other)]], C.mute, 1.1, [3, 4]); dot(c, f.X(i), f.Y(o.other), 2.5, C.mute); } });
      line(c, path.map((o, i) => [f.X(i), f.Y(o.p)]), C.gold, 2.6); path.forEach((o, i) => dot(c, f.X(i), f.Y(o.p), 4, C.gold));
      const top = f.B + 16, H = (h - top - 22) / 2, bw = Math.min(26, (f.R - f.L) / S.T * 0.6);
      [['suspense', C.cyan, 'ch5.cv.s'], ['surprise', C.red, 'ch5.cv.j']].forEach(([key, col, lab], j) => {
        const base = top + (j + 1) * H; c.textAlign = 'left'; c.fillStyle = col; c.fillText(t(lab), f.L + 6, base - H + 9);
        line(c, [[f.L, base], [f.R, base]], C.line, 1); c.fillStyle = col; path.forEach((o, i) => { if (i) { const v = o[key] * (H - 20); if (v > 0) c.fillRect(f.X(i - 0.5) - bw / 2, base - Math.max(1, v), bw, Math.max(1, v)); } });
      });
      c.textAlign = 'center'; c.fillStyle = C.mute; for (let i = 1; i <= S.T; i++) c.fillText(String(i), f.X(i - 0.5), h - 10);
    },
  });
  function update() {
    const S = st(), a = M.totals(S.k, S.T, S.p), path = M.tell(S.k, S.T, S.p, seed);
    put('#c5To', t('ch5.u.t', { v: S.T })); put('#c5Po', pct(S.p)); put('#c5S', t('u.pt', { v: pts(a.suspense) })); put('#c5J', t('u.pt', { v: pts(a.surprise) })); put('#c5B', fmt(a.used, 3));
    const sum = k => path.reduce((s, o) => s + (o[k] || 0), 0);
    putHTML('#c5Say', t('ch5.say.' + S.k, { s: pts(sum('suspense')), j: pts(sum('surprise')) })); sim.dirty = true;
  }
  $('#c5Again').addEventListener('click', () => { seed++; update(); }); onIn(['c5T', 'c5P'], update); onRadio('c5k', update); langHooks.push(update); update();
}

/* ───────── ch6: what a spoiler uses up ───────── */
{
  const cv = $('#c6Cv'), st = () => { const r = num('c6R') / 100, both = radio('c6w') === 'both'; return { r, p: num('c6P') / 100, both, end: M.leak(num('c6P') / 100, r), how: M.leak(M.SPOIL.how, both ? r : 0.5) }; };
  const sim = reg(cv, {
    draw() {
      const S = st(), { c, w, h } = fit(cv), L = 14, R = w - 14, bh = Math.min(30, h * 0.17);
      [['end', S.end], ['how', S.how]].forEach(([k, o], i) => {
        const y = 14 + i * (h - 34) / 2, x = L + (R - L) * (1 - o.share); c.textAlign = 'left'; c.fillStyle = C.ink; c.fillText(t('ch6.cv.' + k), L, y);
        c.fillStyle = C.violet; c.fillRect(L, y + 12, x - L, bh); c.fillStyle = C.cyan; c.fillRect(x, y + 12, R - x, bh);
      });
      c.fillStyle = C.violet; c.textAlign = 'left'; c.fillText('■ ' + t('ch6.cv.spent'), L, h - 12); c.fillStyle = C.cyan; c.textAlign = 'right'; c.fillText('■ ' + t('ch6.cv.left'), R, h - 12);
    },
  });
  function update() {
    const S = st(), k = fmt(S.end.keep * 100);
    put('#c6Ro', pct(S.r)); put('#c6Po', pct(S.p)); put('#c6Y', t('ch6.u.to', { a: pts(S.p), b: pts(S.end.yes) })); put('#c6A', pct(S.end.keep)); put('#c6H', pct(S.how.keep));
    putHTML('#c6Say', t('ch6.say.' + (S.r === 0.5 ? 'noise' : S.r === 1 ? (S.both ? 'all' : 'sure') : S.both ? 'both' : 'end'), { k, l: fmt(S.end.share * 100) })); sim.dirty = true;
  }
  onIn(['c6R', 'c6P'], update); onRadio('c6w', update); langHooks.push(update); update();
}

/* ───────── ch7: the cat under the cover ───────── */
{
  const cv = $('#c7Cv'), N = M.CAT.minutes, st = () => ({ told: num('c7T'), n: num('c7N') / 100 });
  const sim = reg(cv, {
    draw() {
      const S = st(), o = M.cat(S.n, S.told), { c, w, h } = fit(cv), f = frame(w, h, [46, 14, h * 0.36, 38], 0, N, 0, 1);
      yTicks(c, f, P0); axes(c, f, '', '');
      c.textAlign = 'left'; c.fillStyle = C.gold; c.fillText('— ' + t('ch7.cv.r'), f.L, 12); c.fillStyle = C.green; c.fillText('— ' + t('ch7.cv.g'), f.L, 30);
      const guest = []; for (let i = 0; i < N; i++) guest.push([f.X(i), f.Y(M.CAT.hunch)]); guest.push([f.X(N), f.Y(1)]);
      line(c, guest, C.green, 2, [6, 4]);
      const me = []; o.belief.forEach((b, i) => { if (i === S.told && i < N && i > 0) me.push([f.X(i), f.Y(M.CAT.hunch)]); me.push([f.X(i), f.Y(b)]); }); line(c, me, C.gold, 2.8); dot(c, f.X(N), f.Y(1), 5, C.gold);
      if (S.told > 0 && S.told < N) line(c, [[f.X(S.told), f.T], [f.X(S.told), f.B]], C.violet, 1.2, [4, 4]);
      const base = h - 40, H = base - f.B - 26, bw = (f.R - f.L) / N * 0.66, top = 0.5; c.fillStyle = C.cyan; c.textAlign = 'left'; c.fillText(t('ch7.cv.s'), f.L + 6, f.B + 14); line(c, [[f.L, base], [f.R, base]], C.line, 1);
      c.fillStyle = C.cyan; o.per.forEach((v, i) => { if (v > 0) { const k = Math.max(1, Math.min(1, v / top) * H); c.fillRect(f.X(i + 0.5) - bw / 2, base - k, bw, k); } });
      xTicks(c, { L: f.L, R: f.R, B: base, X: f.X }, [0, 5, 10, 15].map(v => [v, String(v)])); c.textAlign = 'right'; c.fillStyle = C.mute; c.fillText(t('ch7.cv.x'), f.R, h - 8);
    },
  });
  function update() {
    const S = st(), o = M.cat(S.n, S.told), un = S.told >= N;
    put('#c7To', un ? t('ch7.u.never') : t('ch7.u.min', { v: S.told })); put('#c7No', pct(S.n)); put('#c7S', t('u.pt', { v: pts(o.suspense) })); put('#c7J', t('u.pt', { v: pts(o.jolt) })); put('#c7G', t('u.pt', { v: pts(o.gap) }));
    putHTML('#c7Say', t('ch7.say.' + (un ? 'never' : S.n === 0 ? 'doom' : S.told === 0 ? 'start' : 'mid'), { m: N - S.told, s: pts(o.suspense), j: pts(o.jolt), b: pts(o.belief[S.told], o.belief[S.told] < 0.01 ? 1 : 0) })); sim.dirty = true;
  }
  onIn(['c7T', 'c7N'], update); langHooks.push(update); update();
}

/* ───────── ch8: where to cut ───────── */
{
  const cv = $('#c8Cv'); let seed = 1; const n = M.SCENES, st = () => { const s = M.serial(seed); return { s, o: M.cuts(s, num('c8K'), num('c8W')) }; };
  const sim = reg(cv, {
    draw() {
      const { s, o } = st(), { c, w, h } = fit(cv), f = frame(w, h, [46, 14, h * 0.36, 38], 0, n, 0, 1);
      yTicks(c, f, P0); axes(c, f, '', '');
      c.textAlign = 'left'; c.fillStyle = C.gold; c.fillText('— ' + t('ch8.cv.p'), f.L, 12); c.fillStyle = C.violet; c.fillText('┆ ' + t('ch8.cv.m'), f.L, 30);
      const base = h - 40, H = base - f.B - 26, bw = Math.max(3, (f.R - f.L) / n * 0.6);
      const cut = (x, col, lw, dash) => { line(c, [[f.X(x), f.T], [f.X(x), f.B]], col, lw, dash); line(c, [[f.X(x), f.B + 26], [f.X(x), base]], col, lw, dash); }; // a gap where the label stands
      o.even.forEach(x => cut(x, C.mute, 1, [2, 5])); o.moved.forEach(x => cut(x, C.violet, 2, [7, 4]));
      line(c, s.p.map((v, i) => [f.X(i), f.Y(v)]), C.gold, 2.4);
      c.fillStyle = C.cyan; c.fillText(t('ch8.cv.s'), f.L + 6, f.B + 14); line(c, [[f.L, base], [f.R, base]], C.line, 1);
      s.swing.forEach((v, i) => { const k = Math.max(1, v / 0.5 * H); c.fillStyle = o.moved.includes(i) ? C.violet : C.cyan; c.fillRect(f.X(i) - bw / 2, base - k, bw, k); });
      xTicks(c, { L: f.L, R: f.R, B: base, X: f.X }, [0, 6, 12, 18, 24].map(v => [v, String(v)])); c.textAlign = 'right'; c.fillStyle = C.mute; c.fillText(t('ch8.cv.x'), f.R, h - 8);
    },
  });
  function update() {
    const { o } = st(), k = num('c8K'), w = num('c8W'), a = Number(pts(o.atEven)), b = Number(pts(o.atMoved));
    put('#c8Ko', t('ch8.u.k', { v: k })); put('#c8Wo', t('ch8.u.w', { v: w })); put('#c8E', t('u.pt', { v: a })); put('#c8M', t('u.pt', { v: b })); put('#c8A', t('u.pt', { v: pts(o.all) }));
    putHTML('#c8Say', t('ch8.say.' + (w === 0 ? 'even' : a === b ? 'same' : 'moved'), { c: o.moved.join(t('ch8.sep')), a, b })); sim.dirty = true;
  }
  $('#c8Again').addEventListener('click', () => { seed++; update(); }); onIn(['c8K', 'c8W'], update); langHooks.push(update); update();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
