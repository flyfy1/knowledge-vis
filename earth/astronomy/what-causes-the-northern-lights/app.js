/* What causes the northern lights: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.AuroraModels;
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 30); }
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
}
function legend(c, f, items) {
  let x = f.L + 8, y = f.T + 10;
  c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) {
    const w = c.measureText(label).width + 26;
    if (x + w > f.R && x > f.L + 8) { x = f.L + 8; y += 18; }
    c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke();
    c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w;
  }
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
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const sig = x => (x >= 100 ? fmt(Number(x.toPrecision(3)), 0) : x >= 10 ? fmt(x, 0) : x >= 1 ? fmt(x, 1) : x >= 0.1 ? fmt(x, 2) : fmt(x, 3));

const hline = (c, f, y, col) => { c.strokeStyle = col; c.lineWidth = 1.3; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.setLineDash([]); };
const label = (c, s, x, y, col, al) => { c.fillStyle = col; c.font = FONT; c.textAlign = al || 'left'; c.fillText(s, x, y); };

const RM = window.matchMedia('(prefers-reduced-motion: reduce)');
const say = (id, key, v) => putHTML(id, t(key, v));
const band = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
const poly = (c, pts, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); c.setLineDash([]); };

/* ───────── ch2: electrons light the air ───────── */
(() => {
  const cv = $('#c2Cv'); if (!cv) return;
  const KEYS = [['green', C.green], ['red', C.red], ['blue', C.violet]], RGB = { green: [110, 235, 150], red: [240, 80, 80], blue: [170, 120, 255] };
  const best = { green: 0, red: 0, blue: 0 }; for (let e = 0.1; e <= 31; e *= 1.25) { const g = M.glow(e); KEYS.forEach(([k]) => { best[k] = Math.max(best[k], g[k].sum); }); }
  let g = null;
  const at = (r, k) => Math.min(1, r[k] / g[k].max * g[k].sum / best[k]);
  function sync() {
    const e = Math.pow(10, num('c2E')); g = M.glow(e);
    put('#c2Eo', u('kev', fmt(e, e < 1 ? 2 : 1))); put('#c2G', u('km', g.green.peak)); put('#c2P', u('km', g.blue.peak)); put('#c2R', u('km', g.red.peak));
    const s = M.shine(g.green.peak).red * 100; put('#c2S', u('pct', s >= 1 ? fmt(s, 1) : fmt(s, s >= 0.1 ? 2 : 3)));
    say('#c2Say', 'ch2.say.' + (e < 0.6 ? 'slow' : e < 12 ? 'mid' : 'fast'));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), cw = Math.max(64, w * 0.24), f = frame(w, h, [30, cw + 22, 42, 44], 0, 1.05, 80, 400);
      grid(c, f, [0, 0.5, 1], [100, 200, 300, 400], v => fmt(v * 100, 0) + '%', v => fmt(v, 0)); axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
      KEYS.forEach(([k, col]) => curve(c, f, g.rows.filter(r => r.z <= 400).map(r => [at(r, k), r.z]), col, 2.6, k === 'blue' ? [7, 4] : null));
      legend(c, { L: f.R - 78, R: f.R - 6, T: f.T + 2 }, [[C.red, t('ch2.cv.r')], [C.green, t('ch2.cv.g')], [C.violet, t('ch2.cv.p')]]);
      const x0 = w - cw - 6; band(c, x0, f.T, cw, f.B - f.T, '#05070c');
      for (let y = f.T; y < f.B; y++) { const z = f.y0 + (f.B - y) / (f.B - f.T) * (f.y1 - f.y0), r = g.rows[Math.round(z) - 80], m = [0, 0, 0]; KEYS.forEach(([k]) => { const a = at(r, k) * (k === 'blue' ? 0.35 : 0.9); RGB[k].forEach((v, i) => { m[i] += v * a; }); });
        for (let i = 0; i < 12; i++) { const s = 0.78 + 0.22 * Math.sin(i * 1.9 + 1); c.fillStyle = `rgb(${m.map(v => Math.min(255, Math.round(v * s))).join(',')})`; c.fillRect(x0 + cw * i / 12, y, cw / 12 + 0.5, 1); } }
    }
  });
  onIn(['c2E'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch4: the magnetic mirror ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return;
  let m = null, clock = 0, last = 0; const TURN = 5000;                       // one round trip takes 5 s on screen
  const km = a => fmt(a >= 1000 ? Math.round(a / 100) * 100 : Math.round(a / 10) * 10, 0);
  function sync() {
    const pitch = Math.pow(10, num('c4P')), volt = num('c4V'); m = M.mirror({ pitch, volt });
    put('#c4Po', u('deg', fmt(pitch, 1))); put('#c4Vo', u('kv', fmt(volt, 1))); put('#c4A', m.hit ? t('ch4.cv.hit') : u('km', km(m.alt)));
    put('#c4T', m.hit ? '—' : u('sec', fmt(m.bounce, 1))); put('#c4C', u('pct', fmt(m.share * 100, 2))); put('#c4E', m.hit ? u('kev', fmt(m.arrive, 1)) : '—');
    say('#c4Say', 'ch4.say.' + (!m.hit ? 'back' : pitch <= m.cone0 ? 'hit' : 'help'), { a: km(m.alt), c: fmt(m.cone0, 1), e: fmt(m.arrive, 1) }); clock = RM.matches ? TURN / 4 : 0;
  }
  const where = q => {                                                         // quarter trips: out north, back, out south, back
    const k = Math.floor(q * 4) % 4, f = q * 4 - Math.floor(q * 4), x = (k % 2 ? 1 - f : f) * m.bounce / 4; let i = 0, j = m.path.length - 1;
    while (j - i > 1) { const n = (i + j) >> 1; if (m.path[n].t <= x) i = n; else j = n; } return m.path[i].lam * (k < 2 ? 1 : -1);
  };
  const S = reg(cv, {
    step(now) { const dt = Math.min(60, now - last); last = now; if (RM.matches) return; clock = (clock + dt) % (m.hit ? TURN / 4 + 1200 : TURN); S.dirty = true; },
    draw() {
      const { c, w, h } = fit(cv), k = Math.min((w - 40) / (m.L + 1.35), (h - 30) / (0.78 * m.L)), ox = (w - (m.L + 1.05) * k) / 2 + 1.05 * k, oy = h / 2, P = (lam, L = m.L) => { const q = M.lineXY(L, lam); return [ox + q[0] * k, oy - q[1] * k]; };
      const arc = (a, b, L) => { const o = []; for (let i = 0; i <= 80; i++) o.push(P(a + (b - a) * i / 80, L)); return o; };
      [2, 3.2, 4.7].forEach(L => { const e = M.lamAt(L, 1); poly(c, arc(-e, e, L), C.grid, 1); });
      const e = M.lamAt(m.L, 1); poly(c, arc(-e, e), C.line, 1.5); poly(c, arc(-m.lamM, m.lamM), m.hit ? C.green : C.cyan, 3);
      c.fillStyle = '#1d3a52'; c.strokeStyle = C.cyan; c.lineWidth = 1.5; c.beginPath(); c.arc(ox, oy, k, 0, 7); c.fill(); c.stroke();
      const vp = num('c4V'); if (vp > 0) { const p = P(M.lamAt(m.L, M.PUSH_R)); dot(c, p[0], p[1], 6, C.gold); label(c, t('ch4.cv.push'), p[0] + 6, p[1] - 14, C.gold); }
      const tip = P(m.lamM); label(c, t('ch4.cv.eq'), P(0)[0] - 10, oy, C.mute, 'right');
      if (m.lamM > 0.12) { const low = P(-m.lamM); dot(c, tip[0], tip[1], 4, C.ink); dot(c, low[0], low[1], 4, C.ink); const s = t(m.hit ? 'ch4.cv.hit' : 'ch4.cv.turn'); label(c, s, Math.max(low[0], c.measureText(s).width + 6), Math.min(h - 10, low[1] + 26), m.hit ? C.green : C.cyan, 'right'); }
      if (m.hit && (clock > TURN / 4 || RM.matches)) { c.fillStyle = 'rgba(122,214,160,.35)'; c.beginPath(); c.arc(tip[0], tip[1], 13, 0, 7); c.fill(); }
      const q = P(where(Math.min(m.hit ? 0.2499 : 0.9999, clock / TURN))); dot(c, q[0], q[1], 6, C.red);
    }
  });
  onIn(['c4P', 'c4V'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch5: loading and release ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return;
  let R = null, seed = 4; const zh = () => effLang() === 'zh', field = s => (s >= 0 ? u('south', fmt(s, 0)) : u('north', fmt(-s, 0)));
  const pw = p => u('pow', zh() ? fmt(p / 1e11, p < 1e12 ? 1 : 0) : fmt(p / 1e9, 0)), en = W => u('kwh', zh() ? fmt(W / 3.6e14, 0) : fmt(W / 3.6e15, W < 3.6e16 ? 1 : 0));
  function sync() {
    const s = num('c5S'), v = num('c5V'), g = radio('c5m') === 'gusty'; R = M.tail({ south: s, v, gusty: g, seed });
    put('#c5So', field(s)); put('#c5Vo', u('kms', fmt(v, 0))); put('#c5P', pw(R.p)); put('#c5N', u('times', R.on.length)); put('#c5W', R.wait ? u('hour', fmt(R.wait, 1)) : '—'); put('#c5E', R.W ? en(R.W) : '—');
    $('#c5Again').disabled = !g;
    say('#c5Say', 'ch5.say.' + (!R.on.length ? (s <= 0 && !g ? 'none' : 'quiet') : g ? 'gusty' : 'steady'), { w: R.wait ? fmt(R.wait, 1) : '', n: R.on.length });
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), min = Math.min(...R.rows.map(r => r.E)) * 1.08, top = Math.max(1, ...R.rows.map(r => r.p)) * 1.15, cut = h * 0.62;
      const f = frame(w, h, [30, 14, h - cut, 16], 0, 24, min, -min * 0.12), g = frame(w, h, [cut + 28, 14, 42, 16], 0, 24, 0, top);
      grid(c, f, [], [], String, String); axes(c, f, '', t('ch5.cv.e')); grid(c, g, [0, 6, 12, 18, 24], [], v => fmt(v, 0), String); axes(c, g, t('ch5.cv.x'), t('ch5.cv.p'));
      hline(c, f, 0, C.red); label(c, t('ch5.cv.trip'), f.R - 2, f.T - 10, C.red, 'right');
      curve(c, f, R.rows.map(r => [r.h, r.E]), C.gold, 2.4); curve(c, g, R.rows.map(r => [r.h, r.p]), C.cyan, 2);
      R.on.forEach(o => dot(c, f.X(o.h), f.Y(0), 5, C.green));
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c5S', 'c5V'], go); onRadio('c5m', go); $('#c5Again').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch6: your city and the ring ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return;
  let q = null, city = null; const sel = $('#c6City');
  const up = a => (a > 0 ? (a >= 80 ? t('ch6.over') : u('deg', fmt(a, a < 10 ? 1 : 0))) : t('ch6.below'));
  function sync() {
    const kp = Math.round(num('c6K') * 3) / 3; city = M.CITIES.find(c => c.id === sel.value); q = M.view(city.mag, kp);
    put('#c6Ko', u('kp', fmt(kp, 1))); put('#c6E', u('deg', fmt(q.edge, 0))); put('#c6D', q.gap ? u('km', fmt(Math.round(q.km / 10) * 10, 0)) : t('ch6.over')); put('#c6G', q.gap ? up(q.green) : t('ch6.over')); put('#c6R', q.gap ? up(q.red) : t('ch6.over'));
    put('#c6N', [M.GREEN, M.RED].map(x => M.needKp(city.mag, x)).map(n => (n > 9.01 ? '—' : fmt(n, 1))).join(' / '));
    say('#c6Say', 'ch6.say.' + (!q.gap ? 'over' : q.green > 0 ? 'green' : q.red > 0 ? 'red' : 'none'), { km: fmt(Math.round(q.km / 10) * 10, 0), g: fmt(q.green, 1), r: fmt(q.red, 1) });
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), wide = w > 560, bw = wide ? w * 0.44 : w, bh = wide ? h : h * 0.56, cx = bw / 2, cy = bh / 2, R = Math.min(bw, bh) / 2 - 12, r = m => R * (90 - m) / 68;
      for (const m of [30, 50, 70]) { c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.arc(cx, cy, r(m), 0, 7); c.stroke(); }
      const a = r(q.edge), b = r(Math.min(88, q.edge + 5)); c.strokeStyle = 'rgba(122,214,160,.55)'; c.lineWidth = a - b; c.beginPath(); c.arc(cx, cy, (a + b) / 2, 0, 7); c.stroke(); dot(c, cx, cy, 3, C.mute); for (const m of [30, 50, 70]) label(c, m + '°', cx, cy - r(m) + 8, C.ink, 'center');
      const y = cy + r(Math.abs(city.mag)); dot(c, cx, y, 6, C.gold); label(c, t('ch6.cv.you'), cx + 11, y, C.gold);
      const L = wide ? bw + 38 : 38, f = { L, R: w - 12, T: wide ? 34 : bh + 26, B: h - 24 }, Y = d => f.B - (f.B - f.T) * M.clamp(d, 0, 90) / 90;
      for (const d of [0, 30, 60, 90]) { poly(c, [[f.L, Y(d)], [f.R, Y(d)]], d ? C.grid : C.mute, 1); label(c, d + '°', f.L - 6, Y(d), C.mute, 'right'); }
      label(c, t('ch6.cv.sky'), f.L - 30, f.T - 16, C.mute); label(c, t('ch6.cv.hor'), f.R, f.B + 13, C.mute, 'right');
      const gw = f.R - f.L; [[q.red, C.red, 0.53, 'ch6.cv.red'], [q.green, C.green, 0.03, 'ch6.cv.green']].forEach(([d, col, k, key]) => {
        const x = f.L + gw * k, W = gw * 0.44; if (d > 0) { const G = c.createLinearGradient(0, Y(d), 0, f.B); G.addColorStop(0, col); G.addColorStop(1, 'rgba(15,18,25,0)'); c.globalAlpha = 0.75; band(c, x, Y(d), W, f.B - Y(d), G); c.globalAlpha = 1; poly(c, [[x, Y(d)], [x + W, Y(d)]], col, 2.5); }
        label(c, t(key), x + W / 2, d > 75 ? Y(d) + 14 : Math.min(Y(d), f.B) - 12, d > 75 ? C.ink : col, 'center'); });
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c6K'], go); sel.addEventListener('change', go); langHooks.push(sync); sync();
})();

/* ───────── ch7: the road from the Sun ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return;
  let F = null, v0 = 0;
  function sync() {
    v0 = num('c7V'); const w = num('c7W'); F = M.fly(v0, w, radio('c7m') === 'clear' ? M.GAMMA / 2 : M.GAMMA); const H = fmt(F.hours, 0);
    put('#c7Vo', u('kms', fmt(v0, 0))); put('#c7Wo', u('kms', fmt(w, 0))); put('#c7H', u('hour', H)); put('#c7R', t('ch7.range', { a: fmt(Math.max(0, F.hours - M.MISS), 0), b: fmt(F.hours + M.MISS, 0) })); put('#c7S', u('kms', fmt(F.v, 0))); put('#c7L', u('min', fmt(F.warn, 0)));
    say('#c7Say', 'ch7.say.' + (v0 < w ? 'slow' : F.hours < 36 ? 'fast' : 'mid'), { h: H, v0: fmt(v0, 0), v1: fmt(F.v, 0) });
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = frame(w, h, [30, 14, 42, 40], 0, 120, 0, 1.25);
      grid(c, f, [0, 24, 48, 72, 96, 120], [0, 0.5, 1], v => fmt(v, 0), v => fmt(v, 1)); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y')); hline(c, f, 1, C.cyan); label(c, t('ch7.cv.earth'), f.L + 6, f.Y(1) - 10, C.cyan);
      const a = f.X(Math.max(0, F.hours - M.MISS)), b = f.X(Math.min(120, F.hours + M.MISS)); band(c, a, f.Y(1) - 5, b - a, 10, 'rgba(240,122,109,.55)');
      curve(c, f, F.pts.map(p => [p[0], p[1] / M.AU]), C.gold, 2.8); dot(c, f.X(Math.min(120, F.hours)), f.Y(1), 6, C.gold);
      const W = c.measureText(t('ch7.cv.err')).width, x = M.clamp((a + b) / 2, f.L + 60 + W / 2, f.R - W / 2 - 4); label(c, t('ch7.cv.err'), x, f.Y(1) - 18, C.red, 'center');
    }
  });
  const go = () => { sync(); S.dirty = true; }; onIn(['c7V', 'c7W'], go); onRadio('c7m', go); langHooks.push(sync); sync();
})();

/* ───────── ch8: current in a long line ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return;
  let q = null; const three = x => fmt(Number(x.toPrecision(2)), x < 1 ? 2 : x < 10 ? 1 : 0);
  function sync() {
    const rate = Math.pow(10, num('c8B')), rho = Math.pow(10, num('c8G')), km = num('c8L'), E = M.efield(rate, rho), I = M.current(E, km); q = { E, km, I, max: E / M.LINE.r };
    put('#c8Bo', u('ntm', three(rate))); put('#c8Go', u('ohm', three(rho))); put('#c8Lo', u('km', fmt(km, 0))); put('#c8E', u('vkm', three(E))); put('#c8I', u('amp', three(I))); put('#c8M', u('amp', three(q.max))); put('#c8V', u('volt', three(E * km)));
    say('#c8Say', 'ch8.say.' + (I < 5 ? 'low' : I <= 50 ? 'mid' : 'high'));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), top = Math.max(70, q.max * 1.25), st = [20, 50, 100, 200, 500, 1000].find(s => top / s <= 5), ys = []; for (let v = 0; v <= top; v += st) ys.push(v);
      const f = frame(w, h, [30, 14, 42, 44], 0, 500, 0, top); grid(c, f, [0, 100, 200, 300, 400, 500], ys, v => fmt(v, 0), v => fmt(v, 0)); axes(c, f, t('ch8.cv.x'), t('ch8.cv.y'));
      hline(c, f, 50, C.red); hline(c, f, q.max, C.mute); const pts = []; for (let x = 0; x <= 500; x += 5) pts.push([x, M.current(q.E, x)]); curve(c, f, pts, C.gold, 2.8);
      const a = f.Y(50), b = f.Y(q.max), near = Math.abs(a - b) < 24; label(c, t('ch8.cv.line'), f.R - 4, near ? Math.min(a, b) - 26 : a - 10, C.red, 'right'); label(c, t('ch8.cv.max'), f.R - 4, near ? Math.min(a, b) - 10 : b - 10, C.mute, 'right');
      dot(c, f.X(q.km), f.Y(q.I), 6, C.gold);
    }
  });
  onIn(['c8B', 'c8G', 'c8L'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
