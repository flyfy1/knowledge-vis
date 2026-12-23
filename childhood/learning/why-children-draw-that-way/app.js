/* Why children draw the way they do: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows childhood/learning/how-children-learn-to-talk/app.js. */
(() => {
'use strict';
const M = window.DrawModels;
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
function line(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
function dot(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }

const text = (c, s, x, y, col, align) => { c.font = FONT; c.fillStyle = col; c.textAlign = align || 'left'; c.fillText(s, x, y); };
const ell = (c, x, y, rx, ry, col, w) => { c.strokeStyle = col; c.lineWidth = w || 2.5; c.beginPath(); c.ellipse(x, y, Math.max(0.5, rx), Math.max(0.5, ry), 0, 0, 7); c.stroke(); };

/* ───────── ch2: planning the page ───────── */
{
  const cv = $('#c2Cv');
  const P = () => ({ first: num('c2F'), look: num('c2L'), aim: radio('c2aim') });
  const sim = reg(cv, {
    draw() {
      const p = P(), { c, w, h } = fit(cv), top = 30, H = h - top - 10, pw = Math.min(H * 0.72, (w - 36) / 2);
      ['head', 'trunk'].forEach((order, i) => {
        const cx = w / 2 + (i ? 1 : -1) * (w / 4), q = M.plan(Object.assign({ order }, p)), k = H / 100, x0 = cx - pw / 2;
        text(c, t('ch2.cv.' + order), cx, 14, i ? C.cyan : C.gold, 'center');
        c.fillStyle = '#171c27'; c.fillRect(x0, top, pw, H); c.strokeStyle = C.line; c.lineWidth = 1; c.strokeRect(x0, top, pw, H);
        // head-first starts at the top edge; trunk-first is centred on what gets drawn
        const y0 = top + (order === 'head' ? 0 : (100 - q.total) / 2 * k), hr = q.head * k / 2, ty = y0 + q.head * k, tl = q.trunk * k, ly = ty + tl, ll = q.legs * k;
        const lead = i ? C.cyan : C.gold, hc = i ? C.ink : lead, tc = i ? lead : C.ink, tw = Math.min(tl * 0.42, pw * 0.4), rx = Math.min(hr, pw / 2 - 3);
        ell(c, cx, y0 + hr, rx, hr, hc); dot(c, cx - rx * 0.35, y0 + hr * 0.85, Math.max(1.2, hr * 0.09), hc); dot(c, cx + rx * 0.35, y0 + hr * 0.85, Math.max(1.2, hr * 0.09), hc);
        c.strokeStyle = hc; c.lineWidth = 2; c.beginPath(); c.arc(cx, y0 + hr * 1.1, Math.min(rx, hr) * 0.42, 0.35, Math.PI - 0.35); c.stroke();
        ell(c, cx, ty + tl / 2, tw, tl / 2, tc);
        const reach = Math.min(tw * 1.5, pw / 2 - tw - 4);
        line(c, [[cx - tw * 0.92, ty + tl * 0.3], [cx - tw - reach, ty + tl * 0.38]], C.ink, 2.5); line(c, [[cx + tw * 0.92, ty + tl * 0.3], [cx + tw + reach, ty + tl * 0.38]], C.ink, 2.5);
        for (const s of [-1, 1]) line(c, [[cx + s * tw * 0.45, ly - tl * 0.06], [cx + s * tw * 0.55, ly + ll - 2], [cx + s * (tw * 0.55 + 7), ly + ll - 2]], C.ink, 2.5);
      });
    },
  });
  function update() {
    const p = P(), a = M.plan(Object.assign({ order: 'head' }, p)), b = M.plan(Object.assign({ order: 'trunk' }, p));
    put('#c2Fo', pct(p.first / 100)); put('#c2Lo', pct(p.look / 100));
    put('#c2Aim', pct(a.aim)); put('#c2H', pct(a.share)); put('#c2T', pct(b.share));
    const key = a.squeezed && b.squeezed ? 'both' : a.squeezed ? 'head' : b.squeezed ? 'trunk' : 'fits';
    putHTML('#c2Say', t('ch2.say.' + key, { h: pct(a.share), b: pct(b.share), a: pct(a.aim), x: fmt(a.times, 1) }));
    sim.dirty = true;
  }
  onIn(['c2F', 'c2L'], update); onRadio('c2aim', update);
  langHooks.push(update); update();
}

/* ───────── ch3: the turned cup ───────── */
{
  const cv = $('#c3Cv');
  const P = () => ({ th: num('c3A'), dist: num('c3D'), len: num('c3E') });
  const FL = [0, 1, 2, 3, 4].map(i => i * 1.2566);
  function mug(c, x, y, hw, hh) { // body centred on x, y
    const e = hw * 0.2; c.fillStyle = '#171c27'; c.strokeStyle = C.ink; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(x - hw, y - hh); c.lineTo(x - hw, y + hh); c.quadraticCurveTo(x, y + hh + e * 1.6, x + hw, y + hh); c.lineTo(x + hw, y - hh); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(x, y - hh, hw, e, 0, 0, 7); c.fill(); c.stroke();
  }
  const flower = (c, x, y, r, sq) => { FL.forEach(a => ell(c, x + r * sq * Math.cos(a), y + r * Math.sin(a), r * 0.55 * sq, r * 0.55, C.red, 2)); };
  const sim = reg(cv, {
    draw() {
      const p = P(), q = M.cup(p), { c, w, h } = fit(cv), wide = w >= 560;
      const box = wide ? [[0, 0, w / 3, h], [w / 3, 0, w / 3, h], [2 * w / 3, 0, w / 3, h]] : [[0, 0, w, h * 0.42], [0, h * 0.42, w / 2, h * 0.58], [w / 2, h * 0.42, w / 2, h * 0.58]];
      c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath();
      if (wide) { [1, 2].forEach(i => { c.moveTo(w * i / 3, 8); c.lineTo(w * i / 3, h - 8); }); } else { c.moveTo(8, h * 0.42); c.lineTo(w - 8, h * 0.42); c.moveTo(w / 2, h * 0.42 + 8); c.lineTo(w / 2, h - 8); }
      c.stroke();
      { // from above: viewer at the bottom (wide) or on the right (narrow)
        const [x, y, bw, bh] = box[0]; text(c, t('ch3.cv.plan'), x + 10, y + 14, C.mute);
        const R = Math.min(bw, bh) * (wide ? 0.17 : 0.2), k = R / M.CUP.R, a = p.th * Math.PI / 180;
        const cx = wide ? x + bw / 2 : x + bw * 0.42, cy = wide ? y + bh * 0.42 : y + bh * 0.55;
        const dir = wide ? [Math.sin(a), Math.cos(a)] : [Math.cos(a), -Math.sin(a)], per = [-dir[1], dir[0]];
        const ex = wide ? cx : x + bw - 24, ey = wide ? y + bh - 26 : cy;
        c.strokeStyle = C.line; c.setLineDash([3, 4]); c.beginPath(); // sight lines along the sides of the cup
        if (wide) { c.moveTo(ex, ey); c.lineTo(cx - R, cy); c.moveTo(ex, ey); c.lineTo(cx + R, cy); } else { c.moveTo(ex, ey); c.lineTo(cx, cy - R); c.moveTo(ex, ey); c.lineTo(cx, cy + R); }
        c.stroke(); c.setLineDash([]);
        const pt = (r, s) => [cx + dir[0] * r + per[0] * s, cy + dir[1] * r + per[1] * s], th = M.CUP.TH / 2 * k;
        c.fillStyle = q.visible ? C.gold : C.dimfill; c.beginPath(); [pt(R * 0.9, -th), pt(R + p.len * k, -th), pt(R + p.len * k, th), pt(R * 0.9, th)].forEach(([a1, b1], i) => (i ? c.lineTo(a1, b1) : c.moveTo(a1, b1))); c.fill();
        ell(c, cx, cy, R, R, C.ink, 2.5); const [fx, fy] = pt(-R, 0); dot(c, fx, fy, 5, C.red);
        dot(c, ex, ey, 6, C.cyan); text(c, t('ch3.cv.eye'), wide ? ex + 12 : ex + 8, wide ? ey : ey + 18, C.cyan, wide ? 'left' : 'right');
      }
      const draw = (i, seen) => {
        const [x, y, bw, bh] = box[i]; text(c, t(seen ? 'ch3.cv.seen' : 'ch3.cv.usual'), x + 10, y + 14, C.mute);
        const cx = x + bw / 2, cy = y + bh / 2 + 10, hw = Math.min(bw * 0.24, bh * 0.24), hh = hw * 1.05, k = hw / q.half;
        if (!seen) { mug(c, cx - hw * 0.2, cy, hw, hh); c.strokeStyle = C.gold; c.lineWidth = 5; c.beginPath(); c.ellipse(cx + hw * 0.8, cy, hw * 0.55, hh * 0.55, 0, -Math.PI / 2, Math.PI / 2); c.stroke(); return; }
        const lo = q.past === 'l' ? M.CUP.PANE * Math.tan(q.lo) * k : 0, hi = q.past === 'r' ? M.CUP.PANE * Math.tan(q.hi) * k : 0, hy = hh * 0.55;
        if (!q.inFront && q.past) { const e = q.past === 'r' ? hi : lo; c.strokeStyle = C.gold; c.lineWidth = Math.min(5, Math.abs(e) - hw + 2.5); c.beginPath(); c.ellipse(cx + Math.sign(e) * hw, cy, Math.max(0.5, Math.abs(e) - hw), hy, 0, e > 0 ? -Math.PI / 2 : Math.PI / 2, e > 0 ? Math.PI / 2 : Math.PI * 1.5); c.stroke(); }
        mug(c, cx, cy, hw, hh);
        if (q.inFront) { const a = M.CUP.PANE * Math.tan(q.lo) * k, b = M.CUP.PANE * Math.tan(q.hi) * k; c.fillStyle = C.gold; c.fillRect(cx + a, cy - hy, Math.max(3, b - a), hy * 2); c.fillStyle = '#171c27'; if (b - a > 14) c.fillRect(cx + a + 5, cy - hy + 5, b - a - 10, hy * 2 - 10); }
        if (q.flower) flower(c, cx + q.fx * k, cy + hh * 0.12, hw * 0.3, Math.max(0.15, q.fw));
      };
      draw(1, true); draw(2, false);
    },
  });
  const turned = a => (a > 180 ? 360 - a : a);
  function update() {
    const p = P(), q = M.cup(p), arc = M.hiddenArc(p.dist, p.len);
    put('#c3Ao', t('u.deg', { v: p.th })); put('#c3Do', t('u.cm', { v: p.dist })); put('#c3Eo', t('u.cm', { v: fmt(p.len, 1) }));
    put('#c3S', q.inFront ? t('ch3.front') : q.visible ? t('u.mm', { v: fmt(q.side * 10, 1) }) : t('ch3.none'));
    put('#c3F', t(q.flower ? 'ch3.yes' : 'ch3.no')); put('#c3H', t('u.deg', { v: fmt(arc, 0) }));
    const key = !q.visible ? 'hidden' : q.inFront ? 'front' : q.side < 0.6 ? 'edge' : 'side';
    putHTML('#c3Say', t('ch3.say.' + key, { s: fmt(q.side * 10, 1), a: turned(p.th), h: fmt(arc, 0), p: pct(arc / 360) }));
    sim.dirty = true;
  }
  onIn(['c3A', 'c3D', 'c3E'], update);
  $('#c3Hide').addEventListener('click', () => { $('#c3A').value = 180; update(); });
  $('#c3Side').addEventListener('click', () => { $('#c3A').value = 90; update(); });
  langHooks.push(update); update();
}

/* ───────── ch5: a steady hand ───────── */
{
  const cv = $('#c5Cv'), WHO = ['child', 'teen', 'adult'], col = { child: C.gold, teen: C.violet, adult: C.cyan };
  const P = () => ({ A: num('c5A'), W: num('c5W'), T: num('c5T') });
  const sim = reg(cv, {
    draw() {
      const p = P(), { c, w, h } = fit(cv), rh = (h - 8) / 3, k = Math.min((w - 40) / 125, rh / 21), x0 = (w - 125 * k) / 2; // 125 mm across the drawing
      c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip();
      WHO.forEach((who, i) => {
        const y = 6 + i * rh, my = y + rh * 0.6, hit = M.hit(p.A, p.T, who), x1 = x0 + p.A * k;
        if (i) { c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(10, y); c.lineTo(w - 10, y); c.stroke(); }
        c.save(); c.beginPath(); c.rect(0, y + 1, w, rh - 2); c.clip();
        c.globalAlpha = 0.28; dot(c, x1, my, Math.min(hit / 2 * k, 400), col[who]); c.globalAlpha = 1;
        c.restore();
        line(c, [[x0, my], [x1, my]], C.mute, 1.5, [4, 4]); dot(c, x0, my, 4, C.ink); ell(c, x1, my, p.W / 2 * k, p.W / 2 * k, C.ink, 2);
        const s = t('ch5.cv.' + who); c.font = FONT; const tw = c.measureText(s).width; c.fillStyle = 'rgba(15,18,25,.82)'; c.fillRect(8, y + 5, tw + 6, 16); text(c, s, 11, y + 13, col[who]);
      });
      c.restore();
    },
  });
  function update() {
    const p = P(), a = M.time(p.A, p.W, 'child'), b = M.time(p.A, p.W, 'adult'), hc = M.hit(p.A, p.T, 'child'), ha = M.hit(p.A, p.T, 'adult');
    put('#c5Ao', t('u.mm', { v: p.A })); put('#c5Wo', t('u.mm', { v: p.W })); put('#c5To', t('u.s', { v: fmt(p.T, 2) }));
    put('#c5Tc', t('u.s', { v: fmt(a, 2) })); put('#c5Ta', t('u.s', { v: fmt(b, 2) })); put('#c5Hc', t('u.mm', { v: fmt(hc, 1) })); put('#c5Ha', t('u.mm', { v: fmt(ha, 1) }));
    const key = p.T >= a ? 'ample' : p.T >= b ? 'between' : 'rush';
    putHTML('#c5Say', t('ch5.say.' + key, { w: p.W, t: fmt(p.T, 2), c: fmt(hc, 1), a: fmt(ha, 1), tc: fmt(a, 2), ta: fmt(b, 2) }));
    sim.dirty = true;
  }
  onIn(['c5A', 'c5W', 'c5T'], update);
  langHooks.push(update); update();
}

/* ───────── ch7: a weak test ───────── */
{
  const cv = $('#c7Cv'); let seed = 5;
  const P = () => ({ r: num('c7R'), q: num('c7Q') / 100 });
  const sim = reg(cv, {
    draw() {
      const p = P(), S = M.sample(p.r, 500, seed), { c, w, h } = fit(cv), f = frame(w, h, [24, 14, 30, 14], -3.2, 3.2, -3.2, 3.2), cut = M.PhiInv(p.q);
      c.fillStyle = 'rgba(233,185,73,.09)'; c.fillRect(f.L, f.T, f.X(cut) - f.L, f.B - f.T);
      c.strokeStyle = C.line; c.lineWidth = 1; c.strokeRect(f.L, f.T, f.R - f.L, f.B - f.T); line(c, [[f.L, f.Y(0)], [f.R, f.Y(0)]], C.mute, 1, [4, 4]);
      S.forEach(([x, y]) => { if (Math.abs(x) < 3.1 && Math.abs(y) < 3.1) { c.globalAlpha = x < cut ? 0.95 : 0.45; dot(c, f.X(x), f.Y(y), 2.6, x < cut ? (y > 0 ? C.green : C.gold) : C.mute); } });
      c.globalAlpha = 1; text(c, t('ch7.cv.y'), f.L + 4, f.T - 11, C.mute); text(c, t('ch7.cv.x'), f.R, f.B + 15, C.mute, 'right');
    },
  });
  function update() {
    const p = P(), a = M.lowestAboveMedian(p.r, p.q), b = M.lowestAlsoLowest(p.r, p.q);
    put('#c7Ro', fmt(p.r, 2)); put('#c7Qo', pct(p.q)); put('#c7A', pct(a)); put('#c7B', pct(b)); put('#c7G', pct(p.q));
    putHTML('#c7Say', t(p.r < 0.005 ? 'ch7.say.zero' : 'ch7.say.r', { q: pct(p.q), a: pct(a), b: pct(b), n: fmt(a * 100, 0) }));
    sim.dirty = true;
  }
  onIn(['c7R'], () => { $$('input[name="c7pre"]').forEach(e => { e.checked = false; }); update(); }); onIn(['c7Q'], update);
  onRadio('c7pre', () => { $('#c7R').value = radio('c7pre'); update(); });
  $('#c7New').addEventListener('click', () => { seed++; update(); });
  langHooks.push(update); update();
}

/* ───────── ch8: a sign, counted ───────── */
{
  const cv = $('#c8Cv');
  const P = () => ({ base: num('c8B'), hit: num('c8H'), fa: num('c8F') });
  const sim = reg(cv, {
    draw() {
      const s = M.sign(P()), { c, w, h } = fit(cv), cols = w >= 560 ? 50 : 40, rows = 1000 / cols, g = Math.min((w - 16) / cols, (h - 16) / rows), x0 = (w - g * cols) / 2, y0 = (h - g * rows) / 2;
      for (let i = 0; i < 1000; i++) {
        const x = x0 + (i % cols + 0.5) * g, y = y0 + (Math.floor(i / cols) + 0.5) * g, yes = i < s.yes, flag = yes ? i < s.tp : i - s.yes < s.fp;
        if (yes && !flag) { c.strokeStyle = C.red; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, g * 0.3, 0, 7); c.stroke(); } else dot(c, x, y, g * (flag ? 0.38 : 0.2), yes ? C.red : flag ? C.gold : C.dimfill);
      }
    },
  });
  function update() {
    const p = P(), s = M.sign(p);
    put('#c8Bo', pct(p.base / 100)); put('#c8Ho', pct(p.hit / 100)); put('#c8Fo', pct(p.fa / 100));
    put('#c8Fl', fmt(s.flagged, 0)); put('#c8Tp', fmt(s.tp, 0)); put('#c8Pp', s.flagged ? pct(s.ppv) : t('na')); put('#c8Mi', fmt(s.missed, 0));
    const key = !s.flagged ? 'none' : p.hit === p.fa ? 'same' : p.hit < p.fa ? 'less' : s.ppv >= 0.5 ? 'most' : 'some';
    putHTML('#c8Say', t('ch8.say.' + key, { f: s.flagged, t: s.tp, w: s.fp, m: s.missed, y: s.yes, p: pct(s.ppv), b: pct(p.base / 100) }));
    sim.dirty = true;
  }
  onIn(['c8B', 'c8H', 'c8F'], update);
  langHooks.push(update); update();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
