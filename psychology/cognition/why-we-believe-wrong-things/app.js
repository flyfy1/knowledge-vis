/* Why we believe wrong things: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.BeliefModels;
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

const R = M.rng(20261223);                                                   // the same seed on every visit
const pct = (x, d = 0) => u('pct', fmt(x * 100, d));
const on = (id, fn) => $('#' + id).addEventListener('click', fn);
const grid = (c, x1, y1, x2, y2, col = C.grid, w = 1, dash = []) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.setLineDash([]); };
const poly = (c, pts, col, w = 2.5, dash = []) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash); c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); c.setLineDash([]); };
const disc = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };

/* ───────── ch1: 2-4-6 ───────── */
(() => {
  const box = $('#c1Chips'); if (!box) return;
  const CHIPS = [[8, 10, 12], [20, 22, 24], [1, 2, 3], [6, 4, 2], [4, 2, 6], [5, 5, 5], [2, 6, 7]];
  let hidden = 'up', turn = 0, tests = [], last = null, done = false, guess = 'up2';
  const sel = $('#c1G');
  M.RULE_IDS.forEach(id => { const o = document.createElement('option'); o.value = id; o.dataset.i18n = 'ch1.r.' + id; sel.append(o); });
  sel.value = guess;
  CHIPS.forEach(tr => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = tr.join(' · '); b.addEventListener('click', () => test(tr)); box.append(b); });
  const show = tr => tr.map(v => fmt(v)).join(' · ');
  function test(tr) {
    if (done) return;
    const yes = M.RULES[hidden](tr), exp = M.RULES[guess](tr);
    tests.push({ tr, yes, exp }); last = (exp ? 'y' : 'n') + (yes ? 'y' : 'n'); sync();
    const log = $('#c1Log'); log.scrollTop = log.scrollHeight;
  }
  function sync() {
    const log = $('#c1Log'); log.textContent = '';
    const row = (tr, yes, note) => { const li = document.createElement('li'), b = document.createElement('b'), a = document.createElement('span'), s = document.createElement('small'); b.textContent = show(tr); a.className = yes ? 'yes' : 'no'; a.textContent = t(yes ? 'ch1.a.yes' : 'ch1.a.no'); s.textContent = note; li.append(b, a, s); log.append(li); };
    row([2, 4, 6], true, t('ch1.a.given')); tests.forEach(x => row(x.tr, x.yes, t(x.exp ? 'ch1.a.fit' : 'ch1.a.not')));
    const left = M.standing(hidden, tests.map(x => x.tr));
    put('#c1N', String(tests.length)); put('#c1Fit', u('of', undefined).replace('{v}', tests.filter(x => x.exp).length).replace('{n}', tests.length)); put('#c1Left', u('of', undefined).replace('{v}', left.length).replace('{n}', M.RULE_IDS.length));
    putHTML('#c1Say', t('ch1.say.' + (last || 'start'), { n: left.length, rule: t('ch1.r.' + guess), real: t('ch1.r.' + hidden), k: tests.length }));
    $('#c1Test').disabled = $('#c1Say1').disabled = done; box.querySelectorAll('button').forEach(b => { b.disabled = done; });
  }
  sel.addEventListener('change', () => { guess = sel.value; if (!done) last = tests.length ? 'switch' : null; sync(); });
  on('c1Test', () => { const v = ['c1A', 'c1B', 'c1C'].map(id => document.getElementById(id).value); if (v.some(x => x === '' || !Number.isFinite(Number(x)) || Math.abs(Number(x)) > 1e6)) { last = 'bad'; sync(); return; } test(v.map(Number)); });
  on('c1Say1', () => { if (guess === hidden) { done = true; last = 'right'; } else last = M.standing(hidden, tests.map(x => x.tr)).includes(guess) ? 'wrong' : 'dead'; sync(); });
  on('c1New', () => { turn = (turn + 1) % M.HIDDEN.length; hidden = M.HIDDEN[turn]; tests = []; last = 'fresh'; done = false; sync(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch2: four cards ───────── */
(() => {
  const box = $('#c2Cards'); if (!box) return;
  const FACE = { p: 'A', np: 'K', q: '4', nq: '7' }; let picked = new Set(), checked = false;
  const btns = M.CARDS.map(r => { const b = document.createElement('button'); b.type = 'button'; b.append(document.createElement('span'), document.createElement('small')); b.addEventListener('click', () => { if (picked.has(r)) picked.delete(r); else picked.add(r); checked = false; sync(); }); box.append(b); return b; });
  function sync() {
    const bar = radio('c2v') === 'bar';
    put('#c2Rule', t(bar ? 'ch2.rule.bar' : 'ch2.rule.letters'));
    M.CARDS.forEach((r, i) => { const b = btns[i], must = M.canBreak(r); b.className = 'fcard' + (bar ? ' word' : '') + (checked && must ? ' must' : ''); b.setAttribute('aria-pressed', String(picked.has(r))); b.firstChild.textContent = bar ? t('ch2.c.' + r) : FACE[r]; b.lastChild.textContent = checked ? t('ch2.why.' + r) : ''; });
    const need = M.CARDS.filter(M.canBreak), miss = need.filter(r => !picked.has(r)).length, extra = [...picked].filter(r => !M.canBreak(r)).length;
    put('#c2Say', t('ch2.say.' + (!checked ? (picked.size ? 'ready' : 'start') : !miss && !extra ? 'right' : miss && extra ? 'both' : miss ? 'miss' : 'extra'), { n: picked.size }));
  }
  onRadio('c2v', () => { picked = new Set(); checked = false; sync(); });
  on('c2Check', () => { checked = true; sync(); }); on('c2Clear', () => { picked = new Set(); checked = false; sync(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch3: two readers ───────── */
(() => {
  const cv = $('#c3Cv'); if (!cv) return;
  const n = M.BEL.n, key = Array.from({ length: n }, () => R()), rank = key.map((_, i) => i).sort((a, b) => key[a] - key[b]);
  const read = () => ({ share: num('c3S') / 100, w: num('c3W') / 100 });
  const run = () => { const P = read(), k = Math.round(P.share * n), seq = new Array(n).fill(0); rank.slice(0, k).forEach(i => { seq[i] = 1; }); return M.belief(P, seq); };
  const show = x => x > 0.995 ? u('pct', '>99') : x < 0.005 ? u('pct', '<1') : pct(x);
  function sync() {
    const P = read(), Q = run();
    put('#c3So', u('of', undefined).replace('{v}', Q.k).replace('{n}', n)); put('#c3Wo', pct(P.w));
    put('#c3A', show(Q.a)); put('#c3B', show(Q.b)); put('#c3Gap', t('ch3.pts', { v: fmt(Q.gap * 100) })); put('#c3Need', Q.need > 0.999 ? t('ch3.never') : t('ch3.over', { v: fmt(Q.need * 100) }));
    const s0 = M.BEL.hi - M.BEL.lo, kind = P.w > 0.99 ? (Math.abs(Q.gap - s0) < 0.005 ? 'same' : 'join') : Q.gap > s0 + 0.005 ? 'apart' : 'slow';
    putHTML('#c3Say', t('ch3.say.' + kind, { a: show(Q.a), b: show(Q.b), k: Q.k, m: n - Q.k, w: fmt(P.w * 100) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), Q = run(), f = frame(w, h, [34, 16, 62, 46], 0, n, 0, 1);
    for (const y of [0, 0.5, 1]) { grid(c, f.L, f.Y(y), f.R, f.Y(y), y === 0.5 ? C.line : C.grid, 1, y === 0.5 ? [4, 4] : []); c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(Math.round(y * 100) + '%', f.L - 6, f.Y(y)); }
    c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch3.cv.y'), 8, 14);
    const step = (f.R - f.L) / n; Q.seq.forEach((s, i) => { c.fillStyle = s ? C.green : C.red; const x = f.L + (i + 0.5) * step, y = f.B + 14; c.beginPath(); if (s) { c.moveTo(x, y - 5); c.lineTo(x + 5, y + 4); c.lineTo(x - 5, y + 4); } else { c.moveTo(x, y + 5); c.lineTo(x + 5, y - 4); c.lineTo(x - 5, y - 4); } c.fill(); });
    poly(c, Q.A.map((v, i) => [f.X(i), f.Y(v)]), C.gold); poly(c, Q.B.map((v, i) => [f.X(i), f.Y(v)]), C.cyan);
    c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch3.cv.x'), f.R, f.B + 44);
  } });
  const redo = () => { sync(); S.dirty = true; }, go = (s, w) => { setv('c3S', s); setv('c3W', w); redo(); };
  onIn(['c3S', 'c3W'], redo); on('c3Fair', () => go(50, 100)); on('c3Half', () => go(50, 50)); on('c3Mix', () => go(70, 100));
  langHooks.push(sync); sync();
})();

/* ───────── ch8: the Dunning–Kruger chart from ordinary guesswork ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return;
  const PPL = M.people(240, 8), kd = M.PUB.kd1;
  const read = () => ({ lift: num('c8L'), follow: num('c8F') / 10, scatter: num('c8N'), wild: $('#c8W').checked ? 0.6 : 0 });
  function sync() {
    const P = read(), Q = M.dk(P), g = radio('c8by') === 'guess', q = g ? Q.byGuess : Q.byScore;
    put('#c8Lo', '+' + fmt(P.lift)); put('#c8Fo', '+' + fmt(P.follow * 10, 1)); put('#c8No', '±' + fmt(P.scatter));
    put('#c8Bs', fmt(q[0].score)); put('#c8Bg', fmt(q[0].guess)); put('#c8Ts', fmt(q[3].score)); put('#c8Tg', fmt(q[3].guess)); put('#c8Sb', '±' + fmt(Q.byScore[0].spread)); put('#c8St', '±' + fmt(Q.byScore[3].spread));
    const kind = g ? 'guess' : P.wild && P.scatter > 0 ? 'wild' : Math.abs(Q.gap) < 1.5 && Math.abs(q[3].guess - q[3].score) < 1.5 ? 'none' : P.lift === 0 ? 'nolift' : 'plain';
    putHTML('#c8Say', t('ch8.say.' + kind, { a: fmt(q[0].score), b: fmt(q[0].guess), c: fmt(q[3].score), d: fmt(q[3].guess), gap: fmt(q[0].guess - q[0].score), s: fmt(Q.byScore[0].spread), v: fmt(Q.byScore[3].spread) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), Q = M.dk(P), g = radio('c8by') === 'guess', q = g ? Q.byGuess : Q.byScore, f = frame(w, h, [30, 18, 46, 40], 0, 100, 0, 100);
    for (const y of [0, 50, 100]) { grid(c, f.L, f.Y(y), f.R, f.Y(y)); c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(String(y), f.L - 6, f.Y(y)); }
    c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch8.cv.y'), 8, 12);
    for (const x of [25, 50, 75]) grid(c, f.X(x), f.T, f.X(x), f.B, C.line, 1, [3, 4]);
    c.textAlign = 'center'; c.fillStyle = C.mute; [0, 1, 2, 3].forEach(i => c.fillText(t('ch8.q.' + (i + 1)), f.X(12.5 + 25 * i), f.B + 14));
    c.textAlign = 'right'; c.fillText(t(g ? 'ch8.cv.xg' : 'ch8.cv.x'), f.R, f.B + 36);
    const pts = PPL.map(p => ({ s: p.x, g: Q.line(p.x) + (P.scatter ? Q.sd(p.x) : 0) * p.z })), order = g ? pts.slice().sort((a, b) => a.g - b.g) : pts;
    order.forEach((p, i) => { const x = f.X((i + 0.5) * 100 / order.length); disc(c, x, f.Y(M.clamp(p.g, 0, 100)), 2.3, 'rgba(99,199,230,.38)'); if (g) disc(c, x, f.Y(p.s), 1.8, 'rgba(233,185,73,.32)'); });
    const at = i => f.X(12.5 + 25 * i);
    poly(c, q.map((o, i) => [at(i), f.Y(o.score)]), C.gold); poly(c, q.map((o, i) => [at(i), f.Y(M.clamp(o.guess, 0, 100))]), C.cyan);
    q.forEach((o, i) => { disc(c, at(i), f.Y(o.score), 5, C.gold); disc(c, at(i), f.Y(M.clamp(o.guess, 0, 100)), 5, C.cyan); });
    if (!g) { c.strokeStyle = C.ink; c.lineWidth = 2; const x = f.X(kd.bottom[0]), y = f.Y(kd.bottom[1]); c.beginPath(); c.moveTo(x - 7, y - 7); c.lineTo(x + 7, y + 7); c.moveTo(x + 7, y - 7); c.lineTo(x - 7, y + 7); c.stroke(); }
  } });
  const redo = () => { sync(); S.dirty = true; }, go = (l, k, s) => { setv('c8L', l); setv('c8F', k); setv('c8N', s); $('#c8W').checked = false; document.querySelector('input[name="c8by"][value="score"]').checked = true; redo(); };
  onIn(['c8L', 'c8F', 'c8N'], redo); $('#c8W').addEventListener('change', redo); onRadio('c8by', redo);
  on('c8Pub', () => go(16, 2.5, 17)); on('c8No', () => go(0, 2.5, 17)); on('c8Know', () => go(0, 10, 0));
  langHooks.push(sync); sync();
})();

/* ───────── ch10: a better eye, or more doubt ───────── */
(() => {
  const cv = $('#c10Cv'); if (!cv) return;
  const read = () => ({ eye: num('c10E'), doubt: num('c10D') }), base = M.spot();
  function sync() {
    const P = read(), Q = M.spot(P);
    put('#c10Eo', fmt(P.eye, 1)); put('#c10Do', (P.doubt > 0 ? '+' : '') + fmt(P.doubt, 1));
    put('#c10C', pct(Q.caught)); put('#c10W', pct(Q.wrong)); put('#c10R', pct(Q.right));
    const kind = P.eye < 0.05 ? 'blind' : P.eye > 1.05 ? 'eye' : P.eye < 0.95 ? 'dull' : P.doubt > 0.05 ? 'sus' : P.doubt < -0.05 ? 'gull' : 'base';
    putHTML('#c10Say', t('ch10.say.' + kind, { c: pct(Q.caught), w: pct(Q.wrong), r: pct(Q.right), r0: pct(base.right) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), P = read(), f = frame(w, h, [30, 12, 40, 12], -4.2, 4.2, 0, 0.44), cut = -P.doubt;
    const area = (m, from, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(f.X(from), f.B); for (let i = 0; i <= 120; i++) { const x = from + (4.2 - from) * i / 120; c.lineTo(f.X(x), f.Y(M.pdf(x - m))); } c.lineTo(f.R, f.B); c.fill(); };
    area(P.eye / 2, cut, 'rgba(122,214,160,.30)'); area(-P.eye / 2, cut, 'rgba(240,122,109,.38)');
    const curve = (m, col) => poly(c, Array.from({ length: 141 }, (_, i) => { const x = -4.2 + 8.4 * i / 140; return [f.X(x), f.Y(M.pdf(x - m))]; }), col);
    curve(-P.eye / 2, C.cyan); curve(P.eye / 2, C.red); grid(c, f.L, f.B, f.R, f.B, C.line); grid(c, f.X(cut), f.T - 4, f.X(cut), f.B, C.gold, 2);
    c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch10.cv.x'), f.R, f.B + 28);
    c.fillStyle = C.gold; c.textAlign = 'center'; c.fillText(t('ch10.cv.cut'), M.clamp(f.X(cut), 70, w - 70), 12);
    c.fillStyle = C.cyan; c.textAlign = 'left'; c.fillText(t('ch10.cv.true'), f.L, f.T + 14); c.fillStyle = C.red; c.textAlign = 'right'; c.fillText(t('ch10.cv.fake'), f.R, f.T + 14);
  } });
  const redo = () => { sync(); S.dirty = true; }, go = (e, d) => { setv('c10E', e); setv('c10D', d); redo(); };
  onIn(['c10E', 'c10D'], redo); on('c10Base', () => go(1, 0)); on('c10Sus', () => go(1, 0.7)); on('c10Eye', () => go(1.6, 0));
  langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
