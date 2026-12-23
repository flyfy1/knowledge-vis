/* How perspective works: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.PerspectiveModels;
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
const io = new IntersectionObserver(es => es.forEach(e => { for (const s of sims) if (s.cvs.includes(e.target)) { e.target.__vis = e.isIntersecting; s.vis = s.cvs.some(cv => cv.__vis); s.dirty = true; } }), { rootMargin: '60px' });
function reg(cvs, o) { o.cvs = [].concat(cvs); o.vis = false; o.dirty = true; sims.push(o); o.cvs.forEach(cv => io.observe(cv)); return o; }
window.addEventListener('resize', () => sims.forEach(s => { s.dirty = true; }));
function loop(now) {
  for (const s of sims) { if (s.vis && s.step) s.step(now); if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const setv = (id, v) => { document.getElementById(id).value = v; };
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));

const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const seg2 = (c, a, b, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; if (dash) c.setLineDash(dash); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); if (dash) c.setLineDash([]); };
const shape = (c, pts, fill, stroke, w) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = w || 1.5; c.lineJoin = 'round'; c.stroke(); } };
const disc = (c, p, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(p[0], p[1], r, 0, Math.PI * 2); c.fill(); };
const label = (c, s, x, y, col, al) => { c.font = FONT; c.fillStyle = col; c.textAlign = al || 'left'; c.fillText(s, x, y); };

/* ───────── ch1: the window ───────── */
(() => {
  const cv = $('#c1Cv'); if (!cv) return;
  const read = () => ({ s: num('c1S'), d: num('c1D'), h: num('c1H'), ex: num('c1X') });
  function sync() {
    const P = read(), W = M.win(P);
    put('#c1So', u('m', fmt(P.s))); put('#c1Do', u('m', fmt(P.d, 1))); put('#c1Ho', u('m', fmt(P.h, 1))); put('#c1Xo', u('m', fmt(P.ex, 1)));
    put('#c1Near', u('cm', fmt(W.near * 100, 1))); put('#c1Far', u('cm', fmt(W.far * 100, 1))); put('#c1Ratio', u('x', fmt(W.ratio, 1))); put('#c1Gap', u('cm', fmt(W.railGap(5) * 100, 1)));
    putHTML('#c1Say', t(P.h > M.WIN.post ? 'ch1.say.high' : 'ch1.say.line', { z1: fmt(P.s), z2: fmt(P.s + M.WIN.gap * (M.WIN.n - 1)), r: fmt(W.ratio, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), W = M.win(P), k = Math.min(w / 2.4, h / 1.5), hy = h * 0.46, at = q => [w / 2 + k * q[0], hy - k * q[1]];
    c.fillStyle = 'rgba(99,199,230,.05)'; c.fillRect(0, 0, w, hy);
    const near = 0.6, far = 4000, V = at([0, 0]);
    for (const X of [-W.p.gauge / 2, W.p.gauge / 2]) seg2(c, at(W.see(X, 0, near)), at(W.see(X, 0, far)), C.violet, 2);
    for (let Z = Math.ceil(P.s / 0.8) * 0.8 - P.s + 0.8; Z < 90; Z += 0.8) { const a = at(W.see(-1.1, 0, Z)), b = at(W.see(1.1, 0, Z)); if (a[1] < h + 5) seg2(c, a, b, C.dimfill, Math.max(0.5, 3 / Z)); }
    for (let i = W.posts.length - 1; i >= 0; i--) { const p = W.posts[i], col = i === 0 ? C.gold : i === W.posts.length - 1 ? C.cyan : C.mute; for (const q of [p.L, p.R]) seg2(c, at(q[0]), at(q[1]), col, Math.max(1.5, 0.16 * P.d * k / p.Z)); }
    seg2(c, [0, hy], [w, hy], C.gold, 1.3, [6, 5]); disc(c, V, 4, C.red);
    label(c, t('ch1.cv.hor'), 10, hy - 12, C.gold);
  } });
  onIn(['c1S', 'c1D', 'c1H', 'c1X'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch3: the box ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return;
  const read = () => ({ yaw: num('c3Y'), pitch: num('c3P') });
  function sync() {
    const P = read(), B = M.box(P), [a, b, v] = B.vps;
    put('#c3Yo', u('deg', fmt(P.yaw))); put('#c3Po', u('deg', fmt(P.pitch)));
    put('#c3N', fmt(B.count)); put('#c3Gap', a && b ? fmt(a[0] - b[0], 2) : t('inf')); put('#c3V', v ? fmt(v[1], 2) : t('none')); put('#c3F', B.back == null ? t('none') : fmt(B.back, 2));
    putHTML('#c3Say', t('ch3.say.' + (B.count === 1 ? 'one' : B.count === 3 ? 'three' : P.pitch === 0 ? 'two' : 'tilt')));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), B = M.box(read()), col = [C.cyan, C.violet, C.red];
    let rx = 0.55, y0 = -0.45, y1 = 0.45;
    B.vps.forEach(v => { if (v && Math.abs(v[0]) < 3.2 && Math.abs(v[1]) < 2.4) { rx = Math.max(rx, Math.abs(v[0])); y0 = Math.min(y0, v[1]); y1 = Math.max(y1, v[1]); } });
    const k = Math.min((w / 2 - 18) / rx, (h - 44) / (y1 - y0)), my = (y0 + y1) / 2, at = q => [w / 2 + k * q[0], h / 2 - k * (q[1] - my)];
    const hy = at([0, B.horizon])[1];
    if (hy > 2 && hy < h - 2) { seg2(c, [0, hy], [w, hy], C.gold, 1.3, [6, 5]); label(c, t('ch3.cv.hor'), 10, hy > 26 ? hy - 12 : hy + 14, C.gold); }
    B.edges.forEach((e, j) => { if (!B.seen.has(j) || !B.vps[e[2]]) return; const [p, q] = [B.corners[e[0]], B.corners[e[1]]], s = p.c[2] < q.c[2] ? p : q; seg2(c, at(s.q), at(B.vps[e[2]]), col[e[2]], 1, [3, 5]); });
    B.edges.forEach((e, j) => { if (B.seen.has(j)) seg2(c, at(B.corners[e[0]].q), at(B.corners[e[1]].q), C.ink, 2.4); });
    B.vps.forEach((v, i) => { if (v) disc(c, at(v), 6, col[i]); });
  } });
  const go = (y, p) => () => { setv('c3Y', y); setv('c3P', p); sync(); S.dirty = true; };
  $('#c3One').addEventListener('click', go(0, 0)); $('#c3Two').addEventListener('click', go(35, 0)); $('#c3Three').addEventListener('click', go(35, 30));
  onIn(['c3Y', 'c3P'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch4: the floor ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return;
  const ratio = () => { const r = num('c4R'); return Math.abs(r - 0.67) < 1e-9 ? 2 / 3 : r; }; // the slider's 0.67 stands for two-thirds
  const read = () => ({ D: num('c4D'), r: ratio() });
  function sync() {
    const P = read(), F = M.floor(P), fix = radio('c4rule') === 'fix', ys = fix ? F.R : F.T, over = fix && F.R[8] >= F.p.H;
    put('#c4Do', u('tile', fmt(P.D, 1))); put('#c4Ro', fmt(P.r, 2)); document.getElementById('c4R').disabled = !fix;
    put('#c4Last', over ? t('inf') : u('tile', fmt(F.depthOf(ys[8]), 1))); put('#c4Lim', u('pct', fmt(fix ? F.limitPct : 100)));
    put('#c4Bend', u('pct', fmt(fix ? F.bendR : F.bendT, 1))); put('#c4Step', u('x', fmt(fix ? P.r : F.stepT[1], 2)));
    putHTML('#c4Say', t('ch4.say.' + (!fix ? 'true' : over ? 'over' : 'fix'), { b: fmt(F.bendR, 1), z: over ? '' : u('tile', fmt(F.depthOf(F.R[8]), 1)) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), F = M.floor(read()), fix = radio('c4rule') === 'fix', ys = fix ? F.R : F.T, H = F.p.H;
    const top = Math.max(H, ys[8]), kx = Math.min((w - 24) / 8, 90), ky = (h - 52) / top, at = (x, y) => [w / 2 + kx * x, h - 14 - ky * y], X = (i, y) => (i - 4) * (1 - y / H);
    const hy = at(0, H)[1], rows = ys.filter(y => y <= H + 1e-9), n = rows.length - 1;
    for (let r = 0; r < n; r++) for (let i = 0; i < 8; i++) shape(c, [at(X(i, ys[r]), ys[r]), at(X(i + 1, ys[r]), ys[r]), at(X(i + 1, ys[r + 1]), ys[r + 1]), at(X(i, ys[r + 1]), ys[r + 1])], (r + i) % 2 ? '#1a1f2b' : 'rgba(99,199,230,.22)');
    for (let i = 0; i <= 8; i++) seg2(c, at(X(i, 0), 0), at(X(i, ys[n]), ys[n]), C.line, 1);
    seg2(c, [0, hy], [w, hy], C.gold, 1.3, [6, 5]); label(c, t('ch4.cv.hor'), 10, hy - 12, C.gold); disc(c, [w / 2, hy], 4, C.gold);
    const d = F.diag(rows); seg2(c, at(...d[0]), at(...d[n]), C.mute, 1, [3, 4]);
    c.strokeStyle = C.red; c.lineWidth = 2.6; c.beginPath(); d.forEach((p, i) => { const q = at(...p); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); c.stroke();
    d.forEach(p => disc(c, at(...p), 3.2, C.red));
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c4D', 'c4R'], go); onRadio('c4rule', go); langHooks.push(sync); sync();
})();

/* ───────── ch5: the scroll ───────── */
(() => {
  const cv1 = $('#c5Cv1'), cv2 = $('#c5Cv2'); if (!cv1) return;
  const VIEW = 60; // cm of scroll open at once
  const model = () => M.scroll({ mode: radio('c5mode'), v: num('c5V') });
  const centre = () => M.SCROLL.len / 2 - num('c5Pos'); // unrolled from the right-hand end
  function sync() {
    const R = model(), x = centre(), X = R.nearest(x), par = R.p.mode === 'par', r = R.side(X);
    put('#c5Poso', u('cm', num('c5Pos'))); put('#c5Vo', u('cm', num('c5V')));
    put('#c5Side', fmt(r, 2)); put('#c5Back', u('x', fmt(R.backRatio, 2))); put('#c5Ang', u('deg', fmt(R.angle(x)))); put('#c5Dist', u('cm', fmt(R.dist(x))));
    putHTML('#c5Say', t('ch5.say.' + (par ? 'par' : r < 1 ? 'mid' : 'end'), { r: fmt(r, 1) }));
  }
  function drawHouses(c, R, at, x0, x1) {
    const p = R.p;
    for (const dz of [p.back, 0]) {
      const col = dz ? C.violet : C.cyan, xs = (dz && p.mode === 'one' ? R.xs.concat(R.xs.map(X => X + Math.sign(X) * 130)) : R.xs.slice()).sort((a, b) => Math.abs(b) - Math.abs(a));
      for (const X of xs) {
        const q = (sx, Y, d) => at(R.at(X + sx * p.w / 2, Y, dz + d)), l = R.at(X - p.w, 0, dz)[0], r = R.at(X + p.w, 0, dz + p.dep)[0];
        if (Math.max(l, r) < x0 - 60 || Math.min(l, r) > x1 + 60) continue;
        const sd = p.mode === 'par' ? 1 : X > 0 ? -1 : 1; // the side wall we can see
        shape(c, [q(sd, 0, 0), q(sd, 0, p.dep), q(sd, p.ht, p.dep), q(sd, p.ht, 0)], '#232a39', col, 1.3);
        const roof = [q(-1, p.ht, 0), q(1, p.ht, 0), q(1, p.ht, p.dep), q(-1, p.ht, p.dep)]; if (p.mode === 'par' || p.eyeH > p.ht) shape(c, roof, '#2b3242', col, 1.3);
        shape(c, [q(-1, 0, 0), q(1, 0, 0), q(1, p.ht, 0), q(-1, p.ht, 0)], '#141821', col, 1.8);
        shape(c, [q(-0.25, 0, 0), q(0.25, 0, 0), q(0.25, 1.8, 0), q(-0.25, 1.8, 0)], col);
      }
    }
  }
  const S = reg([cv1, cv2], { draw() {
    const R = model(), x = centre(), L = R.p.len, tall = R.p.tall;
    { const { c, w, h } = fit(cv1), k = (w - 12) / L, at = q => [w / 2 + k * q[0], 26 + k * (tall / 2 - q[1])];
      c.save(); c.beginPath(); c.rect(6, 26, w - 12, k * tall); c.clip(); c.fillStyle = '#161b26'; c.fillRect(6, 26, w - 12, k * tall); drawHouses(c, R, at, -L, L); c.restore();
      c.strokeStyle = C.gold; c.lineWidth = 2; c.strokeRect(w / 2 + k * (x - VIEW / 2), 24, k * VIEW, k * tall + 4);
      if (R.p.mode === 'one') disc(c, [w / 2, Math.min(h - 6, 36 + k * tall)], 4, C.red);
      label(c, t('ch5.cv.now'), M.clamp(w / 2 + k * x, 34, w - 34), 11, C.gold, 'center'); }
    { const { c, w, h } = fit(cv2), k = Math.min(w / VIEW, (h - 8) / tall), at = q => [w / 2 + k * (q[0] - x), h / 2 - k * q[1]], half = w / 2 / k;
      const y0 = h / 2 - k * tall / 2; c.fillStyle = '#161b26'; c.fillRect(0, y0, w, k * tall); c.save(); c.beginPath(); c.rect(0, y0, w, k * tall); c.clip();
      drawHouses(c, R, at, x - half, x + half); c.restore(); }
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c5Pos', 'c5V'], go); onRadio('c5mode', go); langHooks.push(sync); sync();
})();

/* ───────── ch6 and ch7: the camera ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return;
  const locked = () => $('#c6Lock').checked, read = () => ({ D: num('c6D'), f: num('c6F') });
  let play = 0;
  function sync() {
    const P = read(), R = M.shot(P);
    put('#c6Do', u('m', fmt(P.D, 1))); put('#c6Fo', u('mm', fmt(P.f)));
    put('#c6Person', u('mm', fmt(R.person, 1))); put('#c6House', u('mm', fmt(R.house, 1))); put('#c6Ratio', u('x', fmt(R.ratio, 2))); put('#c6Fov', u('deg', fmt(R.fov)));
    putHTML('#c6Say', t(locked() ? 'ch6.say.lock' : 'ch6.say.free', { r: fmt(R.ratio, 2), p: fmt(R.person) }));
    put('#c6Play', t(play ? 'ch6.btn.stop' : 'ch6.btn.play'));
  }
  const S = reg(cv, {
    step(now) {
      if (!play) return;
      const q = Math.min(1, (now - play) / 5000), D = Math.round((20 - 18 * q) * 10) / 10;
      setv('c6D', D); setv('c6F', D * M.SHOT.lock); if (q >= 1) play = 0; sync(); S.dirty = true;
    },
    draw() {
      const { c, w, h } = fit(cv), R = M.shot(read()), p = R.p, fw = Math.min(w - 4, (h - 4) * 1.5), k = fw / p.sw, cx = w / 2, cy = h / 2, fh = k * p.sh;
      const at = (X, Y, Z) => { const q = M.project([X, Y - p.camH, Z], p.f); return [cx + k * q[0], cy - k * q[1]]; };
      c.save(); c.beginPath(); c.rect(cx - fw / 2, cy - fh / 2, fw, fh); c.clip();
      c.fillStyle = '#141b2a'; c.fillRect(cx - fw / 2, cy - fh / 2, fw, fh); c.fillStyle = '#161d1c'; c.fillRect(cx - fw / 2, cy, fw, fh / 2);
      for (let Z = p.D - 1; Z < 160; Z += Z < p.D + 40 ? 2 : 10) { const y = at(0, 0, Z)[1]; if (Z > 0.3 && y < h) seg2(c, [cx - fw / 2, y], [cx + fw / 2, y], C.line, 1); }
      const z = p.D + p.B, hx = 1.6, W = p.Wb / 2;
      shape(c, [at(hx - W, 0, z), at(hx + W, 0, z), at(hx + W, 2.6, z), at(hx, p.Hb, z), at(hx - W, 2.6, z)], '#2a2540', C.violet, 2);
      shape(c, [at(hx - 0.5, 0, z), at(hx + 0.5, 0, z), at(hx + 0.5, 1.9, z), at(hx - 0.5, 1.9, z)], C.violet);
      const g = (X, Y) => at(X - 0.35, Y, p.D), u1 = k * p.f / p.D; // pixels per metre at the person
      disc(c, g(0, 1.7 - 0.12), 0.12 * u1, C.gold); shape(c, [g(-0.2, 1.42), g(0.2, 1.42), g(0.15, 0.8), g(-0.15, 0.8)], C.gold);
      shape(c, [g(-0.15, 0.82), g(-0.01, 0.82), g(-0.05, 0), g(-0.17, 0)], C.gold); shape(c, [g(0.01, 0.82), g(0.15, 0.82), g(0.17, 0), g(0.05, 0)], C.gold);
      c.restore(); c.strokeStyle = C.cyan; c.lineWidth = 1.6; c.strokeRect(cx - fw / 2, cy - fh / 2, fw, fh);
    }
  });
  const dirty = () => { sync(); S.dirty = true; };
  $('#c6D').addEventListener('input', () => { play = 0; if (locked()) setv('c6F', num('c6D') * M.SHOT.lock); dirty(); });
  $('#c6F').addEventListener('input', () => { play = 0; if (locked()) setv('c6D', num('c6F') / M.SHOT.lock); dirty(); });
  $('#c6Lock').addEventListener('change', () => { play = 0; if (locked()) setv('c6F', num('c6D') * M.SHOT.lock); dirty(); });
  $('#c6Play').addEventListener('click', () => {
    $('#c6Lock').checked = true;
    if (play) play = 0;
    else if (still) { const D = num('c6D') > 2 ? 2 : 20; setv('c6D', D); setv('c6F', D * M.SHOT.lock); } // reduced motion: jump between the two ends
    else { play = performance.now(); setv('c6D', 20); setv('c6F', 200); }
    dirty();
  });
  langHooks.push(sync); sync();
})();

/* ───────── ch9: chalk on the ground ───────── */
(() => {
  const cv1 = $('#c9Cv1'), cv2 = $('#c9Cv2'); if (!cv1) return;
  const read = () => ({ ex: num('c9X'), ez: num('c9Z'), h: num('c9H') });
  function sync() {
    const P = read(), A = M.ana(P);
    put('#c9Xo', u('m', fmt(P.ex, 1))); put('#c9Zo', u('m', fmt(P.ez, 1))); put('#c9Ho', u('m', fmt(P.h, 1)));
    put('#c9Len', u('m', fmt(A.len, 1))); put('#c9Tw', fmt(A.tallWide, 2)); put('#c9Lean', u('deg', fmt(Math.abs(A.lean)))); put('#c9Off', u('m', fmt(A.off, 1)));
    putHTML('#c9Say', t(A.off < 0.05 ? 'ch9.say.on' : 'ch9.say.off', { l: fmt(A.len, 1), o: fmt(A.off, 1), q: fmt(A.tallWide, 2), a: fmt(Math.abs(A.lean)) }));
  }
  // the figure: a square frame with a 4 × 4 check and a ring, all given on the upright sheet
  function figure(c, map) {
    const g = (i, j) => map(i / 4 - 0.5, j / 4);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) shape(c, [g(i, j), g(i + 1, j), g(i + 1, j + 1), g(i, j + 1)], (i + j) % 2 ? 'rgba(99,199,230,.30)' : 'rgba(99,199,230,.07)');
    shape(c, [g(0, 0), g(4, 0), g(4, 4), g(0, 4)], null, C.cyan, 2.4);
    c.strokeStyle = C.gold; c.lineWidth = 3; c.beginPath(); for (let i = 0; i <= 72; i++) { const a = i * Math.PI / 36, q = map(0.36 * Math.cos(a), 0.5 + 0.36 * Math.sin(a)); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); } c.stroke();
  }
  const S = reg([cv1, cv2], { draw() {
    const P = read(), A = M.ana(P);
    { const { c, w, h } = fit(cv1), k = Math.min((h - 60) / 9.9, (w - 20) / 5), at = (X, Z) => [w / 2 + k * X, h - 24 - k * (Z + 3)];
      figure(c, (x, y) => at(...A.ground(x, y)));
      const o = at(0, 0), e = at(P.ex, P.ez); c.strokeStyle = C.green; c.lineWidth = 2; c.beginPath(); c.arc(o[0], o[1], 9, 0, Math.PI * 2); c.stroke(); disc(c, e, 5, C.red);
      label(c, t('ch9.cv.top'), 10, 14, C.mute); label(c, t('ch9.cv.spot'), 10, h - 12, C.green); seg2(c, [10 + c.measureText(t('ch9.cv.spot')).width + 6, h - 14], [o[0] - 8, o[1] + 6], C.dimfill, 1, [3, 3]); }
    { const { c, w, h } = fit(cv2), q = A.corners, xs = q.map(p => p[0]), ys = q.map(p => p[1]), mx = (Math.min(...xs) + Math.max(...xs)) / 2, my = (Math.min(...ys) + Math.max(...ys)) / 2;
      const k = Math.min((w - 40) / Math.max(0.5, Math.max(...xs) - Math.min(...xs)), (h - 66) / Math.max(0.5, Math.max(...ys) - Math.min(...ys)));
      figure(c, (x, y) => { const p = A.look(x, y); return [w / 2 + k * (p[0] - mx), h / 2 + 10 - k * (p[1] - my)]; });
      label(c, t('ch9.cv.see'), 10, 14, C.mute); }
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c9X', 'c9Z', 'c9H'], go); $('#c9Back').addEventListener('click', () => { setv('c9X', 0); setv('c9Z', 0); setv('c9H', 1.6); go(); });
  langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
