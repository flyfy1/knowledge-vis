/* How QR codes work: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md).
   What the reader types in chapter 4 is drawn on the canvas only: it is never put in the page's text, a link, the address, storage or a request. */
(() => {
'use strict';
const M = window.QRModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dim: '#3a4254', paper: '#ffffff', black: '#0c0e13' };
const SANS = '-apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif', FONT = '12px ' + SANS, MONO = '13px ui-monospace,Menlo,Consolas,monospace';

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
const u = (k, v) => t('u.' + k, typeof v === 'object' ? v : { v });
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
  const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.font = FONT; c.textBaseline = 'middle'; c.textAlign = 'left'; c.clearRect(0, 0, r.width, r.height);
  return { c, w: r.width, h: r.height, d };
}
const sims = [];
const io = new IntersectionObserver(es => es.forEach(e => { for (const s of sims) if (s.cv === e.target) { s.vis = e.isIntersecting; s.dirty = true; } }), { rootMargin: '60px' });
function reg(cv, draw) { const o = { cv, draw, vis: false, dirty: true }; sims.push(o); io.observe(cv); return o; }
window.addEventListener('resize', () => sims.forEach(s => { s.dirty = true; }));
function loop() { for (const s of sims) if (s.vis && s.dirty) { s.dirty = false; s.draw(); } requestAnimationFrame(loop); }
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const say = (sel, key, v) => { const e = $(sel), s = t(key, v); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const setv = (id, v) => { document.getElementById(id).value = v; };
const radio = name => document.querySelector(`input[name="${name}"]:checked`).value;
/* a lab: read the controls (sync) on any input, redraw */
function wire(ids, names, sync, S) { const go = () => { sync(); if (S) S.dirty = true; }; ids.forEach(id => document.getElementById(id).addEventListener('input', go)); names.forEach(n => $$(`input[name="${n}"]`).forEach(e => e.addEventListener('change', go))); langHooks.push(sync); sync(); return go; }
/* squares of a grid as one path; f(i) picks them */
function squares(c, N, x, y, s, col, f) { c.fillStyle = col; c.beginPath(); for (let i = 0; i < N * N; i++) if (f(i)) c.rect(x + (i % N) * s, y + Math.floor(i / N) * s, s, s); c.fill(); }
/* whole device pixels per square, so a phone can scan what is drawn */
const crisp = (s, d) => Math.max(1, Math.floor(s * d)) / d;
const text = (c, s, x, y, col, al, font) => { c.fillStyle = col; c.font = font || FONT; c.textAlign = al || 'left'; c.fillText(s, x, y); };

/* ───────── ch2: one line across the code ───────── */
(() => {
  const cv = $('#c2Cv'), q = M.encode(M.TEXT.dirt, { level: 'M', version: 3 }); if (!cv) return; let R = null, p = null, ok = [], pick = null;
  function sync() {
    const a = num('c2A'), o = num('c2O'), th = a * Math.PI / 180; const lay = d => { p = { a, x: 3.5 - Math.sin(th) * d, y: 3.5 + Math.cos(th) * d }; R = M.scan(q, p.x, p.y, a); }; lay(o); if (!R.runs.length) lay(-o); /* off the picture on that side: same distance, other side */ ok = R.hits.map(h => M.confirm(q, h, a)); const n = R.hits.length, k = ok.filter(Boolean).length;
    pick = ok.indexOf(true); if (pick < 0) pick = n ? 0 : -1;
    put('#c2Ao', u('deg', fmt(a, 0))); put('#c2Oo', u('sq', fmt(o, 1))); put('#c2W', pick >= 0 ? R.hits[pick].w.map(z => fmt(z, 1)).join(' : ') : u('none')); put('#c2N', fmt(n)); put('#c2K', fmt(k));
    say('#c2Say', 'ch2.say.' + (!R.runs.length ? 'off' : !n ? 'none' : !k ? 'fail' : R.hits.some((h, i) => ok[i] && !h.real) ? 'trick' : 'pass'), { n, k });
  }
  const S = reg(cv, () => {
    const { c, w, h } = fit(cv), foot = 62, s = Math.min((h - foot - 8) / 37, (w - 12) / 37), X = w / 2 - 14.5 * s, Y = 4 + 4 * s, P = z => [X + (p.x + R.ux * z) * s, Y + (p.y + R.uy * z) * s];
    c.fillStyle = C.paper; c.fillRect(X - 4 * s, Y - 4 * s, 37 * s, 37 * s); squares(c, q.N, X, Y, s, '#6d7280', i => q.grid[i]);
    if (R.runs.length) { const seg = (a, b, col, lw) => { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); c.moveTo(...P(a)); c.lineTo(...P(b)); c.stroke(); }; seg(R.runs[0].a, R.runs[R.runs.length - 1].b, '#0b6f92', 2); R.hits.forEach((z, i) => { for (let j = 0; j < 5; j++) { const g = R.runs[z.i + j]; seg(g.a, g.b, ok[i] ? (j % 2 ? '#7ad6a0' : '#0a7a43') : (j % 2 ? '#f5b5ad' : '#c62f20'), 5); } }); }
    if (pick < 0) { text(c, t('ch2.cv.no'), w / 2, h - foot / 2 + 4, C.mute, 'center'); return; }
    text(c, t('ch2.cv.bar'), 12, h - 48, C.mute); const z = R.hits[pick].w, k = (w - 24) / z.reduce((a, b) => a + b, 0); let x = 12; z.forEach((v, j) => { c.fillStyle = j % 2 ? C.paper : C.black; c.fillRect(x, h - 34, v * k, 24); x += v * k; }); c.strokeStyle = ok[pick] ? C.green : C.red; c.lineWidth = 2; c.strokeRect(12, h - 34, w - 24, 24);
  });
  wire(['c2A', 'c2O'], [], sync, S);
})();

/* ───────── ch3: a photo of a tilted or bent code ───────── */
(() => {
  const cv = $('#c3Cv'), q = M.encode(M.TEXT.dirt, { level: 'M', version: 3 }), T = M.promise(3, 'M'); if (!cv) return; let R = null;
  function sync() {
    const y = num('c3Y'), b = num('c3B'); R = M.photo(q, { yaw: y, bend: b }, Number(radio('c3p')));
    put('#c3Yo', u('deg', fmt(y, 0))); put('#c3Bo', u('deg', fmt(b, 0))); put('#c3W', u('of', { a: fmt(R.wrong), b: fmt(q.N * q.N) })); put('#c3C', u('of', { a: fmt(R.words), b: fmt(q.words.length) })); put('#c3R', t('ch3.' + (R.ok ? 'yes' : 'no')));
    say('#c3Say', 'ch3.say.' + (!R.wrong ? 'zero' : R.ok ? 'mend' : 'fail'), { w: fmt(R.wrong), c: fmt(R.words), t: T });
  }
  const S = reg(cv, () => {
    const { c, w, h } = fit(cv), k = Math.min(w * 0.72, h * 0.72), ox = w / 2, oy = h / 2, N = q.N, g = a => a / N - 0.5, P = (a, b) => { const z = R.cam(g(a), g(b)); return [ox + z[0] * k, oy + z[1] * k]; };
    const quad = (a, b, z) => { c.moveTo(...P(a, b)); c.lineTo(...P(a + z, b)); c.lineTo(...P(a + z, b + z)); c.lineTo(...P(a, b + z)); c.closePath(); };
    c.fillStyle = C.paper; c.beginPath(); for (let i = -2; i <= N + 2; i++) c[i === -2 ? 'moveTo' : 'lineTo'](...P(i, -2)); for (let i = N + 2; i >= -2; i--) c.lineTo(...P(i, N + 2)); c.closePath(); c.fill();
    c.fillStyle = '#6d7280'; c.beginPath(); for (let r = 0; r < N; r++) for (let a = 0; a < N; a++) if (q.grid[r * N + a]) quad(a, r, 1); c.fill();
    const rad = Math.max(1.1, k / N * 0.2); for (const bad of [false, true]) { c.fillStyle = bad ? '#e0301e' : '#0b8fbf'; c.beginPath(); R.at.forEach(z => { if (z.bad === bad) { const x = ox + z.x * k, y = oy + z.y * k; c.moveTo(x + rad, y); c.arc(x, y, rad, 0, 7); } }); c.fill(); }
    R.seen.slice(0, Number(radio('c3p'))).forEach(z => { c.strokeStyle = '#d98a00'; c.lineWidth = 3; c.beginPath(); c.arc(ox + z[0] * k, oy + z[1] * k, k / N * 2.2, 0, 7); c.stroke(); });
  });
  wire(['c3Y', 'c3B'], ['c3p'], sync, S);
})();

/* ───────── ch4: from text to a real code ───────── */
(() => {
  const cv = $('#c4Cv'), box = $('#c4T'); if (!cv) return; box.value = M.TEXT.lab; let q = null, step = 5;
  function sync() {
    const s = box.value; step = Number(radio('c4s')); q = s ? M.encode(s, { level: radio('c4l') }) : null;
    if (!q) { ['#c4M', '#c4V', '#c4D', '#c4E'].forEach(k => put(k, u('none'))); say('#c4Say', 'ch4.say.0'); return; }
    put('#c4M', t('ch4.mode.' + q.mode)); put('#c4V', u('ver', { v: q.version, n: q.N })); put('#c4D', fmt(q.data.length)); put('#c4E', fmt(q.words.length - q.data.length));
    say('#c4Say', 'ch4.say.' + step, { r: q.real, f: q.data.length - q.real, m: q.mask });
  }
  const S = reg(cv, () => {
    const { c, w, h, d } = fit(cv); if (!q) return; const foot = 84, s = crisp(Math.min((h - foot - 8) / (q.N + 8), (w - 8) / (q.N + 8)), d), W = (q.N + 8) * s, X0 = Math.round((w - W) / 2 * d) / d, X = X0 + 4 * s, Y = Math.round(4 * d) / d + 4 * s, N = q.N, K = q.kind;
    c.fillStyle = C.paper; c.fillRect(X0, Y - 4 * s, W, W);
    if (step >= 4) squares(c, N, X, Y, s, '#000000', i => q.grid[i]);
    else {
      const on = i => K[i] === 5 || K[i] === 0, has = i => q.owner[i] >= 0 && (q.isData[q.owner[i]] ? step >= 2 : step >= 3), D = i => q.isData[q.owner[i]];
      squares(c, N, X, Y, s, '#000000', i => !on(i) && q.raw[i]); squares(c, N, X, Y, s, '#d3d6dd', i => on(i) && !has(i));
      squares(c, N, X, Y, s, '#0b6f92', i => K[i] === 0 && has(i) && D(i) && q.raw[i]); squares(c, N, X, Y, s, '#c6e8f4', i => K[i] === 0 && has(i) && D(i) && !q.raw[i]);
      squares(c, N, X, Y, s, '#9a6400', i => K[i] === 0 && has(i) && !D(i) && q.raw[i]); squares(c, N, X, Y, s, '#fbe6b4', i => K[i] === 0 && has(i) && !D(i) && !q.raw[i]);
    }
    /* the first groups of characters as bits: drawn, not written into the page */
    const show = q.groups.slice(0, 3); const T0 = Y + (N + 4) * s, L = Math.max(16, w / 2 - 130), room = w - 12 - L - 28;
    show.forEach((z, i) => { const y = T0 + 18 + i * 21, a = [...z.from].map(x => (x === ' ' ? '\u2423' : x)).join(''), all = z.bits.join('').slice(0, 32), split = all.replace(/(.{8})(?=.)/g, '$1 '), bits = split.length * 6.7 > room ? all : split, px = Math.max(11, Math.min(13, Math.floor(room / bits.length / 0.61))), f = MONO.replace('13', px); text(c, a, L, y, C.ink, 'left', f); text(c, bits, L + 28, y, C.cyan, 'left', f); });
    if (q.groups.length > 3) text(c, t('ch4.cv.more'), L, T0 + 78, C.mute);
  });
  wire(['c4T'], ['c4l', 'c4s'], sync, S);
})();

/* ───────── ch5: two spare numbers ───────── */
(() => {
  const wrap = $('#c5Cells'); if (!wrap) return; const base = [7, 3, 9, 4, 6, 2], all = base.concat(M.balance(base)), add = new Array(8).fill(0); add[3] = 2;
  const B = all.map((_, i) => { const b = document.createElement('button'); b.type = 'button'; b.id = 'c5n' + i; b.append(document.createElement('span'), document.createElement('i')); b.lastChild.style.fontStyle = 'normal'; if (i > 5) b.classList.add('sp'); b.addEventListener('click', () => { add[i] = (add[i] + 1) % 7; sync(); }); wrap.append(b); return b; });
  function sync() {
    const v = all.map((x, i) => x + add[i]), r = M.mend(v.slice(0, 6), v[6], v[7]), right = r.nums.every((x, i) => x === base[i]) && r.state !== 'stuck', touched = add.some(Boolean);
    /* "right" also needs the reason to be right: the page must not call a changed list clean, or blame the wrong thing */
    const true1 = add.slice(0, 6).filter(Boolean).length, true2 = add.slice(6).filter(Boolean).length, honest = r.state === 'clean' ? !touched : r.state === 'check' ? !true1 && true2 === 1 : r.state === 'fixed' ? true1 === 1 && !true2 && right : false;
    B.forEach((b, i) => { const name = i < 6 ? t('ch5.row.n', { i: i + 1 }) : t(i === 6 ? 'ch5.row.a' : 'ch5.row.b'); b.firstChild.textContent = name; b.lastChild.textContent = v[i]; b.setAttribute('aria-label', t('ch5.tile', { name, v: v[i] })); b.classList.toggle('ch', add[i] > 0); b.classList.toggle('at', r.state === 'fixed' && r.at === i + 1); });
    const sg = x => (x > 0 ? '+' : '') + fmt(x); put('#c5A', sg(r.da)); put('#c5B', sg(r.db)); put('#c5C', t('ch5.res.' + r.state, { i: r.at })); $('#c5D').style.color = honest ? '' : C.red; put('#c5D', r.state === 'stuck' ? t('ch5.stuckv') : t('ch5.' + (honest ? 'right' : 'wrong')));
    if (r.state !== 'stuck' && !honest) say('#c5Say', 'ch5.say.fool', { c: t('ch5.c.' + r.state, { i: r.at }) }); else say('#c5Say', 'ch5.say.' + r.state, { a: fmt(r.da), b: fmt(r.db), i: r.at, v: r.at ? r.nums[r.at - 1] : '' });
  }
  $('#c5R').addEventListener('click', () => { add.fill(0); sync(); }); langHooks.push(sync); sync();
})();

/* ───────── ch7: ruin a code ───────── */
(() => {
  const cv = $('#c7Cv'); if (!cv) return; const N = 29, codes = {}; M.LEVELS.forEach(l => { codes[l] = M.encode(M.TEXT.dirt, { level: l, version: 3 }); }); let q = null, D = null, r = null, w = null, seed = 1, box = null;
  function sync() {
    const kind = radio('c7k'), s = num('c7S'), x = num('c7X'), y = num('c7Y'), level = radio('c7l'), T = M.promise(3, level), sp = kind === 'specks'; q = codes[level];
    D = M.damage(q, { kind, x, y, size: sp ? Math.max(1, Math.round(Math.PI / 4 * s * s)) : s, seed }); r = M.read(D.grid, 3, { full: true }); w = M.wrongWords(q, D.grid); const top = Math.max(...w.per), lost = r.corners.filter(c => !c).length;
    ['c7X', 'c7Y', 'c7Mid', 'c7Cor'].forEach(k => { document.getElementById(k).disabled = sp; }); $('#c7New').disabled = !sp;
    put('#c7So', fmt(s)); put('#c7Xo', sp ? u('none') : fmt(x, 1)); put('#c7Yo', sp ? u('none') : fmt(y, 1)); put('#c7A', u('pct', fmt(D.n / (N * N) * 100, 1))); put('#c7W', u('of', { a: w.n, b: q.words.length })); put('#c7B', u('of', { a: top, b: T })); put('#c7C', u('of', { a: 3 - lost, b: 3 }));
    const ok = r.text === q.text; put('#c7R', t('ch7.res.' + (ok ? 'ok' : r.state === 'ok' ? 'words' : r.state)));
    say('#c7Say', 'ch7.say.' + (ok ? (w.n ? 'ok' : 'zero') : r.state === 'ok' ? 'words' : r.state), { n: w.n, w: top, t: T, m: lost });
  }
  const S = reg(cv, () => {
    const { c, w: W, h } = fit(cv), s = Math.min((h - 8) / 37, (W - 8) / 37), X = W / 2 - 14.5 * s, Y = h / 2 - 14.5 * s, kind = radio('c7k'); box = { X, Y, s };
    c.fillStyle = C.paper; c.fillRect(X - 4 * s, Y - 4 * s, 37 * s, 37 * s); squares(c, N, X, Y, s, C.black, i => q.grid[i]);
    squares(c, N, X, Y, s, 'rgba(226,60,42,.42)', i => q.owner[i] >= 0 && w.bad.has(q.owner[i]));
    squares(c, N, X, Y, s, kind === 'light' ? '#fff7dc' : '#4a2f8f', i => D.cov[i]);
    if (kind === 'light') { c.strokeStyle = '#b98900'; c.lineWidth = 1.5; const z = num('c7S') * s, x = X + num('c7X') * s - z / 2, y = Y + num('c7Y') * s - z / 2; c.strokeRect(x, y, z, z); }
  });
  const go = wire(['c7S', 'c7X', 'c7Y'], ['c7l', 'c7k'], sync, S), at = (x, y) => { const cl = v => Math.max(0, Math.min(N, Math.round(v * 2) / 2)); setv('c7X', cl(x)); setv('c7Y', cl(y)); go(); };
  cv.addEventListener('click', e => { if (!box || radio('c7k') === 'specks') return; const b = cv.getBoundingClientRect(); at((e.clientX - b.left - box.X) / box.s, (e.clientY - b.top - box.Y) / box.s); });
  $('#c7Mid').addEventListener('click', () => at(14.5, 14.5)); $('#c7Cor').addEventListener('click', () => { if (num('c7S') < 7) setv('c7S', 7); at(25.5, 3.5); }); $('#c7New').addEventListener('click', () => { seed++; go(); });
})();

/* ───────── ch8: eight patterns ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return; const REAL = 720, TXT = { words: M.TEXT.mask, zero: '0'.repeat(20), a: 'A'.repeat(16) }, codes = {}; for (const k in TXT) { const q = M.encode(TXT[k], { level: 'L', version: 1 }), none = M.mask(q, -1); codes[k] = { q, all: [{ grid: none, score: M.penalty(none, q.N) }].concat(q.all) }; }
  let K = null, m = 0; const pts = z => z.score.total - REAL;
  function sync() {
    K = codes[radio('c8t')]; m = Number(radio('c8m')); const z = K.all[m + 1], b = K.q.best, p = pts(z), best = pts(K.all[b + 1]);
    put('#c8A', fmt(z.score.run)); put('#c8B', fmt(z.score.box)); put('#c8C', fmt(z.score.find - REAL)); put('#c8D', fmt(z.score.bal)); put('#c8E', fmt(p));
    say('#c8Say', 'ch8.say.' + (m < 0 ? (p > best ? 'less' : 'even') : m === b || p === best ? 'best' : 'more'), { m, p: fmt(p), b, q: fmt(best) });
  }
  const S = reg(cv, () => {
    const { c, w, h } = fit(cv), N = K.q.N, tall = w < 560, side = tall ? Math.min(w - 16, 264) : Math.min(h - 16, w * 0.46), s = side / (N + 4), X = (tall ? (w - side) / 2 : 8) + 2 * s, Y = 8 + 2 * s, z = K.all[m + 1], kind = radio('c8h');
    c.fillStyle = C.paper; c.fillRect(X - 2 * s, Y - 2 * s, side, side); squares(c, N, X, Y, s, C.black, i => z.grid[i]);
    /* the three real corner squares match rule 3 in every code: leave them unmarked */
    const corner = i => { const r = Math.floor(i / N), a = i % N; return (r < 7 && a < 7) || (r < 7 && a >= N - 7) || (r >= N - 7 && a < 7); }, set = new Set(z.score.marks[kind]); squares(c, N, X, Y, s, 'rgba(226,60,42,.5)', i => set.has(i) && !(kind === 'find' && corner(i)));
    const L = tall ? 62 : side + 74, R = w - 44, top = tall ? side + 44 : 36, row = (h - top - 8) / 9, max = Math.max(...K.all.map(pts)); text(c, t('ch8.cv.pts'), L, top - 14, C.mute);
    K.all.forEach((v, i) => { const y = top + row * i, len = (R - L) * pts(v) / max; c.fillStyle = i - 1 === K.q.best ? C.green : i === 0 ? C.dim : C.gold; c.globalAlpha = i === m + 1 ? 1 : 0.55; c.fillRect(L, y + 3, len, row - 6); c.globalAlpha = 1; if (i === m + 1) { c.strokeStyle = C.ink; c.lineWidth = 1.5; c.strokeRect(L, y + 3, len, row - 6); } text(c, i ? String(i - 1) : t('ch8.cv.none'), L - 8, y + row / 2, i === m + 1 ? C.ink : C.mute, 'right'); text(c, fmt(pts(v)), L + len + 6, y + row / 2, C.ink); });
  });
  wire([], ['c8t', 'c8m', 'c8h'], sync, S);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
