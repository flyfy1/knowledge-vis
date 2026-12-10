/* Why we go along with others: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows psychology/decision/why-we-choose-badly/app.js. Nothing animates: every canvas draws the
   final state of its model, so reduced motion needs no special case. */
(() => {
'use strict';
const M = window.GoAlongModels;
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
function label(c, s, x, y, color, placed, f, align) {
  c.font = FONT; const w = c.measureText(s).width, h = 14;
  let lx = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
  lx = Math.max(f.L + 2, Math.min(f.R - w - 2, lx));
  let ly = Math.max(f.T + h / 2, Math.min(f.B - h / 2, y));
  for (let k = 0; k < 12; k++) {
    const hit = placed.find(b => lx < b.x + b.w + 4 && lx + w + 4 > b.x && ly - h / 2 < b.y + b.h / 2 && ly + h / 2 > b.y - b.h / 2);
    if (!hit) break; ly = hit.y + (k % 2 ? -1 : 1) * (h + 2) * Math.ceil((k + 1) / 2); ly = Math.max(f.T + h / 2, Math.min(f.B - h / 2, ly));
  }
  placed.push({ x: lx, y: ly, w, h });
  c.fillStyle = 'rgba(15,18,25,.82)'; c.fillRect(lx - 2, ly - h / 2, w + 4, h);
  c.fillStyle = color; c.textAlign = 'left'; c.fillText(s, lx, ly);
}
const pctTicks = (step, max) => { const o = []; for (let v = 0; v <= max + 1e-9; v += step) o.push([v, Math.round(v * 100) + '%']); return o; };

/* ───────── ch1: Asch ───────── */
{
  const cv = $('#c1Cv'), tv = $('#c1Task');
  const SIZE = { one: 1, two: 2, three: 3, seven: 7, ally: 7 };
  const me = { state: 'idle', i: 0, k: 0, cond: null, picked: null };
  const cond = () => radio('c1cond');
  // the people before you answer; in the ally condition the fourth gives the correct line
  function answers(trial, cnd) {
    const n = SIZE[cnd], out = [];
    for (let j = 0; j < n; j++) out.push(cnd === 'ally' && j === 3 ? trial.right : trial.maj);
    return out;
  }
  const taskSim = reg(tv, {
    draw() {
      const { c, w, h } = fit(tv);
      const cnd = me.state === 'idle' ? cond() : me.cond;
      const trial = M.DECK[Math.min(me.i, M.DECK.length - 1)];
      // the card: standard on the left, A, B, C on the right; vertical lines to scale
      const base = h - 26, top = 64, sc = (base - top) / 10.5;
      const xs = w * 0.14, xc = [w * 0.48, w * 0.64, w * 0.80];
      c.lineCap = 'round';
      line(c, [[xs, base], [xs, base - trial.s * sc]], C.ink, 4);
      c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(t('ch1.task.std'), xs, base + 14);
      ['A', 'B', 'C'].forEach((L, j) => {
        const col = me.picked === j ? C.gold : C.cyan;
        line(c, [[xc[j], base], [xc[j], base - trial.c[j] * sc]], col, 4);
        c.fillStyle = col; c.fillText(L, xc[j], base + 14);
      });
      c.lineCap = 'butt';
      // the people: circles with their answers once the trial is running
      const ans = me.state === 'trial' ? answers(trial, cnd) : null;
      const n = SIZE[cnd], gap = Math.min(34, (w - 40) / (n + 1)), x0 = (w - gap * n) / 2;
      for (let j = 0; j <= n; j++) {
        const x = x0 + j * gap, y = 22, you = j === n;
        c.fillStyle = '#1a1f2b'; c.beginPath(); c.arc(x, y, 12, 0, 7); c.fill();
        c.strokeStyle = you ? C.ink : (ans && ans[j] === trial.right ? C.green : C.gold); c.lineWidth = you ? 2 : 1.5; c.stroke();
        c.textAlign = 'center';
        if (you) { c.fillStyle = C.ink; c.fillText(t('ch1.task.you'), x, y + 26); }
        else if (ans) { c.fillStyle = ans[j] === trial.right ? C.green : C.gold; c.fillText('ABC'[ans[j]], x, y); }
      }
    },
  });
  const sim = reg(cv, {
    draw() {
      const D = M.aschDist(M.ASCH.cond[cond()]), { c, w, h } = fit(cv);
      const ymax = Math.max(0.3, ...D.p) * 1.08;
      const f = frame(w, h, [24, 14, 40, 46], -0.5, 12.5, 0, ymax);
      yTicks(c, f, pctTicks(0.1, ymax));
      axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
      xTicks(c, f, Array.from({ length: 13 }, (_, k) => [k, String(k)]));
      const bw = (f.X(1) - f.X(0)) * 0.7;
      D.p.forEach((p, k) => { c.fillStyle = k === 0 ? C.green : k === 12 ? C.red : C.gold; c.globalAlpha = 0.85; c.fillRect(f.X(k) - bw / 2, f.Y(p), bw, f.B - f.Y(p)); });
      c.globalAlpha = 1;
      if (me.state === 'done' && me.cond === cond()) {
        const x = f.X(me.k), y = f.Y(D.p[me.k]) - 8;
        c.fillStyle = C.ink; c.beginPath(); c.moveTo(x, y + 6); c.lineTo(x - 6, y - 5); c.lineTo(x + 6, y - 5); c.closePath(); c.fill();
        label(c, t('ch1.cv.you'), x + 8, y - 10, C.ink, [], f);
      }
    },
  });
  function meText() {
    if (me.state === 'trial') return t('ch1.me.trial', { i: me.i + 1 });
    if (me.state === 'done') return t('ch1.me.done', { k: me.k, r: pct(M.aschRank(me.k, M.ASCH.cond[me.cond])) });
    return t('ch1.me.idle');
  }
  function update() {
    const cnd = cond(), D = M.aschDist(M.ASCH.cond[cnd]);
    put('#c1Never', pct(D.never)); put('#c1Atl1', pct(D.atLeast1)); put('#c1All', pct(D.all, 1));
    put('#c1Mine', me.state === 'done' ? t('u.of12', { v: me.k }) : t('na'));
    const lab = document.querySelector(`input[name="c1cond"][value="${cnd}"] + span`);
    putHTML('#c1Say', t('ch1.say', { c: lab ? lab.textContent : cnd, m: pct(M.ASCH.cond[cnd], 1), n: pct(D.never), a: pct(D.atLeast1), l: pct(D.all, 1) }));
    putHTML('#c1Me', meText());
    ['c1A', 'c1B', 'c1C'].forEach(id => { document.getElementById(id).disabled = me.state !== 'trial'; });
    sim.dirty = true; taskSim.dirty = true;
  }
  onRadio('c1cond', () => { if (me.state === 'trial') { me.state = 'idle'; me.i = 0; me.k = 0; } update(); });
  document.getElementById('c1Start').addEventListener('click', () => { me.state = 'trial'; me.i = 0; me.k = 0; me.cond = cond(); me.picked = null; update(); });
  ['c1A', 'c1B', 'c1C'].forEach((id, j) => document.getElementById(id).addEventListener('click', () => {
    if (me.state !== 'trial') return;
    const trial = M.DECK[me.i];
    if (j === trial.maj && j !== trial.right) me.k++;
    me.i++;
    if (me.i >= M.DECK.length) { me.state = 'done'; me.i = M.DECK.length - 1; }
    update();
  }));
  langHooks.push(update); update();
}

/* ───────── ch2: what a unanimous group tells you ───────── */
{
  const cv = $('#c2Cv');
  const st = () => { const N = num('c2N'); const k = Math.min(num('c2K'), N); return { qy: num('c2Qy'), qo: num('c2Qo'), N, k }; };
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv);
      const f = frame(w, h, [24, 16, 40, 46], -0.5, P.N + 0.5, 0, 1);
      yTicks(c, f, pctTicks(0.25, 1));
      axes(c, f, t('ch2.cv.x'), t('ch2.cv.y'));
      xTicks(c, f, Array.from({ length: P.N + 1 }, (_, k) => [k, String(k)]));
      line(c, [[f.L, f.Y(0.5)], [f.R, f.Y(0.5)]], C.red, 1.5, [5, 4]);
      const pts = [];
      for (let k = 0; k <= P.N; k++) pts.push([f.X(k), f.Y(M.groupRight(Object.assign({}, P, { k })).p)]);
      line(c, pts, C.dimfill, 1.5);
      pts.forEach(([x, y], k) => dot(c, x, y, k === P.k ? 7 : 4, k === P.k ? C.gold : C.cyan));
    },
  });
  function update() {
    const P = st();
    const R = M.groupRight(P), A = M.groupRight(Object.assign({}, P, { k: P.N })), O = M.groupRight(Object.assign({}, P, { k: 1 })), kf = M.kToFlip(P);
    document.getElementById('c2K').max = String(P.N);
    put('#c2Qyo', pct(P.qy)); put('#c2Qoo', pct(P.qo)); put('#c2No', t('u.n', { v: P.N })); put('#c2Ko', t('u.n', { v: P.k }));
    put('#c2Now', pct(R.p)); put('#c2All', pct(A.p)); put('#c2One', pct(O.p)); put('#c2Flip', isFinite(kf) ? t('u.n', { v: kf }) : t('na'));
    putHTML('#c2Say', t('ch2.say.' + (R.p > 0.5 ? 'follow' : 'stay'), { n: P.N, k: P.k, p: pct(R.p) }));
    sim.dirty = true;
  }
  onIn(['c2Qy', 'c2Qo', 'c2N', 'c2K'], update);
  langHooks.push(update); update();
}

/* ───────── ch5: bystanders ───────── */
{
  const cv = $('#c5Cv');
  const st = () => { const a = num('c5A'); return { n: num('c5N'), a: Math.abs(a - 1) < 0.025 ? 1 : a }; };
  const FIT = M.fitA();
  const sim = reg(cv, {
    draw() {
      const P = st(), { c, w, h } = fit(cv);
      const f = frame(w, h, [24, 16, 40, 46], 1, 20, 0, 1);
      yTicks(c, f, pctTicks(0.25, 1));
      axes(c, f, t('ch5.cv.x'), '');
      xTicks(c, f, [1, 2, 5, 10, 15, 20].map(v => [v, String(v)]));
      const each = [], some = [];
      for (let i = 0; i <= 190; i++) { const n = 1 + i / 10, B = M.bystander({ n, a: P.a }); each.push([f.X(n), f.Y(B.each)]); some.push([f.X(n), f.Y(B.someone)]); }
      line(c, some, C.cyan, 2.5); line(c, each, C.gold, 2.5);
      for (const d of M.DL) { dot(c, f.X(d.n), f.Y(d.p), 5, C.ink); }
      const B = M.bystander(P);
      line(c, [[f.X(P.n), f.T], [f.X(P.n), f.B]], C.line, 1, [3, 4]);
      dot(c, f.X(P.n), f.Y(B.each), 5, C.gold); dot(c, f.X(P.n), f.Y(B.someone), 5, C.cyan);
      const placed = [];
      label(c, t('ch5.cv.some'), f.X(20) - 4, some[some.length - 1][1] - 12, C.cyan, placed, f, 'right');
      label(c, t('ch5.cv.each'), f.X(20) - 4, each[each.length - 1][1] - 12, C.gold, placed, f, 'right');
      label(c, t('ch5.cv.dl'), f.X(5) + 10, f.Y(0.31) + 14, C.ink, placed, f);
    },
  });
  function update() {
    const P = st(), B = M.bystander(P);
    put('#c5No', t('u.n', { v: P.n })); put('#c5Ao', fmt(P.a, 2));
    put('#c5Nn', t('u.n', { v: P.n })); put('#c5Each', pct(B.each)); put('#c5Some', pct(B.someone)); put('#c5Fit', fmt(FIT.a, 2));
    let key = P.n === 1 ? 'one' : P.a === 1 ? 'flat' : P.a < 1 ? 'up' : 'down';
    putHTML('#c5Say', t('ch5.say.' + key, { a: fmt(P.a, 2), e: pct(B.each), s: pct(B.someone) }));
    sim.dirty = true;
  }
  onIn(['c5N', 'c5A'], update);
  langHooks.push(update); update();
}

/* ───────── ch6: pluralistic ignorance ───────── */
{
  const cv = $('#c6Cv');
  let mode = 'quiet';
  const st = () => ({ d: num('c6D'), mu: num('c6Mu'), b: Math.min(num('c6B'), num('c6D')), sigma: M.CH6.sigma });
  const run = P => M.settle(P, mode === 'poll' ? P.d : P.b);
  const sim = reg(cv, {
    draw() {
      const P = st(), R = run(P), { c, w, h } = fit(cv);
      // the room: 100 people
      const gridH = Math.min(h * 0.4, 150), cell = Math.min(gridH / 10, (w - 32) / 10), gx = (w - cell * 10) / 2;
      const nd = Math.round(P.d * 100), nv = Math.round(R.v * 100);
      for (let i = 0; i < 100; i++) {
        const x = gx + (i % 10) * cell + cell / 2, y = 8 + Math.floor(i / 10) * cell + cell / 2, r = cell * 0.34;
        c.beginPath(); c.arc(x, y, r, 0, 7);
        if (i < nv) { c.fillStyle = C.red; c.fill(); }
        else if (i < nd) { c.strokeStyle = C.red; c.lineWidth = 1.5; c.stroke(); }
        else { c.fillStyle = C.dimfill; c.fill(); }
      }
      // the cobweb: next visible dissent against visible dissent now
      const top = 8 + cell * 10 + 34;
      const f = frame(w, h, [top, 16, 40, 46], 0, 1, 0, 1);
      yTicks(c, f, pctTicks(0.25, 1)); xTicks(c, f, pctTicks(0.25, 1));
      axes(c, f, t('ch6.cv.x'), t('ch6.cv.y'));
      line(c, [[f.X(0), f.Y(0)], [f.X(1), f.Y(1)]], C.line, 1, [4, 4]);
      const curve = [];
      for (let i = 0; i <= 200; i++) { const v = i / 200; curve.push([f.X(v), f.Y(Math.min(P.d, P.b + (P.d - P.b) * M.Phi((v - P.mu) / P.sigma)))]); }
      line(c, curve, C.gold, 2.5);
      const pts = [];
      R.path.slice(0, 60).forEach((v, i) => { if (i === 0) pts.push([f.X(v), f.Y(0)]); else { pts.push([f.X(R.path[i - 1]), f.Y(v)]); pts.push([f.X(v), f.Y(v)]); } });
      line(c, pts, C.red, 1.5);
      dot(c, f.X(R.v), f.Y(R.v), 5, C.red);
    },
  });
  function update() {
    const P = st(), R = run(P), tip = M.tipping(P), high = R.v > P.d / 2;
    put('#c6Do', pct(P.d)); put('#c6Muo', pct(P.mu)); put('#c6Bo', pct(P.b));
    put('#c6Dd', pct(P.d)); put('#c6V', pct(R.v, R.v < 0.1 ? 1 : 0)); put('#c6Seen', pct(1 - R.v, R.v < 0.1 ? 1 : 0));
    put('#c6Tip', isFinite(tip) ? pct(tip) : t('ch6.tip.never'));
    const key = mode === 'poll' ? (high ? 'poll' : 'fail') : (high ? 'tipped' : 'quiet');
    putHTML('#c6Say', t('ch6.say.' + key, { d: pct(P.d), v: pct(R.v, R.v < 0.1 ? 1 : 0), s: pct(1 - R.v, R.v < 0.1 ? 1 : 0), b: pct(P.b) }));
    sim.dirty = true;
  }
  onIn(['c6D', 'c6Mu', 'c6B'], update);
  document.getElementById('c6Poll').addEventListener('click', () => { mode = 'poll'; update(); });
  document.getElementById('c6Quiet').addEventListener('click', () => { mode = 'quiet'; update(); });
  langHooks.push(update); update();
}

/* ───────── ch7: group polarisation ───────── */
{
  const cv = $('#c7Cv');
  let seed = 19;
  const st = () => ({ pro: num('c7Pro'), con: num('c7Con'), s: num('c7S'), g: num('c7G') });
  const sim = reg(cv, {
    draw() {
      const P = st(), R = M.polar(P), S = M.polarSample(P, seed), { c, w, h } = fit(cv);
      const lim = Math.max(4, P.pro, P.con);
      const f = frame(w, h, [20, 16, 40, 70], -lim, lim, 0, 1);
      const step = lim > 12 ? 5 : lim > 6 ? 2 : 1, ticks = [];
      for (let v = -Math.floor(lim / step) * step; v <= lim; v += step) ticks.push([v, String(v)]);
      xTicks(c, f, ticks);
      c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
      c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch7.cv.x'), f.R, f.B + 28);
      line(c, [[f.X(0), f.T], [f.X(0), f.B]], C.line, 1, [3, 4]);
      const yB = f.Y(0.72), yA = f.Y(0.28);
      c.fillStyle = C.gold; c.textAlign = 'right'; c.fillText(t('ch7.cv.before'), f.L - 6, yB);
      c.fillStyle = C.cyan; c.fillText(t('ch7.cv.after'), f.L - 6, yA);
      // members before: stack equal values
      const seen = {};
      S.members.forEach(v => { const j = seen[v] = (seen[v] || 0) + 1; dot(c, f.X(v), yB + (j - 1) * 10 - 10, 5, C.gold); });
      for (let j = 0; j < P.g; j++) dot(c, f.X(S.after) + (j - (P.g - 1) / 2) * 3, yA, 5, C.cyan);
      line(c, [[f.X(R.before), yB - 26], [f.X(R.before), yB + 26]], C.gold, 2, [5, 4]);
      line(c, [[f.X(R.after), yA - 26], [f.X(R.after), yA + 26]], C.cyan, 2, [5, 4]);
    },
  });
  function update() {
    const P = st(), R = M.polar(P);
    put('#c7Proo', String(P.pro)); put('#c7Cono', String(P.con)); put('#c7So', pct(P.s)); put('#c7Go', t('u.n', { v: P.g }));
    put('#c7Before', fmt(R.before, 1)); put('#c7After', fmt(R.after, 1)); put('#c7Factor', t('u.x', { v: fmt(R.factor, 1) })); put('#c7Known', pct(R.known));
    putHTML('#c7Say', t('ch7.say.' + (P.pro === P.con ? 'flat' : 'lean'), { b: fmt(R.before, 1), a: fmt(R.after, 1), x: t('u.x', { v: fmt(R.factor, 1) }) }));
    sim.dirty = true;
  }
  onIn(['c7Pro', 'c7Con', 'c7S', 'c7G'], update);
  document.getElementById('c7Run').addEventListener('click', () => { seed++; update(); });
  langHooks.push(update); update();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
