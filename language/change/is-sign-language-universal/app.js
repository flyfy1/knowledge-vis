/* Is sign language universal: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.SignModels;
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
  for (const s of sims) { if (s.vis && s.step) s.step(now); if (s.vis && s.dirty) { s.dirty = false; s.draw(); s.cvs.forEach(cv => { if (cv.__vis) cv.dataset.drawn = String(1 + Number(cv.dataset.drawn || 0)); }); } }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));


const seg2 = (c, a, b, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; if (dash) c.setLineDash(dash); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); if (dash) c.setLineDash([]); };
const label = (c, s, x, y, col, al) => { c.font = FONT; c.fillStyle = col; c.textAlign = al || 'left'; c.fillText(s, x, y); };
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const path = (c, pts, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); };

const setN = (id, v) => { document.getElementById(id).value = v; };
const pct = (x, d) => u('pct', fmt(100 * x, d));
const click = (id, fn) => document.getElementById(id).addEventListener('click', fn);

/* ───────── ch3: guess the sign, from photographs of 1918 ───────── */
{
  const btns = [...$('#c3Opts').children], img = $('#c3Img');
  let k = 0, right = 0, done = 0, pick = -1;
  const card = () => M.CARDS[k], optAt = i => card().opts[card().order[i]];
  function text() {
    const c = card(), last = k === M.CARDS.length - 1;
    img.src = 'img/long-' + c.id + '.jpg'; img.alt = t('ch3.alt.' + c.id);
    put('#c3No', t('ch3.no', { k: k + 1, n: M.CARDS.length }));
    btns.forEach((b, i) => { b.textContent = t('ch3.o.' + optAt(i)); b.disabled = pick >= 0; const ans = optAt(i) === c.id; b.classList.toggle('yes', pick >= 0 && ans); b.classList.toggle('no', pick === i && !ans); });
    $('#c3Next').disabled = pick < 0 || last;
    put('#c3R', t('ch3.of', { a: right, b: done })); put('#c3C', done ? t('ch3.of', { a: M.fmt(done / 4, 1), b: done }) : u('pct', 25)); put('#c3O', t('ch3.open'));
    putHTML('#c3Say', pick < 0 ? t(done ? 'ch3.say.next' : 'ch3.say.start') : t(optAt(pick) === c.id ? 'ch3.say.yes' : 'ch3.say.no', { w: t('ch3.o.' + c.id) }) + ' ' + t('ch3.why.' + c.id) + (last ? ' ' + t('ch3.say.end', { a: right, b: done }) : ''));
  }
  btns.forEach((b, i) => b.addEventListener('click', () => { if (pick >= 0) return; pick = i; done++; if (optAt(i) === card().id) right++; text(); }));
  click('c3Next', () => { if (pick < 0 || k === M.CARDS.length - 1) return; k++; pick = -1; text(); });
  click('c3Reset', () => { k = 0; right = 0; done = 0; pick = -1; text(); });
  langHooks.push(text);
}

/* ───────── ch4: resemblance and guessability ───────── */
{
  const jit = M.rng(7), J = M.SIGNS.map(() => [jit() - 0.5, jit() - 0.5]);
  const s = reg($('#c4Cv'), { draw() {
    const { c, w, h } = fit($('#c4Cv')), who = radio('c4w'), r = num('c4R'), L = 48, R = w - 14, top = 16, bot = h - 42, X = v => L + (v - 0.8) / 6.4 * (R - L), Y = v => bot - v * (bot - top);
    for (const v of [0, 0.5, 1]) { seg2(c, [L, Y(v)], [R, Y(v)], C.grid, 1); label(c, u('pct', 100 * v), L - 8, Y(v), C.mute, 'right'); }
    for (let v = 1; v <= 7; v++) label(c, String(v), X(v), bot + 16, C.mute, 'center');
    label(c, t('ch4.cv.x'), (L + R) / 2, bot + 32, C.mute, 'center');
    c.fillStyle = 'rgba(233,185,73,.08)'; c.fillRect(X(r) - 3, top - 8, R - X(r) + 3, bot - top + 14); seg2(c, [X(r) - 3, top - 8], [X(r) - 3, bot + 6], C.gold, 1.5, [4, 4]);
    M.SIGNS.forEach((q, i) => { const on = q[who] >= r - 1e-9, p = q.c / q.n; c.globalAlpha = on ? 0.9 : 0.22; dot(c, X(q[who]) + J[i][0] * 5, Y(p) + J[i][1] * (p === 0 ? 9 : 5) - (p === 0 ? 3 : 0), 1.9, p >= 0.5 ? C.gold : p > 0 ? C.cyan : '#7b869c'); }); c.globalAlpha = 1;
    for (const id of ['guitar', 'tree', 'cat']) { const q = M.NAMED[id], x = X(q[who]), y = Y(q.c / q.n) - (q.c ? 0 : 3); c.strokeStyle = C.ink; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, 5, 0, 7); c.stroke(); const s2 = t('ch4.cv.' + id), tw = c.measureText(s2).width, tx = x - 9 - tw, ty = id === 'cat' ? y - 14 : y; c.fillStyle = 'rgba(15,18,25,.85)'; c.fillRect(tx - 3, ty - 9, tw + 6, 18); label(c, s2, tx, ty, C.ink); }
  } });
  function text() {
    const who = radio('c4w'), r = num('c4R'), a = M.atLeast(who, r);
    put('#c4Ro', t('ch4.atleast', { r: fmt(r, 1) })); put('#c4N', t('ch4.signs', { v: fmt(a.n) })); put('#c4H', pct(a.half / a.n)); put('#c4Z', pct(a.none / a.n));
    putHTML('#c4Say', t('ch4.say.' + (r <= 1 ? 'all' : 2 * a.half >= a.n ? 'most' : 'few'), { r: fmt(r, 1), n: fmt(a.n), h: fmt(a.half), z: fmt(a.none), p: fmt(100 * a.half / a.n) })); s.dirty = true;
  }
  onIn(['c4R'], text); onRadio('c4w', text); langHooks.push(text);
}

/* ───────── ch6: how much of a match is coincidence ───────── */
{
  const span = (lo, hi) => (fmt(lo) === fmt(hi) ? u('pct', fmt(lo)) : u('pct', fmt(lo) + '–' + fmt(hi)));
  function text() {
    const a = num('c6A'), of = id => { const p = M.PAIRS.find(x => x.id === id); return span(M.beyond(p.lo, a), M.beyond(p.hi, a)); };
    put('#c6Ao', u('pct', a));
    $('#c6L').innerHTML = M.PAIRS.map(p => '<li><span class="nm">' + t('ch6.p.' + p.id) + '</span><span class="tr"><i style="width:' + Math.min(a, p.hi) + '%"></i>' + (p.hi > a ? '<em style="left:' + a + '%;width:' + (p.hi - a) + '%"></em>' : '') + '</span><small>' + t('ch6.row', { s: p.lo === p.hi ? u('pct', p.lo) : u('pct', p.lo + '–' + p.hi), k: of(p.id) }) + '</small></li>').join('');
    put('#c6F', of('asllsf')); put('#c6B', of('aslbsl'));
    putHTML('#c6Say', t('ch6.say.' + (a === 0 ? 'zero' : a < 23 ? 'low' : a === 23 ? 'jsl' : a < 32 ? 'mid' : a <= 33 ? 'high' : 'over'), { a, f: of('asllsf'), b: of('aslbsl') }));
  }
  onIn(['c6A'], text); langHooks.push(text);
}

/* ───────── ch7: places in front of the signer (schematic, seen from above) ───────── */
{
  let a = 0, b = 2; const name = i => 'ABCDEFGH'[i];
  const s = reg($('#c7Cv'), { draw() {
    const { c, w, h } = fit($('#c7Cv')), n = num('c7N'), sd = num('c7S'), cx = w / 2, cy = h - 34, r = Math.min(h - 78, (w / 2 - 26) / Math.sin(M.ARC / 2 * Math.PI / 180)), at = (deg, q) => [cx + q * Math.sin(deg * Math.PI / 180), cy - q * Math.cos(deg * Math.PI / 180)];
    const f = M.rng(11), half = M.ARC / (n - 1) / 2;
    for (let i = 0; i < n - 1; i++) seg2(c, at(M.angle(i, n) + half, r * 0.45), at(M.angle(i, n) + half, r * 1.1), C.line, 1, [3, 4]);
    for (const [who, col] of [[a, C.gold], [b, C.cyan]]) for (let i = 0; i < 60; i++) { const d = M.angle(who, n) + sd * M.gauss(f), ok = M.nearest(d, n) === who, p = at(Math.max(-88, Math.min(88, d)), r * (0.86 + 0.2 * f())); c.globalAlpha = 0.75; dot(c, p[0], p[1], 1.9, ok ? col : C.red); } c.globalAlpha = 1;
    for (let i = 0; i < n; i++) { const p = at(M.angle(i, n), r); c.fillStyle = C.bg; c.beginPath(); c.arc(p[0], p[1], 12, 0, 7); c.fill(); c.strokeStyle = i === a ? C.gold : i === b ? C.cyan : C.dimfill; c.lineWidth = 2; c.stroke(); label(c, name(i), p[0], p[1] + 0.5, i === a ? C.gold : i === b ? C.cyan : C.mute, 'center'); }
    const P = at(M.angle(a, n), r * 0.78), Q = at(M.angle(b, n), r * 0.78), m = [cx, cy - r * 0.28], dx = Q[0] - m[0], dy = Q[1] - m[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
    c.strokeStyle = C.ink; c.lineWidth = 2.5; c.beginPath(); c.moveTo(P[0], P[1]); c.quadraticCurveTo(m[0], m[1], Q[0], Q[1]); c.stroke();
    c.fillStyle = C.ink; c.beginPath(); c.moveTo(Q[0] + ux * 3, Q[1] + uy * 3); c.lineTo(Q[0] - ux * 9 - uy * 6, Q[1] - uy * 9 + ux * 6); c.lineTo(Q[0] - ux * 9 + uy * 6, Q[1] - uy * 9 - ux * 6); c.fill();
    dot(c, cx, cy, 10, C.dimfill); label(c, t('ch7.cv.me'), cx, cy + 22, C.mute, 'center');
  } });
  function text() {
    const n = num('c7N'), sd = num('c7S'); if (a >= n) a = n - 1; if (b >= n) b = n - 1; if (a === b) a = a ? 0 : 1;
    const S = M.space(n, sd), one = M.both(a, b, n, sd);
    put('#c7No', u('places', n)); put('#c7So', u('deg', sd)); put('#c7K', u('kinds', S.k)); put('#c7T', pct(one)); put('#c7P', pct(S.right));
    putHTML('#c7Say', t('ch7.say.' + (S.right >= 0.9 ? 'clear' : S.right >= 0.6 ? 'slip' : 'lost'), { a: name(a), b: name(b), n, k: S.k, p: fmt(100 * S.right) })); s.dirty = true;
  }
  click('c7Swap', () => { [a, b] = [b, a]; text(); });
  click('c7Pair', () => { const n = num('c7N'); b++; if (b >= n) { b = 0; a = (a + 1) % n; } if (a === b) { b++; if (b >= n) { b = 0; a = (a + 1) % n; if (a === b) b = 1; } } text(); });
  onIn(['c7N', 'c7S'], text); langHooks.push(text);
}

/* ───────── ch8: sixty people settle on one sign for one thing ───────── */
{
  const HUE = [C.gold, C.cyan, C.green, C.violet, C.red, '#f0a060', '#5aa0f0', '#d58ac8', '#9fc24d', '#d9d4c7', '#4fb8a8', '#b98b5e'];
  let seed = 3, key = '', run = null, mean = null;
  const s = reg($('#c8Cv'), { draw() {
    const { c, w, h } = fit($('#c8Cv')), row = run[num('c8T')], rank = M.census(row).order, cols = w < 460 ? 4 : 6, rows = M.GROUPS / cols, W = w / cols, H = h / rows, q = Math.min(W, H) * 0.3;
    for (let g = 0; g < M.GROUPS; g++) { const x = (g % cols + 0.5) * W, y = (Math.floor(g / cols) + 0.5) * H; c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.arc(x, y, q + 10, 0, 7); c.stroke();
      for (let i = 0; i < M.PER; i++) { const v = row[g * M.PER + i], A = i / M.PER * 2 * Math.PI - Math.PI / 2, k = rank.indexOf(v), px = x + q * Math.cos(A) * 0.8, py = y + q * Math.sin(A) * 0.8, rad = Math.max(5, Math.min(9, q * 0.36)); if (v < 0) { c.strokeStyle = C.mute; c.lineWidth = 1.5; c.beginPath(); c.arc(px, py, rad - 1, 0, 7); c.stroke(); } else { dot(c, px, py, rad, k < HUE.length ? HUE[k] : '#5b657a'); if (k < 9) { c.font = '11px ui-monospace,Menlo,monospace'; c.fillStyle = '#0c0e13'; c.textAlign = 'center'; if (rad >= 6.5) c.fillText(String(k + 1), px, py + 0.5); c.font = FONT; } } } }
  } });
  function text() {
    const p = num('c8P'), T = num('c8T'), k = p + '/' + seed;
    if (k !== key) { key = k; run = M.naming(p / 100, seed); mean = Array(M.TALKS + 1).fill(0); for (let i = 1; i <= 40; i++) M.naming(p / 100, i).forEach((r, j) => { mean[j] += M.census(r).kinds / 40; }); }
    const C2 = M.census(run[T]);
    put('#c8Po', u('pct', p)); put('#c8To', u('talks', T)); put('#c8K', u('signs', C2.kinds)); put('#c8S', T ? pct(C2.top) : '–'); put('#c8M', u('signs', fmt(mean[T], 1)));
    putHTML('#c8Say', t('ch8.say.' + (T === 0 ? 'zero' : C2.kinds === 1 ? 'one' : p === 0 && T >= 30 ? 'apart' : 'many'), { k: C2.kinds, s: fmt(100 * C2.top), t: T, p })); s.dirty = true;
  }
  click('c8Home', () => { setN('c8P', 0); setN('c8T', 60); text(); }); click('c8School', () => { setN('c8P', 90); setN('c8T', 60); text(); }); click('c8New', () => { seed++; text(); });
  onIn(['c8P', 'c8T'], text); langHooks.push(text);
}

applyLang(); requestAnimationFrame(loop); window.__essayReady = true;
})();
