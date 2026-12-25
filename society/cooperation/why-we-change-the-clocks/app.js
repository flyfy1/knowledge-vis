/* Why do we change the clocks: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.ClockModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254', night: '#1d2636' };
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
function loop() { for (const s of sims) if (s.vis && s.dirty) { s.dirty = false; s.draw(); } requestAnimationFrame(loop); }
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));

/* chart helpers */
function frame(w, h, m, x0, x1, y0, y1) {
  const f = { L: m[3], R: w - m[1], T: m[0], B: h - m[2] };
  f.X = x => f.L + (f.R - f.L) * (x - x0) / (x1 - x0); f.Y = y => f.B - (f.B - f.T) * (y - y0) / (y1 - y0);
  return f;
}
function grid(c, f, xs, ys, xf, yf) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yf(y), f.L - 8, yy); }
  for (const x of xs) { const xx = f.X(x); c.beginPath(); c.moveTo(xx, f.T); c.lineTo(xx, f.B); c.stroke(); c.textAlign = 'center'; c.fillText(xf(x), xx, f.B + 14); }
}
function curve(c, f, pts, col, w, dash) {
  c.save(); c.beginPath(); c.rect(f.L, f.T - 2, f.R - f.L, f.B - f.T + 4); c.clip();
  c.strokeStyle = col; c.lineWidth = w; if (dash) c.setLineDash(dash);
  c.beginPath(); pts.forEach((p, i) => { const x = f.X(p[0]), y = f.Y(p[1]); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); c.restore();
}
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const label = (c, s, x, y, col, al) => { c.fillStyle = col; c.textAlign = al || 'left'; c.fillText(s, x, y); };
const go2 = (S, sync) => () => { sync(); S.dirty = true; };
const seg = (c, a, b, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.setLineDash([]); };
const square = (c, x, y, col) => { c.fillStyle = col; c.fillRect(x, y - 5, 10, 10); };
/* legend that wraps inside the canvas */
function legend(c, w, y, items) { let x = 12; for (const [col, s] of items) { const mw = c.measureText(s).width; if (x > 12 && x + 16 + mw > w - 6) { x = 12; y += 20; } square(c, x, y, col); label(c, s, x + 16, y, C.mute); x += mw + 34; } return y; }

const hm = M.hm, sp = () => (effLang() === 'en' ? ' ' : '');
const date = n => { const d = M.ymd(n); return t('u.date', { d: d.d, m: t('mon.' + d.m) }); };
/* minutes as "3 h 20 min" */
const dur = m => { const v = Math.round(m); return v % 60 === 0 ? u('h', v / 60) : v < 60 ? u('min', v) : t('u.hmin', { h: Math.floor(v / 60), m: v % 60 }); };
const signed = (x, d) => { const r = Number(x.toFixed(d)); return (r > 0 ? '+' : '') + fmt(r, d); };
const J1 = M.day0(M.Y, 1, 1), MID = [1, 4, 7, 10].map(m => M.day0(M.Y, m, 1) - J1), monthOf = i => { const m = M.ymd(J1 + i).m; return t('mon.s' + m); };

/* ───────── ch1: one day, two clocks ───────── */
(() => {
  const cv = $('#c1Cv'), read = () => ({ lat: num('c1L'), n: J1 + num('c1D'), up: num('c1U') * 30, k: Number(radio('c1k')) });
  function sync() {
    const { lat, n, up, k } = read(), a = M.oneDay(lat, n, up, 0), b = M.oneDay(lat, n, up, k);
    put('#c1Lo', u('deg', lat)); put('#c1Do', date(n)); put('#c1Uo', hm(up));
    put('#c1A', dur(b.len)); put('#c1B', dur(b.asleep)); put('#c1C', dur(b.after)); put('#c1E', hm(b.rise) + ' – ' + hm(b.set));
    const g = Math.round(b.after) - Math.round(a.after), z = b.before >= 1 && k > 0;
    putHTML('#c1Say', k === 0 ? t('ch1.say.zero', { v: dur(a.asleep) }) : t('ch1.say.' + (g > 0 ? 'moved' : 'none'), { v: dur(g) }) + (z ? ' ' + t('ch1.say.dark', { v: dur(b.before) }) : ''));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), { lat, n, up, k } = read(), y = legend(c, w, 14, [[C.gold, t('ch1.cv.sun')], [C.cyan, t('ch1.cv.awake')], [C.violet, t('ch1.cv.work')]]) + 26, f = frame(w, h, [0, 14, 26, 14], 0, 1440, 0, 1), rows = [0, k], gap = (f.B - y) / 2;
      const bar = (a, b, yy, hh, col) => { for (const s of [0, -1440]) { const p = Math.max(0, a + s), q = Math.min(1440, b + s); if (q > p) { c.fillStyle = col; c.fillRect(f.X(p), yy, f.X(q) - f.X(p), hh); } } };
      rows.forEach((s, i) => { const d = M.oneDay(lat, n, up, s), yy = y + i * gap; label(c, i ? t('ch1.cv.new') : t('ch1.cv.old'), f.L, yy, C.ink); bar(0, 1440, yy + 12, 28, C.night); bar(d.rise, d.set, yy + 12, 28, C.gold); bar(up, up + 960, yy + 44, 7, C.cyan); bar(up + 90, up + 600, yy + 55, 7, C.violet); });
      for (let x = 0; x <= 24; x += 6) { rows.forEach((s, i) => seg(c, [f.X(x * 60), y + i * gap + 12], [f.X(x * 60), y + i * gap + 64], C.dimfill, 1)); label(c, x + ':00', f.X(x * 60), f.B + 14, C.mute, x === 0 ? 'left' : x === 24 ? 'right' : 'center'); }
    }
  });
  const go = go2(S, sync); onIn(['c1L', 'c1D', 'c1U'], go); onRadio('c1k', go); langHooks.push(sync); sync();
})();

/* ───────── ch4: lamps and cooling in one home ───────── */
(() => {
  const cv = $('#c4Cv'), read = () => [radio('c4s'), num('c4L'), num('c4C'), num('c4T')], e = v => t('u.kwh', { v: signed(v, 2) });
  function sync() {
    const p = read(), r = M.saving(...p), z = Number(r.sum.toFixed(2));
    put('#c4Lo', u('w', p[1])); put('#c4Co', t('u.wc', { v: p[2] })); put('#c4To', u('c', p[3])); put('#c4A', e(r.lamp)); put('#c4B', e(r.cool)); put('#c4D', e(r.sum));
    putHTML('#c4Say', t('ch4.say.' + (z < 0 ? 'save' : z > 0 ? 'cost' : 'even'), { v: fmt(Math.abs(z), 2) }) + (Number(r.lamp.toFixed(2)) > 0 ? ' ' + t('ch4.say.morn') : ''));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), p = read(), sum = k => M.hourly(...p, k).map((x, i) => [i / 60, x.lamp + x.cool]), a = sum(0), b = sum(60), hi = Math.max(100, ...a.map(q => q[1]), ...b.map(q => q[1])), top = [100, 200, 400, 600, 800, 1000, 1500, 2000, 3000].find(x => x >= hi * 1.04) || 4000;
      const y = legend(c, w, 14, [[C.mute, t('ch4.cv.old')], [C.gold, t('ch4.cv.new')]]), f = frame(w, h, [y + 40, 24, 44, 48], 0, 24, 0, top);
      grid(c, f, [0, 6, 12, 18, 24], [0, top / 2, top], q => q + ':00', q => fmt(q, 0)); label(c, t('ch4.cv.y'), 12, y + 22, C.mute); label(c, t('ch4.cv.x'), f.R, f.B + 32, C.mute, 'right');
      curve(c, f, b, C.gold, 3); curve(c, f, a, C.mute, 2, [6, 4]);
    }
  });
  const go = go2(S, sync); onIn(['c4L', 'c4C', 'c4T'], go); onRadio('c4s', go); langHooks.push(sync); sync();
})();

/* ───────── ch4: 162 published estimates ───────── */
(() => {
  const cv = $('#e4Cv'), COL = [C.cyan, C.violet, C.green], read = () => ({ m: radio('e4m'), p: radio('e4p'), by: radio('e4b') }), pc = v => u('pct', signed(v, 2));
  function sync() {
    const { m, p, by } = read(), a = M.average(M.pick(m, p), by), z = Number(a.mean.toFixed(2));
    put('#e4A', pc(a.mean)); put('#e4B', t('ch4.e.n', { n: a.n, k: a.studies })); put('#e4C', [a.less, a.zero, a.more].join(' / ')); put('#e4D', pc(M.BEST.mean));
    putHTML('#e4Say', t('ch4.e.say.' + (z < 0 ? 'less' : 'more'), { v: fmt(Math.abs(z), 2) }));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), { m, p, by } = read(), on = new Set(M.pick(m, p)), a = M.average([...on], by), y = legend(c, w, 14, [[C.cyan, t('ch4.e.m0')], [C.violet, t('ch4.e.m1')], [C.green, t('ch4.e.m2')], [C.gold, t('ch4.e.cv.mean')]]), f = frame(w, h, [y + 40, 16, 44, 48], 15, 65, -2.6, 1.6);
      grid(c, f, [20, 30, 40, 50, 60], [-2, -1, 0, 1], q => q + '°', q => signed(q, 0) + '%'); label(c, t('ch4.e.cv.y'), 12, y + 22, C.mute); label(c, t('ch4.e.cv.x'), f.R, f.B + 32, C.mute, 'right'); seg(c, [f.L, f.Y(0)], [f.R, f.Y(0)], C.mute, 1.5);
      for (const e of M.EST) if (!on.has(e)) dot(c, f.X(e[1]), f.Y(e[0]), 2.5, C.dimfill);
      c.globalAlpha = 0.55; for (const e of on) dot(c, f.X(e[1]), f.Y(e[0]), 4.5, COL[e[2]]); c.globalAlpha = 1; seg(c, [f.L, f.Y(a.mean)], [f.R, f.Y(a.mean)], C.gold, 2.5, [8, 5]);
    }
  });
  const go = go2(S, sync); ['e4m', 'e4p', 'e4b'].forEach(k => onRadio(k, go)); langHooks.push(sync); sync();
})();

/* ───────── ch6: early and late risers ───────── */
(() => {
  const cv = $('#c6Cv'), cache = {}, read = () => ({ lat: num('c6L'), up: num('c6U') * 30, by: radio('c6b') === 'clock' });
  const get = (lat, up, by) => cache[[lat, up, by]] || (cache[[lat, up, by]] = { s: M.season(lat, up, by), y: M.year(lat, up, by) });
  function sync() {
    const { lat, up, by } = read(), { s } = get(lat, up, by), arrow = a => dur(a[0]) + ' → ' + dur(a[1]), gain = Math.round((s.awake[1] - s.awake[0]) * s.days / 60);
    put('#c6Lo', u('deg', lat)); put('#c6Uo', hm(up)); put('#c6A', arrow(s.after)); put('#c6B', arrow(s.before)); put('#c6C', u('h', signed(gain, 0))); put('#c6D', t('ch6.days', { a: s.dark[0], b: s.dark[1] }));
    putHTML('#c6Say', !by ? t('ch6.say.sun') : gain < 1 ? t('ch6.say.swap') : t('ch6.say.gain', { v: gain }) + (s.dark[1] > s.dark[0] ? ' ' + t('ch6.say.dark', { v: s.dark[1] - s.dark[0] }) : ''));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), { lat, up, by } = read(), { y: d } = get(lat, up, by), y = legend(c, w, 14, [[C.gold, t('ch6.cv.after')], [C.cyan, t('ch6.cv.before')]]), f = frame(w, h, [y + 40, 16, 30, 40], 0, 364, 0, 6);
      grid(c, f, MID, [0, 2, 4, 6], monthOf, q => String(q)); label(c, t('ch6.cv.y'), 12, y + 22, C.mute);
      for (const [k, col] of [['after', C.gold], ['before', C.cyan]]) { curve(c, f, d.map((x, i) => [i, x.no[k] / 60]), col, 1.5, [5, 4]); curve(c, f, d.map((x, i) => [i, x.yes[k] / 60]), col, 3); }
    }
  });
  const go = go2(S, sync); onIn(['c6L', 'c6U'], go); onRadio('c6b', go); langHooks.push(sync); sync();
})();

/* ───────── ch8: three rules over a year ───────── */
(() => {
  const cv = $('#c8Cv'), HOW = ['chg', 'std', 'sum'], read = () => ({ city: radio('c8c'), how: radio('c8h'), T: num('c8T') * 15, U: num('c8U') * 15 });
  function sync() {
    const { city, how, T, U } = read(), q = M.counts(city, how, T, U), o = HOW.filter(x => x !== how).map(x => M.counts(city, x, T, U));
    put('#c8To', hm(T)); put('#c8Uo', hm(U)); put('#c8At', t('ch8.read.c', { v: hm(T) })); put('#c8Bt', t('ch8.read.d', { v: hm(U) }));
    put('#c8A', hm(q.rise.rise) + ' (' + date(q.rise.n) + ')'); put('#c8B', hm(q.set.set) + ' (' + date(q.set.n) + ')'); put('#c8C', u('day', q.late)); put('#c8D', u('day', q.early));
    const nm = HOW.filter(x => x !== how); putHTML('#c8Say', t('ch8.say', { h: t('ch8.h.' + how), t: hm(T), u: hm(U), a: q.late, b: q.early }) + sp() + nm.map((x, i) => t('ch8.other', { h: t('ch8.h.' + x), a: o[i].late, b: o[i].early })).join(t('ch8.sep') + sp()) + t('ch8.end'));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), { city, how, T, U } = read(), d = M.regime(city, how), y = legend(c, w, 14, [[C.gold, t('ch8.cv.sun')], [C.red, t('ch8.cv.late')], [C.cyan, t('ch8.cv.early')]]), f = frame(w, h, [y + 20, 16, 30, 48], 0, 365, 1440, 0);
      c.fillStyle = C.night; c.fillRect(f.L, f.T, f.R - f.L, f.B - f.T);
      d.forEach((x, i) => { const X = f.X(i), W = f.X(i + 1) - X + 0.6, r = (a, b, col) => { if (b > a) { c.fillStyle = col; c.fillRect(X, f.Y(a), W, f.Y(b) - f.Y(a)); } }; r(x.rise, Math.min(1440, x.set), '#b8923c'); r(T, x.rise, C.red); r(x.set, U, C.cyan); });
      grid(c, f, MID, [0, 360, 720, 1080, 1440], monthOf, q => q / 60 + ':00'); seg(c, [f.L, f.Y(T)], [f.R, f.Y(T)], C.ink, 1.5, [5, 4]); seg(c, [f.L, f.Y(U)], [f.R, f.Y(U)], C.ink, 1.5, [5, 4]);
    }
  });
  const go = go2(S, sync); onIn(['c8T', 'c8U'], go); onRadio('c8c', go); onRadio('c8h', go); langHooks.push(sync); sync();
})();

/* ───────── ch11: a weekly meeting ───────── */
(() => {
  const cv = $('#c11Cv'), read = () => ({ p: radio('c11p'), h: num('c11H') }), clock = m => hm(m) + (m >= 1440 ? sp() + t('ch11.next') : m < 0 ? sp() + t('ch11.prev') : '');
  const town = k => t('ch11.town.' + k);
  function sync() {
    const { p, h } = read(), g = M.gaps(p), [a, b] = M.PAIRS[p], mv = M.moves(p), kinds = [...new Set(g)].sort((x, y) => x - y), few = Math.min(...kinds.map(k => g.filter(x => x === k).length));
    put('#c11Ho', hm(h * 60)); put('#c11At', t('ch11.read.a', { v: town(a) })); put('#c11Bt', t('ch11.read.b', { v: town(b) })); put('#c11A', hm(h * 60)); put('#c11B', kinds.map(k => clock((h + k) * 60)).join(' / ')); put('#c11C', String(mv.length)); put('#c11D', u('week', few));
    putHTML('#c11Say', t('ch11.say', { b: town(b), t: clock((h + g[0]) * 60) }) + mv.map(n => t('ch11.part', { d: date(n), t: clock((h + g[M.TUES.indexOf(n)]) * 60) })).join('') + t('ch11.end'));
  }
  const S = reg(cv, {
    draw() {
      const { c, w, h: H } = fit(cv), { p, h } = read(), g = M.gaps(p), lo = Math.min(...g) - 1, hi = Math.max(...g) + 1, f = frame(w, H, [40, 16, 30, 52], 0, 364, lo, hi), at = i => M.TUES[i] - M.day0(2027, 1, 1), ys = []; for (let k = lo; k <= hi; k++) ys.push(k);
      grid(c, f, MID, ys, monthOf, k => hm((h + k) * 60)); label(c, t('ch11.cv.y', { v: town(M.PAIRS[p][1]) }), 12, 16, C.mute);
      const base = g[0]; g.forEach((k, i) => { if (i && g[i - 1] !== k) seg(c, [f.X(at(i)) - 3, f.Y(g[i - 1])], [f.X(at(i)) - 3, f.Y(k)], C.dimfill, 2); }); g.forEach((k, i) => dot(c, f.X(at(i)), f.Y(k), 3.6, k === base ? C.gold : C.cyan));
    }
  });
  const go = go2(S, sync); onIn(['c11H'], go); onRadio('c11p', go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
