/* What switching tasks costs: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.SwitchModels;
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 32); }
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
}

function grid(c, f, xs, ys, xl, yl) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yl(y), f.L - 8, yy); }
  for (const x of xs) { const xx = f.X(x); c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke(); c.textAlign = 'center'; c.fillText(xl(x), xx, f.B + 14); }
}
function curve(c, f, pts, x, y, col, w, dash) {
  c.strokeStyle = col; c.lineWidth = w || 2.4; if (dash) c.setLineDash(dash); c.beginPath(); let on = false;
  for (const p of pts) { const v = y(p); if (v == null) { on = false; continue; } const xx = f.X(x(p)), yy = f.Y(M.clamp(v, f.y0, f.y1)); on ? c.lineTo(xx, yy) : c.moveTo(xx, yy); on = true; }
  c.stroke(); c.setLineDash([]);
}
const pct = (x, d) => fmt(x * 100, d) + '%';
// legend above the plot (up to two lines)
function key(c, f, items) { let x = 12, y = 12; c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) { const w = c.measureText(label).width + 34; if (x + w > f.R + 26 && x > 12) { x = 12; y += 18; } c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w; } }

const days = (x, d) => { const s = fmt(x, d || 0); return u(Number(s) === 1 ? 'day' : 'days', s); };
const nice = v => (v <= 1 ? 0.25 : v <= 2.5 ? 0.5 : v <= 6 ? 1 : v <= 12 ? 2 : v <= 30 ? 5 : v <= 60 ? 10 : v <= 120 ? 20 : v <= 300 ? 50 : v <= 700 ? 100 : v <= 1600 ? 200 : 400);
const ticks = (hi, max) => { let s = nice(hi); while (hi / s > (max || 6)) s *= 2; const o = []; for (let v = 0; v <= hi + 1e-9; v += s) o.push(v); return o; };
const tick = v => fmt(v, Number.isInteger(+v.toFixed(6)) ? 0 : Number.isInteger(+(v * 2).toFixed(6)) ? 1 : 2);
const ms = x => u('ms', fmt(x));
const DASH = '–';
const noteY = (c, s) => { c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(s, 12, 48); };

/* ───────── ch1: the reader's own test. Results live in this page's memory only: nothing is stored or sent. ───────── */
(() => {
  const cv = $('#c1Cv'); if (!cv) return;
  const N = 24, mine = { late: [], early: [] }, cueEl = $('#c1Cue'), dig = $('#c1Dig'), count = $('#c1Count');
  let run = null, view = 'fake', fakeSeed = 1, R, timers = [];
  const cond = () => ($('#c1Early').checked ? 'early' : 'late');
  const result = k => M.score(mine[k], 1);
  function idle() { run = null; timers.forEach(clearTimeout); timers = []; cueEl.textContent = ''; count.textContent = ''; dig.className = 'digit msg'; dig.textContent = t(mine[cond()].length ? 'ch1.st.again' : 'ch1.st.ready'); $('#c1Go').textContent = t(mine[cond()].length ? 'ch1.btn.again' : 'ch1.btn.go'); $('#c1Early').disabled = false; }
  const later = (f, d) => timers.push(setTimeout(f, d));
  function showCue(q) { cueEl.textContent = t('ch1.cue.' + q.rule); cueEl.className = 'cue ' + q.rule; }
  function next() {
    const q = run.seq[run.i]; run.live = false; if (!q) { finish(); return; }
    const k = run.i - run.warm + 1; count.textContent = q.practice ? t('ch1.st.warm', { i: run.i + 1, n: run.warm }) : t('ch1.st.count', { i: k, n: run.seq.length - run.warm });
    if (run.early) later(() => { dig.textContent = ''; dig.className = 'digit'; showCue(q); }, M.REST - M.LEAD);
    later(() => requestAnimationFrame(() => { if (!run) return; showCue(q); dig.className = 'digit'; dig.textContent = String(q.digit); run.t0 = performance.now(); run.live = true; }), M.REST);
  }
  function answer(side) {
    if (!run || !run.live) return; const rt = performance.now() - run.t0, q = run.seq[run.i]; run.live = false;
    run.rows.push({ kind: q.kind, practice: q.practice, rt, ok: side === q.side, hidden: !!q.hidden }); cueEl.textContent = ''; dig.className = side === q.side ? 'digit' : 'digit bad'; dig.textContent = side === q.side ? '·' : '✕'; run.i++; next();
  }
  function start() {
    const first = !mine[cond()].length, warm = first ? 12 : 4; run = { seq: M.trials((Date.now() ^ (Math.random() * 1e9)) >>> 0, N, warm), warm, i: 0, rows: [], early: cond() === 'early', key: cond() };
    $('#c1Early').disabled = true; $('#c1Go').textContent = t('ch1.btn.stop'); dig.textContent = ''; dig.className = 'digit'; $('#c1Stage').scrollIntoView({ block: 'center' }); next();
  }
  function finish() { mine[run.key].push(...run.rows); view = 'mine'; idle(); go(); }
  function sync() {
    put('#c1To', ms(num('c1T'))); if (!run) idle();
    const own = view === 'mine' && mine[cond()].length; R = own ? result(cond()) : M.score(M.madeUp(fakeSeed, N, num('c1T')), 1); R.own = own;
    put('#c1Rep', R.enough ? ms(R.medR) : DASH); put('#c1Sw', R.enough ? ms(R.medS) : DASH); put('#c1Cost', R.enough ? ms(R.cost) : DASH); put('#c1Ci', R.enough ? `${fmt(R.lo)} – ${ms(R.hi)}` : DASH);
    put('#c1Err', `${R.err.repeat}/${R.tot.repeat} · ${R.err.switch}/${R.tot.switch}`); put('#c1Out', String(R.out.afterError + R.out.time + R.out.hidden));
    for (const [k, id] of [['late', '#c1Late'], ['early', '#c1Early2']]) { const s = mine[k].length ? result(k) : null; put(id, s && s.enough ? ms(s.cost) : DASH); }
    const v = R.enough ? { cost: fmt(R.cost), lo: fmt(R.lo), hi: fmt(R.hi), n: R.nR + R.nS, real: fmt(num('c1T')) } : {};
    putHTML('#c1Say', t('ch1.say.' + (!own ? 'fake' : !R.enough ? 'few' : R.lo > 0 ? 'clear' : 'unclear'), v));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), all = [...R.T.repeat, ...R.T.switch], hi = Math.max(1200, Math.min(4000, Math.ceil(Math.max(0, ...all) / 400) * 400)), f = frame(w, h, [64, 18, 46, 20], 0, hi, 0, 1), J = M.rng(3), mid = (f.T + f.B) / 2;
    grid(c, f, ticks(hi, w < 420 ? 4 : 7), [], v => fmt(v)); axes(c, f, t('ch1.cv.x')); noteY(c, t(R.own ? 'ch1.cv.you' : 'ch1.cv.fake')); c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.L, mid); c.lineTo(f.R, mid); c.stroke();
    [[R.T.repeat, R.medR, C.cyan, f.T, mid], [R.T.switch, R.medS, C.gold, mid, f.B]].forEach(([a, m, col, y0, y1]) => { c.fillStyle = col; c.globalAlpha = 0.6; for (const v of a) { c.beginPath(); c.arc(f.X(Math.min(v, hi)), y0 + 12 + (y1 - y0 - 24) * J(), 4, 0, Math.PI * 2); c.fill(); } c.globalAlpha = 1; if (m != null) { c.strokeStyle = C.ink; c.lineWidth = 2.5; c.beginPath(); c.moveTo(f.X(m), y0 + 3); c.lineTo(f.X(m), y1 - 3); c.stroke(); } });
    key(c, f, [[C.cyan, t('ch1.cv.same')], [C.gold, t('ch1.cv.other')], [C.ink, t('ch1.cv.med')]]);
  } });
  const go = () => { sync(); S.dirty = true; };
  $('#c1Go').addEventListener('click', () => { if (run) idle(); else start(); });
  $('#c1L').addEventListener('pointerdown', () => answer('L')); $('#c1R').addEventListener('pointerdown', () => answer('R'));
  // a click without a pointer (detail 0) comes from Enter, Space or a screen reader
  $('#c1L').addEventListener('click', e => { if (!e.detail) answer('L'); }); $('#c1R').addEventListener('click', e => { if (!e.detail) answer('R'); });
  document.addEventListener('keydown', e => { if (!run || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return; const s = e.code === 'KeyF' || e.code === 'ArrowLeft' ? 'L' : e.code === 'KeyJ' || e.code === 'ArrowRight' ? 'R' : null; if (s) { e.preventDefault(); answer(s); } });
  document.addEventListener('visibilitychange', () => { if (document.hidden && run && run.seq[run.i]) run.seq[run.i].hidden = true; });
  $('#c1Early').addEventListener('change', () => { if (view === 'mine' && !mine[cond()].length) view = 'fake'; go(); });
  $('#c1Fake').addEventListener('click', () => { view = 'fake'; fakeSeed++; go(); });
  $('#c1Clear').addEventListener('click', () => { mine.late = []; mine.early = []; view = 'fake'; go(); });
  onIn(['c1T'], () => { view = 'fake'; go(); }); langHooks.push(() => { if (run) { idle(); } sync(); }); sync();
})();

/* ───────── ch3: one decision at a time ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return; let R;
  function sync() {
    R = M.prp({ gap: num('c3G'), b1: num('c3B'), b2: num('c3D') }); put('#c3Go', ms(R.P.gap)); put('#c3Bo', ms(R.P.b1)); put('#c3Do', ms(R.P.b2));
    put('#c3One', ms(R.rt1)); put('#c3Two', ms(R.rt2)); put('#c3Alone', ms(R.alone)); put('#c3Wait', ms(R.wait)); putHTML('#c3Say', t('ch3.say.' + (R.wait > 0 ? 'wait' : 'free'), { wait: fmt(R.wait), two: fmt(R.rt2), alone: fmt(R.alone) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = R.P, hi = Math.max(1400, R.end * 1.05), L = 20, W = w - 38, X = v => L + W * v / hi; key(c, { R: w - 18 }, [[C.cyan, t('ch3.cv.look')], [C.gold, t('ch3.cv.think')], [C.green, t('ch3.cv.act')], [C.red, t('ch3.cv.wait')]]);
    const bar = (a, z, y, col) => { c.fillStyle = col; c.globalAlpha = 0.85; c.fillRect(X(a), y, Math.max(0, X(z) - X(a) - 1), 20); c.globalAlpha = 1; }; c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch3.cv.t1'), L, 54); bar(0, P.a, 64, C.cyan); bar(R.b1s, R.b1e, 64, C.gold); bar(R.b1e, R.rt1, 64, C.green);
    c.fillStyle = C.mute; c.fillText(t('ch3.cv.t2'), L, 100); bar(P.gap, R.a2e, 110, C.cyan); if (R.wait > 0) { c.strokeStyle = C.red; c.lineWidth = 1.5; c.setLineDash([4, 3]); c.strokeRect(X(R.a2e), 111, X(R.b2s) - X(R.a2e) - 1, 18); c.setLineDash([]); } bar(R.b2s, R.b2e, 110, C.gold); bar(R.b2e, R.end, 110, C.green);
    const f = frame(w, h, [172, 18, 46, 52], 0, 1200, 0, Math.max(1500, M.prp({ gap: 0, b1: P.b1, b2: P.b2 }).rt2 * 1.05)); grid(c, f, ticks(1200, w < 420 ? 4 : 7), [0, 500, 1000, 1500], v => fmt(v), v => fmt(v)); axes(c, f, t('ch3.cv.x')); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch3.cv.y'), 12, 154);
    const xs = []; for (let g = 0; g <= 1200; g += 10) xs.push(g); curve(c, f, [0, 1200], x => x, () => R.alone, C.mute, 1.6, [4, 4]); curve(c, f, xs, x => x, x => M.prp({ gap: x, b1: P.b1, b2: P.b2 }).rt2, C.red, 2.6); c.fillStyle = C.red; c.beginPath(); c.arc(f.X(P.gap), f.Y(R.rt2), 6, 0, Math.PI * 2); c.fill();
  } });
  onIn(['c3G', 'c3B', 'c3D'], () => { sync(); S.dirty = true; }); langHooks.push(sync); sync();
})();

/* ───────── ch4: keeping one's place ───────── */
(() => {
  const cv = $('#c4Cv'); if (!cv) return; let R, hit, seed = 1; const NR = 2000, read = () => ({ t: num('c4T'), fade: num('c4F'), p0: num('c4P') / 100, note: num('c4N') / 100 });
  function sync() {
    const P = read(); R = M.place(P); hit = M.placeRuns(P, NR, seed); put('#c4To', u('sec', fmt(P.t, 1))); put('#c4Fo', u('x', fmt(P.fade, 1))); put('#c4Po', pct(P.p0, 1)); put('#c4No', pct(P.note, 0));
    put('#c4Base', pct(P.p0, 1)); put('#c4After', pct(R.p, 1)); put('#c4Times', u('x', fmt(R.times, 1))); put('#c4Sim', `${fmt(hit)} / ${fmt(NR)}`); putHTML('#c4Say', t('ch4.say.' + (P.t > 4.45 ? 'far' : 'near'), { t: fmt(P.t, 1), x: fmt(R.times, 1), p: pct(R.p, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = R.P, T = v => M.place({ ...P, t: v }).times, D = M.DATA.altmann, hi = Math.max(5, Math.min(1 / P.p0, T(15)) * 1.05), f = frame(w, h, [64, 18, 46, 46], 0, 15, 0, hi); c.fillStyle = 'rgba(163,170,184,.10)'; c.fillRect(f.X(D.t2), f.T, f.R - f.X(D.t2), f.B - f.T);
    grid(c, f, [0, 3, 6, 9, 12, 15], ticks(hi, 5), v => fmt(v), v => fmt(v)); axes(c, f, t('ch4.cv.x')); noteY(c, t('ch4.cv.y')); const xs = []; for (let v = 0; v <= 15.01; v += 0.1) xs.push(v); curve(c, f, xs, x => x, T, C.gold, 2.6);
    c.strokeStyle = C.cyan; c.lineWidth = 2.5; for (const [a, b] of [[D.t1, D.x1], [D.t2, D.x2]]) { c.beginPath(); c.arc(f.X(a), f.Y(b), 6, 0, Math.PI * 2); c.stroke(); } c.fillStyle = C.red; c.beginPath(); c.arc(f.X(P.t), f.Y(R.times), 5, 0, Math.PI * 2); c.fill();
    key(c, f, [[C.gold, t('ch4.cv.model')], [C.cyan, t('ch4.cv.data')], [C.red, t('ch4.cv.now')]]);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c4T', 'c4F', 'c4P', 'c4N'], go); $('#c4Run').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch7: in turn or all at once ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return; let R; const K = [C.gold, C.cyan, C.violet, C.green, C.red], d2 = x => days(x, 2);
  function sync() {
    R = M.juggle({ k: num('c7K'), w: num('c7W'), slice: num('c7S'), lose: num('c7L'), short: $('#c7Q').checked }); const P = R.P, z = P.k - 1; put('#c7Ko', String(P.k)); put('#c7Wo', days(P.w, P.w % 1 ? 1 : 0)); put('#c7So', d2(P.slice)); put('#c7Lo', u('min', fmt(P.lose)));
    put('#c7Turn', d2(R.turn.avg)); put('#c7Mix', d2(R.mix.avg)); put('#c7Tlast', d2(R.turn.last)); put('#c7Mlast', d2(R.mix.last)); put('#c7Lost', u('hour', fmt(R.mix.lost / 60, 1))); put('#c7Third', `${fmt(R.turn.done[z], 2)} → ${fmt(R.mix.done[z], 2)}`);
    putHTML('#c7Say', t('ch7.say.' + (P.short ? 'short' : P.lose ? 'lose' : 'free'), { turn: fmt(R.turn.avg, 2), mix: fmt(R.mix.avg, 2), last: fmt(R.mix.last, 2), h: fmt(R.mix.lost / 60, 1), a: fmt(R.turn.done[z], 2), b: fmt(R.mix.done[z], 2) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), hi = Math.max(R.turn.last, R.mix.last) * 1.02, f = frame(w, h, [20, 18, 46, 20], 0, hi, 0, 1), H = (f.B - f.T) / 2; grid(c, f, ticks(hi, w < 420 ? 5 : 8), [], tick); axes(c, f, t('ch7.cv.x'));
    [[R.turn, 'turn', f.T], [R.mix, 'mix', f.T + H]].forEach(([s, k, y]) => { const bh = Math.max(20, H - 58); for (const [i, a, z] of s.ev) { c.fillStyle = i < 0 ? C.bg : K[i]; c.fillRect(f.X(a / M.DAY), y + 22, Math.max(0.3, f.X(z / M.DAY) - f.X(a / M.DAY)), bh); } s.done.forEach((v, i) => { const x = f.X(v), q = y + 26 + bh; c.fillStyle = K[i]; c.beginPath(); c.moveTo(x, q); c.lineTo(x - 5, q + 11); c.lineTo(x + 5, q + 11); c.closePath(); c.fill(); });
      const s2 = t('ch7.cv.' + k); c.fillStyle = C.bg; c.fillRect(f.L + 2, y + 1, c.measureText(s2).width + 6, 18); c.fillStyle = C.ink; c.textAlign = 'left'; c.fillText(s2, f.L + 4, y + 11); });
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c7K', 'c7W', 'c7S', 'c7L'], go); $('#c7Q').addEventListener('change', go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
