/* How animation works: i18n runtime, playback, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows arts/film/how-film-editing-works/app.js.
   Safety: nothing moves before a press, one lab plays at a time, small plain shapes move over a ground whose brightness never
   changes, no picture is ever blanked, and under reduced motion the same button steps by hand. tests/browser.cjs measures it. */
(() => {
'use strict';
const M = window.AnimModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dim: '#4a5470' };
const FONT = '12px -apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif';
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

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
const pct = x => t('u.pct', { v: fmt(x * 100) });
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
const io = new IntersectionObserver(es => es.forEach(e => { for (const s of sims) if (s.box === e.target) { s.vis = e.isIntersecting; s.dirty = true; if (!s.vis && s.player && s.player.playing) s.player.stop(); } }), { rootMargin: '60px' });
function reg(cv, o) { o.cv = cv; o.box = cv.closest('figure'); o.vis = false; o.dirty = true; sims.push(o); io.observe(o.box); return o; }
window.addEventListener('resize', () => sims.forEach(s => { s.dirty = true; }));
function loop() {
  for (const s of sims) if (s.vis && (s.dirty || (s.player && s.player.playing))) { s.dirty = false; s.draw(); }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
function group(ids, onChange) {
  let cur = null;
  const set = id => { cur = document.getElementById(id).dataset.v; ids.forEach(j => document.getElementById(j).setAttribute('aria-pressed', String(j === id))); };
  ids.forEach(id => { const b = document.getElementById(id); if (b.getAttribute('aria-pressed') === 'true') cur = b.dataset.v; b.addEventListener('click', () => { set(id); onChange(); }); });
  return () => cur;
}
// buttons that set sliders (data-v = "1,4,9"); a button stays lit only while the sliders hold its values
function presets(ids, sliders, onChange) {
  const vals = id => document.getElementById(id).dataset.v.split(',').map(Number);
  const mark = () => ids.forEach(id => document.getElementById(id).setAttribute('aria-pressed', String(vals(id).every((v, i) => Math.abs(v - num(sliders[i])) < 1e-9))));
  ids.forEach(id => document.getElementById(id).addEventListener('click', () => { vals(id).forEach((v, i) => { document.getElementById(sliders[i]).value = v; }); mark(); onChange(); }));
  onIn(sliders, () => { mark(); onChange(); }); mark();
}

/* drawing helpers */
function line(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
function dot(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function ring(c, x, y, r, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 1.5; c.setLineDash(dash || []); c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); c.setLineDash([]); }
function oval(c, x, y, rx, ry, color, fill) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); if (fill) { c.fillStyle = color; c.fill(); } else { c.strokeStyle = color; c.lineWidth = 1.5; c.stroke(); } }
function say(c, s, x, y, color, align) { c.font = FONT; c.fillStyle = color; c.textAlign = align || 'left'; c.fillText(s, x, y); }

/* ───────── playing: one clock per lab, only after a press; under reduced motion the same button steps by hand ───────── */
const players = [];
function player(id, o) {
  const b = document.getElementById(id);
  const p = {
    t: 0, playing: false, last: 0,
    label() { b.textContent = t(calm.matches ? 'pl.pic' : p.playing ? 'pl.stop' : 'pl.play'); b.setAttribute('aria-pressed', String(p.playing)); },
    start() { players.forEach(q => { if (q !== p) q.stop(); }); if (p.t >= o.dur() - 1e-6) p.t = 0; p.playing = true; p.last = performance.now(); p.label(); o.sim().dirty = true; },
    stop() { if (!p.playing) return; p.playing = false; p.label(); o.sim().dirty = true; },
    reset() { p.stop(); p.t = 0; o.sim().dirty = true; },
    tick() { if (!p.playing) return; const n = performance.now(); p.t += Math.min(0.1, (n - p.last) / 1000); p.last = n; if (p.t >= o.dur()) { if (o.loop && o.loop()) p.t %= o.dur(); else { p.t = o.dur(); p.stop(); } } }
  };
  // one press under reduced motion: `o.step()` seconds further, back to the start after the end
  b.addEventListener('click', () => { if (calm.matches) { const d = o.dur(); p.t = p.t >= d - 1e-6 ? 0 : Math.min(d, p.t + o.step()); o.sim().dirty = true; } else if (p.playing) p.stop(); else p.start(); });
  langHooks.push(p.label); players.push(p); return p;
}
calm.addEventListener('change', () => { players.forEach(p => { p.stop(); p.label(); }); });
document.addEventListener('visibilitychange', () => { if (document.hidden) players.forEach(p => p.stop()); });
// the picture that is showing at time s, at `rate` pictures a second; every picture is held until the next one
const held = (s, rate) => Math.floor(s * rate + 1e-6);

/* ───────── lab 1 (ch1): one circle, and how much of its speed each hit keeps ───────── */
{
  const cv = $('#l1Cv'), e = () => num('l1E'), W = M.DROP.win; let slow, pl;
  const k = () => Number(slow());
  const sim = reg(cv, {
    draw() {
      pl.tick(); const { c, w, h } = fit(cv), r = 13, lane = Math.max(34, w * 0.12), L = lane * 2 + 8, R = w - 14, T = 34, B = h - 36, top = e() > 1 ? M.DROP.top : 1.12, Y = m => B - r - (B - r * 2 - T) * m / top, X = s => L + (R - L) * s / W;
      const n = held(pl.t, M.FPS), s = Math.min(W, n / M.FPS / k()), y = M.height(s, e());
      line(c, [[8, B], [R, B]], C.mute, 1.5); line(c, [[L, Y(1)], [R, Y(1)]], C.line, 1, [4, 5]); say(c, t('ch1.cv.time'), R, B + 18, C.mute, 'right'); say(c, t('ch1.cv.h'), L, 16, C.mute);
      const pts = []; for (let i = 0; i <= 640; i++) pts.push([X(W * i / 640), Y(M.height(W * i / 640, e()))]); line(c, pts, C.dim, 1.5);
      for (let i = 0; i / 12 <= W; i++) dot(c, X(i / 12), Y(M.height(i / 12, e())), 2.5, C.cyan);
      dot(c, X(s), Y(y), 5, C.gold); dot(c, lane, Y(y), r, C.gold);
    },
    text() {
      const v = e(), n = M.hits(v); put('#l1Eo', pct(v)); put('#l1H1', t('u.cm', { v: fmt(M.peak(1, v) * 100) })); put('#l1H3', t('u.cm', { v: fmt(M.peak(3, v) * 100) })); put('#l1N', n == null ? t('ch1.never') : String(n)); put('#l1F', t('u.pics', { v: fmt(M.fallTime(1) * M.FPS * k(), 0) }));
      putHTML('#l1Say', t('ch1.say.' + M.bounceKind(v)));
    }
  });
  const go = () => { if (pl) pl.reset(); sim.text(); sim.dirty = true; };
  slow = group(['l1s1', 'l1s2'], go); presets(['l1ball', 'l1dead', 'l1up'], ['l1E'], go);
  pl = sim.player = player('l1Play', { dur: () => W * k(), sim: () => sim, step: () => 1 / 12 }); langHooks.push(() => sim.text());
}

/* ───────── lab 2 (ch3): five drawings of one fall ───────── */
{
  const cv = $('#l2Cv'), P = () => [0, num('l2P1'), num('l2P2'), num('l2P3'), M.FALL.blocks], N = M.FALL.steps; let rate, pl;
  const sim = reg(cv, {
    draw() {
      pl.tick(); const { c, w, h } = fit(cv), r = 9, T = 46, B = h - 30, Y = b => T + (B - r - T) * b / M.FALL.blocks, i = Math.min(N, held(pl.t, Number(rate()))), half = w / 2;
      for (let b = 0; b <= 16; b += 4) line(c, [[8, Y(b)], [w - 8, Y(b)]], C.grid, 1); line(c, [[8, B], [w - 8, B]], C.mute, 1.5);
      [[P(), C.gold, 'mine'], [[0, 1, 2, 3, 4].map(M.gravityAt), C.cyan, 'grav']].forEach(([p, col, key], q) => {
        const x0 = q * half + 18, dx = Math.min(46, (half - 62) / N), X = j => x0 + 30 + j * dx; say(c, t('ch3.cv.' + key), q * half + 9, 18, col);
        line(c, p.map((v, j) => [X(j), Y(v)]), C.dim, 1.5); p.forEach((v, j) => { ring(c, X(j), Y(v), r - 2, col, 1.5); say(c, String(j + 1), X(j), B + 15, C.mute, 'center'); });
        dot(c, x0, Y(p[i]), r, col);
      });
    },
    text() {
      const p = P(); [1, 2, 3].forEach(i => put(`#l2P${i}o`, fmt(p[i], 1))); const list = a => a.map(v => fmt(v, Number.isInteger(v) ? 0 : 1)).join(' · ');
      put('#l2S', list(M.steps(p))); put('#l2G', list(M.steps([0, 1, 2, 3, 4].map(M.gravityAt)))); put('#l2D', t('u.blocks', { v: fmt(M.farthest(p), 1) })); putHTML('#l2Say', t('ch3.say.' + M.spacingKind(p)));
    }
  });
  const go = () => { if (pl) pl.reset(); sim.text(); sim.dirty = true; };
  rate = group(['l2r12', 'l2r3'], go); presets(['l2even', 'l2grav', 'l2slow'], ['l2P1', 'l2P2', 'l2P3'], go);
  pl = sim.player = player('l2Play', { dur: () => (N + 1) / Number(rate()), sim: () => sim, step: () => 1 / Number(rate()) }); langHooks.push(() => sim.text());
}

/* ───────── lab 3 (ch4): squash and stretch ───────── */
{
  const cv = $('#l3Cv'), hf = () => num('l3H') / 100; let mode, pl;
  const sim = reg(cv, {
    draw() {
      pl.tick(); const { c, w, h } = fit(cv), m = mode(), R = Math.min(30, w * 0.085), cy = 32 + R * 1.5, H = hf(), S = M.stretchOf(H);
      [[w * 0.27, H, 'squash'], [w * 0.75, S, 'stretch']].forEach(([x, q, key]) => { say(c, t('ch4.cv.' + key), x, 14, C.mute, 'center'); oval(c, x, cy, R * M.width(q, m), R * q, C.gold, true); ring(c, x, cy, R, C.ink, 1.5, [4, 4]); });
      const top = cy + R * 1.5 + 26, B = h - 14, r = 15, rise = B - top - r * 2, X = s => w * (0.16 + 0.68 * s / M.HOP.dur), at = s => { const q = M.hop(s, H); return [X(s), B - r * q.hf - rise * q.y, r * M.width(q.hf, m), r * q.hf]; };
      line(c, [[8, B], [w - 8, B]], C.mute, 1.5); for (let i = 0; i / 12 <= M.HOP.dur; i++) { const [x, y, a, b] = at(i / 12); oval(c, x, y, a, b, C.dim); }
      { const [x, y, a, b] = at(Math.min(M.HOP.dur, held(pl.t, M.FPS) / M.FPS)); oval(c, x, y, a, b, C.gold, true); }
    },
    text() { const h = hf(), m = mode(); put('#l3Ho', pct(h)); put('#l3W', pct(M.width(h, m))); put('#l3A', pct(M.area(h, m))); put('#l3V', pct(M.volume(h, m))); putHTML('#l3Say', t('ch4.say.' + (h === 1 ? 'round' : m), { a: fmt(M.area(h, m) * 100), v: fmt(M.volume(h, m) * 100) })); }
  });
  const go = () => { sim.text(); sim.dirty = true; };
  mode = group(['l3flat', 'l3solid', 'l3none'], go); onIn(['l3H'], go);
  pl = sim.player = player('l3Play', { dur: () => M.HOP.dur, sim: () => sim, step: () => 1 / 12 }); langHooks.push(() => sim.text());
}

/* ───────── lab 4 (ch6): a tail whose pieces are each a little late ───────── */
{
  const cv = $('#l4Cv'), k = () => num('l4K'); let mode, pl; const stop = () => mode() === 'stop', win = () => stop() ? M.TAIL.winStop : M.TAIL.winGo;
  const sim = reg(cv, {
    draw() {
      pl.tick(); const { c, w, h } = fit(cv), n = M.TAIL.n, ch = 104, top = h - ch, cy = 22 + (top - 22) / 2, len = Math.min((w - 70) / (n + 1), (top - 30) / 2 / ((n + 1) * Math.sin(M.TAIL.amp * Math.PI / 180))), f = Math.min(win(), held(pl.t, M.FPS));
      let x = (w - len * (n + 1)) / 2, y = cy; const x0 = x, pts = [[x, y]];
      for (let j = 0; j <= n; j++) { const a = M.pieceAngle(f, j, k(), stop()) * Math.PI / 180; x += len * Math.cos(a); y -= len * Math.sin(a); pts.push([x, y]); }
      c.lineCap = 'round'; for (let j = 0; j <= n; j++) line(c, [pts[j], pts[j + 1]], j ? (j === n ? C.cyan : C.dim) : C.gold, 11 - j * 1.4); c.lineCap = 'butt'; pts.slice(1, -1).forEach(p => dot(c, p[0], p[1], 2.5, C.ink)); dot(c, x0, cy, 8, C.gold);
      const L = 14, R = w - 14, my = top + 46, X = q => L + (R - L) * q / win(), Y = a => my - 28 * a / M.TAIL.amp, curve = j => { const o = []; for (let q = 0; q <= win(); q += 0.5) o.push([X(q), Y(M.pieceAngle(q, j, k(), stop()))]); return o; };
      line(c, [[L, my], [R, my]], C.line, 1); line(c, curve(0), C.gold, 2); if (k()) line(c, curve(n), C.cyan, 2); line(c, [[X(f), my - 32], [X(f), my + 32]], C.ink, 1.5);
      say(c, t('ch6.cv.root'), L, top + 5, C.gold); say(c, t('ch6.cv.tip'), R, top + 5, C.cyan, 'right'); say(c, t('ch6.cv.time'), R, h - 12, C.mute, 'right');
    },
    text() { const d = M.lag(k()); put('#l4Ko', t('u.pics', { v: k() })); put('#l4L', t('u.pics', { v: d })); put('#l4S', t('u.s', { v: fmt(d / M.FPS, 2) })); put('#l4P', pct(d / M.TAIL.period)); putHTML('#l4Say', t('ch6.say.' + (k() === 0 ? 'stiff' : stop() ? 'stop' : k() < 3 ? 'soft' : k() < 4 ? 'whip' : 'half'), { d })); }
  });
  const go = () => { if (pl) pl.t = Math.min(pl.t, win() / M.FPS); sim.text(); sim.dirty = true; };
  mode = group(['l4go', 'l4stop'], () => { pl.reset(); go(); }); onIn(['l4K'], go);
  pl = sim.player = player('l4Play', { dur: () => win() / M.FPS, loop: () => !stop(), sim: () => sim, step: () => 4 / 24 }); langHooks.push(() => sim.text());
}

/* ───────── lab 5 (ch7): what goes between two key drawings ───────── */
{
  const cv = $('#l5Cv'), n = () => num('l5N'), a = () => num('l5A'), b = () => num('l5B'), RATE = 12; let pl;
  const sim = reg(cv, {
    draw() {
      pl.tick(); const { c, w, h } = fit(cv), p = M.between(n(), a(), b()), X = v => w * (0.5 + 0.62 * (v - 0.5)), y = 52, i = Math.min(n() + 1, held(pl.t, RATE)), r = 11;
      say(c, t('ch7.cv.a'), X(0), 16, C.mute, 'center'); say(c, t('ch7.cv.b'), X(1), 16, C.mute, 'center'); line(c, [[8, y + r + 4], [w - 8, y + r + 4]], C.line, 1.5);
      p.forEach((v, j) => ring(c, X(v), y, r, j && j <= n() ? C.dim : C.ink, 1.5)); dot(c, X(p[i]), y, r, C.gold);
      const ty = 98; line(c, [[X(0), ty], [X(1), ty]], C.mute, 1.5); p.forEach((v, j) => { const key = !j || j === n() + 1; line(c, [[X(v), ty - (key ? 11 : 7)], [X(v), ty + (key ? 11 : 7)]], key ? C.ink : C.cyan, 2); });
      const T = 134, B = h - 26, Y = u => T + (B - T) * u, pts = []; for (let q = 0; q <= 120; q++) pts.push([X(M.ease(q / 120, a(), b())), Y(q / 120)]);
      line(c, [[X(0), T], [X(0), B]], C.line, 1, [4, 5]); line(c, [[X(1), T], [X(1), B]], C.line, 1, [4, 5]); line(c, pts, C.dim, 2); p.forEach((v, j) => dot(c, X(v), Y(j / (n() + 1)), j === i ? 6 : 4, j === i ? C.gold : C.cyan));
      say(c, t('ch7.cv.time'), 10, h - 11, C.mute);
    },
    text() {
      const p = M.between(n(), a(), b()), s = M.steps(p), R = M.range(a(), b()); put('#l5No', String(n())); put('#l5Ao', t('u.x', { v: fmt(a(), 1) })); put('#l5Bo', t('u.x', { v: fmt(b(), 1) }));
      put('#l5F', pct(s[0])); put('#l5L', pct(s[s.length - 1])); put('#l5O', R.lo < -0.002 || R.hi > 1.002 ? pct(Math.max(-R.lo, R.hi - 1)) : t('ch7.no')); putHTML('#l5Say', t('ch7.say.' + M.easeKind(a(), b())) + (n() < 2 ? ' ' + t('ch7.say.few') : ''));
    }
  });
  const go = () => { if (pl) pl.reset(); sim.text(); sim.dirty = true; };
  presets(['l5even', 'l5soft', 'l5over', 'l5under'], ['l5A', 'l5B'], go); onIn(['l5N'], go);
  pl = sim.player = player('l5Play', { dur: () => (n() + 2) / RATE, sim: () => sim, step: () => 1 / RATE }); langHooks.push(() => sim.text());
}

/* ───────── lab 6 (ch8): how many drawings (nothing moves) ───────── */
{
  const cv = $('#l6Cv'), min = () => num('l6M'), each = () => num('l6E'); let hold;
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), k = Number(hold()), L = 12, W = w - 24, s = W / 24; say(c, t('ch8.cv.sec'), L, 16, C.mute);
      for (let i = 0; i < 24; i += k) { c.fillStyle = (i / k) % 2 ? C.dim : C.gold; c.fillRect(L + i * s, 32, s * k - 2, 30); }
      const max = M.drawings(min(), 1); [1, 2, 3].forEach((q, i) => { const y = 92 + i * ((h - 100) / 3), n = M.drawings(min(), q), on = q === k; say(c, t('ch8.ctl.h' + q), L, y, on ? C.ink : C.mute); say(c, fmt(n), w - L, y, on ? C.gold : C.mute, 'right'); c.fillStyle = on ? C.gold : C.dim; c.fillRect(L, y + 12, W * n / max, 14); });
    },
    text() {
      const k = Number(hold()), n = M.drawings(min(), k), y = M.personYears(n, each()); put('#l6Mo', t('u.min', { v: min() })); put('#l6Eo', t('u.min', { v: each() })); put('#l6P', fmt(M.pictures(min()))); put('#l6D', fmt(n)); put('#l6Y', y < 0.95 ? t('ch8.months', { v: fmt(y * 12, 1) }) : t('ch8.years', { v: fmt(y, 1) })); putHTML('#l6Say', t('ch8.say.h' + k));
    }
  });
  const go = () => { sim.text(); sim.dirty = true; };
  hold = group(['l6h1', 'l6h2', 'l6h3'], go); onIn(['l6M', 'l6E'], go); langHooks.push(() => sim.text());
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
