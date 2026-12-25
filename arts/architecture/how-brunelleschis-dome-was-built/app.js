/* How Brunelleschi's dome was built: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.DomeModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254' };
const F = { gold: '#6d5a2b', cyan: '#2c5666', green: '#335a48', violet: '#4d4570', red: '#6b3d3a', dim: '#262d3b' };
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
function loop() {
  for (const s of sims) if (s.vis && s.dirty) { s.dirty = false; s.draw(); s.cvs.forEach(cv => { if (cv.__vis) cv.dataset.drawn = String(1 + Number(cv.dataset.drawn || 0)); }); }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));
const poly = (c, P, fill, stroke, w) => { c.beginPath(); P.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = w || 1; c.lineJoin = 'round'; c.stroke(); } };
const seg2 = (c, a, b, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.setLineDash([]); };
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };

const deg = (x, d = 0) => u('deg', fmt(x, d));

/* ───────── ch3: close the ring ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return; const N = 24, MU = 0.6; let n = N;
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), q = M.ring(N, n, num('c3A'), MU), R = Math.min(h, w) / 2 - 14, r = R * 0.7, x = w / 2, y = h / 2, g = 0.02;
    for (let i = 0; i < N; i++) {
      const a = 2 * Math.PI * i / N - Math.PI / 2 + g, b = a + 2 * Math.PI / N - 2 * g; c.beginPath(); c.arc(x, y, R, a, b); c.arc(x, y, r, b, a, true); c.closePath();
      if (i < n) { c.fillStyle = q.state === 'rough' ? C.cyan : q.state === 'closed' ? C.gold : C.red; c.fill(); } else { c.strokeStyle = C.dimfill; c.lineWidth = 1; c.stroke(); }
      if (i < n && q.state === 'open' && i % 2 === 0) { const m = (a + b) / 2, A = [x + r * 0.95 * Math.cos(m), y + r * 0.95 * Math.sin(m)], B = [x + r * 0.76 * Math.cos(m), y + r * 0.76 * Math.sin(m)]; seg2(c, A, B, C.red, 2); poly(c, [B, [B[0] + 6 * Math.cos(m + 0.5), B[1] + 6 * Math.sin(m + 0.5)], [B[0] + 6 * Math.cos(m - 0.5), B[1] + 6 * Math.sin(m - 0.5)]], C.red); }
    }
  } });
  function sync() {
    const a = num('c3A'), q = M.ring(N, n, a, MU); put('#c3Ao', deg(a)); put('#c3N', t('ch3.count', { v: n + ' / ' + N })); put('#c3L', q.loose ? t('ch3.count', { v: q.loose }) : t('ch3.nil'));
    put('#c3S', q.state === 'closed' ? t('ch3.wt', { v: fmt(q.squeeze, 1) }) : t('ch3.nil')); $('#c3Add').disabled = n >= N; $('#c3Out').disabled = !n;
    putHTML('#c3Say', t('ch3.say.' + q.state, { a: deg(a), g: deg(M.grip(MU)), n })); S.dirty = true;
  }
  const go = (id, f) => $(id).addEventListener('click', () => { n = f(); sync(); }); go('#c3Add', () => n + 1); go('#c3Out', () => n - 1); go('#c3Half', () => N / 2); go('#c3Full', () => N);
  $('#c3A').addEventListener('input', sync); langHooks.push(sync); sync();
})();

/* ───────── ch4: one brick ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return;
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), z = num('c4Z'), mu = num('c4M'), a = M.lean(z), b = M.brick(a, mu), zs = M.heightOf(M.grip(mu)), col = b.state === 'slide' ? C.red : b.state === 'edge' ? C.gold : C.green;
    /* left: inner curve, the axis at the right edge of its box */
    const lw = w * 0.42, k = Math.min((lw - 30) / 22.62, (h - 50) / 32), X0 = 22, Y = v => h - 22 - k * v, X = v => X0 + k * (22.62 - M.reach(v)), line = (p, q, cc, lw2) => { c.strokeStyle = cc; c.lineWidth = lw2; c.beginPath(); for (let i = 0; i <= 40; i++) { const v = p + (q - p) * i / 40; if (i) c.lineTo(X(v), Y(v)); else c.moveTo(X(v), Y(v)); } c.stroke(); };
    const top = Math.min(32, zs); line(0, top, C.cyan, 4); if (zs < 32) line(zs, 32, F.red, 4); seg2(c, [X0 - 8, Y(0)], [X0 + k * 22.62, Y(0)], C.dimfill, 1); seg2(c, [X0 + k * 22.62, Y(0)], [X0 + k * 22.62, Y(32)], C.dimfill, 1, [3, 5]); dot(c, X(z), Y(z), 7, col);
    /* right: the bed enlarged; inwards is to the right and downhill */
    const cx = w * 0.71, cy = h * 0.52, L = Math.min(w * 0.25, h * 0.4), e = a * Math.PI / 180, D = [Math.cos(e), Math.sin(e)], U = [Math.sin(e), -Math.cos(e)], P = (s, v) => [cx + s * D[0] + v * U[0], cy + s * D[1] + v * U[1]];
    poly(c, [P(-L, 0), P(L, 0), P(L, -16), P(-L, -16)], F.dim, C.mute, 1.2); const bw = L * 0.42, bh = L * 0.36; poly(c, [P(-bw, 1), P(bw, 1), P(bw, bh), P(-bw, bh)], b.state === 'slide' ? F.red : b.state === 'edge' ? F.gold : F.green, col, 2);
    if (b.state === 'slide') { const p = P(bw + 8, bh / 2), q = P(bw + 38, bh / 2), f = (s, v) => P(bw + s, bh / 2 + v); seg2(c, p, q, C.red, 2.5); poly(c, [f(44, 0), f(34, 6), f(34, -6)], C.red); }
    c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(t('ch4.cv.in') + ' →', cx, h - 14); c.textAlign = 'start'; if (zs < 32) { c.fillStyle = C.red; c.fillText(t('ch4.cv.line'), X0 - 8, Math.max(14, Y(32) - 16)); }
  } });
  function sync() {
    const z = num('c4Z'), mu = num('c4M'), a = M.lean(z), g = M.grip(mu), zs = M.heightOf(g), b = M.brick(a, mu); put('#c4Zo', u('m', fmt(z, 1))); put('#c4Mo', fmt(mu, 2)); put('#c4A', deg(a, 1)); put('#c4G', deg(g, 1)); put('#c4H', zs < 32 ? u('m', fmt(zs, 1)) : t('ch4.over'));
    putHTML('#c4Say', t('ch4.say.' + b.state, { a: deg(a, 1), g: deg(g, 1) })); S.dirty = true;
  }
  ['c4Z', 'c4M'].forEach(i => $('#' + i).addEventListener('input', sync)); langHooks.push(sync); sync();
})();

/* ───────── ch5: uprights ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return; const U = () => Number(radio('c5u'));
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), k = U(), n = num('c5N'), q = M.course(k, n), rows = w > 560 ? 3 : 6, per = M.COURSE / rows, ups = k / rows, tw = 0.45, bw = (w - 28) / (per + (Math.floor(ups) + 1) * tw), rh = (h - 16) / rows, bh = Math.min(rh * 0.42, bw * 1.5), held = n - q.loose;
    for (let r = 0; r < rows; r++) { let x = 14; const y = 8 + rh * r + (rh + bh) / 2 + 4; for (let i = 0; i < per; i++) {
      const id = r * per + i; if (k && id % q.piece === 0) { poly(c, [[x + 0.5, y - bh * 1.7], [x + bw * tw - 0.5, y - bh * 1.7], [x + bw * tw - 0.5, y], [x + 0.5, y]], C.gold); x += bw * tw; }
      poly(c, [[x + 0.7, y - bh], [x + bw - 0.7, y - bh], [x + bw - 0.7, y], [x + 0.7, y]], id < held ? '#4b91ad' : id < n ? C.red : null, id < n ? null : C.dimfill, 1); x += bw; } seg2(c, [14, y + 3], [w - 14, y + 3], C.line, 2); }
  } });
  function sync() {
    const k = U(), n = num('c5N'), q = M.course(k, n), v = x => t('ch5.count', { v: x }); put('#c5No', v(n)); put('#c5P', v(q.piece)); put('#c5L', v(q.loose)); put('#c5M', v(q.most)); put('#c5T', k ? u('w', fmt(q.thrust, 1)) : t('ch5.nil'));
    putHTML('#c5Say', t('ch5.say.' + q.state, { n: q.loose, k: q.piece - q.loose })); S.dirty = true;
  }
  $('#c5N').addEventListener('input', sync); onRadio('c5u', sync); langHooks.push(sync); sync();
})();

/* ───────── ch7: half-sphere ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return; const cut = () => $('#c7C').checked;
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), a1 = num('c7A'), R = Math.min((w - 36) / 2, (h - 40) / 1.3), el = 20 * Math.PI / 180, x0 = w / 2, y0 = 16 + R * Math.cos(el) + 2, rad = Math.PI / 180;
    const P = (a, b) => { const s = Math.sin(a * rad), X = R * s * Math.sin(b * rad), Yd = R * s * Math.cos(b * rad), Z = R * Math.cos(a * rad); return [x0 + X, y0 - Z * Math.cos(el) + Yd * Math.sin(el)]; };
    const st = 5, bands = []; for (let a = 0; a < a1; a += st) bands.push([a, Math.min(a1, a + st)]);
    const mixc = v => { const s = Math.min(1, Math.abs(v)), A = v > 0 ? [240, 122, 109] : [75, 145, 173], B = [34, 42, 58]; return 'rgb(' + A.map((q, i) => Math.round(B[i] + (q - B[i]) * (0.3 + 0.7 * s))).join() + ')'; };
    /* front half and the part of the back that shows over the top */
    for (const back of [true, false]) for (const [p, q] of bands) for (let b = back ? 90 : -90; b < (back ? 270 : 90); b += 15) { const v = M.hoop((p + q) / 2), f = [P(p, b), P(q, b), P(q, b + 15), P(p, b + 15)]; poly(c, f, mixc(v), mixc(v), 0.6); }
    for (let a = 10; a < a1; a += 10) { c.strokeStyle = 'rgba(15,18,25,.55)'; c.lineWidth = 1; c.beginPath(); for (let b = -90; b <= 90; b += 6) { const p = P(a, b); if (b > -90) c.lineTo(...p); else c.moveTo(...p); } c.stroke(); }
    if (cut() && a1 > M.TURN) for (const b of [-67.5, -22.5, 22.5, 67.5]) { const L = [], Q = [], n = 16, W = 4.5; for (let i = 0; i <= n; i++) { const a = M.TURN + (a1 - M.TURN) * i / n, d = W * i / n / Math.max(0.3, Math.sin(a * rad)); L.push(P(a, b - d)); Q.unshift(P(a, b + d)); } poly(c, L.concat(Q), '#0f1219', C.ink, 1); }
    if (a1 > M.TURN) { c.strokeStyle = C.ink; c.lineWidth = 1.6; c.setLineDash([5, 4]); c.beginPath(); for (let b = -90; b <= 90; b += 6) { const p = P(M.TURN, b); if (b > -90) c.lineTo(...p); else c.moveTo(...p); } c.stroke(); c.setLineDash([]); }
  } });
  function sync() {
    const a = num('c7A'), H = M.hoop(a), k = cut(), pulled = a > M.TURN; put('#c7Ao', deg(a)); put('#c7H', pulled && k ? t('ch7.nil') : t('ch7.' + (H > 0 ? 'pull' : 'press'), { v: fmt(Math.abs(H), 2) })); put('#c7D', fmt(M.down(a), 2)); put('#c7Z', pulled ? t('ch7.part', { v: fmt(a - M.TURN, 1) }) : t('ch7.nil'));
    putHTML('#c7Say', t('ch7.say.' + (!pulled ? 'press' : k ? 'cut' : 'pull'), { a: deg(a) })); S.dirty = true;
  }
  $('#c7A').addEventListener('input', sync); $('#c7C').addEventListener('change', sync); langHooks.push(sync); sync();
})();

/* ───────── ch8: the hoist ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return; const D = () => radio('c8d'), O = M.HOIST;
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), d = D(), kg = num('c8K'), q = M.hoist(d, kg, num('c8L') / 100), col = q.can ? C.gold : C.red, max = M.hoist('thick', 2000, 0.6).need, x = 14, bw = w * 0.56 - 14, X = v => x + bw * Math.sqrt(v / max);
    c.fillStyle = C.mute; c.textAlign = 'start'; c.fillText(t('ch8.cv.need'), x, 18); poly(c, [[x, 30], [X(q.need), 30], [X(q.need), 50], [x, 50]], col); c.fillStyle = C.cyan; seg2(c, [X(O.pull), 26], [X(O.pull), 94], C.cyan, 2, [4, 3]); c.fillText(t('ch8.cv.max'), X(O.pull) + 6, 88);
    /* drum end-on, with the rope and the load */
    const dx = w * 0.74, dy = 46, r = 48 * O.drums[d], s = 14 + 20 * Math.sqrt(kg / 2000), ly = h - 128; dot(c, dx, dy, r + 3, C.mute); dot(c, dx, dy, r, F.gold); dot(c, dx, dy, 3, C.ink); seg2(c, [dx + r + 1, dy], [dx + r + 1, ly - s], C.ink, 2); poly(c, [[dx + r - s, ly - s], [dx + r + s, ly - s], [dx + r + s, ly + s * 0.5], [dx + r - s, ly + s * 0.5]], q.can ? F.green : F.red, q.can ? C.green : C.red, 2);
    const y = h - 86, Wm = w - 28; if (q.can) [['in', q.put, C.cyan], ['out', q.out, C.green]].forEach(([k, v, cc], i) => { const yy = y + i * 40; c.fillStyle = C.mute; c.fillText(t('ch8.cv.' + k), x, yy); poly(c, [[x, yy + 11], [x + Wm * v / q.put, yy + 11], [x + Wm * v / q.put, yy + 24], [x, yy + 24]], cc); });
  } });
  function sync() {
    const d = D(), kg = num('c8K'), l = num('c8L') / 100, q = M.hoist(d, kg, l), any = M.fits(kg, l).length; put('#c8Ko', u('kg', fmt(kg))); put('#c8Lo', u('pct', fmt(100 * l))); put('#c8N', u('n', fmt(q.need) + ' / ' + fmt(O.pull)));
    put('#c8T', q.can ? u('min', fmt(q.time / 60)) : '—'); put('#c8I', q.can ? u('kj', fmt(q.put / 1000)) : '—'); put('#c8O', q.can ? u('kj', fmt(q.out / 1000)) : '—');
    putHTML('#c8Say', t('ch8.say.' + (q.can ? (d === 'thin' ? 'slow' : 'ok') : any ? 'swap' : 'none'))); S.dirty = true;
  }
  ['c8K', 'c8L'].forEach(i => $('#' + i).addEventListener('input', sync)); onRadio('c8d', sync); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
