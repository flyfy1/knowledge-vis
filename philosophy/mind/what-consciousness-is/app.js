/* What is consciousness?: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.MindModels;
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
function loop() {
  for (const s of sims) { if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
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


const pct = x => u('pct', fmt(x * 100, 0));

/* percent grid shared by two charts */
function grid(c, f, ticks) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.fillStyle = C.mute; c.textAlign = 'right';
  for (const y of ticks) { c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.fillText(Math.round(y * 100) + '%', f.L - 8, f.Y(y)); }
}
const dot = (c, x, y, col, r = 4) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const path = (c, pts, col, w = 2.4, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]); };
const cls = (sel, k) => { const e = $(sel); if (e) e.className = k; };
const CHANCE = x => (x > 0 && x < 0.0005 ? t('u.tiny') : x < 1 && x > 0.9995 ? t('u.near') : u('pct', fmt(x * 100, x < 0.1 || x > 0.95 ? 1 : 0)));

/* ───────── ch3: binocular rivalry ───────── */
(() => {
  const read = () => ({ left: num('c3L') / 100, right: num('c3R') / 100, fatigue: num('c3F') / 100, noise: num('c3N') / 1000 }), sec = x => (x ? u('sec', fmt(x, 1)) : '–');
  let R = null;
  function sync() {
    const o = read(); R = M.rivalry(o);
    put('#c3Lo', u('pct', num('c3L'))); put('#c3Ro', u('pct', num('c3R'))); put('#c3Fo', u('pct', num('c3F'))); put('#c3No', u('pct', num('c3N')));
    put('#c3Ml', sec(R.left)); put('#c3Mr', sec(R.right)); put('#c3S', pct(R.share)); put('#c3W', u('permin', fmt(R.switches / 10, 1)));
    const k = R.switches < 2 ? 'stuck' : R.share > 0.56 ? 'left' : R.share < 0.44 ? 'right' : 'even';
    putHTML('#c3Say', t('ch3.say.' + k, { l: sec(R.left), r: sec(R.right), s: pct(R.share), n: fmt(R.switches / 10, 1) }));
  }
  const S = reg($('#c3Cv'), { draw() {
    const { c, w, h } = fit($('#c3Cv')), f = frame(w, h, [w < 420 ? 62 : 46, 14, 40, 14], 0, 40, 0, 1.05);
    axes(c, f, t('ch3.cv.x'), ''); c.textAlign = 'center'; [0, 10, 20, 30, 40].forEach(v => c.fillText(String(v), v === 40 ? f.R - 6 : f.X(v), f.B + 11));
    c.textAlign = 'left'; c.fillText(t('ch3.cv.y'), 6, 10); legend(c, { L: 0, R: f.R, T: 16 }, [[C.green, t('ch3.cv.left')], [C.violet, t('ch3.cv.right')]]);
    path(c, R.trace.map(p => [f.X(p[0]), f.Y(p[1])]), C.green, 1.8); path(c, R.trace.map(p => [f.X(p[0]), f.Y(p[2])]), C.violet, 1.8);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c3L', 'c3R', 'c3F', 'c3N'], go); $('#c3Reset').addEventListener('click', () => { setv('c3L', 60); setv('c3R', 60); setv('c3F', 50); setv('c3N', 40); go(); }); langHooks.push(sync);
})();

/* ───────── ch4: masking, the reader is the subject. Nothing changes brightness until the box is ticked and Start is pressed. ───────── */
(() => {
  const K = M.MASK, BTN = ['c4LS', 'c4LG', 'c4RG', 'c4RS'], SAID = { c4LS: ['L', true], c4LG: ['L', false], c4RG: ['R', false], c4RS: ['R', true] };
  let seed = Math.floor(Math.random() * 1e9), S = null, raf = 0, keys = false, last = BTN[0];                    // S: {todo, done, trial, start, shown, gap, phase, late}
  const allow = () => $('#c4Ok').checked, total = () => K.gaps.length * K.each + K.blanks;
  function paint(what) {
    const { c, w, h } = fit($('#c4Cv')), s = K.size, x0 = (w - s) / 2, y0 = (h - s) / 2;
    c.strokeStyle = C.dimfill; c.lineWidth = 2; for (const [x, y, dx, dy] of [[2, 2, 1, 1], [w - 2, 2, -1, 1], [2, h - 2, 1, -1], [w - 2, h - 2, -1, -1]]) { c.beginPath(); c.moveTo(x + dx * 10, y); c.lineTo(x, y); c.lineTo(x, y + dy * 10); c.stroke(); }
    if (what === 'arrow') { const d = S.trial.dir === 'L' ? -1 : 1, m = w / 2, n = h / 2; c.strokeStyle = K.fg; c.lineWidth = 7; c.lineCap = 'butt'; c.beginPath(); c.moveTo(m - d * 11, n - 22); c.lineTo(m + d * 11, n); c.lineTo(m - d * 11, n + 22); c.stroke(); }
    if (what === 'mask') { const r = M.rng(S.maskSeed); c.save(); c.beginPath(); c.rect(x0 + 18, y0 + 18, s - 36, s - 36); c.clip(); c.strokeStyle = K.fg; c.lineWidth = 7; for (let i = 0; i < 26; i++) { const x = x0 + 18 + r() * (s - 36), y = y0 + 18 + r() * (s - 36), a = (r() < 0.5 ? 1 : -1) * 1.107, L = 16; c.beginPath(); c.moveTo(x - Math.cos(a) * L, y - Math.sin(a) * L); c.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); c.stroke(); } c.restore(); }
  }
  function buttons() {
    const ask = !!S && S.phase === 'ask'; BTN.forEach(b => { $('#' + b).disabled = !ask; }); $('#c4Go').disabled = !allow() || (!!S && S.phase !== 'over'); $('#c4Stop').disabled = !S || S.phase === 'over';
    /* a disabled button loses the keyboard focus, so give it back to someone who is using the keyboard */
    if (keys && (document.activeElement === document.body || $('#lab4').contains(document.activeElement))) { const b = ask ? last : !S || S.phase === 'over' ? 'c4Go' : ''; if (b && !$('#' + b).disabled) $('#' + b).focus({ preventScroll: true }); }
  }
  function results() {
    const over = S && S.phase === 'over', R = over ? M.maskScore(S.done) : null;
    K.gaps.forEach(g => { const q = R && R.rows[g]; put('#c4r' + g, q ? t('ch4.res', { r: q.right, s: q.saw, n: q.n }) : '–'); put('#c4d' + g, q ? t('ch4.dc', { d: fmt(q.d, 1), c: fmt(q.c, 1) }) : ''); });
    put('#c4Fa', R ? u('of', R.fa).replace('{n}', R.blanks) : '–'); put('#c4Gu', R ? u('of', R.guessRight).replace('{n}', R.guesses) : '–');
    const p = R && R.guesses ? M.atLeast(R.guessRight, R.guesses) : 1;
    putHTML('#c4Say', t('ch4.say.' + (!allow() ? 'off' : !S ? 'ready' : !over ? 'run' : R.guesses < 5 ? 'few' : p < 0.05 ? 'above' : 'coin'), R ? { r: R.guessRight, n: R.guesses, p: CHANCE(p), fa: R.fa } : {}));
    put('#c4Prog', S && !over ? t(S.phase === 'ask' ? 'ch4.prog.ask' : 'ch4.prog.watch', { i: Math.min(S.done.length + 1, total()), n: total() }) : t(over ? 'ch4.prog.over' : 'ch4.prog.idle')); buttons();
  }
  function next() {
    if (!S.todo.length) { S.phase = 'over'; paint(); results(); return; }
    S.trial = S.todo.shift(); S.maskSeed = Math.floor(M.rng(++seed)() * 1e9); S.phase = 'show'; S.start = performance.now(); S.at = { arrow: 0, mask: 0 }; S.last = ''; paint(); results(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frameStep);
  }
  /* The arrow stays for one refresh at 60 Hz (two at 120 Hz); the mask is timed from the refresh that showed the arrow. */
  function frameStep(now) {
    if (!S || S.phase !== 'show') return;
    const T = S.trial, a = S.at; let what = '';
    if (!a.arrow) { if (now - S.start >= K.wait) { a.arrow = now; what = 'arrow'; } }
    else if (!a.mask) { if (now - a.arrow >= T.gap - 5) { a.mask = now; what = 'mask'; } else if (now - a.arrow < K.arrow - 5) what = 'arrow'; }
    else if (now - a.mask < K.mask - 5) what = 'mask';
    else { paint(); if (T.dir && Math.abs(a.mask - a.arrow - T.gap) > 20 && S.redo < 12) { S.redo++; S.todo.push(T); S.phase = 'gap'; setTimeout(() => { if (S && S.phase === 'gap') next(); }, 300); return; } S.phase = 'ask'; results(); return; }
    if (what === 'arrow' && !T.dir) what = ''; if (what !== S.last) { S.last = what; paint(what); }
    raf = requestAnimationFrame(frameStep);
  }
  const stop = () => { cancelAnimationFrame(raf); S = null; paint(); results(); };
  $('#c4Ok').addEventListener('change', () => { keys = false; if (!allow()) stop(); else results(); });
  $('#c4Go').addEventListener('click', e => { if (!allow()) return; keys = e.detail === 0; last = BTN[0]; S = { todo: M.maskTrials(++seed), done: [], redo: 0 }; next(); });
  $('#c4Stop').addEventListener('click', e => { keys = e.detail === 0; stop(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && S && S.phase !== 'over') stop(); });
  BTN.forEach(b => $('#' + b).addEventListener('click', e => { if (!S || S.phase !== 'ask') return; keys = e.detail === 0; last = b; const [said, saw] = SAID[b]; S.done.push({ gap: S.trial.gap, dir: S.trial.dir, said, saw }); next(); }));
  reg($('#c4Cv'), { draw() { if (!S || S.phase !== 'show') paint(); } }); langHooks.push(results);
})();

/* ───────── ch5: the slope before a decision that nobody prepared ───────── */
(() => {
  const read = () => ({ push: num('c5P') / 100, noise: num('c5N') / 100 }); let R = null, key = '';
  function sync() {
    const o = read(), k = o.push + ',' + o.noise; if (k !== key) { R = M.readiness(o); key = k; } const al = radio('c5A');
    put('#c5Po', fmt(o.push, 2)); put('#c5No', fmt(o.noise, 2)); put('#c5W', u('sec', fmt(R.wait, 1))); put('#c5On', u('sec', fmt(R.onset, 1))); put('#c5Nu', pct(R.notUp));
    putHTML('#c5Say', t('ch5.say.' + al, { on: fmt(R.onset, 1), nu: pct(R.notUp), n: R.used }));
  }
  const S = reg($('#c5Cv'), { draw() {
    const { c, w, h } = fit($('#c5Cv')), cross = radio('c5A') === 'cross', H = M.ACC.back, f = frame(w, h, [w < 420 ? 80 : 46, 14, 40, 14], -H, 0, -0.12, 0.36), A = cross ? R.avg : R.rnd, E = cross ? R.eg : R.egR, dt = M.ACC.dt;
    axes(c, f, t('ch5.cv.x.' + radio('c5A')), ''); c.textAlign = 'center'; [-3, -2, -1, 0].forEach(v => c.fillText(String(v), f.X(v) + (v === 0 ? -4 : v === -3 ? 6 : 0), f.B + 11));
    c.textAlign = 'left'; c.fillText(t('ch5.cv.y'), 6, 10); legend(c, { L: 0, R: f.R, T: 16 }, [[C.gold, t('ch5.cv.avg')], [C.dimfill, t('ch5.cv.one')], [C.red, t('ch5.cv.line')]]);
    path(c, [[f.L, f.Y(M.ACC.line)], [f.R, f.Y(M.ACC.line)]], C.red, 1.5, [5, 4]);
    c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L + 1, f.B - f.T); c.clip();
    E.forEach((e, i) => path(c, e.filter((_, q) => q % 4 === 0 || q === e.length - 1).map((v, q, a) => [f.X(q === a.length - 1 ? 0 : -H + q * 4 * dt), f.Y(v)]), i ? C.dimfill : C.mute, 1.1)); path(c, A.filter((_, q) => q % 4 === 0).map((v, q) => [f.X(-H + q * 4 * dt), f.Y(v)]), C.gold, 3); c.restore();
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c5P', 'c5N'], go); onRadio('c5A', go); langHooks.push(sync);
})();

/* ───────── ch6: ignition ───────── */
(() => {
  const read = () => ({ strength: num('c6S') / 100, feedback: num('c6F') / 100 }); let R = null;
  function sync() {
    const o = read(), q = M.rests(o.feedback); R = M.ignition(o);
    put('#c6So', fmt(o.strength, 2)); put('#c6Fo', fmt(o.feedback, 2)); put('#c6L', pct(R.lit)); put('#c6B', pct(R.between)); put('#c6R', q ? t('ch6.rest.two', { h: fmt(q.high, 2) }) : t('ch6.rest.one'));
    putHTML('#c6Say', t('ch6.say.' + (!q ? 'fade' : R.lit < 0.1 ? 'dark' : R.lit > 0.9 ? 'bright' : 'split'), { l: pct(R.lit), tip: q ? fmt(q.tip, 2) : '', b: pct(R.between) }));
  }
  const S = reg($('#c6Cv'), { draw() {
    const { c, w, h } = fit($('#c6Cv')), T = w < 420 ? 62 : 46, hw = Math.min(150, w * 0.3), top = R.top, f = frame(w - hw, h, [T, 8, 40, 14], 0, 0.5, 0, top), IG = M.IGN, x0 = w - hw + 6, n = R.bins.length, mx = Math.max(...R.bins);
    axes(c, f, t('ch6.cv.x'), ''); c.textAlign = 'center'; ['0', '0.2', '0.4'].forEach(v => c.fillText(v, f.X(+v) + (v === '0' ? 4 : 0), f.B + 11)); c.textAlign = 'left'; c.fillText(t('ch6.cv.y'), 6, 10); legend(c, { L: 0, R: w - 8, T: 16 }, [[C.gold, t('ch6.cv.lit')], [C.cyan, t('ch6.cv.dark')]]);
    c.fillStyle = 'rgba(235,232,224,.1)'; c.fillRect(f.X(0), f.T, f.X(IG.on) - f.X(0), f.B - f.T);
    R.traces.forEach(r => path(c, r.map((v, i) => [f.X(i * 5 * IG.dt), f.Y(Math.min(v, top))]), r[r.length - 1] > IG.lit ? 'rgba(233,185,73,.55)' : 'rgba(99,199,230,.5)', 1));
    R.bins.forEach((b, i) => { const y1 = f.Y((i + 1) / n * top), y0 = f.Y(i / n * top); c.fillStyle = (i + 0.5) / n * top > IG.lit ? C.gold : C.cyan; c.fillRect(x0, y1 + 1, (hw - 18) * b / mx, y0 - y1 - 2); });
    c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(x0, f.T); c.lineTo(x0, f.B); c.stroke();
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c6S', 'c6F'], go); langHooks.push(sync);
})();

/* ───────── ch7: integrated information of three units ───────── */
(() => {
  const NETS = { paper: M.FIG1.W, ring: [[0, 1, 0], [0, 0, 1], [1, 0, 0]], chain: [[0, 1, 0], [0, 0, 1], [0, 0, 0]] }, NAME = 'ABC'; let cut = new Set(), st = [0, 1, 1], R = null, W = null;
  const base = () => NETS[radio('c7N')], name = set => set.map(i => NAME[i]).join(''), rule = () => radio('c7V'), val = x => (x < 0.0005 ? '0' : fmt(x, 3));
  function sync() {
    const b = base(); W = b.map((r, i) => r.map((v, j) => (cut.has(i + '' + j) ? 0 : v))); R = M.phiAll({ W, k: num('c7K') / 10, s: st }); const key = rule() === '26' ? 'phi' : 'phi23', win = R['c' + rule()], all = R.rows[6][key];
    $$('#lab7 [data-link]').forEach(e => { const [i, j] = e.dataset.link; e.hidden = !b[i][j]; e.setAttribute('aria-pressed', String(!cut.has(i + j))); });
    $$('#lab7 [data-unit]').forEach(e => { e.setAttribute('aria-pressed', String(!!st[e.dataset.unit])); });
    put('#c7Ko', fmt(num('c7K') / 10, 1)); R.rows.forEach(r => { const id = '#c7p' + name(r.set); put(id, val(r[key])); cls(id, win.includes(r) ? 'g' : ''); });
    putHTML('#c7Say', t('ch7.say.' + (!win.length ? 'none' : win[0].set.length === 3 ? 'whole' : all < 1e-9 ? 'broken' : 'part'), { all: val(all), w: win.map(r => (r.set.length > 1 ? '{' + name(r.set).split('').join(', ') + '}' : name(r.set))).join(t('u.and')) }));
  }
  const S = reg($('#c7Cv'), { draw() {
    const { c, w, h } = fit($('#c7Cv')), cx = w / 2, P = [[cx - Math.min(120, w * 0.3), 92], [cx + Math.min(120, w * 0.3), 92], [cx, h - 62]], win = R['c' + rule()], r = 22;
    win.forEach(x => { c.strokeStyle = C.gold; c.fillStyle = 'rgba(233,185,73,.13)'; c.lineJoin = 'round'; c.lineCap = 'round'; const q = x.set.map(i => P[i]);
      c.strokeStyle = 'rgba(233,185,73,.2)'; c.lineWidth = 84; c.beginPath(); c.moveTo(...q[0]); if (q.length === 1) c.lineTo(q[0][0] + 0.1, q[0][1]); else q.slice(1).forEach(p => c.lineTo(...p)); if (q.length === 3) c.closePath(); c.stroke(); if (q.length === 3) { c.fillStyle = 'rgba(233,185,73,.2)'; c.save(); c.clip(); c.clearRect(0, 0, w, h); c.restore(); c.fill(); } });
    c.lineCap = 'butt';
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const v = W[i][j]; if (!v) continue; c.strokeStyle = c.fillStyle = v > 0 ? C.cyan : C.red; c.lineWidth = 1 + Math.abs(v) * 3; c.setLineDash(v < 0 ? [5, 4] : []);
      if (i === j) { const s = i === 2 ? 1 : -1; c.beginPath(); c.arc(P[i][0], P[i][1] + s * (r + 9), 12, s > 0 ? -1.0 : 2.1, s > 0 ? 4.2 : 7.3); c.stroke(); c.setLineDash([]); continue; }
      const dx = P[j][0] - P[i][0], dy = P[j][1] - P[i][1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, o = 7, ax = P[i][0] + ux * (r + 3) - uy * o, ay = P[i][1] + uy * (r + 3) + ux * o, bx = P[j][0] - ux * (r + 5) - uy * o, by = P[j][1] - uy * (r + 5) + ux * o;
      c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx - ux * 8, by - uy * 8); c.stroke(); c.setLineDash([]); c.beginPath(); c.moveTo(bx, by); c.lineTo(bx - ux * 11 - uy * 6, by - uy * 11 + ux * 6); c.lineTo(bx - ux * 11 + uy * 6, by - uy * 11 - ux * 6); c.fill(); }
    P.forEach(([x, y], i) => { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = st[i] ? C.ink : C.bg; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 2; c.stroke(); c.fillStyle = st[i] ? C.bg : C.ink; c.textAlign = 'center'; c.font = '600 16px -apple-system,system-ui,sans-serif'; c.fillText(NAME[i], x, y + 1); }); c.font = FONT;
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch7.cv.key1'), 6, 12); c.fillText(t('ch7.cv.key2'), 6, 30);
  } });
  const go = () => { sync(); S.dirty = true; };
  onRadio('c7N', () => { cut = new Set(); st = radio('c7N') === 'paper' ? [0, 1, 1] : [1, 1, 1]; go(); }); onRadio('c7V', go); onIn(['c7K'], go);
  $$('#lab7 [data-link]').forEach(e => e.addEventListener('click', () => { const k = e.dataset.link; if (cut.has(k)) cut.delete(k); else cut.add(k); go(); }));
  $$('#lab7 [data-unit]').forEach(e => e.addEventListener('click', () => { const k = +e.dataset.unit; st[k] = 1 - st[k]; go(); })); langHooks.push(sync);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
