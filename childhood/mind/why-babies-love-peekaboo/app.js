/* Why babies love peekaboo: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows how-attachment-works/app.js. Canvases are static: each redraws only when its inputs
   change and it is on screen, so reduced motion needs no special case. */
(() => {
'use strict';
const M = window.PeekModels;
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

function seg(c, x0, x1, y, color, h) { c.globalAlpha = 0.3; c.fillStyle = color; c.fillRect(x0, y - h / 2, x1 - x0, h); c.globalAlpha = 1; }


/* ───────── ch1: when will the face come back? ───────── */
{
  const cv = $('#c1Cv'), G = M.GAME; let L, r;
  const reset = n => { L = M.learner(); r = M.rng(G.seed); for (let i = 0; i < n; i++) M.play(L, radio('c1g'), r); };
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), mid = Math.round(h * 0.47), p = M.expects(L);
      const f = { L: 14, R: w - 14, T: 34, B: mid - 24 }, bw = (f.R - f.L) / G.beats;
      c.textAlign = 'left'; c.fillStyle = C.cyan; c.fillText(t('ch1.cv.top'), f.L, 14);
      p.forEach((v, i) => { const x = f.L + i * bw, H = (f.B - f.T) * v, on = L.last && L.last.beat === i + 1; c.fillStyle = on ? C.gold : C.cyan; c.fillRect(x + 3, f.B - Math.max(1, H), bw - 6, Math.max(1, H)); c.fillStyle = on ? C.gold : C.mute; c.textAlign = 'center'; c.fillText(String(i + 1), x + bw / 2, f.B + 12); });
      line(c, [[f.L, f.B], [f.R, f.B]], C.line, 1);
      const log = L.log.slice(-G.show), top = Math.max(8, ...log.map(o => o.bits)) * 1.05, g = { L: 34, R: w - 14, T: mid + 34, B: h - 14 }, gw = (g.R - g.L) / G.show;
      c.textAlign = 'left'; c.fillStyle = C.gold; c.fillText(t('ch1.cv.bot'), f.L, mid + 14);
      [0, 4, 8].forEach(v => { const y = g.B - (g.B - g.T) * v / top; line(c, [[g.L, y], [g.R, y]], v ? C.grid : C.line, 1); c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(String(v), g.L - 6, y); });
      log.forEach((o, i) => { const H = Math.max(1.5, (g.B - g.T) * o.bits / top); c.fillStyle = o.other ? C.red : C.gold; c.fillRect(g.L + i * gw + 1, g.B - H, Math.max(2, gw - 2), H); });
    },
  });
  function update() {
    const o = L.last, p = M.expects(L), b = Math.max(...p), pc = v => (v < 0.01 ? '&lt;1' : fmt(v * 100));
    put('#c1N', fmt(L.n)); put('#c1B', pct(b)); put('#c1S', o ? t('ch1.u.bits', { v: fmt(o.bits, 1) }) : '—');
    putHTML('#c1Say', o ? t(o.other ? 'ch1.say.other' : 'ch1.say.same', { k: o.beat, p: pc(o.other ? o.q : o.p), s: fmt(o.bits, 1) }) : t('ch1.say.start')); sim.dirty = true;
  }
  const go = (n, other) => { for (let i = 0; i < n; i++) M.play(L, radio('c1g'), r, other); update(); };
  $('#c1One').addEventListener('click', () => go(1)); $('#c1Ten').addEventListener('click', () => go(10)); $('#c1Face').addEventListener('click', () => go(1, true));
  $('#c1Zero').addEventListener('click', () => { reset(0); update(); });
  onRadio('c1g', () => { reset(G.first); update(); }); langHooks.push(update); reset(G.first); update();
}

/* ───────── ch3: the old place ───────── */
{
  const cv = $('#c3Cv'), st = () => ({ T: num('c3T'), n: num('c3N'), S: num('c3S') });
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv), f = frame(w, h, [30, 14, 62, 16], 0, M.AB.end, 0, 2.05), H = M.habit(P.n), m = M.memory(P.S, P.T);
      xTicks(c, f, [0, 2, 4, 6, 8, 10].map(v => [v, String(v)])); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      const a = []; for (let x = 0; x <= M.AB.end + 1e-9; x += 0.1) a.push([f.X(x), f.Y(M.memory(P.S, x))]);
      line(c, [[f.X(P.T), f.T], [f.X(P.T), f.B]], C.mute, 1.2, [4, 4]); line(c, a, C.cyan, 2.6); line(c, [[f.L, f.Y(H)], [f.R, f.Y(H)]], C.red, 2.6);
      dot(c, f.X(P.T), f.Y(m), 5.5, C.cyan); dot(c, f.X(P.T), f.Y(H), 5.5, C.red);
      c.textAlign = 'left'; c.fillStyle = C.cyan; const s = '— ' + t('ch3.cv.m'); c.fillText(s, f.L, f.B + 48); c.fillStyle = C.red; c.fillText('— ' + t('ch3.cv.h'), f.L + c.measureText(s).width + 18, f.B + 48);
    },
  });
  function update() {
    const P = st(), p = M.oldPlace(P.S, P.T, P.n), x = M.crossing(P.S, P.n), v = p < 0.01 ? '<1' : fmt(p * 100);
    put('#c3To', t('ch3.u.s', { v: fmt(P.T, 1) })); put('#c3No', t('ch3.u.n', { v: P.n })); put('#c3So', fmt(P.S, 1)); put('#c3P', v + '%');
    put('#c3X', x === Infinity ? t('ch3.x.never') : x === 0 ? t('ch3.x.now') : t('ch3.u.s', { v: fmt(x, 1) }));
    putHTML('#c3Say', t('ch3.say.' + (P.n === 0 ? 'none' : p > 0.5 ? 'old' : 'fresh'), { p: v.replace('<', '&lt;') })); sim.dirty = true;
  }
  onIn(['c3T', 'c3N', 'c3S'], update); langHooks.push(update); update();
}

/* ───────── ch6: two explanations ───────── */
{
  const cv = $('#c6Cv'), st = () => { const v = num('c6V'), b = radio('c6b') === 'box'; return { v, b, k: M.look('knows', v, b), f: M.look('familiar', v, b) }; };
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv), x0 = 14, X = v => x0 + (w - x0 - 60) * v / 20, bh = Math.min(24, (h - 86) / 4), gapY = h / 2;
      [[P.k, 'k', C.gold], [P.f, 'f', C.cyan]].forEach(([o, k, col], i) => {
        const y = 16 + i * gapY; c.textAlign = 'left'; c.fillStyle = col; c.font = '600 ' + FONT; c.fillText(t('ch6.cv.' + k), x0, y); c.font = FONT;
        [['full', col, 1], ['short', col, 0.4]].forEach(([q, cc, al], j) => { const yy = y + 16 + j * (bh + 6); c.globalAlpha = al; c.fillStyle = cc; c.fillRect(x0, yy, X(o[q]) - x0, bh); c.globalAlpha = 1; c.fillStyle = al === 1 ? '#0f1219' : C.ink; c.fillText(t('ch6.cv.' + q), x0 + 8, yy + bh / 2 + 1); c.fillStyle = C.ink; c.fillText(t('ch3.u.s', { v: fmt(o[q], 1) }), X(o[q]) + 6, yy + bh / 2 + 1); });
      });
      if (P.v > M.LOOK.few) { const end = P.v === M.LOOK.many; c.fillStyle = end ? C.red : C.mute; c.fillText(t(end ? 'ch6.cv.end' : 'ch6.cv.mid'), x0, 16 + gapY + 16 + 2 * (bh + 6) + 9); }
    },
  });
  function update() {
    const P = st(), sg = d => (Math.abs(d) < 0.05 ? t('ch6.zero') : t(d > 0 ? 'ch6.more' : 'ch6.less', { v: fmt(Math.abs(d), 1) }));
    put('#c6Vo', t('ch6.u.v', { v: P.v })); put('#c6K', sg(P.k.diff)); put('#c6F', P.v === M.LOOK.many ? t('ch6.unsure', { v: fmt(-P.f.diff, 1) }) : sg(P.f.diff));
    putHTML('#c6Say', t('ch6.say.' + M.verdict(P.v, P.b), { d: fmt(Math.abs(P.k.diff - P.f.diff), 1), q: fmt(M.blur), k: fmt(P.k.diff, 1), f: fmt(Math.abs(P.f.diff), 1) })); sim.dirty = true;
  }
  onIn(['c6V'], update); onRadio('c6b', update); langHooks.push(update); update();
}

/* ───────── ch7: one memory, two answers ───────── */
{
  const cv = $('#c7Cv'), st = () => ({ s: num('c7M'), d: num('c7D') });
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv), f = frame(w, h, [30, 14, 62, 46], 0, 1, 0, 1.04), curve = g => { const a = []; for (let x = 0; x <= 1.0001; x += 0.01) a.push([f.X(x), f.Y(g(x))]); return a; };
      yTicks(c, f, [0, 0.5, 1].map(v => [v, fmt(v * 100) + '%'])); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
      line(c, [[f.X(P.s), f.T], [f.X(P.s), f.B]], C.mute, 1.2, [4, 4]); line(c, curve(M.eye), C.cyan, 2.6); line(c, curve(x => M.hand(x, P.d)), C.gold, 2.6, P.d === 0 ? [6, 6] : []);
      dot(c, f.X(P.s), f.Y(M.eye(P.s)), 5.5, C.cyan); dot(c, f.X(P.s), f.Y(M.hand(P.s, P.d)), 5.5, C.gold);
      c.textAlign = 'left'; c.fillStyle = C.cyan; const s = '— ' + t('ch7.cv.e'); c.fillText(s, f.L, f.B + 48); c.fillStyle = C.gold; c.fillText('— ' + t('ch7.cv.h'), f.L + c.measureText(s).width + 18, f.B + 48);
    },
  });
  function update() {
    const P = st(), a = M.eye(P.s), b = M.hand(P.s, P.d), v = x => (x < 0.01 ? '<1' : x > 0.99 ? '>99' : fmt(x * 100));
    put('#c7Mo', fmt(P.s, 2)); put('#c7Do', fmt(P.d, 2)); put('#c7E', v(a) + '%'); put('#c7H', v(b) + '%');
    const esc = s => s.replace('<', '&lt;').replace('>', '&gt;');
    putHTML('#c7Say', t('ch7.say.' + (P.d === 0 ? 'same' : a - b >= 0.2 ? 'gap' : 'near'), { e: esc(v(a)), h: esc(v(b)) })); sim.dirty = true;
  }
  onIn(['c7M', 'c7D'], update); langHooks.push(update); update();
}

/* ───────── ch8: groups and single babies ───────── */
{
  const cv = $('#c8Cv'); let seed = 2; const st = () => { const k = num('c8K'), f = num('c8F') / 100; return { k, f, d: M.draw(k, f, seed) }; };
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv), f = { L: 14, R: w - 14 }, X = v => f.L + (f.R - f.L) * (Math.max(-3.4, Math.min(3.6, v)) + 3.4) / 7;
      line(c, [[X(0), 26], [X(0), h - 24]], C.mute, 1.2, [4, 4]);
      c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText('← ' + t('ch8.cv.l'), f.L, h - 10); c.textAlign = 'right'; c.fillText(t('ch8.cv.r') + ' →', f.R, h - 10);
      [[P.d.a, P.d.ma, 'a', C.mute], [P.d.b, P.d.mb, 'b', C.gold]].forEach(([xs, m, k, col], i) => {
        const y = 14 + i * (h - 34) / 2, yy = y + (h - 34) / 4 + 6; c.textAlign = 'left'; c.fillStyle = col; c.fillText(t('ch8.cv.' + k), f.L, y);
        c.globalAlpha = 0.65; xs.forEach((v, j) => dot(c, X(v), yy + ((j * 7) % 5 - 2) * 4, 4.2, col)); c.globalAlpha = 1; line(c, [[X(m), yy - 15], [X(m), yy + 15]], C.ink, 2.6);
      });
    },
  });
  function update() {
    const P = st(), p = M.higher(P.k, P.f);
    put('#c8Ko', t('ch8.u.k', { v: P.k })); put('#c8Fo', pct(P.f)); put('#c8P', p > 0.995 ? '>99%' : pct(p)); put('#c8A', fmt(P.d.ma, 2)); put('#c8O', fmt(P.d.mb, 2));
    putHTML('#c8Say', t(P.d.mb > P.d.ma ? 'ch8.say.with' : 'ch8.say.against', { x: fmt(Math.round((1 - p) * 100)) })); sim.dirty = true;
  }
  $('#c8Again').addEventListener('click', () => { seed++; update(); });
  onIn(['c8K', 'c8F'], update); langHooks.push(update); update();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
