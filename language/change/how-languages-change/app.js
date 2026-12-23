/* Why languages change: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); word forms come from words-data.js; static diagrams are figures/dg-*.html.
   The runtime head and chart helpers follow childhood/learning/how-children-learn-to-talk/app.js. */
(() => {
'use strict';
const M = window.ChangeModels;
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

const W = window.CHANGE_WORDS;
const HAN = Object.fromEntries(W.HAN.map(w => [w.ch, w]));
const chk = id => document.getElementById(id).checked;
const onChk = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('change', fn));
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const skel = s => s.on + '…' + s.coda; // first consonant … last consonant

/* ───────── ch2: sound-change rules over a word list ───────── */
{
  const G = ['c2_g1', 'c2_g2', 'c2_g3', 'c2_gv'], H = ['devoice', 'pal', 'stops', 'm'];
  const row = r => `<div class="row ${r.ok ? 'yes' : 'no'}"><span>${esc(t('ch2.w.' + r.id))} <code>${r.from}</code></span><code class="out">${r.out}</code><code>${r.real}</code><span class="mk" aria-hidden="true">${r.ok ? '✓' : '✗'}</span></div>`;
  function update() {
    const gem = radio('c2set') === 'gem', reverse = radio('c2ord') === 'rev';
    $('#c2Gem').hidden = !gem; $('#c2Han').hidden = gem;
    let rows, left, total, key, vars = {};
    if (gem) {
      const o = { on: G.slice(0, 3).map(chk), verner: chk('c2_gv'), reverse };
      rows = W.GERMANIC.map(w => { const g = M.germanic(w.segs, o); return { id: w.id, from: w.pie, out: g.join(' – '), real: w.got, ok: g.join() === w.want.join() }; });
      const nine = ['p', 't', 'k', 'b', 'd', 'g', 'bʰ', 'dʰ', 'gʰ']; total = 9;
      left = new Set(M.germanic(nine, Object.assign({}, o, { verner: false }))).size;
      const all = o.on.every(Boolean);
      key = !all ? 'gpart' : reverse ? 'grev' : o.verner ? 'gfull' : 'ggrimm'; vars.d = left;
    } else {
      const o = Object.assign({ reverse }, ...H.map(k => ({ [k]: chk('c2_' + k) }))), seen = new Set(), was = new Set();
      rows = W.CH2.map(ch => {
        const w = HAN[ch], s = Object.assign(M.parseMC(w.mc), { ping: w.ping }), y = M.beijing(s, o), a = M.parsePinyin(w.py);
        was.add(skel(s)); seen.add(skel(y));
        return { id: w.id, from: (effLang() === 'zh' ? '' : ch + ' ') + w.mc, out: skel(y), real: `${w.py} <small>${skel(a)}</small>`, ok: y.on === a.on && y.coda === a.coda };
      });
      left = seen.size; total = was.size;
      key = !H.every(k => o[k]) ? 'hpart' : reverse ? 'hrev' : 'hfull';
    }
    const hit = rows.filter(r => r.ok).length;
    const hd = c => `<div class="row hd${c}" aria-hidden="true"><span>${t('ch2.h.from')}</span><span>${t('ch2.h.rule')}</span><span>${t('ch2.h.real')}</span><span></span></div>`;
    putHTML('#c2Words', hd('') + hd(' hd2') + rows.map(row).join(''));
    put('#c2Hit', `${hit} / ${rows.length}`); put('#c2Left', t('ch2.read.leftn', { a: left, b: total }));
    putHTML('#c2Say', t('ch2.say.' + key, Object.assign(vars, { n: rows.length, m: rows.length - hit, k: hit })));
  }
  onRadio('c2set', update); onRadio('c2ord', update); onChk(G.concat(H.map(k => 'c2_' + k)), update);
  langHooks.push(update); update();
}

/* ───────── ch3: run the rules backwards ───────── */
{
  const cv = $('#c3Cv'), L = ['bj', 'gz', 'sh'];
  $('#c3Words').innerHTML = W.CH3.map((ch, i) => `<label><input type="radio" name="c3w" value="${ch}"${i ? '' : ' checked'}><span>${ch}</span></label>`).join('');
  const st = () => { const w = HAN[radio('c3w')], on = L.filter(l => chk('c3_' + l)); return { w, on, c: M.candidates(w, on), mc: M.parseMC(w.mc) }; };
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), S = st(), nx = M.ONS.length, ny = M.CODAS.length, L0 = 40, T0 = 28;
    const cw = Math.min(64, (w - L0 - 8) / nx), chh = (h - T0 - 8) / ny, x0 = L0 + Math.max(0, (w - L0 - 8 - cw * nx) / 2);
    c.font = '15px "Helvetica Neue","Segoe UI","Noto Sans",system-ui,sans-serif'; c.textAlign = 'center'; c.fillStyle = C.ink;
    M.ONS.forEach((o, i) => c.fillText(o, x0 + cw * (i + 0.5), 15));
    M.CODAS.forEach((o, j) => { c.fillStyle = C.ink; c.fillText(o ? '-' + o : '–', x0 - 18, T0 + chh * (j + 0.5)); });
    M.ONS.forEach((o, i) => M.CODAS.forEach((k, j) => {
      const hit = S.c.some(q => q.on === o && q.coda === k);
      c.fillStyle = hit ? 'rgba(99,199,230,.75)' : '#1a1f2b'; c.fillRect(x0 + cw * i + 2, T0 + chh * j + 2, cw - 4, chh - 4);
      if (S.mc.on === o && S.mc.coda === k) dot(c, x0 + cw * (i + 0.5), T0 + chh * (j + 0.5), 5, C.gold);
    }));
    c.font = FONT;
  } });
  function update() {
    const S = st(), n = S.c.length, form = { bj: S.w.py, gz: S.w.jy, sh: '/' + S.w.sh + '/' };
    put('#c3Obs', S.on.length ? S.on.map(l => form[l]).join('  ') : t('na'));
    put('#c3Left', `${n} / ${M.ONS.length * M.CODAS.length}`); put('#c3Mc', `${S.w.mc} (${skel(S.mc)})`);
    const key = !S.on.length ? 'zero' : n === 1 ? 'one' : 'many';
    putHTML('#c3Say', t('ch3.say.' + key, { n, l: S.on.map(l => t('ch3.ctl.' + l)).join(t('ch3.join')), on: n ? S.c[0].on : '', coda: n ? (S.c[0].coda || t('ch3.open')) : '' }));
    $$('#c3Words input').forEach(e => e.setAttribute('aria-label', e.value + ' ' + t('ch2.w.' + HAN[e.value].id)));
    sim.dirty = true;
  }
  onRadio('c3w', update); onChk(L.map(l => 'c3_' + l), update);
  langHooks.push(update); update();
}

/* ───────── ch4: one community ───────── */
{
  const dots = $('#c4Dots'), cv = $('#c4Cv'), T = M.SP.T;
  let seed = 2, now = T, play = false, run, eq;
  const P = () => ({ r: num('c4R'), i0: num('c4I') });
  const sim = reg([dots, cv], {
    step(dt) { if (!play) return; now = Math.min(T, now + dt * 14); if (now >= T) play = false; show(); },
    draw() {
      const k = Math.floor(now);
      { const { c, w, h } = fit(dots), n = 20, s = Math.min(w, h) / n, ox = (w - s * n) / 2, oy = (h - s * n) / 2, a = run.states[k];
        for (let i = 0; i < a.length; i++) dot(c, ox + s * (i % n + 0.5), oy + s * (Math.floor(i / n) + 0.5), s * 0.36, a[i] ? C.gold : C.dimfill); }
      const { c, w, h } = fit(cv), f = frame(w, h, [42, 12, 42, 46], 0, T, 0, 1);
      axes(c, f, t('ch4.cv.x')); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch4.cv.y'), 8, 12);
      line(c, [[10, 29], [26, 29]], C.gold, 3); c.fillText(t('ch4.cv.sim'), 30, 29); const x2 = 48 + c.measureText(t('ch4.cv.sim')).width;
      line(c, [[x2, 29], [x2 + 16, 29]], C.mute, 1.5, [4, 4]); c.fillText(t('ch4.cv.eq'), x2 + 20, 29);
      xTicks(c, f, [0, 50, 100, 150].map(v => [v, String(v)])); yTicks(c, f, [0, 0.25, 0.5, 0.75, 1].map(v => [v, pct(v)]));
      line(c, eq.map((y, x) => [f.X(x), f.Y(y)]), C.mute, 1.5, [4, 4]);
      line(c, run.share.slice(0, k + 1).map((y, x) => [f.X(x), f.Y(y)]), C.gold, 2.8); dot(c, f.X(k), f.Y(run.share[k]), 4.5, C.gold);
    },
  });
  function show() {
    const p = P(), k = Math.floor(now), x = run.share[k], neutral = p.r < 1.005;
    put('#c4Now', pct(x)); put('#c4T', t('u.rounds', { v: k })); put('#c4Play', t(play ? 'ui.pause' : 'ui.play'));
    const key = neutral ? 'neutral' : x >= 0.95 ? 'win' : x < 0.05 && k > 20 ? 'lose' : 'mid';
    if (!play) putHTML('#c4Say', t('ch4.say.' + key, { t: k, p: pct(x), r: fmt(p.r, 2), i: p.i0, w: pct(M.fixProb(p.i0, M.SP.N, p.r)) }));
    sim.dirty = true;
  }
  function update() {
    const p = P(); run = M.spread({ r: p.r, i0: p.i0, seed }); eq = M.curve(p.i0 / M.SP.N, p.r, T); play = false; now = T;
    put('#c4Ro', fmt(p.r, 2)); put('#c4Io', t('u.people', { v: p.i0 }));
    put('#c4T19', p.r > 1.001 ? t('u.rounds', { v: fmt(M.roundsBetween(0.1, 0.9, p.r), 0) }) : t('na')); put('#c4Win', pct(M.fixProb(p.i0, M.SP.N, p.r)));
    show();
  }
  onIn(['c4R', 'c4I'], update);
  $('#c4New').addEventListener('click', () => { seed++; update(); });
  $('#c4Play').addEventListener('click', () => { if (reduced) { now = T; play = false; } else if (play) play = false; else { if (now >= T) now = 0; play = true; } show(); });
  langHooks.push(show, () => put('#c4Io', t('u.people', { v: num('c4I') })), () => put('#c4T19', P().r > 1.001 ? t('u.rounds', { v: fmt(M.roundsBetween(0.1, 0.9, P().r), 0) }) : t('na')));
  update();
}

/* ───────── ch5: 200 communities ───────── */
{
  const cv = $('#c5Cv'); let seed = 1, R;
  const P = () => ({ r: num('c5R'), N: num('c5N'), i0: num('c5I') });
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [26, 14, 42, 46], 0, M.DR.T, 0, 1);
    axes(c, f, t('ch5.cv.x')); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch5.cv.y'), 8, 12);
    xTicks(c, f, [0, 50, 100, 150, 200].map(v => [v, String(v)])); yTicks(c, f, [0, 0.25, 0.5, 0.75, 1].map(v => [v, pct(v)]));
    R.paths.forEach(p => { const e = p[p.length - 1]; line(c, p.map((y, x) => [f.X(x), f.Y(y)]), e === 1 ? 'rgba(233,185,73,.8)' : e === 0 ? 'rgba(163,170,184,.4)' : 'rgba(99,199,230,.7)', 1.4); });
  } });
  function update() {
    const p = P(); R = M.drift(Object.assign({ seed }, p)); const base = p.i0 / p.N, d = v => pct(v, v < 0.1 ? 1 : 0);
    put('#c5Ro', fmt(p.r, 2)); put('#c5No', t('u.people', { v: p.N })); put('#c5Io', t('u.people', { v: p.i0 }));
    put('#c5Won', `${R.won} / ${R.runs}`); put('#c5Ex', d(R.exact)); put('#c5Base', d(base)); put('#c5X', '× ' + fmt(R.exact / base, R.exact / base < 0.95 ? 2 : 1));
    const key = Math.abs(p.r - 1) < 0.005 ? 'neutral' : p.r > 1 ? 'up' : 'down';
    putHTML('#c5Say', t('ch5.say.' + key, { w: R.won, e: d(R.exact), b: d(base), l: d(1 - R.exact), z: R.exact >= 0.0005 ? t('ch5.say.downz') : '' }));
    sim.dirty = true;
  }
  onIn(['c5R', 'c5N', 'c5I'], update); $('#c5New').addEventListener('click', () => { seed++; update(); });
  langHooks.push(update); update();
}

/* ───────── ch8: a chain of villages ───────── */
{
  const cv = $('#c8Cv'); let seed = 1, R;
  const P = () => ({ p: num('c8P'), M: num('c8M'), thr: num('c8H'), wall: chk('c8W') });
  const mix = (a, b, x) => 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * x)).join() + ')';
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), p = P(), n = M.CHN.L, s = Math.min((w - 40) / n, (h - 46) / n), x0 = (w - s * n) / 2 + 10, y0 = 38, thr = p.thr / 100;
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch8.cv.v'), x0, 10); c.textAlign = 'center';
    for (let i = 0; i < n; i++) { c.fillStyle = C.mute; c.fillText(String(i + 1), x0 + s * (i + 0.5), 27); c.fillText(String(i + 1), x0 - 12, y0 + s * (i + 0.5));
      for (let j = 0; j < n; j++) { const v = R.S[i][j]; c.fillStyle = v >= thr - 1e-9 ? mix([140, 110, 45], [245, 205, 95], (v - thr) / (1 - thr + 1e-9)) : mix([24, 30, 42], [52, 92, 110], v / thr); c.fillRect(x0 + s * i + 0.5, y0 + s * j + 0.5, s - 1, s - 1); } }
    c.strokeStyle = C.red; c.lineWidth = 2.5; R.cuts.forEach((a, k) => { const b = k + 1 < R.cuts.length ? R.cuts[k + 1] : n; c.strokeRect(x0 + s * a, y0 + s * a, s * (b - a), s * (b - a)); });
  } });
  function update() {
    const p = P(); R = M.chain(Object.assign({ seed }, p)); const lang1 = v => t('ch8.u.lang', { v });
    put('#c8Po', pct(p.p)); put('#c8Mo', fmt(p.M)); put('#c8Ho', p.thr + '%');
    put('#c8Near', pct(R.near)); put('#c8Ends', pct(R.ends)); put('#c8Li', lang1(R.linked)); put('#c8St', lang1(R.strict));
    putHTML('#c8Say', t('ch8.say.' + (R.linked === R.strict ? 'same' : 'gap'), { a: pct(R.near), b: pct(R.ends), x: R.linked, y: R.strict }));
    sim.dirty = true;
  }
  onIn(['c8P', 'c8M', 'c8H'], update); onChk(['c8W'], update); $('#c8New').addEventListener('click', () => { seed++; update(); });
  langHooks.push(update); update();
}

/* ───────── ch9: the word clock ───────── */
{
  const sq = $('#c9Sq'), cv = $('#c9Cv'); let seed = 5, R;
  const P = () => ({ T: num('c9T'), r1: num('c9A') / 100, r2: num('c9B') / 100 });
  const sim = reg([sq, cv], { draw() {
    { const { c, w, h } = fit(sq), cols = w < 520 ? 20 : 25, rows = 100 / cols, s = Math.min((w - 8) / cols, (h - 8) / rows), ox = (w - s * cols) / 2, oy = (h - s * rows) / 2;
      const ord = R.a.map((x, i) => [x + R.b[i], i]).sort((p, q) => q[0] - p[0]);
      ord.forEach(([v], i) => { c.fillStyle = [C.line, '#4f7f93', C.gold][v]; c.fillRect(ox + s * (i % cols) + 1.5, oy + s * Math.floor(i / cols) + 1.5, s - 3, s - 3); }); }
    const { c, w, h } = fit(cv), f = frame(w, h, [26, 16, 42, 46], 0, 16, 0, 1), p = P();
    axes(c, f, t('ch9.cv.x')); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch9.cv.y'), 8, 12);
    xTicks(c, f, [0, 2, 4, 6, 8, 10, 12, 14, 16].map(v => [v, String(v)])); yTicks(c, f, [0, 0.25, 0.5, 0.75, 1].map(v => [v, pct(v)]));
    const pts = []; for (let x = 0; x <= 16; x += 0.2) pts.push([f.X(x), f.Y(M.share({ T: x }))]); line(c, pts, C.cyan, 2.4);
    line(c, [[f.X(p.T), f.T], [f.X(p.T), f.B]], C.violet, 1.6, [4, 4]);
    c.fillStyle = C.violet; c.textAlign = 'left'; c.fillText(t('ch9.cv.true') + ' ' + fmt(p.T, 1), f.X(p.T) + 6, f.T + 8);
    if (R.both) { const x = Math.min(16, R.est), y = R.both / 100; line(c, [[f.L, f.Y(y)], [f.X(x), f.Y(y)], [f.X(x), f.B]], 'rgba(233,185,73,.6)', 1.4, [2, 3]); dot(c, f.X(x), f.Y(y), 5.5, C.gold);
      const s = t('ch9.cv.read') + ' ' + fmt(R.est, 1), tw = c.measureText(s).width; c.fillStyle = C.gold; c.textAlign = 'left'; c.fillText(s, Math.min(f.X(x) + 9, f.R - tw), Math.max(f.T + 26, f.Y(y) - 12)); }
  } });
  function update() {
    const p = P(), ky = v => t('u.ky', { v }), e = v => (isFinite(v) ? fmt(v, 1) : '∞'); R = M.lists(Object.assign({ seed }, p));
    put('#c9To', ky(fmt(p.T, 1))); put('#c9Ao', pct(p.r1)); put('#c9Bo', pct(p.r2));
    const [lo, hi] = M.binomRange(100, M.share(p), 0.025);
    put('#c9K', t('u.words', { v: R.both })); put('#c9E', R.both ? ky(fmt(R.est, 1)) : t('na')); put('#c9Tr', ky(fmt(p.T, 1))); put('#c9R', t('ch9.u.range', { a: e(M.clock(hi / 100)), b: e(lo ? M.clock(lo / 100) : Infinity) }));
    const key = !R.both ? 'zero' : p.r1 === 0.86 && p.r2 === 0.86 ? 'ok' : 'off';
    putHTML('#c9Say', t('ch9.say.' + key, { t: fmt(p.T, 1), e: fmt(R.est, 1), a: pct(p.r1), b: pct(p.r2) }));
    sim.dirty = true;
  }
  onIn(['c9T', 'c9A', 'c9B'], update); $('#c9New').addEventListener('click', () => { seed++; update(); });
  langHooks.push(update); update();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
