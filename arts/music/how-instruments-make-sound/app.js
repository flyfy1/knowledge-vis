/* How instruments make sound: i18n runtime, sound, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows arts/music/why-rhythm-moves-us/app.js. */
(() => {
'use strict';
const M = window.InstrumentModels;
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
  window.__instrumentAudio = () => ({ ctx: !!ctx, state: ctx ? ctx.state : null, target: level(), max: GMAX, gain: master ? master.gain.value : null, playing: players.filter(p => p.playing).map(p => p.id), sounding: players.filter(p => p.src).map(p => p.id), log: log.slice() });
  return { player };
})();
const tie = (sim, p) => { sim.player = p; p.sim = sim; return p; };

/* ───────── lab 1 (ch2): one string, four bodies ───────── */
{
  let B, pl; const f1 = () => M.midiHz(num('l1N'));
  const sim = reg($('#l1Cv'), {
    draw() {
      const { c, w, h } = fit(this.cv), L = 12, R = w - 12, base = h - 44, top = 40, X = logX(L, R, 70, 6000), q = M.stringOnBody(f1(), B()), mS = q.topS.s, bw = Math.max(3, Math.min(9, w / 90));
      say(c, t('ch2.cv.s'), L, 14, C.mute); const a = c.measureText(t('ch2.cv.s')).width; say(c, t('ch2.cv.b'), L + a + 22, 14, C.cyan); const b = c.measureText(t('ch2.cv.b')).width; say(c, t('ch2.cv.o'), L + a + b + 44, 14, C.gold);
      const H = base - top;
      for (const p of q.p) { const x = X(p.f), hs = H * Math.sqrt(p.s / mS), ho = H * Math.sqrt(p.o / mS); c.fillStyle = C.dimfill; c.fillRect(x - bw / 2, base - hs, bw, hs); c.fillStyle = C.gold; c.fillRect(x - bw / 2, base - ho, bw, ho); }
      line(c, [...Array(161)].map((_, i) => { const f = 70 * Math.pow(6000 / 70, i / 160); return [X(f), base - H * Math.sqrt(M.bodyGain(B(), f))]; }), C.cyan, 2);
      freqAxis(c, X, L, R, base, w < 420 ? [100, 300, 1000, 3000] : [100, 200, 500, 1000, 2000, 5000], t('ch2.cv.x'));
    },
    text() {
      const m = num('l1N'), q = M.stringOnBody(f1(), B()), v = p => t('ch2.val.p', { n: p.n, f: fmt(p.f) });
      put('#l1No', M.noteName(m)); put('#l1F', `${M.noteName(m)} · ${hz(f1())}`); put('#l1S', v(q.topS)); put('#l1O', v(q.topO)); put('#l1P', pct(q.share1));
      putHTML('#l1Say', t('ch2.say.' + (B() === 'flat' ? 'flat' : q.topO.n === 1 ? 'first' : 'up'), { p: pct(q.share1), q: pct(q.share1S), n: q.topO.n, f: fmt(q.topO.f) }));
    }
  });
  const go = () => { sim.text(); sim.dirty = true; pl.refresh(); };
  B = group(['l1flat', 'l1guitar', 'l1yueqin', 'l1pipa'], go); pl = tie(sim, AU.player('l1Play', () => M.soundBody(f1(), B())));
  onIn(['l1N'], go); langHooks.push(() => sim.text());
}

/* ───────── lab 2 (ch3): numbers going round ───────── */
{
  let T, pl, L = null, key = '';
  const st = () => { const N = num('l2N'), near = M.nearest(M.ksPitch(N)); return { N, k: num('l2K'), near, tune: T() ? near.f : 0, f: T() ? near.f : M.ksPitch(N) }; };
  const loopOf = s => { const k = s.N + '/' + s.tune; if (k !== key) { key = k; L = M.loop(s.N, 302 * (s.N + 1) / M.SR, s.tune); } return L; };
  const sim = reg($('#l2Cv'), {
    draw() {
      const { c, w, h } = fit(this.cv), s = st(), O = loopOf(s), a = M.lapOf(O, 0), b = M.lapOf(O, s.k), x0 = 12, x1 = w - 12, mid = h * 0.32, A = h * 0.2, X = i => x0 + (x1 - x0) * i / (a.length - 1);
      say(c, t('ch3.cv.top'), x0, 14, C.ink); say(c, t('ch3.cv.was'), x1, 14, C.mute, 'right'); const m = c.measureText(t('ch3.cv.was')).width; say(c, t('ch3.cv.now'), x1 - m - 16, 14, C.gold, 'right');
      line(c, [[x0, mid], [x1, mid]], C.line, 1); line(c, a.map((v, i) => [X(i), mid - A * v]), C.dimfill, 1.2); line(c, b.map((v, i) => [X(i), mid - A * v]), C.gold, 2);
      const base = h - 24, top = h * 0.66, sa = M.lapSpec(a, 12), sb = M.lapSpec(b, 12), mx = Math.max(...sa), bw = (x1 - x0) / 12;
      say(c, t('ch3.cv.bot'), x0, h * 0.58, C.ink);
      for (let i = 0; i < 12; i++) { const x = x0 + bw * (i + 0.18), W = bw * 0.64; c.fillStyle = C.dimfill; c.fillRect(x, base - (base - top) * sa[i] / mx, W, (base - top) * sa[i] / mx); c.fillStyle = C.gold; c.fillRect(x, base - (base - top) * sb[i] / mx, W, (base - top) * sb[i] / mx); say(c, String(i + 1), x + W / 2, base + 12, C.mute, 'center'); }
      line(c, [[x0, base], [x1, base]], C.line, 1);
    },
    text() {
      const s = st(), A = M.ksKeep(s.f, 1, s.k), B = M.ksKeep(s.f, 10, s.k);
      put('#l2No', String(s.N)); put('#l2Ko', String(s.k)); put('#l2F', hz(s.f)); put('#l2C', t(T() ? 'ch3.val.on' : 'ch3.val.off', { n: s.near.name, c: (s.near.off > 0 ? '+' : '') + fmt(s.near.off, 1) })); put('#l2A', pct(A)); put('#l2B', pct(B));
      putHTML('#l2Say', t('ch3.say.' + (s.k ? 'run' : 'zero'), { k: s.k, a: pct(A), b: pct(B) }));
    }
  });
  const go = () => { sim.text(); sim.dirty = true; pl.refresh(); };
  T = toggle('l2T', go); pl = tie(sim, AU.player('l2Play', () => { const s = st(); return M.soundLoop(s.N, s.tune); }));
  onIn(['l2N'], go); onIn(['l2K'], () => { sim.text(); sim.dirty = true; }); langHooks.push(() => sim.text());
}

/* ───────── lab 3 (ch6): a clump of air in two pipes ───────── */
{
  let W, G, E, pl, last = 0; const btn = $('#l3Run'), slider = $('#l3P');
  const len = () => num('l3L') / 100, A = 0.01;
  const pipeAt = (c, kind, x0, x1, y, r, pos, lab, w) => {
    const signs = M.laps(kind, 8), i = Math.min(7, Math.floor(pos)), u = pos >= 8 ? 1 : pos - i, s = signs[i], x = x0 + (x1 - x0) * (i % 2 ? 1 - u : u), col = s > 0 ? C.red : C.cyan;
    say(c, lab, x0, y - r - 14, C.ink);
    c.save(); c.beginPath(); c.rect(x0, y - r, x1 - x0, 2 * r); c.clip(); const g = c.createLinearGradient(x - 34, 0, x + 34, 0); g.addColorStop(0, rgba(col, 0)); g.addColorStop(0.5, rgba(col, 0.85)); g.addColorStop(1, rgba(col, 0)); c.fillStyle = g; c.fillRect(x - 34, y - r, 68, 2 * r); c.restore();
    say(c, s > 0 ? '+' : '−', M.clamp(x, x0 + 8, x1 - 8), y, C.ink, 'center');
    line(c, [[x0, y - r], [x1, y - r]], C.ink, 2.4); line(c, [[x0, y + r], [x1, y + r]], C.ink, 2.4); if (kind === 'closed') line(c, [[x0, y - r - 1], [x0, y + r + 1]], C.red, 5);
    // one square per trip; brackets mark whole cycles
    const n = M.cycleLaps(kind), sw = (x1 - x0) / 8, yy = y + r + 14; for (let k = 0; k < 8; k++) { const done = k <= i; c.fillStyle = done ? rgba(signs[k] > 0 ? C.red : C.cyan, k === i ? 0.95 : 0.55) : C.grid; c.fillRect(x0 + sw * k + 2, yy, sw - 4, 18); if (done) say(c, signs[k] > 0 ? '+' : '−', x0 + sw * (k + 0.5), yy + 9.5, k === i ? '#0c0e13' : C.ink, 'center'); }
    for (let k = 0; k < 8; k += n) line(c, [[x0 + sw * k + 3, yy + 23], [x0 + sw * k + 3, yy + 28], [x0 + sw * (k + n) - 3, yy + 28], [x0 + sw * (k + n) - 3, yy + 23]], C.gold, 1.6);
  };
  const sim = reg($('#l3Cv'), {
    tick() { if (!this.running) return; const n = performance.now();
      if (calm.matches) { if (n - last < 900) return; last = n; const p = Math.min(8, Math.floor(Number(slider.value)) + 1.5); slider.value = p; put('#l3Po', t('u.laps', { v: fmt(p, 2) })); if (p >= 7.5) halt(); return; } // reduced motion: one still picture per trip
      const dt = Math.min(0.1, (n - last) / 1000); last = n; let p = Number(slider.value) + (this.carry || 0) + dt * 1.1; if (p >= 8) { p = 8; halt(); } const q = Math.round(p * 20) / 20; this.carry = p >= 8 ? 0 : p - q; if (Number(slider.value) !== q) { slider.value = q; put('#l3Po', t('u.laps', { v: fmt(q, 2) })); } },
    draw() {
      const { c, w, h } = fit(this.cv), pos = num('l3P'), full = w - 28, x0 = 14, x1 = x0 + full * (0.4 + 0.6 * num('l3L') / 120), r = h < 380 ? 20 : 24;
      pipeAt(c, 'open', x0, x1, h * 0.2, r, pos, t('ch6.cv.open')); pipeAt(c, 'closed', x0, x1, h * 0.64, r, pos, t('ch6.cv.closed'));
      const y = h - 14; c.fillStyle = C.red; c.fillRect(x0, y - 5, 10, 10); say(c, '+ ' + t('ch6.cv.plus'), x0 + 16, y, C.mute); const m = c.measureText('+ ' + t('ch6.cv.plus')).width; c.fillStyle = C.cyan; c.fillRect(x0 + m + 34, y - 5, 10, 10); say(c, '− ' + t('ch6.cv.minus'), x0 + m + 50, y, C.mute);
    },
    text() {
      const on = E(), o = M.pipe('open', len(), A, on), z = M.pipe('closed', len(), A, on), k = Number(G()), p = W() === 'open' ? o : z, d = M.cents(o.f1 / z.f1);
      put('#l3Lo', t('u.cm', { v: num('l3L') })); put('#l3Po', t('u.laps', { v: fmt(num('l3P'), 2) })); put('#l3O', hz(o.f1)); put('#l3C', hz(z.f1)); put('#l3D', cts(d)); put('#l3F', hz(p.f(k)));
      putHTML('#l3Say', t('ch6.say.' + W(), { k, r: p.res(k), f: hz(p.f(k)) }) + ' ' + t('ch6.say.' + (on ? 'near' : 'oct'), { d: cts(d) }));
    },
    leave() { halt(); }
  });
  const ui = () => { btn.setAttribute('aria-pressed', String(!!sim.running)); btn.textContent = t(sim.running ? 'ch6.ctl.halt' : 'ch6.ctl.run'); };
  function halt() { if (sim.running) { sim.running = false; sim.dirty = true; ui(); } }
  btn.addEventListener('click', () => { if (sim.running) { halt(); return; } if (num('l3P') >= (calm.matches ? 7.5 : 8)) slider.value = 0; sim.carry = 0; last = performance.now(); sim.running = true; ui(); });
  const go = () => { sim.text(); sim.dirty = true; pl.refresh(); };
  W = group(['l3open', 'l3closed'], go); G = group(['l3r1', 'l3r2', 'l3r3'], go); E = toggle('l3E', go);
  pl = tie(sim, AU.player('l3Play', () => M.soundPipe(W(), len(), A, E(), Number(G()))));
  onIn(['l3L'], go); onIn(['l3P'], () => { halt(); sim.text(); sim.dirty = true; }); langHooks.push(() => { sim.text(); ui(); });
}

/* ───────── lab 4 (ch8): a drumhead and a ladder ───────── */
{
  let K, pl; const NR = 40, tab = {}; for (const q of M.MODES) { tab[q.id] = [...Array(NR + 1)].map((_, i) => M.bessel(q.m, q.j * i / NR)); }
  const off = document.createElement('canvas'); let pic = '';
  const paint = (hit, key) => {
    if (pic === key) return; pic = key; const S = 150; off.width = off.height = S; const x = off.getContext('2d'), im = x.createImageData(S, S), v = new Float32Array(S * S); let mx = 1e-9;
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const a = (i + 0.5) / S * 2 - 1, b = 1 - (j + 0.5) / S * 2, r = Math.hypot(a, b); if (r > 1) { v[j * S + i] = -1; continue; } const z = M.skinAt(hit.modes, tab, Math.round(r * NR), Math.atan2(b, a), null); v[j * S + i] = z; if (z > mx) mx = z; }
    for (let i = 0; i < S * S; i++) { if (v[i] < 0) continue; const k = hit.dead ? 0 : v[i] / mx; im.data[4 * i] = 26 + 207 * k; im.data[4 * i + 1] = 31 + 154 * k; im.data[4 * i + 2] = 43 + 30 * k; im.data[4 * i + 3] = 255; }
    x.putImageData(im, 0, 0);
  };
  const st = () => { const h = M.strike(K(), num('l4R') / 100), g = num('l4G'); return { h, g, miss: M.ladderMiss(h.live.map(q => q.r), g) }; };
  const sim = reg($('#l4Cv'), {
    draw() {
      const { c, w, h } = fit(this.cv), { h: H, g } = st(), wide = w > 560, R = wide ? h / 2 - 16 : Math.min(w / 2 - 20, 104), cx = wide ? R + 16 : w / 2, cy = R + 14;
      paint(H, K() + '/' + num('l4R')); c.save(); c.beginPath(); c.arc(cx, cy, R, 0, 7); c.clip(); c.drawImage(off, cx - R, cy - R, 2 * R, 2 * R); c.restore();
      c.strokeStyle = C.ink; c.lineWidth = 2.5; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.stroke(); dot(c, cx + R * num('l4R') / 100, cy, 8, '#0c0e13'); dot(c, cx + R * num('l4R') / 100, cy, 5.5, C.red);
      const L = wide ? 2 * R + 52 : 14, Rr = w - 14, T = wide ? 22 : 2 * R + 46, B = h - 44, X = f => L + (Rr - L) * f / 5.4;
      for (let k = 1; k * g <= 5.4; k++) line(c, [[X(k * g), T], [X(k * g), B]], C.cyan, 1.6, [5, 4]);
      for (const q of H.live) { const hh = (B - T - 6) * Math.sqrt(Math.abs(q.a)); c.fillStyle = C.gold; c.fillRect(X(q.r) - 3.5, B - hh, 7, hh); }
      line(c, [[L, B], [Rr, B]], C.line, 1); for (let k = 0; k <= 5; k++) say(c, String(k), X(k), B + 13, C.mute, 'center'); say(c, t('ch8.cv.x'), Rr, B + 31, C.mute, 'right');
    },
    text() {
      const { h: H, g, miss } = st(), n = H.live.length, v = num('l4R');
      put('#l4Ro', v ? t('ch8.val.c', { v }) : t('ch8.val.mid')); put('#l4Go', fmt(g, 2)); put('#l4M', String(n)); put('#l4T', H.dead ? t('ch8.val.none') : t('ch8.val.top', { v: fmt(H.top.r, 2) })); put('#l4X', n > 1 ? cts(miss) : '—');
      putHTML('#l4Say', t('ch8.say.' + (H.dead ? 'dead' : n < 2 ? 'one' : v === 0 && H.circ ? 'circ' : miss < 25 ? 'fit' : 'off'), { n, m: cts(miss) }));
    }
  });
  const go = () => { sim.text(); sim.dirty = true; pl.refresh(); };
  K = group(['l4plain', 'l4timp', 'l4tabla'], go); pl = tie(sim, AU.player('l4Play', () => M.soundDrum(K(), num('l4R') / 100)));
  onIn(['l4R'], go); onIn(['l4G'], () => { sim.text(); sim.dirty = true; }); langHooks.push(() => sim.text());
}

/* ───────── lab 5 (ch9): the start of one sound on the rest of another ───────── */
{
  let A, B, R, pl, S = null, key = '';
  const st = () => { const k = [A(), B(), num('l5J')].join(); if (k !== key) { key = k; const s = M.splice(A(), B(), num('l5J'), false), y = s.y, n = 240, env = [...Array(n)].map((_, i) => M.peak(y.subarray(Math.floor(y.length * i / n), Math.floor(y.length * (i + 1) / n)))); S = { s, env, t0: M.bands(y, 0, 2048), t1: M.bands(y, s.j + M.FADE, 4096), c: M.centre(y, s.j + M.FADE, s.j + M.FADE + 4096), rise: M.riseMs(y) }; } return S; };
  const sim = reg($('#l5Cv'), {
    draw() {
      const { c, w, h } = fit(this.cv), q = st(), x0 = 12, x1 = w - 12, mid = h * 0.27, Ah = h * 0.17, mx = Math.max(...q.env), n = q.env.length, J = q.s.j / q.s.y.length, back = R();
      say(c, t('ch9.cv.top'), x0, 14, C.ink);
      for (let i = 0; i < n; i++) { const f = (i + 0.5) / n, x = x0 + (x1 - x0) * (back ? 1 - f : f), hh = Math.max(0.6, Ah * q.env[i] / mx); c.fillStyle = f < J ? C.cyan : C.gold; c.fillRect(x - (x1 - x0) / n / 2, mid - hh, (x1 - x0) / n + 0.4, 2 * hh); }
      const at = calm.matches ? null : pl.where(); if (at != null) line(c, [[x0 + (x1 - x0) * at, mid - Ah - 8], [x0 + (x1 - x0) * at, mid + Ah + 8]], C.ink, 1.6);
      const base = h - 44, top = h * 0.6, X = logX(x0, x1, 150, 6000), cv = (b, col) => { const m = Math.max(...b.map(v => v.a)); line(c, b.map(v => [X(v.f), base - (base - top) * Math.sqrt(v.a / m)]), col, 2); };
      say(c, t('ch9.cv.bot'), x0, h * 0.53, C.ink); cv(q.t0, C.cyan); cv(q.t1, C.gold); freqAxis(c, X, x0, x1, base, w < 420 ? [200, 500, 1000, 3000] : [200, 500, 1000, 2000, 5000], t('ch9.cv.x'));
    },
    text() {
      const q = st(), a = A(), b = B(), j = ms(num('l5J')), nm = k => t('ch9.ctl.' + k).toLowerCase();
      put('#l5Jo', j); put('#l5U', ms(R() ? M.riseMs(M.splice(a, b, num('l5J'), true).y) : q.rise)); put('#l5H', pct(q.s.j / q.s.y.length)); put('#l5C', hz(q.c));
      putHTML('#l5Say', t('ch9.say.' + (a === 'none' ? 'none' : a === b ? 'same' : 'swap'), { j, a: nm(a), b: nm(b) }) + (R() ? ' ' + t('ch9.say.back') : ''));
    }
  });
  const go = () => { sim.text(); sim.dirty = true; pl.refresh(); };
  A = group(['l5apluck', 'l5ablow', 'l5abar', 'l5anone'], go); B = group(['l5bpluck', 'l5bblow', 'l5bbar'], go); R = toggle('l5R', go);
  pl = tie(sim, AU.player('l5Play', () => M.splice(A(), B(), num('l5J'), R()).y));
  onIn(['l5J'], go); langHooks.push(() => sim.text());
}

applyLang();
requestAnimationFrame(frameLoop);
window.__essayReady = true;
})();
