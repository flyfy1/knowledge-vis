/* How an engine moves a car: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.CarModels;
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 26); }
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
function ticks(max, n) { const raw = max / n, p = Math.pow(10, Math.floor(Math.log10(raw))), s = [1, 2, 2.5, 5, 10].map(k => k * p).find(k => k >= raw - 1e-12); const out = []; for (let v = 0; v <= max * 1.0001; v += s) out.push(v); return out; }
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };

const band = (c, f, pts, y0, col) => { c.fillStyle = col; c.beginPath(); pts.forEach((p, i) => { const x = f.X(p[0]), y = f.Y(p[1]); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.lineTo(f.X(pts[pts.length - 1][0]), f.Y(y0)); c.lineTo(f.X(pts[0][0]), f.Y(y0)); c.closePath(); c.fill(); };
const vline = (c, f, x, col) => { c.strokeStyle = col; c.lineWidth = 1.5; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(f.X(x), f.T); c.lineTo(f.X(x), f.B); c.stroke(); c.setLineDash([]); };
const pct = (x, d) => fmt(x * 100, d) + '%';
const GREY = '#5b647a';

/* ───────── ch2: Otto cycle ───────── */
(() => {
  const a = $('#c2Cv'), b = $('#c2Ef');
  const read = () => ({ r: num('c2R'), q: num('c2Q'), g: radio('c2g') === 'hot' ? 1.3 : 1.4 });
  function sync() {
    const P = read(), O = M.otto(P);
    put('#c2Ro', fmt(P.r, 1) + ' : 1'); put('#c2Qo', u('kjkg', fmt(P.q, 0)));
    put('#c2Eta', pct(O.eta, 1)); put('#c2Ca', pct(O.carnot, 1)); put('#c2W', u('kjkg', fmt(O.W, 0))); put('#c2Out', u('kjkg', fmt(O.out, 0)));
    put('#c2T2', u('k', fmt(O.T2, 0))); put('#c2T3', u('k', fmt(O.T3, 0)));
    putHTML('#c2Say', t('ch2.say.' + (P.r > 14.5 ? 'high' : P.r < 9 ? 'low' : 'mid'), { r: fmt(P.r, 1), e: pct(O.eta, 1), t2: fmt(O.T2, 0), w: pct(1 - O.eta, 0) }));
  }
  const S = reg([a, b], {
    draw() {
      const P = read(), O = M.otto(P);
      { const { c, w, h } = fit(a), ym = O.p3 / 1000 * 1.12, f = frame(w, h, [28, 20, 42, 48], 0, 1.05, 0, ym);
        grid(c, f, [0.2, 0.4, 0.6, 0.8, 1], ticks(ym, 5), x => fmt(x, 1), y => fmt(y, 0)); axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
        const lo = [], hi = []; for (let i = 0; i <= 120; i++) { const x = 1 / P.r + (1 - 1 / P.r) * i / 120; lo.push([x, O.comp(x) / 1000]); hi.push([x, O.expn(x) / 1000]); }
        c.fillStyle = 'rgba(233,185,73,.16)'; c.beginPath(); hi.concat(lo.slice().reverse()).forEach((p, i) => { const X = f.X(p[0]), Y = f.Y(p[1]); i ? c.lineTo(X, Y) : c.moveTo(X, Y); }); c.closePath(); c.fill();
        curve(c, f, lo, C.violet, 2.5); curve(c, f, hi, C.red, 2.5); curve(c, f, [[1 / P.r, O.p2 / 1000], [1 / P.r, O.p3 / 1000]], C.gold, 2.5); curve(c, f, [[1, 0.1], [1, O.p4 / 1000]], C.cyan, 2.5);
        const items = [[C.gold, t('ch2.cv.burn')], [C.red, t('ch2.cv.push')], [C.violet, t('ch2.cv.comp')], [C.cyan, t('ch2.cv.out')]];
        let y = f.T + 12; const x = f.L + (f.R - f.L) * (w < 500 ? 0.4 : 0.55); c.textAlign = 'left'; for (const [col, s] of items) { c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); c.fillStyle = C.mute; c.fillText(s, x + 20, y); y += 20; } }
      { const { c, w, h } = fit(b), f = frame(w, h, [28, 20, 42, 48], 5, 19, 0, 0.9);
        grid(c, f, [6, 8, 10, 12, 14, 16, 18], [0, 0.2, 0.4, 0.6, 0.8], x => fmt(x, 0), y => pct(y, 0)); axes(c, f, t('ch2.cv.x2'), t('ch2.cv.y2'));
        for (const g of [1.4, 1.3]) { const p = []; for (let r = 6; r <= 18; r += 0.25) p.push([r, M.otto({ r, g }).eta]); curve(c, f, p, g === P.g ? C.gold : C.dimfill, g === P.g ? 3 : 2, g === P.g ? null : [5, 4]); }
        dot(c, f.X(P.r), f.Y(O.eta), 6, C.gold); dot(c, f.X(13), f.Y(0.398), 6, C.red);
        c.textAlign = 'left'; c.fillStyle = C.red; c.fillText(t('ch2.cv.meas'), f.X(6), f.Y(0.3)); c.fillStyle = C.gold; c.fillText(t('ch2.cv.ideal'), f.X(6), f.Y(0.8) + 12); }
    }
  });
  onIn(['c2R', 'c2Q'], () => { sync(); S.dirty = true; }); onRadio('c2g', () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch3: torque curve ───────── */
(() => {
  const cv = $('#c3Cv'), D = M.engine();
  const read = () => ({ n0: num('c3T'), fr: num('c3F') });
  function sync() {
    const P = read(), n = num('c3N'), X = M.engine(P);
    put('#c3No', u('rpm', fmt(n, 0))); put('#c3Fo', '×' + fmt(P.fr, 1));
    const o = document.querySelector('output[for="c3T"]'); if (o) o.textContent = u('rpm', fmt(P.n0, 0));
    put('#c3Ve', pct(X.ve(n), 0)); put('#c3In', u('bar', fmt(X.imep(n), 1))); put('#c3Fr', u('bar', fmt(X.fmep(n), 1)));
    put('#c3Tq', u('nm', fmt(X.T(n), 0))); put('#c3Po', u('kw', fmt(X.kW(n), 0))); put('#c3Pk', u('rpm', fmt(X.nT, 0)));
    putHTML('#c3Say', t('ch3.say.line', { nt: fmt(X.nT, 0), tm: fmt(X.Tmax, 0), np: fmt(X.nP, 0), pm: fmt(X.Pmax, 0), t15: fmt(X.T(1500), 0) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), X = M.engine(read()), n = num('c3N'), f = frame(w, h, [28, 20, 42, 44], 0, 7000, 0, 300);
      grid(c, f, w < 500 ? [2000, 4000, 6000] : [1000, 2000, 3000, 4000, 5000, 6000], [0, 50, 100, 150, 200, 250, 300], x => fmt(x, 0), y => fmt(y, 0)); axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      const pts = g => { const p = []; for (let k = 1000; k <= 6800; k += 50) p.push([k, g(k)]); return p; };
      curve(c, f, pts(D.T), C.dimfill, 2, [5, 4]); curve(c, f, pts(X.T), C.cyan, 3); curve(c, f, pts(X.kW), C.gold, 3);
      vline(c, f, n, C.mute); dot(c, f.X(n), f.Y(X.T(n)), 5.5, C.cyan); dot(c, f.X(n), f.Y(X.kW(n)), 5.5, C.gold);
      legend(c, f, [[C.cyan, t('ch3.cv.t')], [C.gold, t('ch3.cv.p')], [C.dimfill, t('ch3.cv.d')]]);
    }
  });
  onIn(['c3N', 'c3T', 'c3F'], () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch4, ch5: force at the wheel ───────── */
(() => {
  const a = $('#c4Cv'), b = $('#c4Sp'), G = [0, 1, 2, 3, 4, 5, 6, 7];
  const mode = () => radio('c4m'), setOf = m => (m === 'first' ? [0] : m === 'top' ? [7] : G);
  const memo = {}; const run = (m, kg) => memo[m + kg] || (memo[m + kg] = M.sprint({ mode: m, m: kg }));
  const time = s => (isFinite(s.t) ? u('s', fmt(s.t, 1)) : t('ch4.never'));
  function sync() {
    const k = num('c4V'), v = k / 3.6, kg = num('c4M'), m = mode(), s = run(m, kg);
    put('#c4Vo', u('kmh', fmt(k, 0))); put('#c4Mo', u('kg', fmt(kg, 0)));
    const B = m === 'motor' ? { F: M.motF(v), g: 0 } : M.bestGear(v, setOf(m)), n = m === 'motor' ? M.motRpm(v) : M.rpmAt(B.g, v);
    put('#c4F', B.F > 0 ? u('kn', fmt(B.F / 1000, 1)) : t('ch4.over')); put('#c4G', m === 'motor' ? t('ch4.one') : t('ch4.gearn', { n: B.g + 1 }));
    put('#c4N', B.F <= 0 ? t('ch4.over') : m !== 'motor' && n < 1000 ? t('ch4.slip') : u('rpm', fmt(n, 0)));
    put('#c4R', u('kn', fmt(M.road(v) / 1000, 2))); put('#c4T', time(s)); put('#c4X', time(run(m === 'motor' ? 'eight' : 'motor', kg)));
    putHTML('#c4Say', t('ch4.say.' + m, { t: isFinite(s.t) ? fmt(s.t, 1) : '—', x: fmt(run('motor', kg).t, 1), e: fmt(run('eight', kg).t, 1), v: fmt(s.vEnd * 3.6, 0) }));
  }
  const S = reg([a, b], {
    draw() {
      const m = mode(), kg = num('c4M'), k = num('c4V');
      { const { c, w, h } = fit(a), f = frame(w, h, [28, 20, 42, 40], 0, 185, 0, 14);
        grid(c, f, [0, 30, 60, 90, 120, 150, 180].filter((x, i) => w > 500 || i % 2 === 0), [0, 2, 4, 6, 8, 10, 12, 14], x => fmt(x, 0), y => fmt(y, 0)); axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
        const set = setOf(m);
        for (const g of G) { const p = []; for (let x = 0; x <= 185; x += 0.5) { const F = M.engF(g, x / 3.6); if (F <= 0) break; p.push([x, F / 1000]); } curve(c, f, p, C.gold, m !== 'motor' && set.includes(g) ? 2.4 : 1, m !== 'motor' && set.includes(g) ? null : [3, 4]); }
        const p = []; for (let x = 0; x <= 168; x++) { const F = M.motF(x / 3.6); if (F <= 0) break; p.push([x, F / 1000]); } curve(c, f, p, C.cyan, m === 'motor' ? 3.4 : 1.6);
        const q = []; for (let x = 0; x <= 185; x += 5) q.push([x, M.road(x / 3.6) / 1000]); curve(c, f, q, C.red, 2);
        curve(c, f, [[0, 0.5 * kg * 9.81 / 1000], [185, 0.5 * kg * 9.81 / 1000]], C.violet, 1.6, [6, 5]);
        const F = m === 'motor' ? M.motF(k / 3.6) : M.bestGear(k / 3.6, set).F; if (F > 0) dot(c, f.X(k), f.Y(F / 1000), 6, m === 'motor' ? C.cyan : C.gold); vline(c, f, k, C.mute);
        legend(c, f, [[C.gold, t('ch4.cv.eng')], [C.cyan, t('ch4.cv.mot')], [C.red, t('ch4.cv.road')], [C.violet, t('ch4.cv.grip')]]); }
      { const { c, w, h } = fit(b), f = frame(w, h, [28, 20, 42, 44], 0, 16, 0, 110);
        grid(c, f, [0, 4, 8, 12, 16], [0, 25, 50, 75, 100], x => fmt(x, 0), y => fmt(y, 0)); axes(c, f, t('ch4.cv.x2'), t('ch4.cv.y2'));
        const pts = s => s.tr.filter((q, i) => i % 10 === 0).map(q => [q[0], q[1] * 3.6]).concat(isFinite(s.t) ? [[s.t, 100]] : [[16, s.vEnd * 3.6]]);
        curve(c, f, pts(run('motor', kg)), C.cyan, m === 'motor' ? 3.2 : 1.8); curve(c, f, pts(run(m === 'motor' ? 'eight' : m, kg)), C.gold, m === 'motor' ? 1.8 : 3.2);
        c.textAlign = 'right'; c.fillStyle = C.gold; c.fillText(t('ch4.mode.' + (m === 'motor' ? 'eight' : m)), f.R - 6, f.B - 38); c.fillStyle = C.cyan; c.fillText(t('ch4.mode.motor'), f.R - 6, f.B - 18); }
    }
  });
  onIn(['c4V', 'c4M'], () => { sync(); S.dirty = true; }); onRadio('c4m', () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

/* ───────── ch6: energy ledger ───────── */
(() => {
  const a = $('#c6Cv'), b = $('#c6Sp'), PTS = ['petrol', 'hybrid', 'ev'], COL = { petrol: C.red, hybrid: C.gold, ev: C.cyan };
  const read = pt => ({ pt: pt || radio('c6p'), prof: radio('c6f'), v: num('c6V'), load: num('c6L'), drag: num('c6D'), regen: $('#c6Rg').checked });
  function sync() {
    const P = read(), L = M.ledger(P); $('#c6V').disabled = P.prof !== 'steady';
    put('#c6Vo', P.prof === 'steady' ? u('kmh', fmt(P.v, 0)) : '—'); document.querySelector('output[for="c6L"]').textContent = u('kg', '+' + fmt(P.load, 0)); put('#c6Do', '×' + fmt(P.drag, 2));
    put('#c6In', u('kwh', fmt(L.input, 1))); put('#c6Po', u('kwh', fmt(L.w.pos, 1))); put('#c6Sh', pct(L.share, 0)); put('#c6Br', u('kwh', fmt(L.brake, 1))); put('#c6Ls', u('kwh', fmt(L.loss, 1))); put('#c6Li', L.L == null ? '—' : u('l', fmt(L.L, 1)));
    putHTML('#c6Say', t('ch6.say.' + P.pt, { i: fmt(L.input, 1), w: fmt(L.w.pos, 1), l: fmt(L.loss, 1), b: fmt(L.brake, 1) }));
  }
  const S = reg([a, b], {
    draw() {
      const P = read(), Ls = PTS.map(p => M.ledger(read(p))), mx = Math.max(...Ls.map(l => l.input)) * 1.04;
      { const { c, w, h } = fit(a), L = 12, R = w - 60, rh = (h - 24) / 3;
        PTS.forEach((p, i) => { const l = Ls[i], y = 10 + i * rh, on = p === P.pt; c.textAlign = 'left'; c.fillStyle = on ? C.ink : C.mute; c.fillText(t('ch6.pt.' + p), L, y + 10);
          let x = L; c.globalAlpha = on ? 1 : 0.5; for (const [v, col] of [[l.w.roll, C.green], [l.w.air, C.cyan], [l.brake, C.red], [l.loss, GREY]]) { const W = Math.max(0, v) / mx * (R - L); c.fillStyle = col; c.fillRect(x, y + 22, W, rh - 40); x += W; } c.globalAlpha = 1;
          c.fillStyle = on ? C.gold : C.mute; c.fillText(fmt(l.input, 1), x + 8, y + 22 + (rh - 40) / 2); }); }
      { const { c, w, h } = fit(b), f = frame(w, h, [28, 20, 42, 40], 20, 150, 0, 90);
        grid(c, f, [30, 60, 90, 120, 150].filter(x => x <= 150), [0, 20, 40, 60, 80], x => fmt(x, 0), y => fmt(y, 0)); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
        for (const p of PTS) { const q = []; for (let v = 20; v <= 150; v += 2) q.push([v, M.ledger(Object.assign(read(p), { prof: 'steady', v })).input]); curve(c, f, q, COL[p], p === P.pt ? 3.2 : 1.6); if (P.prof === 'steady') dot(c, f.X(P.v), f.Y(M.ledger(read(p)).input), p === P.pt ? 6 : 4, COL[p]); }
        legend(c, f, PTS.map(p => [COL[p], t('ch6.pt.' + p)])); }
    }
  });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c6V', 'c6L', 'c6D'], go); onRadio('c6p', go); onRadio('c6f', go); $('#c6Rg').addEventListener('change', go);
  langHooks.push(sync); sync();
})();

/* ───────── ch8: well to wheel ───────── */
(() => {
  const cv = $('#c8Cv'), GRID = { nor: 28, eu: 210, us: 384, world: 458, china: 525, india: 670, coal: 1023 };
  const read = () => ({ grid: num('c8G'), petrol: num('c8P'), hybrid: num('c8H'), ev: num('c8E') });
  function sync() {
    const P = read(), W = M.wtw(P);
    put('#c8Go', u('gkwh', fmt(P.grid, 0))); put('#c8Po', u('l', fmt(P.petrol, 1))); put('#c8Ho', u('l', fmt(P.hybrid, 1))); put('#c8Eo', u('kwh', fmt(P.ev, 1)));
    put('#c8Sp', u('gkm', fmt(W.sumP, 0))); put('#c8Sh', u('gkm', fmt(W.sumH, 0))); put('#c8Se', u('gkm', fmt(W.ev, 0))); put('#c8Bh', u('gkwh', fmt(W.beH, 0))); put('#c8Bp', u('gkwh', fmt(W.beP, 0))); put('#c8Ta', u('gkm', fmt(W.petrol.tail, 0)));
    $$('#lab8 .btn').forEach(b => b.setAttribute('aria-pressed', String(GRID[b.dataset.grid] === P.grid)));
    putHTML('#c8Say', t('ch8.say.' + (W.ev < W.sumH ? 'low' : W.ev < W.sumP ? 'mid' : 'high'), { e: fmt(W.ev, 0), h: fmt(W.sumH, 0), p: fmt(W.sumP, 0) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), P = read(), W = M.wtw(P), ym = Math.max(320, W.sumP * 1.3), f = frame(w, h, [28, 20, 42, 44], 0, 1100, 0, ym);
      grid(c, f, w < 500 ? [0, 400, 800] : [0, 200, 400, 600, 800, 1000], ticks(ym, 5), x => fmt(x, 0), y => fmt(y, 0)); axes(c, f, t('ch8.cv.x'), t('ch8.cv.y'));
      curve(c, f, [[0, W.sumP], [1100, W.sumP]], C.red, 2.6); curve(c, f, [[0, W.petrol.tail], [1100, W.petrol.tail]], C.red, 1.2, [4, 4]); curve(c, f, [[0, W.sumH], [1100, W.sumH]], C.gold, 2.6);
      curve(c, f, [[0, 0], [1100, M.wtw(Object.assign({}, P, { grid: 1100 })).ev]], C.cyan, 3); vline(c, f, P.grid, C.mute); dot(c, f.X(P.grid), f.Y(W.ev), 6, C.cyan);
      legend(c, f, [[C.red, t('ch8.cv.p')], [C.gold, t('ch8.cv.h')], [C.cyan, t('ch8.cv.e')]]);
    }
  });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c8G', 'c8P', 'c8H', 'c8E'], go); $$('#lab8 .btn').forEach(b => b.addEventListener('click', () => { setv('c8G', GRID[b.dataset.grid]); go(); }));
  langHooks.push(sync); sync();
})();

/* ───────── ch9: charging on a trip ───────── */
(() => {
  const a = $('#c9Cv'), b = $('#c9Tr');
  const read = () => ({ s1: num('c9S'), peak: num('c9P'), knee: num('c9K'), kWh: num('c9B'), v: num('c9V') });
  function sync() {
    const P = read(), T = M.trip(P), min = M.mins(0.1, P.s1, P);
    put('#c9So', pct(P.s1, 0)); put('#c9Po', u('kw', fmt(P.peak, 0))); put('#c9Ko', pct(P.knee, 0)); put('#c9Bo', u('kwhb', fmt(P.kWh, 0))); put('#c9Vo', u('kmh', fmt(P.v, 0)));
    put('#c9T', u('min', fmt(min, 0))); put('#c9L', u('min', fmt(M.mins(0.8, 1, P), 0))); put('#c9A', u('kw', fmt((P.s1 - 0.1) * P.kWh / min * 60, 0))); put('#c9Km', u('km', fmt(T.now.km, 0))); put('#c9To', u('min', fmt(T.now.per100, 1))); put('#c9Be', pct(T.best, 0));
    putHTML('#c9Say', t('ch9.say.line', { s: pct(P.s1, 0), m: fmt(min, 0), km: fmt(T.now.km, 0), b: pct(T.best, 0), x: fmt((T.now.per100 - T.bestAt.per100), 1) }));
  }
  const S = reg([a, b], {
    draw() {
      const P = Object.assign({}, M.CH, read()), T = M.trip(P);
      { const { c, w, h } = fit(a), ym = P.peak * 1.25, f = frame(w, h, [28, 20, 42, 44], 0, 1, 0, ym);
        grid(c, f, [0, 0.2, 0.4, 0.6, 0.8, 1], ticks(ym, 4), x => pct(x, 0), y => fmt(y, 0)); axes(c, f, t('ch9.cv.x'), t('ch9.cv.y'));
        const seg = (x, y) => { const p = []; for (let i = 0; i <= 60; i++) { const s = x + (y - x) * i / 60; p.push([s, M.power(s, P)]); } return p; };
        band(c, f, seg(0.1, P.s1), 0, 'rgba(233,185,73,.2)'); curve(c, f, seg(0, 1), C.gold, 3); vline(c, f, P.s1, C.mute); }
      { const { c, w, h } = fit(b), p = []; for (let s = 0.2; s <= 1.0001; s += 0.01) p.push([s, T.at(Math.min(1, s)).per100]); const ys = p.map(q => q[1]), y0 = Math.floor(Math.min(...ys) / 5) * 5 - 5, y1 = Math.min(y0 + 45, Math.ceil(Math.max(...ys) / 5) * 5 + 5);
        const f = frame(w, h, [28, 20, 42, 44], 0, 1, y0, y1); const yt = []; for (let y = y0; y <= y1; y += (y1 - y0 > 25 ? 10 : 5)) yt.push(y);
        grid(c, f, [0, 0.2, 0.4, 0.6, 0.8, 1], yt, x => pct(x, 0), y => fmt(y, 0)); axes(c, f, t('ch9.cv.x2'), t('ch9.cv.y2'));
        curve(c, f, p, C.cyan, 3); dot(c, f.X(T.best), f.Y(T.bestAt.per100), 6, C.green); if (T.now.per100 <= y1) dot(c, f.X(P.s1), f.Y(T.now.per100), 5, C.gold); }
    }
  });
  onIn(['c9S', 'c9P', 'c9K', 'c9B', 'c9V'], () => { sync(); S.dirty = true; });
  langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
