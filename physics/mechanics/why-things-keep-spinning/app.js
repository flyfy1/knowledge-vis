/* Why things keep spinning: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.SpinModels;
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
const u = (k, v) => t('u.' + k, { v });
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
const io = new IntersectionObserver(es => es.forEach(e => { for (const s of sims) if (s.cvs.includes(e.target)) { e.target.__vis = e.isIntersecting; s.vis = s.cvs.some(cv => cv.__vis); s.dirty = true; } }), { rootMargin: '0px' });
function reg(cvs, o) { o.cvs = [].concat(cvs); o.vis = false; o.dirty = true; sims.push(o); o.cvs.forEach(cv => io.observe(cv)); return o; }
window.addEventListener('resize', () => sims.forEach(s => { s.dirty = true; }));
function loop(now) {
  for (const s of sims) { if (s.vis && s.step) s.step(now); if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const setv = (id, v) => { const e = document.getElementById(id); if (e.value !== String(v)) e.value = v; };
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 28); }
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
}
function grid(c, f, xs, ys, xf, yf) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yf(y), f.L - 8, yy); }
  for (const x of xs) { const xx = f.X(x); c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke(); c.textAlign = 'center'; c.fillText(xf(x), xx, f.B + 14); }
}
function curve(c, f, pts, col, w, dash) {
  c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T + 1); c.clip();
  c.strokeStyle = col; c.lineWidth = w; if (dash) c.setLineDash(dash);
  c.beginPath(); pts.forEach((p, i) => { const x = f.X(p[0]), y = f.Y(p[1]); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); c.restore();
}
function ticks(max, n) { const raw = max / n, p = Math.pow(10, Math.floor(Math.log10(raw))), s = [1, 2, 2.5, 5, 10].map(k => k * p).find(k => k >= raw - 1e-12); const out = []; for (let v = 0; v <= max * 1.0001; v += s) out.push(v); return out; }
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };

/* ───────── running labs: move only after a press, only on screen, never jump after a pause ───────── */
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
const label = (c, s, x, y, col, al) => { c.fillStyle = col; c.textAlign = al || 'left'; c.fillText(s, x, y); };
const seg = (c, a, b, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.setLineDash([]); };
const arrow = (c, a, b, col, w) => { const q = Math.atan2(b[1] - a[1], b[0] - a[0]), h = 5 + w * 1.7; seg(c, a, [b[0] - h * .7 * Math.cos(q), b[1] - h * .7 * Math.sin(q)], col, w); c.fillStyle = col; c.beginPath(); c.moveTo(b[0], b[1]); c.lineTo(b[0] - h * Math.cos(q + .45), b[1] - h * Math.sin(q + .45)); c.lineTo(b[0] - h * Math.cos(q - .45), b[1] - h * Math.sin(q - .45)); c.fill(); };
// arc arrow on the page; positive = anticlockwise as the reader sees it
const turnArrow = (c, x, y, r, from, sweep, col, w) => { if (Math.abs(sweep) < .03) return; const s = Math.sign(sweep), a1 = -(from + sweep), h = 5 + w * 1.7; c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.arc(x, y, r, -from, a1 + s * h * .7 / r, s > 0); c.stroke(); const p = [x + r * Math.cos(a1), y + r * Math.sin(a1)], q = a1 - s * Math.PI / 2 + s * h * .35 / r; c.fillStyle = col; c.beginPath(); c.moveTo(...p); c.lineTo(p[0] - h * Math.cos(q + .45), p[1] - h * Math.sin(q + .45)); c.lineTo(p[0] - h * Math.cos(q - .45), p[1] - h * Math.sin(q - .45)); c.fill(); };
const click = (id, fn) => document.getElementById(id).addEventListener('click', fn);
function runner(S, advance) { S.on = false; S.last = 0; S.step = now => { if (!S.on) { S.last = 0; return; } const dt = S.last ? Math.min(.05, (now - S.last) / 1000) : 0; S.last = now; if (dt) { S.time = (S.time || 0) + dt; advance(dt); S.dirty = true; } }; return S; }
const goText = (id, on) => put('#' + id, t(on ? 'btn.pause' : 'btn.go'));
const on = id => document.getElementById(id).checked;
const T2 = 2 * Math.PI;

/* ───────── ch3: pull in the weights ───────── */
(() => {
  const a = $('#c3Cv'), b = $('#c3Bar'), A = M.ARMS; let s, started, lost;
  const target = () => num('c3R') / 100;
  function fresh() { s = M.person(num('c3S')); s.r = target(); s.L0 = M.armI(s.r) * s.w; s.E0 = s.L0 * s.w / 2; s.I0 = M.armI(s.r); s.w0 = s.w; started = false; lost = null; S.on = false; }
  const total = () => { const q = M.armsState(s); return lost ? { I: q.I, L: q.L + lost.L, E: q.E + lost.E, Lp: q.L, Ep: q.E, rev: q.rev } : { ...q, Lp: A.I0 * s.w, Ep: A.I0 * s.w * s.w / 2 }; };
  const move = dt => { for (let n = Math.max(1, Math.round(dt * 500)), i = 0; i < n; i++) M.pullArms(s, target(), dt / n); };
  function sync() {
    const q = total(), x = s.w / s.w0;
    put('#c3Ro', u('cm', fmt(num('c3R'), 0))); put('#c3So', u('rev', fmt(num('c3S'), 1))); goText('c3Go', S.on); $('#c3Drop').disabled = !started || !s.held; $('#c3S').disabled = started;
    put('#c3I', u('kgm2', fmt(q.I, 2))); put('#c3W', u('rev', fmt(q.rev, 2))); put('#c3L', fmt(q.L, 2) + ' kg·m²/s'); put('#c3E', u('j', fmt(q.E, 1))); put('#c3K', u('j', fmt(s.W, 1)));
    const k = !started ? 'wait' : !s.held ? 'drop' : s.v > .015 ? 'back' : x > 1.03 ? 'in' : s.r > .24 ? 'out' : 'close';
    putHTML('#c3Say', t('ch3.say.' + k, { x: fmt(x, 2), e: fmt(q.E - s.E0, 1), w: fmt(s.W, 1) }));
  }
  const S = runner(reg([a, b], {
    draw() {
      const q = total();
      { const { c, w, h } = fit(a), x = w / 2, y = h / 2 + 6, k = (Math.min(w, h) / 2 - 40) / .38, d = [Math.cos(s.phi), -Math.sin(s.phi)];
        c.strokeStyle = C.line; c.lineWidth = 2; c.beginPath(); c.arc(x, y, .38 * k, 0, 7); c.stroke();
        for (const g of [1, -1]) { const p = [x + g * d[0] * s.r * k, y + g * d[1] * s.r * k]; if (s.held) { seg(c, [x, y], p, C.gold, 5); dot(c, p[0], p[1], 10, C.mute); } else { const e = [x + g * lost.d[0] * lost.r * k, y + g * lost.d[1] * lost.r * k], v = [g * lost.d[1], -g * lost.d[0]]; seg(c, [x, y], [x + g * d[0] * .12 * k, y + g * d[1] * .12 * k], C.gold, 5); arrow(c, e, [e[0] + v[0] * 34, e[1] + v[1] * 34], C.mute, 2); dot(c, e[0], e[1], 10, C.mute); } }
        c.save(); c.translate(x, y); c.rotate(-s.phi); c.fillStyle = C.gold; c.beginPath(); c.ellipse(0, 0, .1 * k, .055 * k, 0, 0, 7); c.fill(); c.restore(); dot(c, x, y, .038 * k, '#8a6a1e');
        turnArrow(c, x, y, .38 * k + 12, .3, Math.min(5.6, s.w / T2 * 2.1), C.cyan, 3); }
      { const { c, w, h } = fit(b), rows = [['i', q.I / s.I0, null, C.cyan], ['l', q.L / s.L0, q.Lp / s.L0, C.gold], ['e', q.E / s.E0, q.Ep / s.E0, C.red]], top = 62, bot = h - 58, Y = v => bot - (bot - top) * v / 2.35, bw = Math.min(54, w / 6);
        seg(c, [12, Y(1)], [w - 12, Y(1)], C.mute, 1, [4, 4]); seg(c, [12, 32], [30, 32], C.mute, 1, [4, 4]); label(c, t('ch3.cv.start'), 36, 32, C.mute);
        rows.forEach(([k, v, p, col], i) => { const x = w * (i + .5) / 3 + 8; if (p == null) { c.fillStyle = col; c.fillRect(x - bw / 2, Y(v), bw, bot - Y(v)); } else { c.fillStyle = col; c.fillRect(x - bw / 2, Y(p), bw, bot - Y(p)); c.fillStyle = '#5b647a'; c.fillRect(x - bw / 2, Y(v), bw, Y(p) - Y(v)); } label(c, '×' + fmt(v, 2), x, v > .8 && v < 1 ? Y(1) - 10 : Y(v) - 10, C.ink, 'center'); label(c, t('ch3.bar.' + k), Math.max(x, 8 + c.measureText(t('ch3.bar.' + k)).width / 2), bot + (i === 1 ? 38 : 18), C.mute, 'center'); });
        const s1 = t('ch3.cv.person'), s2 = t('ch3.cv.weights'); c.fillStyle = C.gold; c.fillRect(12, 9, 6, 10); c.fillStyle = C.red; c.fillRect(18, 9, 6, 10); label(c, s1, 30, 14, C.mute); const z = 30 + c.measureText(s1).width + 18; c.fillStyle = '#5b647a'; c.fillRect(z, 9, 12, 10); label(c, s2, z + 18, 14, C.mute); }
    }
  }), dt => { move(dt); sync(); });
  const show = () => { sync(); S.dirty = true; };
  click('c3Go', () => { started = true; if (!calm.matches) S.on = !S.on; show(); });
  click('c3Re', () => { fresh(); show(); });
  click('c3Drop', () => { const r = s.r, w = s.w; lost = { r, d: [Math.cos(s.phi), -Math.sin(s.phi)], L: 2 * A.m * r * r * w, E: A.m * r * r * w * w + A.m * s.v * s.v }; s.held = false; s.v = 0; show(); });
  onIn(['c3R'], () => { if (!started) fresh(); else if (s.held && !S.on) move(3); show(); });      // paused or reduced motion: go straight to the end state
  onIn(['c3S'], () => { if (!started) fresh(); show(); });
  langHooks.push(sync); fresh(); sync();
})();

/* ───────── ch4: a wheel of beads and a hanging weight ───────── */
(() => {
  const cv = $('#c4Cv'), P = M.WHEEL; let time = 0, W, B, I, F;
  const read = () => { const shape = radio('c4s'); B = M.beads(shape, num('c4K')); I = M.sumBeads(B, P.M, P.R); F = M.FACTOR[shape] * P.M * P.R ** 2; W = M.wheel({ I, m: num('c4M'), h: num('c4H') / 100 }); return shape; };
  function sync() {
    const shape = read(), q = W.at(time), p = (I / F - 1) * 100;
    put('#c4Ko', fmt(num('c4K'), 0)); put('#c4Mo', u('kg', fmt(num('c4M'), 1))); put('#c4Ho', u('cm', fmt(num('c4H'), 0))); goText('c4Go', S.on);
    put('#c4I', u('kgm2', fmt(I, 4))); put('#c4F', u('kgm2', fmt(F, 4))); put('#c4T', u('nm', fmt(W.torque, 3))); put('#c4A', u('rad2', fmt(W.alpha, 2))); put('#c4Ti', u('s', fmt(W.time, 2))); put('#c4W', u('rev', fmt(q.w / T2, 2)));
    putHTML('#c4Say', t('ch4.say.' + (shape === 'ring' ? 'ring' : p > 12 ? 'few' : 'many'), { p: fmt(p, 0), n: fmt(B.length, 0) }));
  }
  const S = runner(reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), q = W.at(time), foot = 74, R = Math.min(w * .36, (h - foot) / 2 - 12), x = w * .42, y = R + 14, hub = num('c4H') / 30 * R, m = num('c4M'), end = h - foot - 8, by = y + 16 + (end - y - 34) * q.fall / P.drop, sz = 9 + m * 9;
      const at = b => [x + R * b[0] * Math.cos(b[1] + q.turn), y + R * b[0] * Math.sin(b[1] + q.turn)];
      if (radio('c4s') === 'ring') { c.strokeStyle = C.grid; c.lineWidth = 10; c.beginPath(); c.arc(x, y, R, 0, 7); c.stroke(); for (let i = 0; i < 6; i++) seg(c, [x, y], at([1, i * T2 / 6]), C.grid, 2); } else if (radio('c4s') === 'rod') seg(c, at([1, 0]), at([1, Math.PI]), C.grid, 12); else { c.fillStyle = C.grid; c.beginPath(); c.arc(x, y, R, 0, 7); c.fill(); }
      const r = Math.max(2, Math.min(7, R * .42 / num('c4K'))); B.forEach((b, i) => { const z = at(b); dot(c, z[0], z[1], r, i === B.length - 1 ? C.red : C.cyan); });
      c.fillStyle = C.dimfill; c.strokeStyle = C.mute; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, hub, 0, 7); c.fill(); c.stroke(); dot(c, x, y, 3, C.ink);
      seg(c, [x + hub, y], [x + hub, by], C.ink, 2); c.fillStyle = C.gold; c.fillRect(x + hub - sz / 2, by, sz, 18);
      const sx = Math.min(w - 44, x + R + 26); seg(c, [sx, y + 25], [sx, end - 9], C.mute, 1.5); seg(c, [sx - 5, y + 25], [sx + 5, y + 25], C.mute, 1.5); seg(c, [sx - 5, end - 9], [sx + 5, end - 9], C.mute, 1.5); label(c, '1 m', sx + 9, (y + end + 16) / 2, C.mute); seg(c, [sx - 8, by + 9], [sx, by + 9], C.gold, 3);
      const bw = w - 24, full = m * M.G * P.drop, a1 = bw * q.wheel / full, a2 = bw * q.weight / full; label(c, t('ch4.cv.lost') + ' ' + u('j', fmt(q.lost, 2)), 12, h - 60, C.mute); c.fillStyle = C.grid; c.fillRect(12, h - 48, bw, 16); c.fillStyle = C.cyan; c.fillRect(12, h - 48, a1, 16); c.fillStyle = C.gold; c.fillRect(12 + a1, h - 48, a2, 16);
      label(c, t('ch4.cv.wheel'), 12, h - 16, C.cyan); label(c, t('ch4.cv.weight'), w - 12, h - 16, C.gold, 'right');
    }
  }), dt => { time = Math.min(W.time, time + dt); if (time >= W.time) S.on = false; sync(); });
  const show = () => { sync(); S.dirty = true; }, reset = () => { time = 0; S.on = false; show(); };
  click('c4Go', () => { if (time >= W.time) time = 0; if (calm.matches) time = W.time; else S.on = !S.on; show(); }); click('c4Re', reset); onIn(['c4K', 'c4M', 'c4H'], reset); onRadio('c4s', reset);
  langHooks.push(sync); sync();
})();

/* ───────── ch5: the race ───────── */
(() => {
  const cv = $('#c5Cv'), names = ['ball', 'disc', 'hollow', 'ring', 'own'], cols = [C.cyan, C.gold, C.violet, C.red, C.green]; let time = 0, R;
  const read = () => { const deg = num('c5A'); R = names.map(n => (n === 'own' ? { k: num('c5K'), r: num('c5R') / 100, ...M.roll({ k: num('c5K'), deg, M: num('c5M'), R: num('c5R') / 100 }) } : { k: M.ROLL[n], r: .1, ...M.roll({ k: M.ROLL[n], deg }) })); };
  const end = () => Math.max(...R.map(q => q.time));
  function sync() {
    read(); const k = num('c5K'), is = v => Math.abs(k - v) < 1e-6, fin = time >= end();
    put('#c5Ao', u('deg', fmt(num('c5A'), 0))); put('#c5Ko', fmt(k, 2)); put('#c5Mo', u('kg', fmt(num('c5M'), 1))); put('#c5Ro', u('cm', fmt(num('c5R'), 0))); goText('c5Go', S.on);
    R.forEach((q, i) => put('#c5T' + i, time ? u('s', fmt(Math.min(time, q.time), 2)) : t('na')));
    putHTML('#c5Say', t('ch5.say.' + (!fin ? (time ? 'run' : 'wait') : is(0) ? 'zero' : is(.4) ? 'tieball' : is(.5) ? 'tiedisc' : is(1) ? 'tiering' : k < .4 ? 'first' : 'mid'), { t: fmt(R[4].time, 2) }));
  }
  const S = runner(reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), x0 = 34, x1 = w - 30, top = 26, lane = (h - top - 4) / 5; seg(c, [x1, top], [x1, h - 4], C.mute, 1.5, [4, 4]); label(c, t('ch5.cv.finish'), x1 + 22, 13, C.mute, 'right'); label(c, t('ch5.cv.slow'), 8, 13, C.mute);
      R.forEach((q, i) => { const s = Math.min(2, q.a * time * time / 2), base = top + lane * (i + 1) - 4, r = 9 + (q.r - .08) / .12 * Math.min(12, lane / 2 - 16), x = x0 + (x1 - x0) * s / 2, y = base - r, a = s / q.r, col = cols[i]; seg(c, [8, base], [w - 8, base], C.line, 1);
        label(c, t('ch5.lane.' + names[i]), 8, top + lane * i + 9, col);
        c.strokeStyle = col; c.fillStyle = col; if (i === 3) { c.lineWidth = 4; c.beginPath(); c.arc(x, y, r - 2, 0, 7); c.stroke(); } else if (i === 2) { c.lineWidth = 3; c.beginPath(); c.arc(x, y, r - 1.5, 0, 7); c.stroke(); c.globalAlpha = .18; c.fill(); c.globalAlpha = 1; } else if (i === 4) { c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, r - 1, 0, 7); c.stroke(); c.lineWidth = 3; c.beginPath(); c.arc(x, y, Math.max(1.5, (r - 3) * Math.sqrt(q.k)), 0, 7); c.stroke(); } else { c.globalAlpha = i ? .65 : .9; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.globalAlpha = 1; }
        dot(c, x + r * .72 * Math.cos(a - 1.57), y + r * .72 * Math.sin(a - 1.57), 2.6, C.ink); });
    }
  }), dt => { time = Math.min(end(), time + dt / 2); if (time >= end()) S.on = false; sync(); });
  const show = () => { sync(); S.dirty = true; }, reset = () => { time = 0; S.on = false; show(); };
  click('c5Go', () => { if (time >= end()) time = 0; if (calm.matches) time = end(); else S.on = !S.on; show(); }); click('c5Re', reset); onIn(['c5A', 'c5K', 'c5M', 'c5R'], reset);
  langHooks.push(sync); sync();
})();

/* ───────── ch6: the top ───────── */
(() => {
  const a = $('#c6Cv'), b = $('#c6Map'), LEN = 1.9, END = 6; let s, k0, trace, spin;
  function fresh() { const rev = num('c6W') * (radio('c6d') === 'cw' ? -1 : 1); s = M.topStart({ rev, deg: num('c6A'), push: radio('c6r') === 'push' }); k0 = M.topKeep(s.y); trace = [s.y.slice(0, 3)]; spin = 0; S.on = false; }
  function move(dt) { for (let left = dt; left > 1e-9 && !s.fallen; left -= .002) { M.topRun(s, Math.min(.002, left)); trace.push(s.y.slice(0, 3)); } spin = s.t * s.rev * T2; if (s.t >= END || s.fallen) S.on = false; }
  function sync() {
    const push = radio('c6r') === 'push', k = M.topKeep(s.y), r = s.phi / s.t / M.DEG, lab = !s.t ? (push && !s.steady && s.rev ? 'nosteady' : 'wait') : s.fallen ? (s.rev ? 'fall' : 'none') : s.t < .15 ? 'run' : s.steady ? 'steady' : 'nod';
    put('#c6Wo', u('rev', fmt(num('c6W'), 0))); put('#c6Ao', u('deg', fmt(num('c6A'), 0))); goText('c6Go', S.on);
    put('#c6P', s.t >= .15 && s.rev ? u('degs', fmt(Math.abs(r), 0)) : t('na')); put('#c6F', s.rev ? u('degs', fmt(Math.abs(M.fast(s.rev)) / M.DEG, 0)) : t('na')); put('#c6T', u('deg', fmt(M.tilt(s.y), 1))); put('#c6Ra', fmt(s.min, 1) + '°–' + fmt(Math.min(90, s.max), 1) + '°'); put('#c6N', s.t ? u('pct', fmt(M.support(s) * 100, 0)) : t('na')); put('#c6D', s.t ? M.sci(Math.abs(k.E - k0.E) / M.TOP.tip, 0) : '0');
    putHTML('#c6Say', t('ch6.say.' + lab, { d: fmt(s.max - s.deg, 1), dir: t('ch6.dir.' + (s.phi > 0 ? 'a' : 'b')) }));
  }
  const S = runner(reg([a, b], {
    draw() {
      const n = s.y.slice(0, 3), R = M.TOP.R / M.TOP.l;
      { const { c, w, h } = fit(a), k = Math.min(w / 2 - 14, (h - 60) * .56) / LEN, x0 = w / 2, y0 = h * .66, e = .3, P = p => [x0 + p[0] * k, y0 - (p[2] * Math.cos(e) + p[1] * Math.sin(e)) * k], sc = (v, q) => v.map(z => z * q);
        label(c, t('ch6.cv.side'), 12, 14, C.mute); seg(c, [x0, y0], [x0, h - 16], C.mute, 5); seg(c, [x0 - 34, h - 14], [x0 + 34, h - 14], C.mute, 4);
        c.strokeStyle = 'rgba(233,185,73,.75)'; c.lineWidth = 1.5; c.beginPath(); trace.forEach((p, i) => { const q = P(sc(p, LEN)); i ? c.lineTo(...q) : c.moveTo(...q); }); c.stroke();
        let U = M.cross([0, 0, 1], n); const l = Math.hypot(...U) || 1; U = U.map(v => v / l); const V = M.cross(n, U), rim = q => P(n.map((v, i) => v + R * (U[i] * Math.cos(q) + V[i] * Math.sin(q))));
        seg(c, P([0, 0, 0]), P(n), C.ink, 4); c.beginPath(); for (let i = 0; i <= 48; i++) { const q = rim(i / 48 * T2); i ? c.lineTo(...q) : c.moveTo(...q); } c.fillStyle = 'rgba(99,199,230,.32)'; c.fill(); c.strokeStyle = C.cyan; c.lineWidth = 2; c.stroke(); seg(c, P(n), rim(spin), C.cyan, 2); dot(c, ...rim(spin), 4, C.ink); seg(c, P(n), P(sc(n, LEN)), C.ink, 4); dot(c, ...P(sc(n, LEN)), 5, C.gold);
        const g = P(n); arrow(c, g, [g[0], g[1] + 52], C.red, 3); const right = g[0] > w - 70; label(c, t('ch6.cv.weight'), g[0] + (right ? -8 : 8), g[1] + 48, C.red, right ? 'right' : 'left'); }
      { const { c, w, h } = fit(b), k = Math.min(w, h) / 2 - 26, x = w / 2, y = h / 2 + 8, P = p => [x + p[0] * k, y - p[1] * k]; label(c, t('ch6.cv.map'), 12, 14, C.mute);
        c.strokeStyle = C.line; c.lineWidth = 1.5; c.setLineDash([3, 5]); c.beginPath(); c.arc(x, y, Math.sin(s.deg * M.DEG) * k, 0, 7); c.stroke(); c.setLineDash([]);
        c.strokeStyle = C.gold; c.lineWidth = 2; c.beginPath(); trace.forEach((p, i) => { const q = P(p); i ? c.lineTo(...q) : c.moveTo(...q); }); c.stroke(); const f = P(trace[0]); c.strokeStyle = C.mute; c.beginPath(); c.arc(f[0], f[1], 6, 0, 7); c.stroke();
        seg(c, [x, y], P(n), C.ink, 2.5); dot(c, ...P(n), 5, C.gold); if (s.rev) { turnArrow(c, x, y, 15, 2.4, Math.sign(s.rev) * 4.4, C.cyan, 2.5); label(c, t('ch6.cv.spin'), x, y + 29, C.cyan, 'center'); } }
    }
  }), dt => { move(dt / 8); sync(); });
  const show = () => { sync(); S.dirty = true; }, reset = () => { fresh(); show(); };
  click('c6Go', () => { if (s.fallen || s.t >= END) fresh(); if (calm.matches) move(2); else S.on = !S.on; show(); }); click('c6Re', reset); onIn(['c6W', 'c6A'], reset); onRadio('c6r', reset); onRadio('c6d', reset);
  langHooks.push(sync); fresh(); sync();
})();

/* ───────── ch8: the cat ───────── */
(() => {
  const cv = $('#c8Cv'), Q = M.CAT.limit; let s = M.cat(), plan = [], ctl = ['c8F', 'c8B', 'c8T', 'c8A'];
  const legs = () => { s.fin = on('c8F'); s.bin = on('c8B'); }, tw = () => s.f - s.b;
  const setLegs = (f, b) => { $('#c8F').checked = f; $('#c8B').checked = b; legs(); };
  function sync() {
    const d = tw(), flat = Math.abs(d) < .5, at = ((s.f % 360) + 360) % 360, k = !flat ? (s.fin === s.bin ? 'same' : 'twisted') : Math.abs(at - 180) < 8 ? 'done' : at < 1 || at > 359 ? 'start' : 'gain';
    put('#c8To', u('deg', fmt(d, 0))); put('#c8Ao', fmt(num('c8A'), 1)); setv('c8T', Math.round(d)); ctl.forEach(i => { document.getElementById(i).disabled = S.on; }); $('#c8Go').disabled = S.on;
    put('#c8Fo', u('deg', fmt(s.f, 0))); put('#c8Bo', u('deg', fmt(s.b, 0))); put('#c8Tw', u('deg', fmt(d, 0))); put('#c8L', fmt(s.L, 3)); putHTML('#c8Say', t('ch8.say.' + k, { v: fmt(s.f, 0) }));
  }
  const S = runner(reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), r = Math.min(w * .1, h * .15), y = h / 2 + 6;
      [[w * .27, s.f, s.fin, C.gold, 'front'], [w * .73, s.b, s.bin, C.cyan, 'back']].forEach(([x, deg, tuck, col, k]) => { const a = (90 + deg) * M.DEG, l = r * (tuck ? 1.35 : 2.35); c.fillStyle = C.grid; c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke();
        for (const d of [-.3, .3]) { const p = [x + r * Math.cos(a + d), y - r * Math.sin(a + d)], q = [x + l * Math.cos(a + d * .8), y - l * Math.sin(a + d * .8)]; seg(c, p, q, col, 6); dot(c, q[0], q[1], 5, col); }
        label(c, fmt(deg, 0) + '°', x, y, C.ink, 'center'); label(c, t('ch8.cv.' + k), x, 14, col, 'center'); });
      label(c, t('ch8.cv.down'), w / 2, h - 14, C.mute, 'center');
    }
  }), dt => { let left = 130 * dt; while (left > 1e-9 && plan.length) { const [f, b, to] = plan[0]; setLegs(f, b); const d = to - tw(), q = Math.sign(d) * Math.min(Math.abs(d), left); M.twist(s, q, num('c8A')); left -= Math.abs(q); if (Math.abs(to - tw()) < 1e-6) plan.shift(); else break; } if (!plan.length) S.on = false; sync(); });
  const show = () => { sync(); S.dirty = true; };
  click('c8Go', () => { plan = [[true, false, Q], [false, true, -Q], [true, false, 0]]; if (calm.matches) { plan.forEach(([f, b, to]) => { setLegs(f, b); M.twist(s, to - tw(), num('c8A')); }); plan = []; } else S.on = true; show(); });
  click('c8Re', () => { S.on = false; plan = []; s = M.cat(); setLegs(true, false); show(); });
  onIn(['c8T'], () => { M.twist(s, num('c8T') - tw(), num('c8A')); show(); }); onIn(['c8A'], show); ['c8F', 'c8B'].forEach(i => document.getElementById(i).addEventListener('change', () => { legs(); show(); }));
  langHooks.push(sync); sync();
})();

/* ───────── ch11: the Vela pulsar ───────── */
(() => {
  const cv = $('#c11Cv'), real = M.velaSteps(), share = M.velaShare(), PER = M.NUDOT * M.YR * 1e6, last = real[real.length - 1], span = last[0] - real[0][0];
  const read = () => M.star({ share: num('c11Q') / 100, lag: num('c11L') });
  function sync() {
    const X = read(), q = num('c11Q') / 100, a = Math.abs(q - share) < .0015 ? 'near' : q < share ? 'low' : 'high', b = X.wait < 2.2 ? 'small' : X.wait > 3.7 ? 'large' : 'right';
    put('#c11Qo', u('pct', fmt(num('c11Q'), 1))); put('#c11Lo', u('mhz', fmt(num('c11L'), 1))); put('#c11S', u('uhz', fmt(X.size * 1e6, 1))); put('#c11W', u('yr', fmt(X.wait, 1))); put('#c11R', u('uhzyr', fmt(q * PER, 1))); put('#c11V', u('uhzyr', fmt(share * PER, 1)));
    putHTML('#c11Say', radio('c11v') === 'whole' ? t('ch11.say.whole', { d: fmt(M.NUDOT * M.YR * span, 3) }) : t('ch11.say.' + a) + (a === 'near' ? ' ' + t('ch11.say.' + b) : ''));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), X = read(), whole = radio('c11v') === 'whole', stair = st => { const o = [[st[0][0], 0]]; st.forEach(([x, y], i) => { o.push([x, i ? st[i - 1][1] * 1e6 : 0], [x, y * 1e6]); }); o.push([M.NOW, st[st.length - 1][1] * 1e6]); return o; };
      const A = stair(real), B = stair(X.steps), top = Math.max(A[A.length - 1][1], B[B.length - 1][1]), max = [600, 800, 1000, 1200].find(v => v >= top) || 1200, end = last[1] * 1e6, spin = o => o.map(([x, y]) => [x, M.NU + M.NUDOT * M.YR * (last[0] - x) + (y - end) * 1e-6]);
      const f = whole ? frame(w, h, [40, 14, 42, 52], 1968, 2028, 11.175, 11.215) : frame(w, h, [40, 14, 42, 46], 1968, 2028, 0, max);
      grid(c, f, w < 420 ? [1970, 1990, 2010] : [1970, 1980, 1990, 2000, 2010, 2020], whole ? [11.18, 11.19, 11.2, 11.21] : ticks(max, 4), x => String(x), y => fmt(y, whole ? 2 : 0)); axes(c, f, t('ch11.cv.x'), t(whole ? 'ch11.cv.y2' : 'ch11.cv.y'));
      curve(c, f, whole ? spin(B) : B, C.gold, 2.5); curve(c, f, whole ? spin(A) : A, C.cyan, whole ? 1.5 : 2.5);
      const it = [[C.cyan, t('ch11.cv.real')], [C.gold, t('ch11.cv.model')]]; c.font = FONT; let x = f.R; it.reverse().forEach(([col, s]) => { x -= c.measureText(s).width; label(c, s, x, 12, C.mute); seg(c, [x - 20, 12], [x - 5, 12], col, 2.5); x -= 32; });
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c11Q', 'c11L'], go); onRadio('c11v', go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
window.__spinTimes = () => sims.filter(s => s.time !== undefined || s.on !== undefined).map(s => [s.cvs[0].id, s.on, s.time || 0]);   // for the page test
})();
