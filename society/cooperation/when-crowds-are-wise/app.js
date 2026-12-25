/* When crowds are wise: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows how-attachment-works/app.js. Canvases are static: each redraws only when its inputs
   change and it is on screen, so reduced motion needs no special case. */
(() => {
'use strict';
const M = window.CrowdModels;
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

/* text centred on x but kept between L and R */
function tag(c, s, x, y, L, R, color) { c.font = FONT; const q = c.measureText(s).width; c.textAlign = 'center'; c.fillStyle = color; c.fillText(s, Math.min(Math.max(x, L + q / 2), R - q / 2), y); }
const one = x => fmt(x, 1);
function plate(c, s, x, y, L, R, color) { c.font = FONT; const q = c.measureText(s).width, m = Math.min(Math.max(x, L + q / 2), R - q / 2); c.fillStyle = C.bg; c.fillRect(m - q / 2 - 2, y - 8, q + 4, 16); tag(c, s, x, y, L, R, color); } // the same on a plate, so that no line runs through it

/* ───────── ch2: a jar of beans ───────── */
{
  const cv = $('#c2Cv'); let jar = 0, open = false;
  const st = () => M.beans(jar, num('c2N'), num('c2G'));
  const BEAN = ['#c98b5a', '#b9784a', '#d9a273', '#a9683e'];
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv), L = 12, R = w - 12, B = h - 30, jh = h * 0.42, jw = Math.min(200, w * 0.62), jx = (w - jw) / 2, X = v => L + (R - L) * v / M.CROWD.max;
      // the jar: every bean is drawn; the largest jar fills about four fifths
      const s = Math.sqrt(0.8 * (jw - 12) * (jh - 10) / (Math.max(...M.JARS) * 0.866)), cols = Math.floor((jw - 12) / s), r = M.rng(40 + jar);
      for (let i = 0; i < P.truth; i++) {
        const row = Math.floor(i / cols), k = i % cols, x = jx + 6 + s * (k + 0.5 + (row % 2 ? 0.25 : -0.25)) + (r() - 0.5) * s * 0.14 + (jw - 12 - cols * s) / 2, y = 8 + jh - 5 - s * (0.5 + row * 0.866) + (r() - 0.5) * s * 0.14;
        c.fillStyle = BEAN[Math.floor(r() * 4)]; c.beginPath(); c.ellipse(x, y, s * 0.44, s * 0.34, r() * 3.1, 0, 7); c.fill();
      }
      c.strokeStyle = C.mute; c.lineWidth = 2; c.beginPath(); c.moveTo(jx, 8); c.lineTo(jx, jh); c.quadraticCurveTo(jx, jh + 9, jx + 10, jh + 9); c.lineTo(jx + jw - 10, jh + 9); c.quadraticCurveTo(jx + jw, jh + 9, jx + jw, jh); c.lineTo(jx + jw, 8); c.stroke(); line(c, [[jx - 5, 8], [jx + jw + 5, 8]], C.mute, 3);
      // the number line
      line(c, [[L, B], [R, B]], C.line, 1.5); [0, 200, 400, 600].forEach(v => { line(c, [[X(v), B], [X(v), B + 4]], C.line, 1); tag(c, String(v), X(v), B + 12, L, R, C.mute); });
      const y0 = jh + 26;
      const g = num('c2G'); line(c, [[X(g), y0 + 40], [X(g), B]], C.gold, 1.4);
      if (open) {
        line(c, [[X(P.truth), y0 + 8], [X(P.truth), B]], C.green, 2); line(c, [[X(P.avg), y0 + 24], [X(P.avg), B]], C.ink, 2);
        const bin = (R - L) / Math.floor((R - L) / 5), stack = {}, rise = Math.min(4.6, (B - y0 - 66) / 16);
        P.all.slice(0, -1).forEach(v => { const b = Math.min(Math.floor((X(v) - L) / bin), Math.floor((R - L) / bin) - 1); stack[b] = (stack[b] || 0) + 1; dot(c, L + (b + 0.5) * bin, B - 14 - (stack[b] - 1) * rise, 2.2, C.cyan); });
        plate(c, t('ch2.cv.t'), X(P.truth), y0, L, R, C.green); plate(c, t('ch2.cv.a'), X(P.avg), y0 + 16, L, R, C.ink);
      } else { c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(t('ch2.cv.x'), w / 2, y0 + 8); }
      dot(c, X(g), B - 4, 5, C.gold); plate(c, t('ch2.cv.you'), X(g), y0 + 32, L, R, C.gold);
    },
  });
  function update() {
    const P = st(), s = P.shown, m = fmt(P.mine), a = one(P.miss), hid = v => (open ? v : '?');
    put('#c2Go', fmt(num('c2G'))); put('#c2No', t('u.ppl', { v: num('c2N') }));
    put('#c2T', hid(fmt(P.truth))); put('#c2A', hid(one(P.avg))); put('#c2C', hid(one(s.crowd))); put('#c2E', hid(one(s.each))); put('#c2S', hid(one(s.spread)));
    const k = !open ? 'hide' : one(P.mine) === a ? 'tie' : P.mine < P.miss ? 'win' : 'lose';
    putHTML('#c2Say', t('ch2.say.' + k, { m, a, n: P.n, c: P.closer })); $('#c2Show').disabled = open; sim.dirty = true;
  }
  $('#c2Show').addEventListener('click', () => { open = true; update(); });
  $('#c2Next').addEventListener('click', () => { jar = (jar + 1) % M.JARS.length; open = false; update(); });
  onIn(['c2G', 'c2N'], update); langHooks.push(update); update();
}

/* ───────── ch3: miswritten cards ───────── */
{
  const cv = $('#c3Cv'), st = () => ({ k: num('c3K'), o: radio('c3o') });
  const sim = reg(cv, {
    draw() {
      const P = st(), v = M.cards(P.k, P.o), { c, w, h } = fit(cv), f = frame(w, h, [26, 16, 32, 16], 1060, 1310, 0, 1), step = (f.B - 70) / 3;
      line(c, [[f.X(M.GALTON.mean), 22], [f.X(M.GALTON.mean), f.B]], C.green, 1.6); tag(c, t('ch3.cv.true'), f.X(M.GALTON.mean), 12, f.L, f.R, C.green);
      line(c, [[f.L, f.B], [f.R, f.B]], C.line, 1); xTicks(c, f, [1100, 1150, 1200, 1250, 1300].map(q => [q, fmt(q)]));
      M.GALTON.centiles.forEach(q => dot(c, f.X(q), 56, 4, C.cyan));
      if (P.k) { c.textAlign = P.o === 'many' ? 'right' : 'left'; c.fillStyle = C.red; c.fillText(t('ch3.cv.odd', { k: P.k }), P.o === 'many' ? f.R : f.L, 36); }
      [['mean', v.mean, C.gold], ['trim', v.trim, C.violet], ['med', v.median, C.cyan]].forEach(([k, q, col], i) => {
        const y = 84 + i * step, ym = y + 17; c.textAlign = 'left'; c.fillStyle = col; c.fillText(t('ch3.read.' + k), f.L, y); line(c, [[f.L, ym], [f.R, ym]], C.grid, 2);
        if (q < 1060 || q > 1310) { const right = q > 1310, x = right ? f.R : f.L, d = right ? -1 : 1; line(c, [[x + d * 34, ym], [x + d * 8, ym]], col, 3); c.beginPath(); c.moveTo(x, ym); c.lineTo(x + d * 11, ym - 6); c.lineTo(x + d * 11, ym + 6); c.fill(); }
        else dot(c, f.X(q), ym, 6, col);
      });
    },
  });
  const key = P => { const v = M.cards(P.k, P.o), inside = q => q >= 1074 && q <= 1293; return !P.k ? 'none' : !inside(v.median) ? 'break' : !inside(v.trim) || M.trimLeaks(P.k) ? 'trim' : inside(v.mean) ? 'pull' : 'hold'; };
  function update() {
    const P = st(), v = M.cards(P.k, P.o), a = fmt(v.mean), T = fmt(v.trim), m = fmt(v.median);
    put('#c3Ko', String(P.k)); put('#c3A', t('u.lb', { v: a })); put('#c3T', t('u.lb', { v: T })); put('#c3M', t('u.lb', { v: m }));
    putHTML('#c3Say', t('ch3.say.' + key(P), { k: P.k, a, t: T, m })); sim.dirty = true;
  }
  onIn(['c3K'], update); onRadio('c3o', update); langHooks.push(update); update();
}

/* ───────── ch4: alike errors ───────── */
{
  const cv = $('#c4Cv'), st = () => ({ n: num('c4N'), r: num('c4R') / 100, b: num('c4B') });
  const sim = reg(cv, {
    draw() {
      const P = st(), S = M.shared(P.n, P.r, P.b), { c, w, h } = fit(cv), f = frame(w, h, [26, 12, 30, 12], -75, 75, 0, 1), mid = (f.T + f.B) / 2;
      line(c, [[f.X(0), 22], [f.X(0), f.B]], C.green, 1.8); tag(c, t('ch4.cv.t'), f.X(0), 12, f.L, f.R, C.green);
      line(c, [[f.L, f.B], [f.R, f.B]], C.line, 1); xTicks(c, f, [-60, -40, -20, 0, 20, 40, 60].map(q => [q, (q > 0 ? '+' : '') + fmt(q)]));
      [['one', M.SIGMA, C.mute, 38], ['many', S.sd, C.gold, mid + 12]].forEach(([k, sd, col, y]) => {
        const s = t('ch4.cv.' + k, { n: P.n }); c.textAlign = 'left'; const q = c.measureText(s).width; c.fillStyle = '#0f1219'; c.fillRect(f.L, y - 8, q + 4, 16); c.fillStyle = col; c.fillText(s, f.L, y);
        c.globalAlpha = 0.8; M.Q.forEach((z, i) => dot(c, f.X(P.b + sd * z), y + 36 + ((i * 37) % 11 - 5) * 3.6, 2.8, col)); c.globalAlpha = 1;
      });
    },
  });
  function update() {
    const P = st(), S = M.shared(P.n, P.r, P.b), cap = P.r ? one(S.cap).replace(/\.0$/, '') : t('ch4.v.inf'), w = one(S.worth).replace(/\.0$/, ''), m = one(S.miss), f = one(S.floor);
    put('#c4No', t('u.ppl', { v: P.n })); put('#c4Ro', pct(P.r)); put('#c4Bo', fmt(P.b)); put('#c4W', w); put('#c4C', cap); put('#c4M', m); put('#c4F', f);
    putHTML('#c4Say', t('ch4.say.' + (P.n === 1 ? 'one' : P.b ? 'push' : P.r ? 'like' : 'free'), { n: P.n, r: fmt(P.r * 100), w, c: cap, m, f, b: P.b })); sim.dirty = true;
  }
  onIn(['c4N', 'c4R', 'c4B'], update); langHooks.push(update); update();
}

/* ───────── ch5: listen and revise ───────── */
{
  const cv = $('#c5Cv'), st = () => ({ net: radio('c5n'), how: radio('c5h'), t: num('c5T'), p: num('c5P') });
  const sim = reg(cv, {
    draw() {
      const P = st(), v = M.talk(P.net, P.how, P.p, P.t), N = M.NETS[P.net], { c, w, h } = fit(cv), r = h * 0.24, cx = w / 2, cy = r + 14, k = M.TALK.n, star = P.net === 'star';
      const at = i => star && i === 0 ? [cx, cy] : [cx + r * Math.sin(2 * Math.PI * (star ? i - 1 : i) / (star ? k - 1 : k)), cy - r * Math.cos(2 * Math.PI * (star ? i - 1 : i) / (star ? k - 1 : k))];
      c.globalAlpha = 0.6; N.forEach((q, i) => q.forEach(j => { if (j > i) line(c, [at(i), at(j)], '#5b6782', 1.2); })); c.globalAlpha = 1;
      for (let i = k - 1; i >= 0; i--) dot(c, ...at(i), i ? 5 : 9, i ? C.cyan : C.gold);
      const L = 14, R = w - 14, B = h - 26, X = q => L + (R - L) * (Math.max(35, Math.min(165, q)) - 35) / 130, top = 2 * r + 40, y1 = top + 38, y2 = B - 24;
      line(c, [[L, B], [R, B]], C.line, 1.2); [40, 60, 80, 100, 120, 140, 160].forEach(q => { line(c, [[X(q), B], [X(q), B + 4]], C.line, 1); tag(c, String(q), X(q), B + 12, L, R, C.mute); });
      line(c, [[X(100), top + 8], [X(100), B]], C.green, 1.8); tag(c, t('ch5.cv.t'), X(100), top, L, R, C.green);
      line(c, [[X(v.avg), y2 - 20], [X(v.avg), B]], C.ink, 2.4);
      const row = (a, y, al) => a.forEach((q, i) => { c.globalAlpha = i ? al : 1; dot(c, X(q), y + (i ? ((i * 7) % 5 - 2) * 4 : 0), i ? 3.4 : 6, i ? C.cyan : C.gold); }); row(v.start, y1, 0.45); row(v.now, y2, 0.95); c.globalAlpha = 1;
      c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch5.cv.before'), L, y1 - 22); c.fillText(t('ch5.cv.now'), L, y2 - 24);
    },
  });
  function update() {
    const P = st(), v = M.talk(P.net, P.how, P.p, P.t), a = one(v.avg0), b = one(v.avg);
    put('#c5To', String(P.t)); put('#c5Po', String(P.p)); const mv = (x, y) => P.t ? t('u.move', { a: x, b: y }) : x;
    put('#c5A', mv(a, b)); put('#c5S', mv(one(v.sd0), one(v.sd))); put('#c5M', mv(one(v.miss0), one(v.miss)));
    putHTML('#c5Say', t('ch5.say.' + M.talkSays(P.net, P.how, P.p, P.t), { a, b, p: P.p, s: one(v.sd0), u: one(v.sd), m: one(v.miss0) })); sim.dirty = true;
  }
  onIn(['c5T', 'c5P'], update); onRadio('c5n', update); onRadio('c5h', update); langHooks.push(update); update();
}

/* ───────── ch7: surprisingly popular ───────── */
{
  const cv = $('#c7Cv'), st = () => ({ yes: radio('c7w') === 'yes', p: num('c7P') / 100, a: num('c7A') / 100, b: num('c7B') / 100 });
  const sim = reg(cv, {
    draw() {
      const P = st(), v = M.popular(P.p, P.a, P.b, P.yes), { c, w, h } = fit(cv), L = 14, R = w - 14, X = q => L + (R - L) * q, y1 = 44, y2 = 44 + (h - 60) / 2;
      [['act', v.actual, C.cyan, y1], ['pre', v.predicted, C.violet, y2]].forEach(([k, q, col, y]) => { c.textAlign = 'left'; c.fillStyle = col; c.fillText(t('ch7.cv.' + k) + ' ' + pct(q), L, y - 10); c.fillStyle = C.grid; c.fillRect(L, y, R - L, 24); c.fillStyle = col; c.fillRect(L, y, (R - L) * q, 24); });
      line(c, [[X(0.5), y1 - 3], [X(0.5), y1 + 27]], C.ink, 1.6); line(c, [[X(0.5), y2 - 3], [X(0.5), y2 + 27]], C.ink, 1.6); tag(c, t('ch7.cv.half'), X(0.5), 12, L, R, C.ink);
    },
  });
  function update(e) {
    // the two worlds must differ: "true" draws at least five points more leaning when it is true
    const A = $('#c7A'), Bv = $('#c7B'); if (Number(A.value) < Number(Bv.value) + 5) { if (e && e.target === Bv) A.value = Number(Bv.value) + 5; else Bv.value = Number(A.value) - 5; }
    const P = st(), v = M.popular(P.p, P.a, P.b, P.yes), name = k => t('ch7.v.' + k);
    put('#c7Po', pct(P.p)); put('#c7Ao', pct(P.a)); put('#c7Bo', pct(P.b)); put('#c7X', pct(v.actual)); put('#c7Y', pct(v.predicted)); put('#c7M', name(v.majority)); put('#c7S', name(v.surprise));
    putHTML('#c7Say', t('ch7.say.' + M.popularSays(v, P.yes), { j: name(v.majority), s: name(v.surprise) })); sim.dirty = true;
  }
  ['c7P', 'c7A', 'c7B'].forEach(id => document.getElementById(id).addEventListener('input', update)); onRadio('c7w', () => update()); langHooks.push(() => update()); update();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
