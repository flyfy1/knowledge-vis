/* How a transistor becomes a logic gate: i18n runtime, wiring and drawing. All visible text comes from copy.*.js
   (generated from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials
   (figures/dg-*.html). The runtime head follows computing/ml/how-pretraining-works/app.js. */
(() => {
'use strict';
const M = window.GateModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254' };
const FONT = '12px -apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif';
const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
const V = (x, d) => t('u.v', { v: fmt(x, d == null ? 2 : d) });
const PS = x => t('u.ps', { v: fmt(x, x < 10 ? 1 : 0) });
const ticks = (a, b, step, d) => { const out = []; for (let x = a; x <= b + 1e-9; x += step) out.push([x, fmt(x, d || 0)]); return out; };

/* ═════════ ch2: one transistor pulls a node ═════════ */
{
  const cv = $('#s1Cv'); let cur = null, ghost = null;
  const st = () => ({ dev: radio('s1Dev'), task: radio('s1Task'), vg: num('s1Vg') });
  const sim = reg(cv, {
    draw() {
      if (!cur) return;
      const { c, w, h } = fit(cv), f = frame(w, h, [26, 16, 40, 44], 0, 200, 0, 1.05);
      axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
      xTicks(c, f, ticks(0, 200, 50)); yTicks(c, f, ticks(0, 1, 0.25, 2));
      line(c, ghost.t.map((x, i) => [f.X(x), f.Y(ghost.v[i])]), C.dimfill, 2);
      const ly = f.Y(cur.limit); line(c, [[f.L, ly], [f.R, ly]], C.cyan, 1.2, [5, 4]);
      c.fillStyle = C.cyan; c.textAlign = 'right'; c.fillText(t('ch2.cv.lim') + ' ' + V(cur.limit), f.R - 4, ly + (cur.limit > 0.5 ? 12 : -12));
      line(c, cur.t.map((x, i) => [f.X(x), f.Y(cur.v[i])]), C.gold, 2.6);
      dot(c, f.X(200), f.Y(cur.final), 4.5, C.gold);
    }
  });
  function update() {
    const S = st(), other = S.dev === 'n' ? 'p' : 'n';
    cur = M.passTransient(S); ghost = M.passTransient({ dev: other, task: S.task });
    put('#s1Vgo', V(S.vg, 2));
    put('#s1Re', V(cur.final)); put('#s1Rl', V(cur.limit)); put('#s1Rt', cur.t90 == null ? t('never') : PS(cur.t90)); put('#s1Ri', t('u.ua', { v: fmt(Math.abs(cur.ion), 0) }));
    const start = S.task === 'up' ? 0 : M.P.VDD, fullOn = S.dev === 'n' ? S.vg >= M.P.VDD - 1e-9 : S.vg <= 1e-9;
    const vars = { dev: t('ch2.opt.' + S.dev), task: t('ch2.opt.' + S.task), end: V(cur.final), lim: V(cur.limit), t: cur.t90 == null ? '' : PS(cur.t90), vt: fmt(M.P.VTN, 1) };
    let key = 'ch2.say.full';
    if (Math.abs(cur.limit - start) < 1e-9) key = 'ch2.say.off';
    else if (cur.t90 == null) key = fullOn ? 'ch2.say.stuck' : 'ch2.say.part';
    putHTML('#s1Say', t(key, vars));
    sim.dirty = true;
  }
  onRadio('s1Dev', () => { $('#s1Vg').value = radio('s1Dev') === 'n' ? M.P.VDD : 0; update(); });
  onRadio('s1Task', update); onIn(['s1Vg'], update);
  langHooks.push(update); update();
}

/* ═════════ ch3: the inverter's transfer curve ═════════ */
{
  const cv = $('#i2Cv'); let S = null, curve = null;
  const sim = reg(cv, {
    draw() {
      if (!S) return;
      const Vd = S.p.VDD, { c, w, h } = fit(cv), f = frame(w, h, [26, 16, 40, 44], 0, 1.2, 0, 1.25);
      axes(c, f, t('ch3.cv.x'), t('ch3.cv.y'));
      xTicks(c, f, ticks(0, 1.2, 0.2, 1)); yTicks(c, f, ticks(0, 1.2, 0.2, 1));
      line(c, [[f.X(0), f.Y(0)], [f.X(1.2), f.Y(1.2)]], C.dimfill, 1.2, [4, 4]);
      const imax = Math.max(1e-9, ...curve.map(p => p[2]));
      line(c, curve.map(p => [f.X(p[0]), f.Y(p[2] / imax * Vd * 0.8)]), C.cyan, 1.8, [6, 4]);
      c.fillStyle = C.cyan; c.textAlign = 'left'; const pk = curve.reduce((a, p) => p[2] > a[2] ? p : a);
      c.fillText(t('ch3.cv.i'), Math.min(f.R - 40, f.X(pk[0]) + 8), f.Y(Vd * 0.8) - 2);
      line(c, curve.map(p => [f.X(p[0]), f.Y(p[1])]), C.gold, 2.6);
      dot(c, f.X(S.VM), f.Y(S.VM), 5, C.gold);
      c.fillStyle = C.gold; c.textAlign = 'left'; c.fillText(t('ch3.cv.vm') + ' ' + V(S.VM), f.X(S.VM) + 10, f.Y(S.VM) + 14);
    }
  });
  function update() {
    const VDD = num('i2V'), WP = num('i2W');
    S = M.inverterStats({ VDD, WP });
    curve = []; for (let i = 0; i <= 200; i++) { const x = VDD * i / 200; curve.push([x, M.vtc(x, S.p), M.invCurrent(x, S.p)]); }
    put('#i2Vo', V(VDD, 2)); put('#i2Wo', t('u.x', { v: fmt(WP, 2) }));
    put('#i2Rm', V(S.VM)); put('#i2Rg', t('u.x', { v: fmt(S.gain, 0) })); put('#i2Ri', t('u.ua', { v: fmt(S.Ipeak, 1) })); put('#i2R0', t('u.ua', { v: fmt(Math.max(S.I0, S.IV), 0) }));
    const d = S.VM - VDD / 2, key = Math.abs(d) < 0.005 ? 'ch3.say.sym' : d > 0 ? 'ch3.say.up' : 'ch3.say.down';
    putHTML('#i2Say', t(key, { vm: V(S.VM), g: fmt(S.gain, 0) }));
    sim.dirty = true;
  }
  onIn(['i2V', 'i2W'], update);
  langHooks.push(update); update();
}

/* ═════════ ch4: noise relay ═════════ */
{
  const cv = $('#n3Cv'); let R = null, S = null;
  const sim = reg(cv, {
    draw() {
      if (!R) return;
      const { c, w, h } = fit(cv), f = frame(w, h, [26, 16, 40, 44], 0, S.N, 0, 1.05);
      axes(c, f, t('ch4.cv.x'), t('ch4.cv.y'));
      const step = S.N <= 10 ? 1 : S.N <= 100 ? 20 : S.N <= 500 ? 100 : 250;
      xTicks(c, f, ticks(0, S.N, step)); yTicks(c, f, ticks(0, 1, 0.5, 1));
      line(c, [[f.L, f.Y(0.5)], [f.R, f.Y(0.5)]], C.dimfill, 1, [4, 4]);
      R.traces.forEach((tr, i) => {
        const bit = i % 2, end = tr[tr.length - 1][1], bad = (end > 0.5) !== (bit === 1);
        line(c, tr.map(([n, v]) => [f.X(n), f.Y(v)]), bad ? C.red : bit ? C.gold : C.cyan, bad ? 1.8 : 1.2);
      });
    }
  });
  function update() {
    S = { mode: radio('n3Mode'), kind: radio('n3Kind'), noise: num('n3Z'), N: num('n3N'), a: num('n3A') };
    R = M.relay(Object.assign({ keep: 16, signals: 64 }, S));
    const tol = M.tolerableNoise(S.mode, S.a).noise;
    $('#n3A').disabled = S.mode !== 'lin';
    put('#n3Zo', V(S.noise)); put('#n3No', fmt(S.N)); put('#n3Ao', fmt(S.a, 2));
    put('#n3Rw', t('u.of', { v: fmt(R.wrong), n: fmt(R.signals) })); put('#n3Rf', R.firstErr == null ? t('none') : t('u.stage', { v: fmt(R.firstErr) })); put('#n3Rt', V(tol));
    const vars = { n: fmt(S.N), w: fmt(R.wrong), f: R.firstErr == null ? '' : fmt(R.firstErr), tol: V(tol) };
    let key;
    if (S.mode === 'lin' && tol <= 0) key = S.a < 1 ? 'ch4.say.lin' : 'ch4.say.lin1';
    else if (R.wrong === 0 && R.firstErr == null) key = S.mode === 'lin' ? 'ch4.say.linok' : 'ch4.say.ok';
    else key = 'ch4.say.bad';
    putHTML('#n3Say', t(key, vars));
    sim.dirty = true;
  }
  onRadio('n3Mode', update); onRadio('n3Kind', update); onIn(['n3Z', 'n3N', 'n3A'], update);
  langHooks.push(update); update();
}

/* ═════════ ch5: switch-level bench ═════════ */
{
  const cv = $('#b4Cv'), tt = $('#b4Tt'), inp = { A: 0, B: 0, C: 0 };
  let G = null, D = null;
  const st = () => ({ pu: $('#b4Pu').value, pd: $('#b4Pd').value, puType: radio('b4PuT'), pdType: radio('b4PdT') });
  function setPreset(k) {
    const p = M.PRESETS[k]; $('#b4Pu').value = p.pu; $('#b4Pd').value = p.pd;
    document.querySelector(`input[name="b4PuT"][value="${p.puType}"]`).checked = true;
    document.querySelector(`input[name="b4PdT"][value="${p.pdType}"]`).checked = true;
    update();
  }
  // draw one network into the region (x, y, w, h); returns nothing. on: input name → closed
  function drawNet(c, L, x, y, w, h, on, type, lit) {
    const cx = x + w / 2;
    if (L.leaf) {
      const bw = Math.min(54, w - 8), bh = Math.min(34, h - 10), by = y + (h - bh) / 2, closed = on(L.leaf);
      const wire = lit && closed ? C.gold : C.line;
      line(c, [[cx, y], [cx, by]], wire, 1.6); line(c, [[cx, by + bh], [cx, y + h]], wire, 1.6);
      c.fillStyle = closed ? 'rgba(122,214,160,.16)' : C.bg; c.strokeStyle = closed ? C.green : C.dimfill; c.lineWidth = 1.6;
      c.setLineDash(closed ? [] : [4, 3]); c.beginPath(); c.rect(cx - bw / 2, by, bw, bh); c.fill(); c.stroke(); c.setLineDash([]);
      c.textAlign = 'center'; c.fillStyle = type === 'p' ? C.violet : C.cyan; c.fillText((type === 'p' ? 'P' : 'N') + ' ' + L.leaf, cx, by + bh / 2);
      return;
    }
    const tot = L.k === 's' ? L.kids.reduce((s, k) => s + k.h, 0) : L.kids.reduce((s, k) => s + k.w, 0);
    if (L.k === 's') { let yy = y; for (const k of L.kids) { const hh = h * k.h / tot; drawNet(c, k, x, yy, w, hh, on, type, lit); yy += hh; } return; }
    let xx = x; const cs = [];
    for (const k of L.kids) { const ww = w * k.w / tot; cs.push(xx + ww / 2); drawNet(c, k, xx, y, ww, h, on, type, lit); xx += ww; }
    const a = Math.min(cs[0], cx), b = Math.max(cs[cs.length - 1], cx);
    line(c, [[a, y], [b, y]], C.line, 1.6); line(c, [[a, y + h], [b, y + h]], C.line, 1.6);
  }
  const sim = reg(cv, {
    draw() {
      if (!G) return;
      const { c, w, h } = fit(cv), Lu = M.layoutNet(G.pu), Ld = M.layoutNet(G.pd);
      const onFor = type => name => type === 'n' ? inp[name] === 1 : inp[name] === 0;
      const up = M.conducts(G.pu, onFor(G.puType)), dn = M.conducts(G.pd, onFor(G.pdType)), out = M.evalGate(G, inp);
      const top = 26, bot = h - 26, mid = top + (bot - top) * Lu.h / (Lu.h + Ld.h), netW = Math.min(w - 110, Math.max(Lu.w, Ld.w) * 76), x0 = 20 + (w - 110 - netW) / 2;
      c.font = FONT; c.textBaseline = 'middle';
      line(c, [[x0 - 10, top], [x0 + netW + 10, top]], C.mute, 3); line(c, [[x0 - 10, bot], [x0 + netW + 10, bot]], C.mute, 3);
      c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch5.cv.vdd'), x0 + netW + 16, top); c.fillText(t('ch5.cv.gnd'), x0 + netW + 16, bot);
      drawNet(c, Lu, x0, top, netW, mid - top - 12, onFor(G.puType), G.puType, up);
      drawNet(c, Ld, x0, mid + 12, netW, bot - mid - 12, onFor(G.pdType), G.pdType, dn);
      const cx = x0 + netW / 2; line(c, [[cx, mid - 12], [cx, mid + 12]], C.gold, 2);
      dot(c, cx, mid, 4.5, C.gold); line(c, [[cx, mid], [x0 + netW + 12, mid]], C.gold, 2);
      c.fillStyle = out === 'X' ? C.red : out === 'Z' ? C.violet : C.gold; c.textAlign = 'left';
      c.fillText(t('ch5.cv.out') + ' ' + (out === '0' || out === '1' ? out : t('ch5.val.' + out)), x0 + netW + 16, mid);
    }
  });
  function table() {
    const ins = D.tt.ins; let html = '<tr>' + ins.map(n => `<th>${n}</th>`).join('') + `<th>${t('ch5.tt.out')}</th></tr>`;
    for (const r of D.tt.rows) {
      const cur = ins.every(n => r.x[n] === inp[n]);
      html += `<tr${cur ? ' class="cur"' : ''}>` + ins.map(n => `<td>${r.x[n]}</td>`).join('') + `<td class="v${r.out}">${r.out === '0' || r.out === '1' ? r.out : t('ch5.val.' + r.out)}</td></tr>`;
    }
    if (tt.__h !== html) { tt.innerHTML = html; tt.__h = html; }
  }
  function update() {
    const s = st(); G = M.gateOf(s); D = M.describe(G);
    const ins = D.tt.ins;
    ['A', 'B', 'C'].forEach(n => { const b = $('#b4' + n); b.disabled = !ins.includes(n); b.textContent = `${n} = ${inp[n]}`; b.setAttribute('aria-pressed', String(inp[n] === 1)); });
    table();
    put('#b4Rn', D.name || t('ch5.name.none')); put('#b4Rc', fmt(D.transistors)); put('#b4Rx', t('u.of', { v: fmt(D.X), n: fmt(D.tt.rows.length) })); put('#b4Rz', t('u.of', { v: fmt(D.Z), n: fmt(D.tt.rows.length) }));
    const out = M.evalGate(G, inp);
    let key, vars = { name: D.name || '', x: fmt(D.X), z: fmt(D.Z), now: t('ch5.now.' + out) };
    if (D.complementary) key = 'ch5.say.good';
    else if (D.X && !D.Z && !D.weak) key = 'ch5.say.short';
    else if (D.Z && !D.X && !D.weak) key = 'ch5.say.float';
    else if (D.weak && !D.X && !D.Z && D.name) key = 'ch5.say.weak';
    else key = 'ch5.say.mixed';
    putHTML('#b4Say', t(key, vars));
    sim.dirty = true;
  }
  $$('#b4Pre button').forEach(b => b.addEventListener('click', () => setPreset(b.dataset.pre)));
  ['A', 'B', 'C'].forEach(n => $('#b4' + n).addEventListener('click', () => { inp[n] = 1 - inp[n]; update(); }));
  $('#b4Pu').addEventListener('change', update); $('#b4Pd').addEventListener('change', update);
  onRadio('b4PuT', update); onRadio('b4PdT', update);
  langHooks.push(update); setPreset('nand2');
}

/* ═════════ ch6: ring oscillator ═════════ */
{
  const cv = $('#r5Cv'); let R = null, pending = false;
  const sim = reg(cv, {
    draw() {
      if (!R) return;
      const span = Math.min(R.wave[R.wave.length - 1][0], 1.6 * R.T);
      const { c, w, h } = fit(cv), f = frame(w, h, [26, 16, 40, 44], 0, span, 0, 1.25);
      axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
      const raw = span / 5, mag = Math.pow(10, Math.floor(Math.log10(raw))), step = [1, 2, 5, 10].map(k => k * mag).find(s => s >= raw);
      xTicks(c, f, ticks(0, span, step)); yTicks(c, f, ticks(0, 1.2, 0.4, 1));
      const cols = [C.gold, C.cyan, C.violet], pts = R.wave.filter(r => r[0] <= span);
      for (let k = 0; k < 3; k++) line(c, pts.map(r => [f.X(r[0]), f.Y(r[k + 1])]), cols[k], 2);
      c.textAlign = 'left'; const labs = [0, 1, 2].map(k => t('ch6.cv.s', { v: k + 1 })), lw = labs.reduce((s, x) => s + c.measureText(x).width + 34, 0); let lx = f.R - lw + 8;
      for (let k = 0; k < 3; k++) { c.fillStyle = cols[k]; c.fillRect(lx, f.T - 14, 12, 4); c.fillStyle = C.mute; c.fillText(labs[k], lx + 16, f.T - 12); lx += c.measureText(labs[k]).width + 34; }
    }
  });
  function compute() {
    pending = false;
    const N = num('r5N'), F = num('r5F'), VDD = num('r5V');
    R = M.ring({ N, F, VDD });
    put('#r5Rt', PS(R.tp)); put('#r5Rf', t('u.ghz', { v: fmt(R.f * 1000, 2) })); put('#r5Rp', t('u.uw', { v: fmt(R.Psim * 1000, R.Psim * 1000 < 10 ? 1 : 0) })); put('#r5Re', t('u.fj', { v: fmt(R.Esw, 2) }));
    const vars = { n: fmt(N), tp: PS(R.tp), f: t('u.ghz', { v: fmt(R.f * 1000, 2) }), v: V(VDD) };
    putHTML('#r5Say', VDD <= 0.6 + 1e-9 ? t('ch6.say.lowv', vars) : t('ch6.say.main', vars));
    sim.dirty = true;
  }
  function update() {
    put('#r5No', fmt(num('r5N'))); put('#r5Fo', fmt(num('r5F'))); put('#r5Vo', V(num('r5V')));
    if (!pending) { pending = true; requestAnimationFrame(compute); }
  }
  onIn(['r5N', 'r5F', 'r5V'], update);
  langHooks.push(() => { put('#r5Vo', V(num('r5V'))); compute(); }); update(); compute();
}

/* ═════════ ch7: where the energy goes ═════════ */
{
  const cv = $('#e6Cv'); let R = null;
  const sim = reg(cv, {
    draw() {
      if (!R) return;
      const { c, w, h } = fit(cv), split = w < 520 ? 0.58 : 0.66, tEnd = R.t90 * 3;
      const f = frame(w * split, h, [26, 12, 40, 44], 0, tEnd, 0, 1.25);
      axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
      const raw = tEnd / 4, mag = Math.pow(10, Math.floor(Math.log10(raw))), step = [1, 2, 5, 10].map(k => k * mag).find(s => s >= raw);
      xTicks(c, f, ticks(0, tEnd, step)); yTicks(c, f, ticks(0, 1.2, 0.4, 1));
      line(c, R.trace.filter(p => p[0] <= tEnd).map(([x, y]) => [f.X(x), f.Y(y)]), C.gold, 2.4);
      // energy bars
      const bx = w * split + 14, bw = w - bx - 8, emax = 2 * M.P.CNODE * 1.44, Y = e => f.B - (f.B - f.T) * e / emax;
      const heat = R.heat + R.heatDis, bars = [[t('ch7.cv.es'), R.Es, C.gold], [t('ch7.cv.st'), R.discharge ? 0 : R.stored, C.cyan], [t('ch7.cv.ht'), heat, C.red]];
      const cw = bw / 3;
      bars.forEach(([lab, e, col], i) => {
        const x = bx + i * cw + 4; c.fillStyle = col; c.globalAlpha = 0.85; c.fillRect(x, Y(e), cw - 8, f.B - Y(e)); c.globalAlpha = 1;
        c.fillStyle = C.mute; c.textAlign = 'center'; let fs = 12; c.font = FONT.replace('12px', fs + 'px'); while (c.measureText(lab).width > cw - 2 && fs > 8.5) { fs -= 0.5; c.font = FONT.replace('12px', fs + 'px'); } c.fillText(lab, x + (cw - 8) / 2, f.B + 14); c.font = FONT;
        c.fillStyle = C.ink; c.fillText(fmt(e, 2), x + (cw - 8) / 2, Y(e) - 9);
      });
      line(c, [[bx, f.B], [w - 6, f.B]], C.line, 1);
    }
  });
  function update() {
    const kind = radio('e6K'), R0 = Math.pow(10, num('e6R')), W = num('e6W'), VDD = num('e6V'), dis = $('#e6D').checked;
    $('#e6Rl').hidden = kind !== 'R'; $('#e6Wl').hidden = kind === 'R';
    R = M.charge({ kind, R: R0, w: W, VDD, discharge: dis }); R.discharge = dis;
    put('#e6Ro', t('u.kohm', { v: fmt(R0, R0 < 10 ? 1 : 0) })); put('#e6Wo', t('u.x', { v: fmt(W) })); put('#e6Vo', V(VDD));
    const fj = x => t('u.fj', { v: fmt(x, 2) });
    put('#e6Rs', fj(R.Es)); put('#e6Rc', fj(dis ? 0 : R.stored)); put('#e6Rh', fj(R.heat + R.heatDis)); put('#e6Rt', PS(R.t90));
    const vars = { r: t('u.kohm', { v: fmt(R0, R0 < 10 ? 1 : 0) }), w: fmt(W), t: PS(R.t90), es: fj(R.Es), st: fj(R.stored), ht: fj(R.heat) };
    putHTML('#e6Say', t(kind === 'R' ? 'ch7.say.r' : 'ch7.say.p', vars) + (dis ? ' ' + t('ch7.say.dis', vars) : ''));
    sim.dirty = true;
  }
  onRadio('e6K', update); onIn(['e6R', 'e6W', 'e6V'], update); $('#e6D').addEventListener('change', update);
  langHooks.push(update); update();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
