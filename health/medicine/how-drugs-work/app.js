/* How drugs work: i18n runtime, wiring and drawing. All visible text comes from copy.*.js. */
(() => {
'use strict';
const M = window.DrugModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254' };
const FONT = '12px -apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif';

/* ───────── language ───────── */
const LS = 'knowledge-lang';
let memLang = null;
function readLang() { try { return localStorage.getItem(LS); } catch (e) { return memLang; } }
function writeLang(v) { memLang = v; try { localStorage.setItem(LS, v); } catch (e) {} }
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
const sig = (x, n) => M.sig(x, n);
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
  for (const s of sims) { if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const setv = (id, v) => { document.getElementById(id).value = v; };
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));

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
function label(c, s, x, y, color, placed, f, align) {
  c.font = FONT; const w = c.measureText(s).width, h = 14;
  let lx = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
  lx = Math.max(f.L + 2, Math.min(f.R - w - 2, lx));
  let ly = Math.max(f.T + h / 2, Math.min(f.B - h / 2, y));
  for (let k = 0; k < 12; k++) {
    const dy = k === 0 ? 0 : (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 16;
    const ty = Math.max(f.T + h / 2, Math.min(f.B - h / 2, ly + dy));
    if (!placed.some(b => lx < b[2] + 4 && lx + w + 4 > b[0] && ty - h / 2 < b[3] + 2 && ty + h / 2 + 2 > b[1])) { ly = ty; break; }
  }
  placed.push([lx, ly - h / 2, lx + w, ly + h / 2]);
  c.fillStyle = color; c.textAlign = 'left'; c.fillText(s, lx, ly);
}

/* ───────── ch1: molecules in a tablet ───────── */
const s1 = reg($('#c1Cv'), {
  mg: 10, mw: 300, water: 42,
  draw() {
    const { c, w, h } = fit($('#c1Cv'));
    const R = M.tablet({ mg: this.mg, mw: this.mw, water: this.water });
    const f = frame(w, h, [28, 18, 42, 64], 0, 7, 0, 1);
    axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
    // Show log10(molecules per cell) from 10^3 to 10^8 on bar/scale
    const logCell = Math.max(3, Math.min(8, Math.log10(Math.max(1, R.perCell))));
    const ticks = [[3, '10³'], [4, '10⁴'], [5, '10⁵'], [6, '10⁶'], [7, '10⁷'], [8, '10⁸']];
    xTicks(c, frame(w, h, [28, 18, 42, 64], 3, 8, 0, 1), ticks);
    const fx = frame(w, h, [28, 18, 42, 64], 3, 8, 0, 1);
    const py = (f.T + f.B) / 2;
    c.fillStyle = C.grid; c.fillRect(fx.L, py - 14, fx.R - fx.L, 28);
    const bw = Math.max(4, fx.X(logCell) - fx.L);
    c.fillStyle = C.cyan; c.fillRect(fx.L, py - 14, bw, 28);
    const placed = [];
    label(c, t('ch1.cv.bar') + ' ' + fmt(R.perCell, 0), Math.min(fx.X(logCell) + 6, fx.R - 140), py - 24, C.cyan, placed, fx, 'left');
  }
});
function sync1() {
  s1.mg = num('c1Mg'); s1.mw = num('c1Mw'); s1.water = num('c1W');
  put('#c1Mgo', u('mg', s1.mg)); put('#c1Mwo', String(s1.mw)); put('#c1Wo', s1.water + ' L');
  const R = M.tablet({ mg: s1.mg, mw: s1.mw, water: s1.water });
  put('#c1N', sig(R.n / 1e18, 3) + ' × 10¹⁸');
  put('#c1Cell', fmt(R.perCell, 0));
  put('#c1Um', sig(R.uM, 2) + ' μM');
  putHTML('#c1Say', t('ch1.say.ok', { mg: s1.mg, per: fmt(R.perCell, 0), um: sig(R.uM, 2) }));
  s1.dirty = true;
}
onIn(['c1Mg', 'c1Mw', 'c1W'], sync1);

/* ───────── ch2: receptor occupancy & competitive antagonist ───────── */
const s2 = reg($('#c2Cv'), {
  C: 30, Kd: 10, B: 0,
  draw() {
    const { c, w, h } = fit($('#c2Cv'));
    const f = frame(w, h, [28, 18, 44, 52], -1, 3.5, 0, 1);
    axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
    xTicks(c, f, [[-1, '0.1'], [0, '1'], [1, '10'], [2, '100'], [3, '1,000']]);
    yTicks(c, f, [[0, '0%'], [0.5, '50%'], [1, '100%']]);
    const freePts = [], antPts = [];
    for (let i = 0; i <= 120; i++) {
      const lx = -1 + 4.5 * i / 120, conc = Math.pow(10, lx);
      freePts.push([f.X(lx), f.Y(M.occ(conc, this.Kd, 0, 1))]);
      antPts.push([f.X(lx), f.Y(M.occ(conc, this.Kd, this.B, 1))]);
    }
    line(c, freePts, C.gold, 2, this.B > 0 ? [5, 4] : []);
    if (this.B > 0) line(c, antPts, C.cyan, 2.5);
    const curX = f.X(Math.log10(Math.max(0.1, this.C)));
    const curY = f.Y(M.occ(this.C, this.Kd, this.B, 1));
    dot(c, curX, curY, 5, this.B > 0 ? C.cyan : C.gold);
    const placed = [];
    label(c, t('ch2.cv.free'), f.X(Math.log10(this.Kd)) - 6, f.Y(0.55), C.gold, placed, f, 'right');
    if (this.B > 0) label(c, t('ch2.cv.ant'), f.X(Math.log10(this.Kd * (1 + this.B))) + 6, f.Y(0.45), C.cyan, placed, f, 'left');
  }
});
function sync2() {
  s2.C = num('c2C'); s2.Kd = num('c2Kd'); s2.B = num('c2B');
  put('#c2Co', u('nm', s2.C)); put('#c2Kdo', u('nm', s2.Kd)); put('#c2Bo', u('nm', s2.B));
  const R = M.occupancy({ C: s2.C, Kd: s2.Kd, B: s2.B, KB: 1 });
  put('#c2Occ', u('pct', fmt(R.occ * 100, 0)));
  put('#c2Free', u('pct', fmt(R.occFree * 100, 0)));
  put('#c2Ec50', u('nm', fmt(R.ec50, 0)));
  put('#c2Dr', u('x', fmt(R.dr, 1)));
  putHTML('#c2Say', t(s2.B > 0 ? 'ch2.say.ant' : 'ch2.say.free', { occ: fmt(R.occ * 100, 0), free: fmt(R.occFree * 100, 0), dr: fmt(R.dr, 1), ec50: fmt(R.ec50, 0) }));
  s2.dirty = true;
}
onIn(['c2C', 'c2Kd', 'c2B'], sync2);

/* ───────── ch3: operational model ───────── */
const s3 = reg($('#c3Cv'), {
  tB: 1, KB: 10, mix: false,
  draw() {
    const { c, w, h } = fit($('#c3Cv'));
    const f = frame(w, h, [28, 18, 44, 52], -1, 4, 0, 1);
    axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
    xTicks(c, f, [[-1, '0.1'], [0, '1'], [1, '10'], [2, '100'], [3, '1,000'], [4, '10,000']]);
    yTicks(c, f, [[0, '0%'], [0.5, '50%'], [1, '100%']]);
    const G = M.agonist({ tB: this.tB, KB: this.KB });
    const pA = [], pB = [], pM = [];
    const aConc = G.aMixConc / M.CH3.KA;
    for (let i = 0; i <= 120; i++) {
      const lx = -1 + 5 * i / 120, conc = Math.pow(10, lx);
      pA.push([f.X(lx), f.Y(G.respA(conc))]);
      pB.push([f.X(lx), f.Y(G.respB(conc))]);
      pM.push([f.X(lx), f.Y(M.resp2(aConc, M.CH3.tA, conc / this.KB, this.tB))]);
    }
    line(c, pA, C.green, 2, [5, 4]);
    line(c, pB, C.cyan, 2.5);
    if (this.mix) line(c, pM, C.red, 2.5);
    const placed = [];
    label(c, t('ch3.cv.full'), f.X(1.6), f.Y(0.88), C.green, placed, f, 'left');
    label(c, t('ch3.cv.drugb'), f.X(2.4), f.Y(Math.max(0.08, G.B.max - 0.06)), C.cyan, placed, f, 'left');
    if (this.mix) label(c, t('ch3.cv.mix'), f.X(2.4), f.Y(M.resp2(aConc, M.CH3.tA, 100, this.tB) + 0.06), C.red, placed, f, 'left');
  }
});
function sync3() {
  s3.tB = num('c3Tb'); s3.KB = num('c3Kb'); s3.mix = $('#c3Mix').checked;
  put('#c3Tbo', fmt(s3.tB, 1)); put('#c3Kbo', u('nm', s3.KB));
  const G = M.agonist({ tB: s3.tB, KB: s3.KB });
  put('#c3Bmax', u('pct', fmt(G.B.max * 100, 0)));
  put('#c3Bec50', isFinite(G.B.ec50) ? u('nm', sig(G.B.ec50, 2)) : t('na'));
  put('#c3Amax', u('pct', fmt(G.A.max * 100, 0)));
  put('#c3With', u('pct', fmt(G.withB * 100, 0)));
  putHTML('#c3Say', t(s3.mix ? 'ch3.say.mix' : 'ch3.say.alone', { bmax: fmt(G.B.max * 100, 0), bec50: isFinite(G.B.ec50) ? sig(G.B.ec50, 2) : '—', alone: fmt(G.aloneMix * 100, 0), with: fmt(G.withB * 100, 0) }));
  s3.dirty = true;
}
onIn(['c3Tb', 'c3Kb'], sync3);
$('#c3Mix').addEventListener('change', sync3);

/* ───────── ch4: selectivity & two quantal curves ───────── */
const s4 = reg($('#c4Cv'), {
  D: 20, S: 20, sd: 0.6,
  draw() {
    const { c, w, h } = fit($('#c4Cv'));
    const f = frame(w, h, [28, 18, 44, 52], 0, 3.2, 0, 1);
    axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
    xTicks(c, f, [[0, '1'], [1, '10'], [2, '100'], [3, '1,000']]);
    yTicks(c, f, [[0, '0%'], [0.5, '50%'], [0.8, '80%'], [1, '100%']]);
    const R = M.selectivity({ D: this.D, S: this.S, sd: this.sd });
    if (R.open) {
      const x0 = Math.max(f.L, f.X(Math.log10(R.lo))), x1 = Math.min(f.R, f.X(Math.log10(R.hi)));
      if (x1 > x0) { c.fillStyle = 'rgba(122,214,160,0.12)'; c.fillRect(x0, f.T, x1 - x0, f.B - f.T); }
    }
    const pB = [], pH = [];
    for (let i = 0; i <= 120; i++) {
      const lx = 3.2 * i / 120, D = Math.pow(10, lx);
      pB.push([f.X(lx), f.Y(R.curve(D, 0))]);
      pH.push([f.X(lx), f.Y(R.curve(D, 1))]);
    }
    line(c, pB, C.green, 2.5);
    line(c, pH, C.red, 2.5);
    const dx = f.X(Math.log10(this.D));
    line(c, [[dx, f.T], [dx, f.B]], C.gold, 1.5, [4, 4]);
    dot(c, dx, f.Y(R.pBen), 4.5, C.green);
    dot(c, dx, f.Y(R.pHarm), 4.5, C.red);
    const placed = [];
    label(c, t('ch4.cv.ben'), f.X(1), f.Y(0.55), C.green, placed, f, 'right');
    label(c, t('ch4.cv.harm'), f.X(Math.log10(R.TD50)), f.Y(0.45), C.red, placed, f, 'left');
  }
});
function sync4() {
  s4.D = num('c4D'); s4.S = num('c4S'); s4.sd = num('c4Sd');
  put('#c4Do', u('mg', s4.D)); put('#c4So', u('x', s4.S)); put('#c4Sdo', fmt(s4.sd, 2));
  const R = M.selectivity({ D: s4.D, S: s4.S, sd: s4.sd });
  put('#c4Ben', u('pct', fmt(R.pBen * 100, 0)));
  put('#c4Harm', u('pct', fmt(R.pHarm * 100, 1)));
  put('#c4Win', R.open ? `${fmt(R.lo, 1)}–${fmt(R.hi, 1)} mg` : t('ch4.closed'));
  put('#c4Width', R.open ? u('x', fmt(R.width, 1)) : '—');
  putHTML('#c4Say', t(R.open ? 'ch4.say.open' : 'ch4.say.closed', { d: s4.D, ben: fmt(R.pBen * 100, 0), harm: fmt(R.pHarm * 100, 1), lo: fmt(R.lo, 1), hi: fmt(R.hi, 1), sdc: fmt(R.sdClose, 2) }));
  s4.dirty = true;
}
onIn(['c4D', 'c4S', 'c4Sd'], sync4);

/* ───────── ch5: oral Bateman & repeated doses ───────── */
const s5 = reg($('#c5Cv'), {
  D: 100, tau: 8, th: 8, eh: 0.5, miss: false, dbl: false,
  draw() {
    const { c, w, h } = fit($('#c5Cv'));
    const R = M.oral({ D: this.D, tau: this.tau, th: this.th, EH: this.eh, n: Math.ceil(96 / this.tau), miss: this.miss ? 6 : -1, double: this.dbl });
    const R0 = M.oral({ D: this.D, tau: this.tau, th: this.th, EH: this.eh, n: Math.ceil(96 / this.tau) });
    let ymax = Math.max(R0.cmaxSS * 1.35, 1);
    for (let t0 = 0; t0 <= 96; t0 += 0.5) ymax = Math.max(ymax, R.conc(t0) * 1.15);
    const f = frame(w, h, [28, 18, 44, 52], 0, 96, 0, ymax);
    axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
    xTicks(c, f, [[0, '0'], [24, '24'], [48, '48'], [72, '72'], [96, '96']]);
    yTicks(c, f, [[0, '0'], [ymax * 0.5, fmt(ymax * 0.5, 1)], [ymax, fmt(ymax, 1)]]);
    const pts = [], pts0 = [];
    for (let t0 = 0; t0 <= 96; t0 += 0.4) {
      pts.push([f.X(t0), f.Y(R.conc(t0))]);
      if (this.miss) pts0.push([f.X(t0), f.Y(R0.conc(t0))]);
    }
    if (this.miss) line(c, pts0, C.dimfill, 1.5, [4, 4]);
    line(c, pts, C.cyan, 2.5);
    const placed = [];
    label(c, t('ch5.cv.cavg') + ' ' + fmt(R0.cavgSS, 2), f.X(70), f.Y(R0.cavgSS) - 12, C.gold, placed, f, 'left');
    line(c, [[f.L, f.Y(R0.cavgSS)], [f.R, f.Y(R0.cavgSS)]], C.gold, 1, [4, 4]);
  }
});
function sync5() {
  s5.D = num('c5D'); s5.tau = num('c5Tau'); s5.th = num('c5Th'); s5.eh = num('c5Eh');
  s5.miss = $('#c5Miss').checked; s5.dbl = $('#c5Dbl').checked;
  $('#c5Dbl').disabled = !s5.miss;
  put('#c5Do', u('mg', s5.D)); put('#c5Tauo', u('h', s5.tau)); put('#c5Tho', u('h', s5.th)); put('#c5Eho', fmt(s5.eh, 2));
  const R = M.oral({ D: s5.D, tau: s5.tau, th: s5.th, EH: s5.eh, n: Math.ceil(96 / s5.tau), miss: s5.miss ? 6 : -1, double: s5.dbl });
  let peakAfter = 0;
  if (s5.miss) { for (let t0 = 6 * s5.tau; t0 <= 96; t0 += 0.1) peakAfter = Math.max(peakAfter, R.conc(t0)); }
  put('#c5F', u('pct', fmt(R.F * 100, 0)));
  put('#c5Tmax', u('h', fmt(R.tmax, 1)));
  put('#c5Ss', `${fmt(R.cminSS, 2)}–${fmt(R.cmaxSS, 2)}`);
  put('#c5Acc', u('x', fmt(R.accum, 1)));
  const mode = !s5.miss ? 'ok' : s5.dbl ? 'double' : 'miss';
  putHTML('#c5Say', t('ch5.say.' + mode, { f: fmt(R.F * 100, 0), t90: fmt(R.t90, 1), peak: fmt(peakAfter, 2), ssmax: fmt(R.cmaxSS, 2) }));
  s5.dirty = true;
}
onIn(['c5D', 'c5Tau', 'c5Th', 'c5Eh'], sync5);
$('#c5Miss').addEventListener('change', sync5);
$('#c5Dbl').addEventListener('change', sync5);

/* ───────── ch6: enzyme interactions ───────── */
const s6 = reg($('#c6Cv'), {
  fm: 0.9, aG: 0.2, aH: 1, pro: false,
  draw() {
    const { c, w, h } = fit($('#c6Cv'));
    const C6 = M.interactionCurves({ fm: this.fm, aG: this.aG, aH: this.aH, prodrug: this.pro }, { n: 1 });
    let ymax = 0.5;
    for (let t0 = 0; t0 <= 24; t0 += 0.2) ymax = Math.max(ymax, C6.before.conc(t0), C6.after.conc(t0));
    ymax *= 1.15;
    const f = frame(w, h, [28, 18, 44, 52], 0, 24, 0, ymax);
    axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
    xTicks(c, f, [[0, '0'], [6, '6'], [12, '12'], [18, '18'], [24, '24']]);
    yTicks(c, f, [[0, '0'], [ymax * 0.5, fmt(ymax * 0.5, 2)], [ymax, fmt(ymax, 2)]]);
    const p0 = [], p1 = [];
    for (let t0 = 0; t0 <= 24; t0 += 0.2) { p0.push([f.X(t0), f.Y(C6.before.conc(t0))]); p1.push([f.X(t0), f.Y(C6.after.conc(t0))]); }
    line(c, p0, C.gold, 2, [5, 4]);
    line(c, p1, C.red, 2.5);
    const placed = [];
    label(c, t('ch6.cv.before'), f.X(6), f.Y(C6.before.conc(6)) + 14, C.gold, placed, f, 'left');
    label(c, t('ch6.cv.after'), f.X(4), f.Y(C6.after.conc(4)) - 14, C.red, placed, f, 'left');
  }
});
function sync6() {
  s6.fm = num('c6Fm'); s6.aG = num('c6Ag'); s6.aH = num('c6Ah'); s6.pro = $('#c6Pro').checked;
  put('#c6Fmo', fmt(s6.fm, 2)); put('#c6Ago', fmt(s6.aG, 2)); put('#c6Aho', fmt(s6.aH, 1));
  const R = M.interaction({ fm: s6.fm, aG: s6.aG, aH: s6.aH, prodrug: s6.pro });
  put('#c6Fg2', fmt(R.FG2, 2));
  put('#c6Auc', u('x', fmt(R.auc, 2)));
  put('#c6Th', u('x', fmt(R.thRatio, 2)));
  put('#c6Act', s6.pro ? u('x', fmt(R.active, 2)) : '—');
  const key = s6.pro ? 'pro' : (R.auc >= 1 ? 'inhib' : 'induce');
  putHTML('#c6Say', t('ch6.say.' + key, { auc: fmt(R.auc, 2), gut: fmt(R.gut, 2), act: fmt(R.active, 2) }));
  s6.dirty = true;
}
onIn(['c6Fm', 'c6Ag', 'c6Ah'], sync6);
$('#c6Pro').addEventListener('change', sync6);
$('#c6Grapefruit').addEventListener('click', () => { setv('c6Fm', 0.9); setv('c6Ag', 0.2); setv('c6Ah', 1); $('#c6Pro').checked = false; sync6(); });
$('#c6Hepatic').addEventListener('click', () => { setv('c6Fm', 0.9); setv('c6Ag', 1); setv('c6Ah', 0.1); $('#c6Pro').checked = false; sync6(); });
$('#c6Inducer').addEventListener('click', () => { setv('c6Fm', 0.9); setv('c6Ag', 1.8); setv('c6Ah', 2.5); $('#c6Pro').checked = false; sync6(); });

/* ───────── ch8: regression to the mean ───────── */
const s8 = reg($('#c8Cv'), {
  c: 60, rho: 0.5, dr: 6, pts: null, lastRho: -1,
  draw() {
    const { c, w, h } = fit($('#c8Cv'));
    if (!this.pts || this.lastRho !== this.rho) { this.pts = M.rtmSample({ rho: this.rho }, 200, 11); this.lastRho = this.rho; }
    const f = frame(w, h, [28, 18, 44, 52], 20, 85, 20, 85);
    axes(c, f, t('ch8.cv.x'), t('ch8.cv.y'));
    xTicks(c, f, [[20, '20'], [40, '40'], [60, '60'], [80, '80']]);
    yTicks(c, f, [[20, '20'], [40, '40'], [60, '60'], [80, '80']]);
    line(c, [[f.X(20), f.Y(20)], [f.X(85), f.Y(85)]], C.line, 1, [4, 4]);
    const cx = f.X(this.c);
    line(c, [[cx, f.T], [cx, f.B]], C.gold, 1.5, [4, 4]);
    for (const p of this.pts) {
      const enr = p.x0 >= this.c;
      dot(c, f.X(p.x0), f.Y(p.x1), enr ? 3.2 : 2.2, enr ? C.cyan : C.dimfill);
    }
    const R = M.rtm({ c: this.c, rho: this.rho, dr: this.dr });
    dot(c, f.X(R.base), f.Y(R.base - R.drop), 6, C.gold);
    const placed = [];
    label(c, t('ch8.cv.cut') + ' ' + this.c, cx + 4, f.T + 12, C.gold, placed, f, 'left');
  }
});
function sync8() {
  s8.c = num('c8C'); s8.rho = num('c8Rho'); s8.dr = num('c8Dr');
  put('#c8Co', u('pts', s8.c)); put('#c8Rhoo', fmt(s8.rho, 2)); put('#c8Dro', u('pts', s8.dr));
  const R = M.rtm({ c: s8.c, rho: s8.rho, dr: s8.dr });
  put('#c8Rtm', u('pts', fmt(R.drop, 1)));
  put('#c8Pl', u('pts', fmt(R.placebo, 1)));
  put('#c8DrOut', u('pts', fmt(R.drug, 1)));
  put('#c8Share', u('pct', fmt(R.truePlShare * 100, 0)));
  putHTML('#c8Say', t('ch8.say.ok', { c: s8.c, enr: fmt(R.enrolled * 100, 0), drop: fmt(R.drop, 1), pl: fmt(R.placebo, 1), dr: fmt(R.drug, 1), share: fmt(R.truePlShare * 100, 0) }));
  s8.dirty = true;
}
onIn(['c8C', 'c8Rho', 'c8Dr'], sync8);

/* ───────── ch9: clinical trial attrition ───────── */
const s9 = reg($('#c9Cv'), {
  p1: 0.632, p2: 0.307, p3: 0.581,
  draw() {
    const { c, w, h } = fit($('#c9Cv'));
    const R = M.attrition({ p1: this.p1, p2: this.p2, p3: this.p3 });
    const stages = [
      [t('ch9.cv.s1'), 1, C.cyan],
      [t('ch9.cv.s2'), this.p1, C.gold],
      [t('ch9.cv.s3'), this.p1 * this.p2, C.red],
      [t('ch9.cv.s4'), this.p1 * this.p2 * this.p3, C.violet],
      [t('ch9.cv.s5'), R.loa, C.green],
    ];
    const f = frame(w, h, [24, 18, 36, 20], 0, 1, 0, stages.length);
    const barH = (f.B - f.T) / stages.length;
    stages.forEach(([lbl, val, col], i) => {
      const y = f.T + i * barH + barH * 0.2, bh = barH * 0.6;
      const bw = Math.max(3, (f.R - f.L) * val);
      c.fillStyle = C.grid; c.fillRect(f.L, y, f.R - f.L, bh);
      c.fillStyle = col; c.fillRect(f.L, y, bw, bh);
      c.fillStyle = C.ink; c.textAlign = 'left';
      c.fillText(`${lbl}  ${fmt(val * 100, 1)}%`, f.L + 8, y + bh / 2);
    });
  }
});
function sync9() {
  s9.p1 = num('c9P1'); s9.p2 = num('c9P2'); s9.p3 = num('c9P3');
  put('#c9P1o', u('pct', fmt(s9.p1 * 100, 1)));
  put('#c9P2o', u('pct', fmt(s9.p2 * 100, 1)));
  put('#c9P3o', u('pct', fmt(s9.p3 * 100, 1)));
  const R = M.attrition({ p1: s9.p1, p2: s9.p2, p3: s9.p3 });
  put('#c9Loa', u('pct', fmt(R.loa * 100, 1)));
  put('#c9Per', fmt(R.per, 1));
  put('#c9P2out', u('pct', fmt(s9.p2 * 100, 1)));
  putHTML('#c9Say', t('ch9.say.ok', { loa: fmt(R.loa * 100, 1), per: fmt(R.per, 1), p2: fmt(s9.p2 * 100, 1) }));
  s9.dirty = true;
}
onIn(['c9P1', 'c9P2', 'c9P3'], sync9);

langHooks.push(sync1, sync2, sync3, sync4, sync5, sync6, sync8, sync9);
applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
