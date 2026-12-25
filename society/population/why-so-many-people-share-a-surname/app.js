/* Why so many people share a surname: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.SurnameModels;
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
  for (const s of sims) { if (s.vis && s.step) s.step(now); if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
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
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 28); }
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
}

function grid(c, f, xs, ys, xf, yf) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yf(y), f.L - 8, yy); }
  for (const x of xs) { const xx = f.X(x); c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke(); c.textAlign = 'center'; c.fillText(xf(x), xx, f.B + 14); }
}
function curve(c, f, pts, col, w, dash) {
  c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T + 1); c.clip();
  c.strokeStyle = col; c.lineWidth = w; if (dash) c.setLineDash(dash);
  c.beginPath(); pts.forEach((p, i) => { const x = f.X(p[0]), y = f.Y(p[1]); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); c.restore();
}
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };

const label = (c, s, x, y, col, al) => { c.fillStyle = col; c.textAlign = al || 'left'; c.fillText(s, x, y); };

const go2 = (S, sync) => () => { sync(); S.dirty = true; };
const seg = (c, a, b, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.setLineDash([]); };

const pct = v => u('pct', M.pc(v)), int = v => fmt(v, 0);
const HUES = [C.gold, C.cyan, C.violet, C.green, C.red], tint = i => { const h = HUES[i % 5], k = [1, 0.62, 0.8, 0.45][Math.floor(i / 5) % 4]; const n = parseInt(h.slice(1), 16), b = 20; return `rgb(${[n >> 16, (n >> 8) & 255, n & 255].map(x => Math.round(x * k + b * (1 - k))).join()})`; };
const square = (c, x, y, col) => { c.fillStyle = col; c.fillRect(x, y - 5, 10, 10); };
/* legend that wraps inside the canvas */
function legend(c, w, y, items) { let x = 12; for (const [col, s] of items) { const mw = c.measureText(s).width; if (x > 12 && x + 16 + mw > w - 6) { x = 12; y += 20; } square(c, x, y, col); label(c, s, x + 16, y, C.mute); x += mw + 34; } return y; }

/* ───────── ch1: rank and share ───────── */
(() => {
  const cv = $('#c1Cv'), pct = v => u('pct', v > 0.995 && v < 1 ? M.fmt(Math.floor(v * 1000) / 10, 1) : M.pc(v)), P = () => ({ i: num('c1K'), p: num('c1P') });
  function sync() {
    const { i, p } = P(), a = M.cover('us', i), b = M.cover('tw', i), na = M.need('us', p), nb = M.need('tw', p);
    put('#c1Ko', int(M.RANKS[i])); put('#c1Po', u('pct', p)); put('#c1A', pct(b)); put('#c1B', pct(a)); put('#c1C', int(nb)); put('#c1D', int(na));
    putHTML('#c1Say', t('ch1.say.' + (i === 0 ? 'one' : 'top'), { k: int(M.RANKS[i]), a: pct(b), b: pct(a) }) + ' ' + t('ch1.say.need', { p: u('pct', p), a: int(nb), b: int(na) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), { i, p } = P(), y = legend(c, w, 14, [[C.cyan, t('ch1.cv.tw')], [C.gold, t('ch1.cv.us')]]), f = frame(w, h, [y + 44, 18, 44, 46], 0, 3, 0, 1);
      grid(c, f, [0, 1, 2, 3], [0, 0.25, 0.5, 0.75, 1], e => int(10 ** e), q => fmt(q * 100, 0) + '%'); axes(c, f, t('ch1.cv.x'), t('ch1.cv.y'));
      seg(c, [f.L, f.Y(p / 100)], [f.R, f.Y(p / 100)], C.mute, 1, [4, 5]); const x = f.X(Math.log10(M.RANKS[i])); seg(c, [x, f.T], [x, f.B], C.mute, 1, [4, 5]);
      for (const [k, col] of [['tw', C.cyan], ['us', C.gold]]) { curve(c, f, M.RANKS.map((r, j) => [Math.log10(r), M.cover(k, j)]), col, 3); dot(c, x, f.Y(M.cover(k, i)), 6, col); }
    }
  });
  onIn(['c1K', 'c1P'], go2(S, sync)); langHooks.push(sync); sync();
})();

/* ───────── ch3: a village where names compete ───────── */
(() => {
  const cv = $('#c3Cv'), G = 200, SIZE = [200, 500, 1000, 2000]; let seed = 1, V = null, key = '';
  const read = () => ({ n: SIZE[num('c3N')], g: num('c3G') });
  function sync() {
    const { n, g } = read(), k = n + '/' + seed; if (k !== key) { key = k; V = M.village(n, M.equalStart(n, 100), G, seed); }
    const m = V[g], b = M.biggest(m); let same = 0; for (const v of m.values()) same += (v / n) ** 2;
    put('#c3No', int(n)); put('#c3Go', int(g)); put('#c3L', int(m.size) + ' / 100'); put('#c3B', g ? pct(b.c / n) : pct(0.01)); put('#c3I', g ? t('ch3.id', { v: b.id + 1 }) : t('ch3.tie')); put('#c3S', pct(same)); put('#c3A', pct(M.sameName(0.01, n, g)));
    putHTML('#c3Say', t('ch3.say.' + (g === 0 ? 'start' : m.size === 1 ? 'last' : m.size === 100 ? 'all' : 'some'), { l: int(100 - m.size), k: int(m.size), b: b.id + 1, s: pct(b.c / n), g: int(g) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), { n, g } = read(), f = frame(w, h, [30, 14, 40, 14], 0, G, 0, 1), step = w < 500 ? 4 : 2, base = {};
      for (let q = 0; q <= G; q += step) { let s = 0; base[q] = []; for (let i = 0; i < 100; i++) { const v = (V[q].get(i) || 0) / n; base[q].push([s, s + v]); s += v; } }
      for (let i = 0; i < 100; i++) { let last = 0; for (let q = 0; q <= G; q += step) if (base[q][i][1] > base[q][i][0]) last = q; const end = Math.min(G, last + step);
        c.fillStyle = tint(i); c.beginPath(); for (let q = 0; q <= end; q += step) c.lineTo(f.X(q), f.Y(base[q][i][1])); for (let q = end; q >= 0; q -= step) c.lineTo(f.X(q), f.Y(base[q][i][0])); c.closePath(); c.fill(); }
      label(c, t('ch3.cv.top'), f.L, 14, C.mute); for (const q of [0, 50, 100, 150, 200]) label(c, String(q), f.X(q), f.B + 14, C.mute, q === 0 ? 'left' : q === G ? 'right' : 'center'); label(c, t('ch3.cv.x'), f.R, f.B + 31, C.mute, 'right');
      seg(c, [f.X(g), f.T], [f.X(g), f.B], C.bg, 5); seg(c, [f.X(g), f.T], [f.X(g), f.B], C.ink, 2);
    }
  });
  const go = go2(S, sync); onIn(['c3N', 'c3G'], go); $('#c3New').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch5: new names arrive ───────── */
(() => {
  const cv = $('#c5Cv'), G = 400, N = 1000, U = [0, 0.5, 1, 2, 5, 10, 20]; let seed = 1, key = '', A, B;
  function sync() {
    const i = num('c5U'), rate = U[i] / 1000, k = i + '/' + seed; if (k !== key) { key = k; A = M.village(N, M.equalStart(N, 100), G, seed, rate); B = M.village(N, [N], G, seed + 500, rate); }
    const b = M.biggest(A[G]); put('#c5Uo', u('per1000', fmt(U[i], U[i] % 1 ? 1 : 0))); put('#c5A', int(A[G].size)); put('#c5B', int(B[G].size)); put('#c5C', i ? '≈ ' + int(M.settled(N, rate)) : '1'); put('#c5D', pct(b.c / N));
    putHTML('#c5Say', t('ch5.say.' + (i ? 'on' : 'off'), { a: int(A[G].size), b: int(B[G].size), c: int(M.settled(N, rate)), s: pct(b.c / N) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), i = num('c5U'), eq = M.settled(N, U[i] / 1000), top = [100, 200, 400].find(x => x >= Math.max(...A.map(m => m.size), ...B.map(m => m.size)) * 1.04) || 400;
      const y = legend(c, w, 14, [[C.gold, t('ch5.cv.a')], [C.cyan, t('ch5.cv.b')]]), f = frame(w, h, [y + 44, 16, 44, 44], 0, G, 0, top);
      grid(c, f, [0, 100, 200, 300, 400], [0, top / 4, top / 2, top * 3 / 4, top], q => String(q), q => int(q)); axes(c, f, t('ch5.cv.x'), t('ch5.cv.y'));
      if (i) seg(c, [f.L, f.Y(eq)], [f.R, f.Y(eq)], C.ink, 1.5, [6, 5]); curve(c, f, A.map((m, q) => [q, m.size]), C.gold, 2.5); curve(c, f, B.map((m, q) => [q, m.size]), C.cyan, 2.5);
    }
  });
  const go = go2(S, sync); onIn(['c5U'], go); $('#c5New').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch7: two strangers, one name ───────── */
(() => {
  const cv = $('#c7Cv'); let seed = 1; const read = () => ({ k: radio('c7w'), s: num('c7S') });
  function sync() {
    const { k, s } = read(), all = M.meet(k), rest = M.meet(k, s), out = M.introduce(k, s, seed), hit = out.filter(x => x).length, oth = out.filter(x => x === 1).length;
    put('#c7So', s ? t('ch7.topn', { v: s }) : t('ch7.none')); put('#c7A', pct(all)); put('#c7B', t('ch7.onein', { v: int(1 / all) })); put('#c7C', int(hit)); put('#c7D', pct(1 - rest / all));
    putHTML('#c7Say', t('ch7.say.' + (hit ? 'hit' : 'zero'), { n: int(hit), e: fmt(all * 1000, all < 0.01 ? 1 : 0) }) + ' ' + t('ch7.say.' + (s ? 'top' : 'pick'), { s, p: pct(1 - rest / all), o: int(oth) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), { k, s } = read(), out = M.introduce(k, s, seed), cols = w < 500 ? 32 : 50, rows = Math.ceil(1000 / cols), y0 = legend(c, w, 14, [[C.gold, t('ch7.cv.top')], [C.cyan, t('ch7.cv.other')], [C.dimfill, t('ch7.cv.no')]]) + 20, d = Math.min((w - 24) / cols, (h - y0 - 8) / rows), ox = (w - d * cols) / 2;
      out.forEach((x, i) => dot(c, ox + (i % cols + 0.5) * d, y0 + (Math.floor(i / cols) + 0.5) * d, x ? d * 0.46 : d * 0.24, x === 2 ? C.gold : x === 1 ? C.cyan : C.dimfill));
    }
  });
  const go = go2(S, sync); onIn(['c7S'], go); onRadio('c7w', go); $('#c7New').addEventListener('click', () => { seed++; go(); }); langHooks.push(sync); sync();
})();

/* ───────── ch8: whose name does the child get? ───────── */
(() => {
  const cv = $('#c8Cv'), G = 200, RUNS = 30, RULES = ['father', 'coin', 'both', 'early'], COL = { father: C.gold, coin: C.cyan, both: C.violet, early: C.red }; let L = null;
  const lines = () => L || (L = Object.fromEntries(RULES.map(r => [r, M.familyLines(r, G, RUNS)])));
  function sync() {
    const r = radio('c8r'), g = num('c8G'), o = lines()[r][g], f = lines().father[g];
    put('#c8Go', int(g)); put('#c8L', fmt(o.left, 1)); put('#c8S', fmt(o.seen, 1)); put('#c8T', pct(o.top)); put('#c8M', fmt(500 / 100, 0));
    putHTML('#c8Say', g ? t('ch8.say.' + r, { l: fmt(o.left, 1), f: fmt(f.left, 1), s: fmt(o.seen, 1), e: pct(o.first), g: int(g) }) : t('ch8.say.start'));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), r = radio('c8r'), g = num('c8G'), y = legend(c, w, 14, RULES.map(k => [COL[k], t('ch8.rule.' + k)])), f = frame(w, h, [y + 44, 16, 44, 44], 0, G, 0, 100);
      grid(c, f, [0, 50, 100, 150, 200], [0, 25, 50, 75, 100], q => String(q), q => String(q)); axes(c, f, t('ch8.cv.x'), t('ch8.cv.y'));
      for (const k of RULES.filter(k => k !== r).concat(r)) curve(c, f, lines()[k].map((o, q) => [q, o.left]), COL[k], k === r ? 4 : 1.5, k === 'both' ? [7, 6] : null);
      dot(c, f.X(g), f.Y(lines()[r][g].left), 6, C.ink);
    }
  });
  const go = go2(S, sync); onIn(['c8G'], go); onRadio('c8r', go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
