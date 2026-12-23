/* Why probability fools us: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.FoolsModels, B = window.FoolsBirths;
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

const R = M.rng(20261223);                                                   // the same seed on every visit, so a reload replays the same luck
const coin = n => Math.floor(R() * n);
const pct = (x, d = 1) => u('pct', fmt(x * 100, d));
/* percentages near 0 or 100 keep enough digits not to look certain */
const fine = x => x <= 0 ? pct(0, 0) : x >= 1 ? pct(1, 0) : x < 0.001 ? u('pct', (x * 100).toPrecision(2).replace(/e([+-]\d+)/, (m, e) => '×10' + [...String(Number(e))].map(c => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-0123456789'.indexOf(c)]).join(''))) : x > 0.9995 ? t('u.near') : pct(x, 1);

/* ───────── ch1: play Monty Hall ───────── */
(() => {
  const box = $('#c1Doors'); if (!box) return;
  let n = 3, car, pick, left, stage, won, tally = { stay: [0, 0], swap: [0, 0] }, sim = null;
  function deal() { car = coin(n); pick = null; left = null; stage = 'pick'; }
  function choose(i) {
    if (stage !== 'pick') return;
    pick = i; stage = 'offer';
    if (pick !== car) left = car; else { left = coin(n - 1); if (left >= pick) left++; }     // the host keeps one other door shut
  }
  function decide(kind) {
    if (stage !== 'offer') return;
    won = (kind === 'swap' ? left : pick) === car; tally[kind][0] += won ? 1 : 0; tally[kind][1]++; stage = kind;
  }
  function run() { let a = 0, b = 0; for (let k = 0; k < 1000; k++) { if (coin(n) === coin(n)) a++; const c = coin(n), p = coin(n); let o = c; if (p === c) { o = coin(n - 1); if (o >= p) o++; } if (o === c) b++; } sim = [a / 1000, b / 1000]; }
  function sync() {
    box.style.setProperty('--cols', n === 3 ? 3 : 5);
    if (box.children.length !== n) { box.textContent = ''; for (let i = 0; i < n; i++) { const b = document.createElement('button'); b.type = 'button'; b.className = 'door'; b.append(document.createElement('span'), document.createElement('small')); b.addEventListener('click', () => { choose(i); sync(); }); box.append(b); } }
    const done = stage === 'stay' || stage === 'swap';
    [...box.children].forEach((b, i) => {
      const open = done || (stage === 'offer' && i !== pick && i !== left), isCar = open && i === car;
      b.className = 'door' + (i === pick ? ' mine' : '') + (open ? ' open' : '') + (isCar ? ' car' : ''); b.disabled = stage !== 'pick';
      b.firstChild.textContent = String(i + 1); b.lastChild.textContent = open ? t(isCar ? 'ch1.d.car' : 'ch1.d.goat') : i === pick ? t('ch1.d.mine') : ''; b.setAttribute('aria-label', t('ch1.d.aria', { i: i + 1 }) + (b.lastChild.textContent ? ' · ' + b.lastChild.textContent : ''));
    });
    $('#c1Stay').disabled = $('#c1Swap').disabled = stage !== 'offer';
    put('#c1Ms', t('u.of', { v: tally.stay[0], n: tally.stay[1] })); put('#c1Mw', t('u.of', { v: tally.swap[0], n: tally.swap[1] }));
    put('#c1Ss', sim ? pct(sim[0]) : t('none')); put('#c1Sw', sim ? pct(sim[1]) : t('none'));
    const E = M.doors(n); put('#c1Es', t('u.frac', { a: 1, b: n, p: fmt(E.stay * 100, 1) })); put('#c1Ew', t('u.frac', { a: n - 1, b: n, p: fmt(E.swap * 100, 1) }));
    const v = { n, i: pick == null ? '' : pick + 1, j: left == null ? '' : left + 1, c: car + 1, g: n - 2 };
    putHTML('#c1Say', done ? t('ch1.say.' + (won ? 'won' : 'lost'), v) : t('ch1.say.' + stage, v));
  }
  $('#c1Stay').addEventListener('click', () => { decide('stay'); sync(); });
  $('#c1Swap').addEventListener('click', () => { decide('swap'); sync(); });
  $('#c1New').addEventListener('click', () => { deal(); sync(); });
  $('#c1Run').addEventListener('click', () => { run(); sync(); });
  onRadio('c1n', () => { n = Number(radio('c1n')); tally = { stay: [0, 0], swap: [0, 0] }; sim = null; deal(); sync(); });
  deal(); langHooks.push(sync); sync();
})();

/* ───────── ch2: four hosts ───────── */
(() => {
  if (!$('#c2Cases')) return;
  let sim = null;
  const read = () => ({ host: radio('c2h'), q: num('c2Q') / 100 }), only = () => $('#c2D3').checked;
  /* one game, played out step by step; returns null when there is no offer */
  function play({ host, q }) {
    const car = 1 + coin(3); let open;
    if (host === 'trap' && car !== 1) return null;
    if (host === 'kind' && car === 1) return null;
    if (host === 'forgets') { open = 2 + coin(2); if (open === car) return null; } else open = car === 2 ? 3 : car === 3 ? 2 : R() < q ? 3 : 2;
    return { open, swap: car !== 1 };
  }
  function sync() {
    const P = read(), m = M.monty(P), d3 = only(), used = r => r.offer && (!d3 || r.open === 3), S = m.rows.filter(used).reduce((s, r) => s + r.p, 0);
    const matters = P.host === 'knows' || P.host === 'trap'; $('#c2Q').disabled = !matters; put('#c2Qo', matters ? pct(P.q, 0) : t('none'));
    const el = $('#c2Cases'); el.textContent = '';
    for (const r of m.rows) {
      const row = document.createElement('div'), a = document.createElement('span'), track = document.createElement('span'), bar = document.createElement('i'), v = document.createElement('b'), f = document.createElement('em');
      row.className = 'case' + (used(r) && r.p > 0 ? '' : ' off'); a.textContent = t('ch2.c.car', { c: r.car }) + t('ch2.c.' + (r.open ? 'open' : 'none'), { o: r.open });
      bar.style.width = (r.p * 300).toFixed(1) + '%'; if (used(r)) bar.className = r.car === 1 ? 'stay' : 'swap'; track.append(bar);
      v.textContent = pct(r.p); f.textContent = t('ch2.f.' + (!r.offer ? (r.open ? 'shown' : 'nooffer') : !used(r) ? 'other' : r.car === 1 ? 'stay' : 'swap')); row.append(a, track, v, f); el.append(row);
    }
    const w = d3 ? m.door3 : m.all;
    put('#c2Off', pct(m.offered)); put('#c2Swap', S > 0 ? pct(w) : t('none')); put('#c2Stay', S > 0 ? pct(1 - w) : t('none')); put('#c2Sim', sim == null ? t('none') : sim);
    putHTML('#c2Say', t('ch2.say.' + (S <= 0 ? 'void' : P.host === 'knows' && d3 ? 'door' : P.host), { p: S > 0 ? fmt(w * 100, 1) : '', q: fmt(P.q * 100, 0) }));
  }
  const reset = () => { sim = null; sync(); };
  $('#c2Run').addEventListener('click', () => { const P = read(), d3 = only(); let n = 0, w = 0; for (let k = 0; k < 30000; k++) { const g = play(P); if (!g || (d3 && g.open !== 3)) continue; n++; if (g.swap) w++; } sim = n ? pct(w / n) : t('none'); sync(); });
  onIn(['c2Q'], reset); onRadio('c2h', reset); $('#c2D3').addEventListener('change', reset);
  langHooks.push(() => { sim = null; sync(); }); sync();
})();

/* ───────── ch5: two children ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return;
  let sim = null;
  const read = () => ({ news: radio('c5w'), k: num('c5K') });
  function sync() {
    const P = read(), F = M.family(P);
    put('#c5Ko', P.k === 1 ? t('ch5.k.one') : t('ch5.k.many', { k: P.k }));
    put('#c5Kept', t('u.of', { v: fmt(F.kept, 0), n: F.total })); put('#c5Both', fmt(F.both, 0)); put('#c5P', t('u.frac', { a: fmt(F.both, 0), b: fmt(F.kept, 0), p: fmt(F.p * 100, 1) })); put('#c5Sim', sim == null ? t('none') : pct(sim));
    putHTML('#c5Say', t('ch5.say.' + (P.news === 'ask' ? (P.k === 1 ? 'ask' : 'askk') : P.news), { k: P.k, a: fmt(F.both, 0), b: fmt(F.kept, 0), p: fmt(F.p * 100, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), k = P.k, N = 2 * k, side = Math.min(w - 96, h - 64), x0 = (w - side) / 2 + 26, y0 = 44, s = side / N, gap = N > 14 ? 1 : 2;
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const e = { boy: i < k, label: i % k }, y = { boy: j < k, label: j % k }, wt = M.famWeight(P.news, e, y);
      c.globalAlpha = wt === 0.5 ? 0.5 : 1; c.fillStyle = wt === 0 ? '#1f2533' : e.boy && y.boy ? C.gold : C.cyan; c.fillRect(x0 + i * s + gap / 2, y0 + j * s + gap / 2, s - gap, s - gap);
    }
    c.globalAlpha = 1; c.strokeStyle = C.mute; c.lineWidth = 1; c.beginPath(); c.moveTo(x0 + side / 2, y0 - 4); c.lineTo(x0 + side / 2, y0 + side); c.moveTo(x0 - 4, y0 + side / 2); c.lineTo(x0 + side, y0 + side / 2); c.stroke();
    c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(t('ch5.cv.eb'), x0 + side / 4, y0 - 14); c.fillText(t('ch5.cv.eg'), x0 + side * 3 / 4, y0 - 14);
    c.textAlign = 'right'; t('ch5.cv.yb').split('|').forEach((q, i) => c.fillText(q, x0 - 8, y0 + side / 4 - 8 + i * 16)); t('ch5.cv.yg').split('|').forEach((q, i) => c.fillText(q, x0 - 8, y0 + side * 3 / 4 - 8 + i * 16));
  } });
  const reset = () => { sim = null; sync(); S.dirty = true; };
  onIn(['c5K'], reset); onRadio('c5w', reset);
  $('#c5Tue').addEventListener('click', () => { setv('c5K', 7); reset(); });
  $('#c5Run').addEventListener('click', () => {
    const P = read(); let n = 0, b = 0;
    for (let q = 0; q < 200000; q++) {
      const kids = [0, 1].map(() => ({ boy: R() < 0.5, hit: coin(P.k) === 0 })), good = x => x.boy && x.hit;
      const keep = P.news === 'elder' ? good(kids[0]) : P.news === 'ask' ? kids.some(good) : good(kids[coin(2)]);
      if (keep) { n++; if (kids[0].boy && kids[1].boy) b++; }
    }
    sim = b / n; sync();
  });
  langHooks.push(sync); sync();
})();

/* ───────── ch6: birthdays ───────── */
(() => {
  const cv = $('#c6Cv'), rm = $('#c6Room'); if (!cv) return;
  const W = { equal: M.equal(365), all: B.all, y2014: B.y2014 }, CU = {}, CUM = {};
  for (const k in W) { CU[k] = M.curve(W[k], 80); let s = 0; CUM[k] = W[k].map(v => (s += v)); }
  let room = null, sim = null;
  const read = () => ({ n: num('c6N'), d: radio('c6d') });
  const day = d => { const L = CUM[d], x = R() * L[L.length - 1]; let a = 0, b = L.length - 1; while (a < b) { const m = (a + b) >> 1; if (x < L[m]) b = m; else a = m + 1; } return a; };
  const draw = (d, n) => Array.from({ length: n }, () => day(d));
  function sync() {
    const P = read(), p = CU[P.d][P.n];
    if (!room || room.length !== P.n) room = draw(P.d, P.n);
    put('#c6No', u('ppl', P.n)); put('#c6Pairs', fmt(M.pairs(P.n), 0)); put('#c6Same', p > 0.9995 ? t('u.near') : pct(p)); put('#c6Mine', pct(M.mine(W[P.d], P.n))); put('#c6Sim', sim == null ? t('none') : pct(sim));
    const hit = P.n - new Set(room).size; putHTML('#c6Say', t('ch6.say.line', { n: P.n, m: fmt(M.pairs(P.n), 0), p: p > 0.9995 ? '>99.9' : fmt(p * 100, 1), q: fmt(M.mine(W[P.d], P.n) * 100, 1) }) + t(hit ? 'ch6.say.hit' : 'ch6.say.miss'));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), f = frame(w, h, [32, 16, 42, 46], 0, 80, 0, 1), Q = CU[P.d];
    c.strokeStyle = C.grid; c.fillStyle = C.mute; c.lineWidth = 1;
    for (const y of [0, 0.25, 0.5, 0.75, 1]) { c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.textAlign = 'right'; c.fillText(y * 100 + '%', f.L - 6, f.Y(y)); }
    c.textAlign = 'center'; for (let x = 0; x <= 80; x += 20) c.fillText(String(x), f.X(x), f.B + 12);
    axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
    const line = (g, col) => { c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); for (let n = 1; n <= 80; n++) n === 1 ? c.moveTo(f.X(n), f.Y(g(n))) : c.lineTo(f.X(n), f.Y(g(n))); c.stroke(); };
    line(n => Q[n], C.gold); line(n => M.mine(W[P.d], n), C.cyan);
    c.strokeStyle = C.mute; c.setLineDash([3, 3]); c.lineWidth = 1; c.beginPath(); c.moveTo(f.X(P.n), f.T); c.lineTo(f.X(P.n), f.B); c.stroke(); c.setLineDash([]);
    for (const [v, col] of [[Q[P.n], C.gold], [M.mine(W[P.d], P.n), C.cyan]]) { c.fillStyle = col; c.beginPath(); c.arc(f.X(P.n), f.Y(v), 5, 0, 7); c.fill(); }
  } });
  const S2 = reg(rm, { draw() {
    const { c, w, h } = fit(rm), P = read(), D = W[P.d].length, L = 12, X = d => L + (w - 2 * L) * (d + 0.5) / D, y = h - 28, seen = new Map();
    c.strokeStyle = C.line; c.beginPath(); c.moveTo(L, y); c.lineTo(w - L, y); c.stroke();
    for (const d of room) seen.set(d, (seen.get(d) || 0) + 1);
    for (const [d, k] of seen) { c.strokeStyle = k > 1 ? C.gold : C.dimfill; c.lineWidth = k > 1 ? 3 : 2; c.beginPath(); c.moveTo(X(d), y); c.lineTo(X(d), y - (k > 1 ? 44 : 22)); c.stroke(); }
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch6.cv.jan'), L, y + 14); c.textAlign = 'right'; c.fillText(t('ch6.cv.dec'), w - L, y + 14);
  } });
  const reset = () => { room = null; sim = null; sync(); S.dirty = S2.dirty = true; };
  onIn(['c6N'], reset); onRadio('c6d', reset);
  $('#c6Draw').addEventListener('click', () => { room = draw(read().d, read().n); sync(); S2.dirty = true; });
  $('#c6Run').addEventListener('click', () => { const P = read(); let k = 0; for (let i = 0; i < 5000; i++) if (new Set(draw(P.d, P.n)).size < P.n) k++; sim = k / 5000; sync(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch8: one in a million ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return;
  let days = null;
  const read = () => ({ a: 10 ** num('c8P'), n: 10 ** num('c8N') });
  const big = x => x >= 0.01 ? fmt(x, x >= 10 ? 0 : 2) : x.toPrecision(1).replace(/e([+-]\d+)/, (m, e) => '×10' + [...String(Number(e))].map(c => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-0123456789'.indexOf(c)]).join(''));
  function sync() {
    const P = read(), p = M.atLeast(1 / P.a, P.n);
    if (!days) days = Array.from({ length: 365 }, () => R() < p);
    const lit = days.filter(Boolean).length, me = M.atLeast(1 / P.a, 365);
    put('#c8Po', t('u.onein', { v: fmt(P.a, 0) })); put('#c8No', fmt(P.n, 0)); put('#c8Me', fine(me)); put('#c8Any', fine(p)); put('#c8Exp', big(P.n / P.a)); put('#c8Days', t('u.of', { v: lit, n: 365 }));
    putHTML('#c8Say', t('ch8.say.' + (p < 0.01 ? 'rare' : p < 0.95 ? 'some' : 'daily'), { a: fmt(P.a, 0), n: fmt(P.n, 0), me: fine(me), p: fine(p), d: lit }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), cols = w > 560 ? 37 : 21, rows = Math.ceil(365 / cols), s = Math.min((w - 20) / cols, (h - 16) / rows), x0 = (w - s * cols) / 2, y0 = (h - s * rows) / 2;
    days.forEach((on, i) => { c.fillStyle = on ? C.cyan : '#1f2533'; c.fillRect(x0 + (i % cols) * s + 1, y0 + Math.floor(i / cols) * s + 1, s - 2, s - 2); });
  } });
  const reset = () => { days = null; sync(); S.dirty = true; };
  onIn(['c8P', 'c8N'], reset); $('#c8Run').addEventListener('click', reset);
  langHooks.push(sync); sync();
})();

/* ───────── ch9: streaks ───────── */
(() => {
  const cv = $('#c9Cv'), sq = $('#c9Seq'); if (!cv) return;
  const MAX = 100; let seq = M.HAND.slice(), who = 'hand';
  const D = new Map(), dist = n => { if (!D.has(n)) D.set(n, M.runs(n)); return D.get(n); };
  function sync() {
    const L = M.look(seq), low = L.n ? dist(L.n).slice(0, L.best + 1).reduce((a, b) => a + b, 0) : null, high = L.n ? 1 - low + dist(L.n)[L.best] : null;
    put('#c9N', t('u.of', { v: L.n, n: MAX })); put('#c9Best', String(L.best)); put('#c9Alt', L.rate == null ? t('none') : pct(L.rate, 0)); put('#c9Low', low == null ? t('none') : fine(Math.min(1, low)));
    $('#c9H').disabled = $('#c9T').disabled = seq.length >= MAX; $('#c9Clear').disabled = !seq.length;
    const v = { n: L.n, b: L.best, low: low == null ? '' : fine(Math.min(1, low)), high: high == null ? '' : fine(Math.min(1, high)) };
    putHTML('#c9Say', t('ch9.say.' + (L.n < 20 ? 'few' : low < 0.1 ? 'smooth' : high < 0.1 ? 'long' : 'usual'), v));
  }
  const S2 = reg(sq, { draw() {
    const { c, w, h } = fit(sq), cols = w > 560 ? 50 : 20, s = Math.min((w - 16) / cols, (h - 12) / Math.ceil(MAX / cols)), x0 = (w - s * cols) / 2; let a = 0; const L = M.look(seq), lens = [];
    while (a < seq.length) { let b = a; while (b < seq.length && seq[b] === seq[a]) b++; for (let i = a; i < b; i++) lens[i] = b - a; a = b; }
    for (let i = 0; i < MAX; i++) { const x = x0 + (i % cols) * s, y = 6 + Math.floor(i / cols) * s; c.fillStyle = i >= seq.length ? '#161b26' : seq[i] ? C.gold : C.cyan; c.fillRect(x + 1, y + 1, s - 2, s - 2); if (i < seq.length && lens[i] === L.best && L.best > 1) { c.fillStyle = '#0f1219'; c.beginPath(); c.arc(x + s / 2, y + s / 2, Math.max(1.6, s * 0.14), 0, 7); c.fill(); } }
  } });
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), n = Math.max(1, seq.length), Q = dist(n), top = 14, L = M.look(seq), mx = Math.max(...Q), f = frame(w, h, [32, 14, 42, 46], 0.5, top + 0.5, 0, Math.max(0.1, Math.ceil(mx * 10) / 10));
    c.strokeStyle = C.grid; c.fillStyle = C.mute; c.lineWidth = 1; for (let k = 0; k <= 2; k++) { const y = f.y1 * k / 2; c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.textAlign = 'right'; c.fillText(Math.round(y * 100) + '%', f.L - 6, f.Y(y)); }
    axes(c, f, t('ch9.cv.x'), t('ch9.cv.y'));
    for (let k = 1; k <= top; k++) { const v = k === top ? Q.slice(top).reduce((a, b) => a + b, 0) : Q[k] || 0, bw = (f.R - f.L) / top - 4, me = seq.length && Math.min(top, L.best) === k; c.fillStyle = me ? C.gold : C.dimfill; c.fillRect(f.X(k) - bw / 2, f.Y(v), bw, f.B - f.Y(v)); if (me) c.fillRect(f.X(k) - bw / 2, f.B, bw, 3); c.fillStyle = me ? C.gold : C.mute; c.textAlign = 'center'; if (k < top || w > 420) c.fillText(k === top ? top + '+' : String(k), f.X(k), f.B + 12); }
  } });
  const redo = () => { sync(); S.dirty = S2.dirty = true; };
  $('#c9H').addEventListener('click', () => { if (who !== 'mine') seq = []; who = 'mine'; if (seq.length < MAX) seq.push(1); redo(); });
  $('#c9T').addEventListener('click', () => { if (who !== 'mine') seq = []; who = 'mine'; if (seq.length < MAX) seq.push(0); redo(); });
  $('#c9Clear').addEventListener('click', () => { seq = []; who = 'mine'; redo(); });
  $('#c9Flip').addEventListener('click', () => { seq = Array.from({ length: 50 }, () => (R() < 0.5 ? 1 : 0)); who = 'coin'; redo(); });
  $('#c9Hand').addEventListener('click', () => { seq = M.HAND.slice(); who = 'hand'; redo(); });
  langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
