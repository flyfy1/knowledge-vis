/* How vinyl records work: i18n runtime, sound, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows arts/music/how-instruments-make-sound/app.js. */
(() => {
'use strict';
const M = window.VinylModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254' };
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
const hz = x => t('u.hz', { v: fmt(x, x < 1000 ? 1 : 0) }), ms = x => t('u.ms', { v: fmt(x) }), cts = (x, d) => t('u.cents', { v: fmt(x, d || 0) });
const pct = x => t('u.pct', { v: x > 0 && x < 0.001 ? '< 0.1' : fmt(100 * x, x < 0.0995 ? 1 : 0) });
const langHooks = [], sims = [];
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
  return { c, w: r.width, h: r.height, d };
}
const io = new IntersectionObserver(es => es.forEach(e => { for (const s of sims) if (s.box === e.target) { s.vis = e.isIntersecting; s.dirty = true; if (!s.vis) { if (s.player && s.player.playing) s.player.stop(); if (s.leave) s.leave(); } } }), { rootMargin: '60px' });
// the whole figure is watched, so a lab goes quiet only when all of it has left the screen
function reg(cv, o) { o.cv = cv; o.box = cv.closest('figure'); o.vis = false; o.dirty = true; sims.push(o); io.observe(o.box); return o; }
window.addEventListener('resize', () => sims.forEach(s => { s.dirty = true; }));
function frameLoop() {
  for (const s of sims) if (s.vis && (s.dirty || (s.player && s.player.playing) || s.running)) { s.dirty = false; if (s.tick) s.tick(); s.draw(); }
  requestAnimationFrame(frameLoop);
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
function toggle(id, onChange) { const b = document.getElementById(id); let on = b.getAttribute('aria-pressed') === 'true'; b.addEventListener('click', () => { on = !on; b.setAttribute('aria-pressed', String(on)); onChange(); }); return () => on; }

/* chart helpers */
function line(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
function dot(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function say(c, s, x, y, color, align) { c.font = FONT; c.fillStyle = color; c.textAlign = align || 'left'; c.fillText(s, x, y); }
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
// frequency axis, equal steps per octave
const logX = (L, R, f0, f1) => f => L + (R - L) * Math.log(f / f0) / Math.log(f1 / f0);
function freqAxis(c, X, L, R, y, ticks, label) { line(c, [[L, y], [R, y]], C.line, 1); for (const v of ticks) { line(c, [[X(v), y], [X(v), y + 4]], C.line, 1); say(c, fmt(v), X(v), y + 13, C.mute, 'center'); } say(c, label, R, y + 31, C.mute, 'right'); }

/* ───────── sound ─────────
   A lab renders one short sound (an array at 44,100 samples a second from models.js, never above M.PEAK) and plays it once.
   No audio context exists until a reader presses play. The largest gain is GMAX, so the output never passes M.PEAK * GMAX = 0.75. */
const AU = (() => {
  const GMAX = 2.5;
  let ctx = null, master = null, vol = 0.5;
  const players = [], log = [];
  const level = () => vol * vol * GMAX;
  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
      try { ctx = new AC({ latencyHint: 'interactive' }); } catch (e) { return null; }
      master = ctx.createGain(); master.gain.value = level(); master.connect(ctx.destination);
      ctx.onstatechange = () => { if (ctx.state !== 'running') players.forEach(p => { if (p.playing && p.src) p.stop(); }); };
    }
    return ctx;
  }
  function player(id, render) {
    const btn = document.getElementById(id), p = { id, playing: false, src: null, tok: 0, t0: 0, len: 1 };
    p.start = () => {
      players.forEach(q => { if (q !== p && q.playing) q.stop(); });
      if (p.playing) p.stop();
      const tok = ++p.tok; p.playing = true; p.ui();
      const go = () => {
        if (!p.playing || p.tok !== tok || p.src || ctx.state !== 'running') return;
        const y = render(), b = ctx.createBuffer(1, y.length, M.SR); b.copyToChannel(y instanceof Float32Array ? y : Float32Array.from(y), 0);
        p.bus = ctx.createGain(); p.bus.connect(master); p.src = ctx.createBufferSource(); p.src.buffer = b; p.src.connect(p.bus);
        p.len = y.length / M.SR; p.t0 = ctx.currentTime + 0.05; p.src.onended = () => { if (p.tok === tok) p.stop(); }; p.src.start(p.t0);
        log.push({ id, peak: M.peak(y), len: p.len }); if (log.length > 64) log.shift();
      };
      if (!ensure()) { p.stop(); return; }
      if (ctx.state === 'running') go(); else { ctx.resume().then(go, () => p.stop()); setTimeout(() => { if (p.playing && p.tok === tok && !p.src) p.stop(); }, 1500); }
    };
    p.stop = () => {
      if (p.src) { const b = p.bus, s = p.src, n = ctx.currentTime; s.onended = null; b.gain.setValueAtTime(1, n); b.gain.linearRampToValueAtTime(0, n + 0.015); try { s.stop(n + 0.03); } catch (e) { /* already over */ } setTimeout(() => b.disconnect(), 80); p.src = p.bus = null; }
      p.tok++; p.playing = false; p.ui(); if (p.sim) p.sim.dirty = true;
    };
    // a choice changed while playing: start again with the new sound, once the control has rested for a moment
    p.refresh = () => { if (!p.playing) return; clearTimeout(p.wait); p.wait = setTimeout(() => { if (p.playing) p.start(); }, 140); };
    // where the ear is now, 0 to 1, or null
    p.where = () => { if (!p.src) return null; const x = (ctx.currentTime - (ctx.outputLatency || ctx.baseLatency || 0) - p.t0) / p.len; return x < 0 || x > 1 ? null : x; };
    p.ui = () => { btn.setAttribute('aria-pressed', String(p.playing)); btn.textContent = t(p.playing ? 'au.stop' : 'au.play'); };
    btn.addEventListener('click', () => (p.playing ? p.stop() : p.start()));
    players.push(p); langHooks.push(p.ui);
    return p;
  }
  $$('.volr').forEach(e => e.addEventListener('input', () => { vol = Number(e.value) / 100; if (ctx) { master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(level(), ctx.currentTime, 0.015); } $$('.volr').forEach(v => { v.value = Math.round(vol * 100); }); }));
  document.addEventListener('visibilitychange', () => { if (document.hidden) players.forEach(p => { if (p.playing) p.stop(); }); });
  // read-only view for the tests
  window.__vinylAudio = () => ({ ctx: !!ctx, state: ctx ? ctx.state : null, target: level(), max: GMAX, gain: master ? master.gain.value : null, playing: players.filter(p => p.playing).map(p => p.id), sounding: players.filter(p => p.src).map(p => p.id), log: log.slice() });
  return { player };
})();
const tie = (sim, p) => { sim.player = p; p.sim = sim; return p; };

/* a slow run: moves a slider from where it is to its end. Reduced motion: one still picture at a time, a step every 0.9 s. */
function runner(sim, btnId, sliderId, rate, step, text) {
  const btn = document.getElementById(btnId), sl = document.getElementById(sliderId), max = Number(sl.max); let last = 0;
  sim.at = Number(sl.value);
  const show = () => { const v = String(Math.round(sim.at)); if (sl.value !== v) sl.value = v; text(); };
  const ui = () => { btn.setAttribute('aria-pressed', String(!!sim.running)); btn.textContent = t(sim.running ? 'ch2.ctl.halt' : 'ch2.ctl.run'); };
  const halt = () => { if (sim.running) { sim.running = false; sim.dirty = true; ui(); } };
  sim.tick = () => {
    if (!sim.running) return; const n = performance.now();
    if (calm.matches) { if (n - last < 900) return; last = n; sim.at = Math.min(max, sim.at + step); }
    else { sim.at = Math.min(max, sim.at + rate * Math.min(0.1, (n - last) / 1000)); last = n; }
    show(); if (sim.at >= max) halt();
  };
  sim.leave = halt;
  btn.addEventListener('click', () => { if (sim.running) { halt(); return; } if (sim.at >= max) { sim.at = 0; show(); } last = performance.now(); sim.running = true; ui(); });
  sl.addEventListener('input', () => { halt(); sim.at = Number(sl.value); text(); sim.dirty = true; });
  langHooks.push(ui);
}
const nice = f => { const p = Math.pow(10, Math.floor(Math.log10(f)) - 1); return Math.round(f / p) * p; };
const um = x => t('u.um', { v: M.sig(x) }), dbs = x => (x > 0.05 ? '+' : '') + t('u.db', { v: fmt(x, 1) }), db0 = x => t('u.db', { v: fmt(x, 1) });
const hz0 = x => t('u.hz', { v: fmt(x) }), dbi = x => (x > 0 ? '+' : '') + t('u.db', { v: fmt(x) });
const WALL = '#141a26';

/* ───────── lab 1 (ch2): the groove under the needle, 1 mm of it ───────── */
{
  let T, pl; const f0 = () => nice(50 * Math.pow(200, num('l1F') / 100)), ts = () => M.tones(f0(), num('l1V'), T()), v0 = M.speed(M.R1) * 1e6; // µm a second
  const WIN = 1000; // µm shown
  const zoom = (y, px, room) => { let k = 1; for (const q of [2, 5, 10, 20, 50, 100, 200]) if (y * px * q <= room) k = q; return k; };
  const sim = reg($('#l1Cv'), {
    draw() {
      const { c, w, h } = fit(this.cv), q = ts(), f = f0(), top = 26, H = h * 0.52, cy = top + H / 2, px = w / WIN, gw = M.GROOVE * px, y = M.reach(q).y, k = zoom(y, px, H / 2 - gw / 2 - 4), t0 = this.at / 100 / f, tm = x => t0 + (x - w / 2) / px / v0;
      c.save(); c.beginPath(); c.rect(0, top, w, H); c.clip(); c.fillStyle = WALL; c.fillRect(0, top, w, H);
      const pts = []; for (let x = -2; x <= w + 2; x += w > 500 ? 1 : 0.5) pts.push([x, cy - M.needle(q, tm(x)).y * px * k]);
      line(c, pts.map(([x, z]) => [x, z - gw / 2]), C.mute, 1.2); line(c, pts.map(([x, z]) => [x, z + gw / 2]), C.mute, 1.2); line(c, pts, C.cyan, 2);
      c.restore();
      say(c, t('ch2.cv.top'), 10, 13, C.cyan); if (k > 1) say(c, t('ch2.cv.k', { k }), w - 10, 13, C.mute, 'right');
      const b0 = top + H + 28, B = h - 22, bm = (b0 + B) / 2, s = (B - b0) / 2 / 15.2;
      line(c, [[0, bm], [w, bm]], C.line, 1); const vs = []; for (let x = 0; x <= w; x += w > 500 ? 1 : 0.5) vs.push([x, bm - M.needle(q, tm(x)).u * s]); line(c, vs, C.gold, 1.8);
      say(c, t('ch2.cv.bot'), 10, top + H + 14, C.gold);
      const n = M.needle(q, t0); line(c, [[w / 2, top], [w / 2, B]], C.line, 1, [3, 4]); dot(c, w / 2, cy - n.y * px * k, 7, '#0c0e13'); dot(c, w / 2, cy - n.y * px * k, 5, C.red); dot(c, w / 2, bm - n.u * s, 4, C.red);
      const bar = 200 * px; line(c, [[w - 10 - bar, h - 8], [w - 10, h - 8]], C.mute, 2); say(c, t('u.mm', { v: '0.2' }), w - 18 - bar, h - 8, C.mute, 'right');
    },
    text() {
      const q = ts(), f = f0(), r = M.reach(q), lam = M.wave(M.R1, f), L = lam >= 1000 ? t('u.mm', { v: M.sig(lam / 1000) }) : um(lam);
      put('#l1Fo', hz0(f)); put('#l1Vo', t('u.cms', { v: fmt(num('l1V'), 1) })); put('#l1Po', t('u.waves', { v: fmt(this.at / 100, 2) }));
      put('#l1W', L); put('#l1Y', um(r.y)); put('#l1A', t('u.g', { v: M.sig(r.a) }));
      putHTML('#l1Say', (T() ? t('ch2.say.two') + ' ' : '') + t('ch2.say.' + (r.y > M.GROOVE ? 'big' : r.y < 5 ? 'tiny' : 'mid'), { y: um(r.y), w: L, f: fmt(f), a: M.sig(r.a) }));
    }
  });
  const go = () => { sim.text(); sim.dirty = true; pl.refresh(); };
  T = toggle('l1T', go); pl = tie(sim, AU.player('l1Play', () => M.soundGroove(f0(), T())));
  runner(sim, 'l1Run', 'l1P', 40, 25, () => put('#l1Po', t('u.waves', { v: fmt(sim.at / 100, 2) })));
  onIn(['l1F'], go); onIn(['l1V'], () => { sim.text(); sim.dirty = true; }); // the speed is not heard, so it does not restart the sound
  langHooks.push(() => sim.text());
}

/* ───────── lab 2 (ch3): two walls ───────── */
{
  const st = () => M.stereo(num('l2L') / 100, num('l2R') / 100, num('l2D'));
  const sim = reg($('#l2Cv'), {
    draw() {
      const { c, w, h } = fit(this.cv), q = st(), wide = w > 560, S = wide ? Math.min(w * 0.44, h - 20) : Math.min(w - 40, h * 0.56), cx = wide ? w * 0.25 : w / 2, G = S * 0.36, bot = wide ? h / 2 + G * 0.62 : 26 + G * 1.62, A = G * 0.36, i = this.at, a = i * Math.PI / 180, p = num('l2D') * Math.PI / 180, l = num('l2L') / 100, r = num('l2R') / 100, L = l * Math.sin(a), R = r * Math.sin(a - p), e = M.walls(L, R), ox = e.x * A, oy = -e.y * A;
      // silent groove, then the groove at this moment
      line(c, [[cx - G, bot - G], [cx, bot], [cx + G, bot - G]], C.dimfill, 1.4, [4, 4]);
      line(c, [[cx - G + ox, bot - G + oy], [cx + ox, bot + oy]], C.cyan, 4); line(c, [[cx + ox, bot + oy], [cx + G + ox, bot - G + oy]], C.gold, 4);
      const rb = G * 0.3, ny = bot - rb * Math.SQRT2; line(c, q.pts.map(z => [cx + z.x * A, ny - z.y * A]), C.ink, 2);
      c.strokeStyle = C.mute; c.lineWidth = 1.4; c.beginPath(); c.arc(cx + ox, ny + oy, rb, 0, 7); c.stroke(); dot(c, cx + ox, ny + oy, 4.5, C.red);
      say(c, t('ch3.cv.in'), Math.max(6, cx - S / 2 - 8), wide ? 14 : 13, C.cyan); say(c, t('ch3.cv.out'), Math.min(w - 6, cx + S / 2 + 8), wide ? 14 : 13, C.gold, 'right'); say(c, t('ch3.cv.c'), Math.max(6, cx - S / 2 - 8), bot + (wide ? 26 : 12), C.mute);
      const x0 = wide ? w * 0.54 : 12, x1 = w - 12, y0 = wide ? 26 : bot + 34, y1 = h - 14, hh = (y1 - y0) / 2, X = d => x0 + (x1 - x0) * d / 360;
      [[C.cyan, l, 0], [C.gold, r, p]].forEach(([col, amp, ph], j) => { const m = y0 + hh * (j + 0.5), Ah = hh * 0.4; line(c, [[x0, m], [x1, m]], C.line, 1); line(c, [...Array(121)].map((_, k) => [X(k * 3), m - Ah * amp * Math.sin(k * 3 * Math.PI / 180 - ph)]), col, 2.2); dot(c, X(i), m - Ah * amp * Math.sin(a - ph), 4.5, C.red); });
      line(c, [[X(i), y0], [X(i), y1]], C.line, 1, [3, 4]);
    },
    text() {
      const l = num('l2L'), r = num('l2R'), d = num('l2D'), q = st(), pc = x => t('u.pct', { v: fmt(100 * x) }), one = l === r;
      put('#l2Lo', t('u.pct', { v: l })); put('#l2Ro', t('u.pct', { v: r })); put('#l2Do', t('u.deg', { v: d })); put('#l2Po', t('u.deg', { v: fmt(this.at) }));
      put('#l2X', pc(q.x)); put('#l2Y', pc(q.y));
      const back = q.pts.map(z => M.unwall(z.x, z.y)), pk = k => Math.max(...back.map(z => Math.abs(z[k])));
      put('#l2Rl', pc(pk('l'))); put('#l2Rr', pc(pk('r')));
      putHTML('#l2Say', t('ch3.say.' + (!l && !r ? 'none' : !r ? 'left' : !l ? 'right' : one && d === 0 ? 'same' : one && d === 180 ? 'opp' : 'mix'), { l: pc(l / 100), r: pc(r / 100) }));
    }
  });
  runner(sim, 'l2Run', 'l2P', 72, 45, () => put('#l2Po', t('u.deg', { v: fmt(sim.at) })));
  onIn(['l2L', 'l2R', 'l2D'], () => { sim.text(); sim.dirty = true; }); langHooks.push(() => sim.text());
}

/* ───────── lab 3 (ch5): a ball in the bends ───────── */
{
  let B, S = null, key = ''; const st = () => { const k = [num('l3R'), num('l3F'), num('l3D'), B()].join(); if (k !== key) { key = k; S = M.inner(num('l3R'), num('l3F'), num('l3D'), M.TIPS[B()]); S.rho = M.TIPS[B()]; } return S; };
  const sim = reg($('#l3Cv'), {
    draw() {
      const { c, w, h } = fit(this.cv), q = st(), px = w / 100, top = 26, H = h * 0.36, sur = top + H * 0.72, k = M.TAU / q.lam, X = u => w / 2 + u * px;
      c.save(); c.beginPath(); c.rect(0, top, w, H); c.clip(); c.fillStyle = '#0c0e13'; c.fillRect(0, top, w, H);
      // light crests, dark troughs; the edge itself is to scale in height too
      for (let x = 0; x < w; x += 1) { const s = Math.cos(k * (x - w / 2) / px), y = sur - q.a * px * s, v = 0.5 + 0.5 * s; c.fillStyle = `rgb(${Math.round(26 + 62 * v)},${Math.round(36 + 118 * v)},${Math.round(54 + 142 * v)})`; c.fillRect(x, y, 1.2, top + H - y); }
      const cy = sur - (q.a + q.rho) * px; c.fillStyle = 'rgba(233,185,73,.18)'; c.strokeStyle = C.gold; c.lineWidth = 2; c.beginPath(); c.arc(w / 2, cy, q.rho * px, 0, 7); c.fill(); c.stroke();
      c.restore();
      say(c, t('ch5.cv.top'), 10, 13, C.cyan);
      const b0 = top + H + 34, b1 = h - 10, bm = (b0 + b1) / 2, A = (b1 - b0) / 2 / 1.75, N = q.Y.length, D = 8, g = i => { const j = ((i % N) + N) % N; return q.Y[j]; }, amp = q.a * k;
      line(c, [[0, bm], [w, bm]], C.line, 1); const want = [], got = [];
      for (let i = 0; i <= 480; i++) { const u = i / 480 * 2, x = 10 + (w - 20) * i / 480, n = Math.round(u * N); want.push([x, bm + A * Math.sin(M.TAU * u)]); got.push([x, bm - A * M.clamp((g(n + D) - g(n - D)) / (2 * D * q.lam / N) / amp, -1.7, 1.7)]); }
      line(c, want, C.mute, 2, [5, 4]); line(c, got, C.gold, 2.4);
      const y = top + H + 18; say(c, t('ch5.cv.bot'), 10, y, C.ink); say(c, t('ch5.cv.got'), w - 10, y, C.gold, 'right'); const m = c.measureText(t('ch5.cv.got')).width; say(c, t('ch5.cv.want'), w - 24 - m, y, C.mute, 'right');
    },
    text() {
      const q = st(), d = pct(q.dist), v = { d, b: um(q.bend), t: um(q.rho) };
      put('#l3Ro', t('u.mm', { v: fmt(num('l3R'), num('l3R') % 1 ? 1 : 0) })); put('#l3Fo', hz(num('l3F'))); put('#l3Do', dbi(num('l3D')));
      put('#l3V', t('u.cms', { v: fmt(100 * M.speed(num('l3R')), 0) })); put('#l3W', um(q.lam)); put('#l3B', um(q.bend)); put('#l3E', d);
      putHTML('#l3Say', t('ch5.say.' + (!q.fits ? 'no' : q.dist < 0.03 ? 'ok' : q.dist < 0.1 ? 'mid' : 'bad'), v));
    }
  });
  const go = () => { sim.text(); sim.dirty = true; };
  B = group(['l3a', 'l3b'], go); onIn(['l3R', 'l3F', 'l3D'], go); langHooks.push(() => sim.text());
}

/* ───────── lab 4 (ch6): cutting and playback curves ───────── */
{
  let W, pl; const f0 = () => nice(20 * Math.pow(1000, num('l4F') / 100));
  const sim = reg($('#l4Cv'), {
    draw() {
      const { c, w, h } = fit(this.cv), L = 34, R = w - 12, top = 34, base = h - 44, X = logX(L, R, 20, 20000), Y = d => (top + base) / 2 - d / 22 * (base - top) / 2, f = f0(), fs = [...Array(121)].map((_, i) => 20 * Math.pow(1000, i / 120));
      say(c, t('ch6.cv.db'), 6, 13, C.mute); let x = R; for (const [k, col] of [['play', C.gold], ['sum', C.mute], ['cut', C.cyan]]) { say(c, t('ch6.cv.' + k), x, 13, col, 'right'); x -= c.measureText(t('ch6.cv.' + k)).width + 16; }
      for (const d of [-20, -10, 0, 10, 20]) { line(c, [[L, Y(d)], [R, Y(d)]], C.grid, 1); say(c, fmt(d), L - 5, Y(d), C.mute, 'right'); }
      line(c, [[L, Y(0)], [R, Y(0)]], C.mute, 2, [6, 4]); line(c, fs.map(v => [X(v), Y(M.cutDb(v))]), C.cyan, 2.4); line(c, fs.map(v => [X(v), Y(M.playDb(v))]), C.gold, 2.4);
      line(c, [[X(f), top], [X(f), base]], C.line, 1.4); dot(c, X(f), Y(M.cutDb(f)), 5, C.cyan); dot(c, X(f), Y(M.playDb(f)), 5, C.gold);
      freqAxis(c, X, L, R, base, w < 420 ? [20, 100, 1000, 10000] : [20, 50, 100, 500, 1000, 2000, 5000, 10000], t('ch6.cv.x'));
    },
    text() {
      const f = f0(), g = M.cutDb(f), a = um(M.swingFlat(f)), b = um(M.swingCut(f));
      put('#l4Fo', hz0(f)); put('#l4C', dbs(g)); put('#l4P', dbs(-g)); put('#l4Y', a); put('#l4Z', b);
      putHTML('#l4Say', t('ch6.say.' + (Math.abs(g) < 1 ? 'ref' : g < 0 ? 'low' : 'high'), { c: db0(Math.abs(g)), a, b }));
    }
  });
  W = group(['l4a', 'l4b'], () => { sim.dirty = true; pl.refresh(); }); pl = tie(sim, AU.player('l4Play', () => M.soundCurve(W() === 'done')));
  onIn(['l4F'], () => { sim.text(); sim.dirty = true; }); langHooks.push(() => sim.text());
}

/* ───────── lab 5 (ch7): minutes and loudness ───────── */
{
  let F; const st = f => M.side(num('l5M'), num('l5D'), num('l5S') / 100, f);
  const sim = reg($('#l5Cv'), {
    draw() {
      const { c, w, h } = fit(this.cv), q = st(F()), top = 28, H = h - 116, px = H / 700, half = (w - 30) / 2;
      [[10, q.a, M.un(num('l5D')), 'loud', C.gold], [20 + half, F() ? q.b : q.a, M.un(num('l5D') + M.QUIET), 'quiet', C.cyan]].forEach(([x0, per, g, k, col]) => {
        say(c, t('ch7.cv.' + k), x0, 14, col); c.save(); c.beginPath(); c.rect(x0, top, half, H); c.clip(); c.fillStyle = WALL; c.fillRect(x0, top, half, H);
        const A = M.swingCut(M.FB) * g * px, gw = M.GROOVE * px;
        for (let i = 0; i * per * px < H + 60; i++) { const y = top + per * px * (i + 0.5), s = i % 2 ? -1 : 1; line(c, [...Array(61)].map((_, j) => [x0 + half * j / 60, y + s * A * Math.sin(j / 60 * 4 * Math.PI)]), col, Math.max(1.5, gw - 1.5)); }
        c.restore();
      });
      const x0 = 10, full = (w - 20) * 0.68, y = h - 46, u = q.used / M.BAND, top2 = (w - 20) / full;
      say(c, t('ch7.cv.bar'), x0, y - 16, C.mute); c.fillStyle = C.grid; c.fillRect(x0, y, full, 20); c.fillStyle = q.fits ? C.green : C.gold; c.fillRect(x0, y, full * Math.min(1, u), 20);
      if (!q.fits) { c.fillStyle = C.red; c.fillRect(x0 + full, y, full * (Math.min(top2, u) - 1), 20); }
      line(c, [[x0 + full, y - 5], [x0 + full, y + 26]], C.ink, 2); say(c, t('ch7.cv.end'), x0 + full, y + 36, C.ink, 'center'); say(c, pct(u), x0 + 6, y + 10.5, u > 0.12 ? '#0c0e13' : C.ink);
    },
    text() {
      const q = st(F()), z = st(false), mn = x => t('u.min', { v: fmt(x) });
      put('#l5Mo', mn(num('l5M'))); put('#l5Do', dbi(num('l5D'))); put('#l5So', t('u.pct', { v: num('l5S') }));
      put('#l5N', t('u.turns', { v: fmt(q.turns) })); put('#l5P', um(q.per)); put('#l5X', mn(Math.floor(q.max))); put('#l5E', q.fits ? t('u.mm', { v: fmt(q.end, 1) }) : t('ch7.val.no'));
      putHTML('#l5Say', t('ch7.say.' + (!q.fits ? 'over' : F() ? 'follow' : 'fit'), { t: t('u.turns', { v: fmt(q.turns) }), e: t('u.mm', { v: fmt(q.end, 1) }), p: um(q.per), m: mn(Math.floor(q.max)), n: mn(Math.floor(z.max)) }));
    }
  });
  const go = () => { sim.text(); sim.dirty = true; };
  F = toggle('l5T', go); onIn(['l5M', 'l5D', 'l5S'], go); langHooks.push(() => sim.text());
}

/* ───────── lab 6 (ch8): a hole off centre ───────── */
{
  let pl; const e = () => num('l6E'), r = () => num('l6R'), SPAN = 32;
  const sim = reg($('#l6Cv'), {
    draw() {
      const { c, w, h } = fit(this.cv), at = calm.matches ? null : pl.where(), th = at == null ? 0 : at * 2 * M.TAU, D = Math.min(w * 0.36, h - 30) / 2, cx = 12 + D, cy = h / 2, s = (D - 8) / 151, off = e() * 13; // the offset is drawn 13 px a mm
      // the disc turns about the hole, which stays put
      const mx = cx + off * Math.cos(th), my = cy + off * Math.sin(th);
      c.fillStyle = C.grid; c.strokeStyle = C.mute; c.lineWidth = 1.5; c.beginPath(); c.arc(mx, my, 151 * s, 0, 7); c.fill(); c.stroke(); c.strokeStyle = C.gold; c.lineWidth = 2.4; c.beginPath(); c.arc(mx, my, r() * s, 0, 7); c.stroke();
      line(c, [[mx - 5, my], [mx + 5, my]], C.gold, 1.4); line(c, [[mx, my - 5], [mx, my + 5]], C.gold, 1.4); dot(c, cx, cy, 3.6, C.red);
      const L = 12 + 2 * D + 44, R = w - 12, top = 32, base = h - 34, Y = v => (top + base) / 2 - v / SPAN * (base - top) / 2, X = u => L + (R - L) * u / 2;
      say(c, t('ch8.cv.pitch'), R, 13, C.gold, 'right'); for (const v of [-30, -20, -10, 0, 10, 20, 30]) { line(c, [[L, Y(v)], [R, Y(v)]], v ? C.grid : C.line, 1); if (v % 20 === 0) say(c, fmt(v), L - 5, Y(v), C.mute, 'right'); }
      line(c, [...Array(161)].map((_, i) => [X(i / 80), Y(M.cents(M.wobble(r(), e(), M.TAU * i / 80)))]), C.gold, 2.4);
      for (const v of [0, 1, 2]) say(c, String(v), X(v), base + 12, C.mute, v === 2 ? 'right' : 'center'); say(c, t('ch8.cv.turn'), R, base + 26, C.mute, 'right');
      if (at != null) dot(c, X(2 * at), Y(M.cents(M.wobble(r(), e(), th))), 5, C.red);
    },
    text() {
      const a = M.wobbleTop(r(), e()), b = M.wobbleLow(r(), e()), E = t('u.mm', { v: fmt(e(), 2) });
      put('#l6Eo', E); put('#l6Ro', t('u.mm', { v: fmt(r(), r() % 1 ? 1 : 0) })); put('#l6T', (a > 0 ? '+' : '') + cts(a, 1)); put('#l6L', cts(b, 1)); put('#l6H', `${fmt(440 * (r() - e()) / r(), 1)}–${hz(440 * (r() + e()) / r())}`); put('#l6P', t('u.s', { v: fmt(M.TURN, 1) }));
      putHTML('#l6Say', t('ch8.say.' + (!e() ? 'zero' : e() <= M.RUNOUT / 2 ? 'in' : 'out'), { e: E, c: cts(a, a < 10 ? 1 : 0) }));
    }
  });
  const go = () => { sim.text(); sim.dirty = true; pl.refresh(); };
  pl = tie(sim, AU.player('l6Play', () => M.soundWobble(r(), e()))); onIn(['l6E', 'l6R'], go); langHooks.push(() => sim.text());
}

applyLang();
requestAnimationFrame(frameLoop);
window.__essayReady = true;
})();
