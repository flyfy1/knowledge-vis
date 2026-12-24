/* Why rhythm moves us: i18n runtime, sound, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows tech/home/how-noise-cancelling-works/app.js. */
(() => {
'use strict';
const M = window.RhythmModels;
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
const ms = (x, d) => t('u.ms', { v: fmt(x, d || 0) });
const sec = (x, d) => t('u.s', { v: fmt(x, d == null ? 1 : d) });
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
// o.cv is drawn; the whole figure is watched, so a lab goes quiet only when all of it has left the screen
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

/* chart helpers */
function frame(L0, T0, w, h, m, x0, x1, y0, y1) {
  const L = L0 + m[3], R = L0 + w - m[1], T = T0 + m[0], B = T0 + h - m[2];
  return { L, R, T, B, X: x => L + (R - L) * (x - x0) / (x1 - x0), Y: y => B - (B - T) * (y - y0) / (y1 - y0) };
}
function axes(c, f, xLab, yLab) {
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.fillStyle = C.mute; c.font = FONT;
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, 6, f.T - 14); }
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 31); }
}
function xTicks(c, f, vals) { c.textAlign = 'center'; c.font = FONT; for (const v of vals) { c.fillStyle = C.mute; c.fillText(fmt(v), f.X(v), f.B + 13); c.strokeStyle = C.line; c.beginPath(); c.moveTo(f.X(v), f.B); c.lineTo(f.X(v), f.B + 4); c.stroke(); } }
function yTicks(c, f, vals, d) { c.textAlign = 'right'; c.font = FONT; for (const v of vals) { c.fillStyle = C.mute; c.fillText(fmt(v, d), f.L - 6, f.Y(v)); c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L + 1, f.Y(v)); c.lineTo(f.R, f.Y(v)); c.stroke(); } }
function line(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
function dot(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function ring(c, x, y, r, color, w) { c.strokeStyle = color; c.lineWidth = w || 2; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); }
function say(c, s, x, y, color, align) { c.font = FONT; c.fillStyle = color; c.textAlign = align || 'left'; c.fillText(s, x, y); }
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };

/* ───────── sound ─────────
   Every hit is placed on the audio clock ahead of time: a 25 ms timer only looks 120 ms ahead and hands over exact start
   times. With the sound off (or unavailable) the same schedule runs on performance.now(). A lab's score is a loop:
   { len: seconds, ev: [{ f: place in the loop 0..1, v: voice, g: loudness }] }. No context exists until a reader presses play. */
const AU = (() => {
  const LOOK = 0.12;
  let ctx = null, master = null, noise = null, muted = false, vol = 0.6, timer = null;
  const players = [], log = [];
  const level = () => (muted ? 0 : vol * vol * 0.9);
  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
      try { ctx = new AC({ latencyHint: 'interactive' }); } catch (e) { return null; }
      master = ctx.createGain(); master.gain.value = level(); master.connect(ctx.destination);
      noise = ctx.createBuffer(1, Math.round(ctx.sampleRate * 0.2), ctx.sampleRate); const d = noise.getChannelData(0), r = M.rng(7); for (let i = 0; i < d.length; i++) d[i] = 2 * r() - 1;
      ctx.onstatechange = () => { if (ctx.state !== 'running') players.forEach(p => { if (p.playing && p.audio) p.stop(); }); };
    }
    return ctx;
  }
  const VOICE = { hi: ['sine', 1760, 1760, 0.05, 0.5], lo: ['sine', 1100, 1100, 0.05, 0.45], soft: ['sine', 700, 700, 0.04, 0.22], wood: ['triangle', 1250, 1150, 0.07, 0.6], bell: ['triangle', 830, 830, 0.16, 0.55], drum: ['sine', 190, 95, 0.16, 0.6], kick: ['sine', 130, 48, 0.17, 0.95], hat: [null, 7000, 0, 0.05, 0.35] };
  function hit(e, at, bus) {
    const [type, f0, f1, dur, g0] = VOICE[e.v], env = ctx.createGain(), peak = g0 * (e.g == null ? 1 : e.g);
    env.gain.setValueAtTime(0.0001, at); env.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), at + 0.002); env.gain.exponentialRampToValueAtTime(0.0001, at + dur); env.connect(bus);
    let s;
    if (type) { s = ctx.createOscillator(); s.type = type; s.frequency.setValueAtTime(f0, at); if (f1 !== f0) s.frequency.exponentialRampToValueAtTime(f1, at + dur); s.connect(env); }
    else { s = ctx.createBufferSource(); s.buffer = noise; const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = f0; s.connect(hp); hp.connect(env); }
    s.start(at); s.stop(at + dur + 0.02);
  }
  const now = p => (p.audio ? ctx.currentTime : performance.now() / 1000);
  function pump(p) {
    if (!p.ready) return;
    if (p.audio) p.off = Math.max(p.off, ctx.currentTime - performance.now() / 1000);
    const n = now(p);
    for (let guard = 0; guard < 400; guard++) {
      const e = p.spec.ev[p.i], at = p.c0 + (e ? e.f : 1) * p.spec.len;
      if (at > n + LOOK) break;
      if (!e) { p.c0 += p.spec.len; p.i = 0; p.n++; p.last = -1; p.spec = p.o.spec(); continue; }
      if (at >= n - 0.02) { if (p.audio) hit(e, Math.max(at, n), p.bus); if (p.o.onHit) p.o.onHit(at, e); log.push({ id: p.id, at, lead: at - n }); if (log.length > 256) log.shift(); }
      p.last = e.f; p.i++;
    }
  }
  function player(id, o) {
    const btn = document.getElementById(id), p = { id, o, playing: false, ready: false, audio: false, tok: 0, off: -Infinity };
    p.start = () => {
      players.forEach(q => { if (q !== p && q.playing) q.stop(); });
      const tok = ++p.tok; p.playing = true; p.ready = false; p.ui();
      const go = audio => {
        if (!p.playing || p.tok !== tok) return;
        if (p.ready) { if (audio && !p.audio && !muted) { p.stop(); p.start(); } return; }
        p.audio = audio; p.off = -Infinity; p.bus = null; if (audio) { p.bus = ctx.createGain(); p.bus.connect(master); }
        p.spec = o.spec(); p.i = 0; p.n = 0; p.last = -1; p.c0 = now(p) + 0.15; p.ready = true; if (o.onStart) o.onStart(p);
        if (!timer) timer = setInterval(() => players.forEach(pump), 25);
        pump(p);
      };
      if (muted || (o.silent && o.silent()) || !ensure()) go(false);
      else if (ctx.state === 'running') go(true);
      else { ctx.resume().then(() => go(true), () => go(false)); setTimeout(() => go(false), 700); }
    };
    p.stop = () => {
      if (p.bus) { const b = p.bus, n = ctx.currentTime; b.gain.setValueAtTime(1, n); b.gain.linearRampToValueAtTime(0, n + 0.015); setTimeout(() => b.disconnect(), 60); p.bus = null; }
      p.playing = p.ready = false; p.ui(); if (!players.some(q => q.playing) && timer) { clearInterval(timer); timer = null; }
      if (o.onStop) o.onStop(); if (p.sim) p.sim.dirty = true;
    };
    // a control moved while playing: keep the place in the loop, take over the new score
    p.refresh = () => {
      if (!p.ready) return;
      const n = now(p), x = (n - p.c0) / p.spec.len; p.spec = o.spec(); p.c0 = n - x * p.spec.len;
      const from = Math.max(p.last, x); p.i = p.spec.ev.findIndex(e => e.f > from + 1e-9); if (p.i < 0) p.i = p.spec.ev.length;
    };
    // seconds of delay the browser itself reports between a scheduled time and the loudspeaker
    p.lat = () => (p.audio ? ctx.outputLatency || ctx.baseLatency || 0 : 0);
    // where the ear is now: { f: place in the loop, n: loops done }, or null before the first beat
    p.where = () => {
      if (!p.ready) return null;
      let x = (now(p) - p.lat() - p.c0) / p.spec.len, n = p.n; while (x < 0) { x += 1; n--; }
      return n < 0 ? null : { f: x % 1, n };
    };
    p.ui = () => { btn.setAttribute('aria-pressed', String(p.playing)); btn.textContent = t(p.playing ? 'au.stop' : 'au.play'); };
    btn.addEventListener('click', () => (p.playing ? p.stop() : p.start()));
    players.push(p); langHooks.push(p.ui);
    return p;
  }
  function ui() { $$('.mute').forEach(b => { b.setAttribute('aria-pressed', String(muted)); b.textContent = t(muted ? 'au.muted' : 'au.on'); }); $$('.volr').forEach(e => { e.value = Math.round(vol * 100); }); }
  function apply() { if (ctx) { master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(level(), ctx.currentTime, 0.015); } ui(); }
  $$('.mute').forEach(b => b.addEventListener('click', () => { muted = !muted; apply(); players.forEach(p => { if (p.o.onMute) p.o.onMute(); }); if (!muted) players.forEach(p => { if (p.playing && !p.audio && !(p.o.silent && p.o.silent())) { p.stop(); p.start(); } }); }));
  $$('.volr').forEach(e => e.addEventListener('input', () => { vol = Number(e.value) / 100; apply(); }));
  document.addEventListener('visibilitychange', () => { if (document.hidden) players.forEach(p => { if (p.playing) p.stop(); }); });
  langHooks.push(ui);
  // read-only view for the tests
  window.__rhythmAudio = () => ({ ctx: !!ctx, state: ctx ? ctx.state : null, muted, target: level(), gain: master ? master.gain.value : null, playing: players.filter(p => p.playing).map(p => p.id), audio: players.some(p => p.playing && p.audio), log: log.slice() });
  return { player, now, muted: () => muted };
})();
// tie a player to its drawing, so that the lab repaints while it runs and stops when it leaves the screen
const tie = (sim, p) => { sim.player = p; p.sim = sim; return p; };

/* ───────── lab 1 (ch3): tempo, grouping, splitting ───────── */
{
  const cv = $('#l1Cv'); let G, S, pl;
  const beats = () => (Number(G()) || 4);
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), n = beats(), s = Number(S()), g = Number(G()), L = 26, R = w - 12, step = (R - L) / n, y = h * 0.5, at = pl.where(), cur = at ? Math.floor(at.f * n * s + 1e-6) : -1;
      line(c, [[L - 14, y], [R, y]], C.line, 1.5);
      if (g) line(c, [[L - 14, y - 46], [L - 14, y + 46]], C.mute, 2);
      for (let i = 0; i < n * s; i++) {
        const x = L + step * i / s, b = i % s === 0, first = g && i === 0, r = first ? 14 : b ? 10 : 5, col = first ? C.gold : b ? C.cyan : C.mute;
        if (i === cur) dot(c, x, y, r + 7, rgba(col, 0.35)); dot(c, x, y, r, col);
        if (b) say(c, String(i / s + 1), x, y + 34, C.ink, 'center');
      }
    },
    text() {
      const T = M.beatMs(num('l1T')), g = Number(G()), s = Number(S());
      put('#l1To', t('u.bpm', { v: num('l1T') })); put('#l1B', ms(T)); put('#l1D', ms(T / s)); put('#l1M', g ? sec(T * g / 1000, 2) : '—');
      put('#l1S', g ? (s === 3 ? `${3 * g}/8` : `${g}/4`) : '—');
      const k = T > 1800 ? 'slow' : T / s < 110 ? 'fast' : !g ? (s === 1 ? 'none' : 'plain') : s === 3 ? 'three' : 'two';
      putHTML('#l1Say', t('ch3.say.' + k, { g, s, n: 3 * g, d: ms(T / s) }));
    }
  });
  const go = () => { sim.text(); sim.dirty = true; pl.refresh(); };
  G = group(['l1g0', 'l1g2', 'l1g3', 'l1g4'], go); S = group(['l1s1', 'l1s2', 'l1s3'], go);
  pl = tie(sim, AU.player('l1Play', { spec() { const n = beats(), s = Number(S()), g = Number(G()), ev = []; for (let i = 0; i < n * s; i++) ev.push({ f: i / (n * s), v: i % s ? 'soft' : g && i === 0 ? 'hi' : 'lo' }); return { len: n * M.beatMs(num('l1T')) / 1000, ev }; } }));
  onIn(['l1T'], go); langHooks.push(() => sim.text());
}

/* ───────── sixteen steps as a picture: weights, notes, and each syncopation as an arc ───────── */
function drawSteps(c, x0, x1, y0, y1, p, cur, o) {
  const cw = (x1 - x0) / 16, X = i => x0 + cw * (i + 0.5), base = y1 - 20, top = y0 + (o.arcs ? 46 : 14), unit = (base - top - 18) / 5;
  for (let i = 0; i < 16; i++) {
    const hh = unit * (M.WEIGHTS[i] + 5);
    c.fillStyle = i === cur ? rgba(C.cyan, 0.45) : C.dimfill; c.fillRect(X(i) - cw * 0.36, base - hh, cw * 0.72, hh);
    if (i % 4 === 0) say(c, String(i / 4 + 1), X(i), base + 12, C.ink, 'center');
    if (p[i]) dot(c, X(i), top, Math.min(7, cw * 0.36) + (i === cur ? 2 : 0), C.gold);
  }
  if (o.arcs) for (const s of M.syncopations(p)) {
    const a = X(s.note), wrap = s.rest <= s.note, b = wrap ? x1 : X(s.rest), m = (a + b) / 2;
    c.strokeStyle = C.red; c.lineWidth = 2; c.beginPath(); c.moveTo(a, top - 10); c.quadraticCurveTo(m, top - 34, b, wrap ? top - 22 : top - 10); c.stroke();
    say(c, String(s.strength), Math.min(m, x1 - 5), top - 36, C.red, 'center');
  }
}
const beatUnder = [0, 4, 8, 12].map(i => ({ f: i / 16, v: 'soft', s: i }));
const stepSpec = (p, bpm, beat) => ({ len: 4 * M.beatMs(bpm) / 1000, ev: p.map((v, i) => (v ? { f: i / 16, v: 'wood' } : null)).filter(Boolean).concat(beat ? beatUnder : []).sort((a, b) => a.f - b.f) });

/* ───────── lab 2 (ch4): step sequencer with the syncopation index ───────── */
{
  const cv = $('#l2Cv'), cells = [...Array(16)].map((_, i) => document.getElementById('l2s' + i)); let p = M.PATTERNS[3].p.slice(), beat = true, pl;
  const sim = reg(cv, {
    draw() { const { c, w, h } = fit(cv), at = pl.where(); drawSteps(c, 8, w - 8, 0, h, p, at ? Math.floor(at.f * 16 + 1e-6) : -1, { arcs: true }); },
    text() {
      const n = p.reduce((a, b) => a + b, 0), s = M.syncopations(p), x = M.syncIndex(p), top = s.length ? s.reduce((a, b) => (b.strength > a.strength ? b : a)) : null;
      cells.forEach((e, i) => { e.setAttribute('aria-pressed', String(!!p[i])); e.setAttribute('aria-label', t('ch4.ctl.step', { b: Math.floor(i / 4) + 1, k: i % 4 + 1 })); });
      put('#l2To', t('u.bpm', { v: num('l2T') })); put('#l2N', String(n)); put('#l2C', String(s.length)); put('#l2X', String(x)); $('#l2beat').setAttribute('aria-pressed', String(beat));
      putHTML('#l2Say', t('ch4.say.' + (!n ? 'empty' : !x ? 'none' : x <= 7 ? 'some' : 'lots'), { x, c: s.length, m: top ? top.strength : 0 }));
    }
  });
  const go = () => { sim.text(); sim.dirty = true; pl.refresh(); };
  pl = tie(sim, AU.player('l2Play', { spec: () => stepSpec(p, num('l2T'), beat) }));
  cells.forEach((e, i) => e.addEventListener('click', () => { p[i] = p[i] ? 0 : 1; go(); }));
  $('#l2beat').addEventListener('click', () => { beat = !beat; go(); });
  [['l2a', 'a'], ['l2b', 'd'], ['l2c', 'f']].forEach(([id, k]) => document.getElementById(id).addEventListener('click', () => { p = M.PATTERNS.find(q => q.id === k).p.slice(); go(); }));
  $('#l2clr').addEventListener('click', () => { p = Array(16).fill(0); go(); });
  onIn(['l2T'], go); langHooks.push(() => sim.text());
}

/* ───────── lab 3 (ch5): two rings ───────── */
{
  const cv = $('#l3Cv'); let who, pl;
  const st = () => ({ a: num('l3A'), b: num('l3B') });
  const sim = reg(cv, {
    draw() {
      const { a, b } = st(), q = M.poly(a, b), { c, w, h } = fit(cv), cx = w / 2, Ro = Math.min(w / 2 - 24, (h - 96) / 2 - 8), cy = 30 + Ro, Ri = Ro * 0.62, at = pl.where();
      const ang = f => -Math.PI / 2 + 2 * Math.PI * f, P = (r, f) => [cx + r * Math.cos(ang(f)), cy + r * Math.sin(ang(f))], on = (f, n) => at && Math.floor(at.f * n + 1e-6) === f;
      ring(c, cx, cy, Ro, C.line, 1.5); ring(c, cx, cy, Ri, C.line, 1.5);
      for (let g = 0; g < q.g; g++) line(c, [P(Ri, g / q.g), P(Ro, g / q.g)], C.green, 3);
      const shape = (n, r, col) => { line(c, [...Array(n + 1)].map((_, i) => P(r, (i % n) / n)), rgba(col, 0.45), 1.5); for (let i = 0; i < n; i++) { const [x, y] = P(r, i / n); if (on(i, n)) dot(c, x, y, 13, rgba(col, 0.35)); dot(c, x, y, 6.5, col); } };
      shape(a, Ro, C.gold); shape(b, Ri, C.cyan);
      if (at) { let f = at.f; if (calm.matches) f = q.hits.filter(k => k.k / q.L <= f + 1e-6).pop().k / q.L; line(c, [[cx, cy], P(Ro, f)], C.ink, 1.5); }
      // the same loop laid flat on its smallest common grid
      const L = 12, R = w - 12, y1 = h - 44, y2 = h - 20, X = f => L + (R - L) * f;
      if (q.L <= 72) for (let k = 0; k <= q.L; k++) line(c, [[X(k / q.L), y1 - 10], [X(k / q.L), y2 + 10]], C.grid, 1);
      for (let i = 0; i < a; i++) dot(c, X(i / a), y1, 5, C.gold); for (let i = 0; i < b; i++) dot(c, X(i / b), y2, 5, C.cyan);
      say(c, t('ch5.cv.a', { n: a }), 6, 12, C.gold); say(c, t('ch5.cv.b', { n: b }), w - 6, 12, C.cyan, 'right');
    },
    text() {
      const { a, b } = st(), q = M.poly(a, b), len = num('l3C');
      put('#l3Ao', String(a)); put('#l3Bo', String(b)); put('#l3Co', sec(len)); put('#l3L', String(q.L)); put('#l3G', String(q.g)); put('#l3N', String(q.count)); put('#l3D', ms(len * 1000 / q.L));
      putHTML('#l3Say', t('ch5.say.' + (a === b ? 'same' : q.L === Math.max(a, b) ? 'nest' : q.g > 1 ? 'share' : 'poly'), { a, b, L: q.L, g: q.g, n: q.count, s: a + b, a1: a / q.g, b1: b / q.g }));
    }
  });
  const go = () => { sim.text(); sim.dirty = true; pl.refresh(); };
  who = group(['l3both', 'l3one', 'l3two'], go);
  pl = tie(sim, AU.player('l3Play', { spec() { const { a, b } = st(), ev = []; if (who() !== 'b') for (let i = 0; i < a; i++) ev.push({ f: i / a, v: 'wood' }); if (who() !== 'a') for (let i = 0; i < b; i++) ev.push({ f: i / b, v: 'drum' }); return { len: num('l3C'), ev: ev.sort((x, y) => x.f - y.f) }; } }));
  onIn(['l3A', 'l3B', 'l3C'], go); langHooks.push(() => sim.text());
}

/* ───────── lab 4 (ch6): swing ratio ───────── */
{
  const cv = $('#l4Cv'); let pl;
  const st = () => ({ bpm: num('l4T'), r: num('l4R') });
  const sim = reg(cv, {
    draw() {
      const { bpm, r } = st(), { c, w, h } = fit(cv), at = pl.where(), cut = r / (1 + r), L = 12, R = w - 12, bw = (R - L) / 2, y = 44, hh = 34, cur = at ? (at.f * 4) % 2 : -1;
      say(c, t('ch6.cv.beats'), L, 14, C.mute);
      for (let b = 0; b < 2; b++) {
        const on = cur >= b && cur < b + 1, inn = cur - b < cut, x = L + bw * b;
        c.fillStyle = rgba(C.gold, on && inn ? 0.95 : 0.55); c.fillRect(x + 1, y - hh / 2, bw * cut - 2, hh); c.fillStyle = rgba(C.cyan, on && !inn ? 0.95 : 0.55); c.fillRect(x + bw * cut + 1, y - hh / 2, bw * (1 - cut) - 2, hh);
      }
      const f = frame(0, 74, w, h - 74, [36, 14, 42, 40], 60, 300, 1, 4); axes(c, f, t('ch6.cv.x'), t('ch6.cv.y')); xTicks(c, f, [60, 120, 180, 240, 300]); yTicks(c, f, [1, 2, 3, 4]);
      line(c, [[f.X(60000 / 450), f.Y(3.5)], ...[...Array(60)].map((_, i) => { const x = 134 + i * 166 / 59; return [f.X(x), f.Y(M.swingGuide(x))]; })], C.green, 2.2, [6, 4]);
      say(c, t('ch6.cv.guide'), f.R - 4, f.T + 8, C.green, 'right'); dot(c, f.X(bpm), f.Y(r), 7, C.gold); ring(c, f.X(bpm), f.Y(r), 11, C.gold, 1.5);
    },
    text() {
      const { bpm, r } = st(), s = M.swing(bpm, r);
      put('#l4To', t('u.bpm', { v: bpm })); put('#l4Ro', t('u.ratio', { v: fmt(r, 1) })); put('#l4L', ms(s.long)); put('#l4S', ms(s.short)); put('#l4B', ms(s.beat));
      putHTML('#l4Say', t('ch6.say.' + (r === 1 ? 'even' : s.short < 85 ? 'tight' : s.short <= 115 ? 'floor' : 'wide'), { s: ms(s.short), r: fmt(r, 1) }));
    }
  });
  const go = () => { sim.text(); sim.dirty = true; pl.refresh(); };
  pl = tie(sim, AU.player('l4Play', { spec() { const { bpm, r } = st(), cut = r / (1 + r), ev = []; for (let b = 0; b < 4; b++) { ev.push({ f: b / 4, v: 'hat', g: 1 }); if (b % 2) ev.push({ f: b / 4, v: 'wood', g: 0.5 }); ev.push({ f: (b + cut) / 4, v: 'hat', g: 0.7 }); } return { len: 4 * M.beatMs(bpm) / 1000, ev }; } }));
  onIn(['l4T', 'l4R'], go); langHooks.push(() => sim.text());
}

/* ───────── lab 5 (ch7): tapping. Taps live in this array only: they are never stored or sent. ───────── */
{
  const cv = $('#l5Cv'), pad = $('#l5Pad'), SKIP = 4, KEEP = 32; let mode, cue, pl, clicks = [], taps = [], touched = false, silent = false;
  const eye = () => mode() === 'tap' && (cue() === 'flash' || AU.muted() || silent); // nothing to hear: show the flash
  const delay = () => (eye() ? 0 : num('l5D')), gap = () => (mode() === 'cal' ? 1000 : M.beatMs(num('l5T')));
  const used = () => M.tapStats(clicks.map(x => x * 1000 + delay()), taps.map(x => x * 1000), gap(), SKIP, KEEP);
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), f = frame(0, 0, w, h, [36, 14, 42, 48], 0, KEEP, -200, 200), q = used(), a = q.a, Y = v => f.Y(M.clamp(v, -200, 200));
      axes(c, f, t('ch7.cv.x'), t('ch7.cv.y')); yTicks(c, f, [-200, -100, 0, 100, 200]); line(c, [[f.L, f.Y(0)], [f.R, f.Y(0)]], C.mute, 1.6);
      if (a.length > 7 && !q.loose) { c.fillStyle = rgba(C.cyan, 0.16); c.fillRect(f.L, Y(q.mean + q.sd), f.R - f.L, Y(q.mean - q.sd) - Y(q.mean + q.sd)); line(c, [[f.L, Y(q.mean)], [f.R, Y(q.mean)]], C.cyan, 2, [6, 4]); }
      a.forEach((v, i) => dot(c, f.X(i + 0.5), Y(v), 4.5, C.gold));
      // the flash: on for 90 ms from the moment the click should be heard
      let on = false; if (pl.ready && (mode() === 'cal' || eye())) { const n = AU.now(pl); on = clicks.some(x => n >= x + delay() / 1000 && n < x + delay() / 1000 + 0.09); }
      pad.classList.toggle('on', on);
    },
    text() {
      const q = used(), a = q.a, cal = mode() === 'cal';
      put('#l5To', t('u.bpm', { v: num('l5T') })); put('#l5Do', ms(num('l5D'))); put('#l5N', String(a.length)); put('#l5M', a.length > 7 && !q.loose ? ms(q.mean) : '—'); put('#l5S', a.length > 7 ? ms(q.sd) : '—');
      put('#l5Pad', t(cal ? 'ch7.ctl.watch' : 'ch7.ctl.pad'));
      putHTML('#l5Say', t('ch7.say.' + (cal ? 'cal' : a.length <= 7 ? 'wait' : q.loose ? 'loose' : eye() ? 'flash' : 'done'), { n: a.length, m: ms(Math.abs(q.mean)), s: ms(q.sd), w: t(q.mean < 0 ? 'ch7.say.early' : 'ch7.say.late') }));
    }
  });
  const clear = () => { clicks = []; taps = []; silent = false; }, go = () => { sim.text(); sim.dirty = true; }, again = () => { clear(); go(); if (pl.playing) { pl.stop(); pl.start(); } };
  mode = group(['l5cal', 'l5tap'], again); cue = group(['l5snd', 'l5fla'], again);
  pl = tie(sim, AU.player('l5Play', {
    silent: () => mode() === 'tap' && cue() === 'flash',
    spec: () => ({ len: gap() / 1000, ev: [{ f: 0, v: 'hi' }] }),
    onMute() { clear(); go(); },
    onHit: at => { clicks.push(at); if (clicks.length > 200) clicks.shift(); },
    onStart(p) { clear(); silent = !p.audio; if (!touched && p.audio && p.lat() > 0) $('#l5D').value = Math.round(p.lat() * 1000); go(); }
  }));
  // a tap's time is the event's own time stamp, moved on to the clock that carries the clicks
  const tap = e => {
    if (!pl.ready || mode() === 'cal') return;
    const at = e.timeStamp / 1000 + (pl.audio ? pl.off : 0); taps.push(at); if (taps.length > 200) taps.shift(); go();
    pad.classList.add('hit'); setTimeout(() => pad.classList.remove('hit'), 80);
  };
  pad.addEventListener('pointerdown', tap);
  pad.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); tap(e); } });
  onIn(['l5T'], again); onIn(['l5D'], () => { touched = true; go(); }); langHooks.push(() => sim.text());
}

/* ───────── lab 6 (ch7): the correction model ───────── */
{
  const cv = $('#l6Cv');
  const st = () => M.follow({ T1: num('l6T'), alpha: num('l6A'), beta: num('l6B') });
  const sim = reg(cv, {
    draw() {
      const r = st(), { c, w, h } = fit(cv), lim = 350, f = frame(0, 0, w, h, [36, 14, 42, 48], 0, r.P.n - 1, -lim, lim), half = r.P.T1 / 2;
      c.fillStyle = rgba(C.red, 0.12); c.fillRect(f.L, f.T, f.R - f.L, f.Y(half) - f.T); c.fillRect(f.L, f.Y(-half), f.R - f.L, f.B - f.Y(-half));
      axes(c, f, t('ch7x.cv.x'), t('ch7x.cv.y')); xTicks(c, f, [0, 5, 10, 15, 20, 25]); yTicks(c, f, [-300, -150, 0, 150, 300]); line(c, [[f.L, f.Y(0)], [f.R, f.Y(0)]], C.mute, 1.6);
      line(c, [[f.X(r.P.pre), f.T], [f.X(r.P.pre), f.B]], C.mute, 1.4, [3, 4]); say(c, t('ch7x.cv.change'), f.X(r.P.pre) + 5, f.T + 9, C.mute); say(c, t('ch7x.cv.half'), f.R - 4, f.B - 10, C.red, 'right');
      let seg = []; r.err.forEach((e, i) => { if (i && Math.abs(e - r.err[i - 1]) > half) { line(c, seg, C.gold, 1.8); seg = []; } seg.push([f.X(i), f.Y(M.clamp(e, -lim, lim))]); }); line(c, seg, C.gold, 1.8);
      r.err.forEach((e, i) => dot(c, f.X(i), f.Y(M.clamp(e, -lim, lim)), 3.6, C.gold));
    },
    text() {
      const r = st(), P = r.P, d = P.T0 - P.T1;
      put('#l6To', ms(P.T1)); put('#l6Ao', fmt(P.alpha, 1)); put('#l6Bo', fmt(P.beta, 1)); put('#l6E', ms(r.last)); put('#l6W', P.beta > 0 || !d ? ms(0) : P.alpha > 0 ? ms(r.steady) : '—'); put('#l6S', String(r.slips));
      const k = !d ? 'same' : r.slips ? 'slip' : P.beta > 0 ? (Math.abs(r.last) < 8 ? 'learn' : 'wobble') : P.alpha > 0 ? 'lag' : 'drift';
      putHTML('#l6Say', t('ch7x.say.' + k, { e: ms(Math.abs(r.last)), d: ms(Math.abs(d)), a: fmt(P.alpha, 1), n: r.slips }));
    }
  });
  onIn(['l6T', 'l6A', 'l6B'], () => { sim.text(); sim.dirty = true; }); langHooks.push(() => sim.text());
}

/* ───────── lab 7 (ch8): rate first, see the index afterwards ───────── */
{
  const cv = $('#l7Cv'), ORDER = M.BLIND, R = Array(5).fill(0), pats = ['l7A', 'l7B', 'l7C', 'l7D', 'l7E'], marks = ['l7r1', 'l7r2', 'l7r3', 'l7r4', 'l7r5']; let which, pl;
  const cur = () => Number(which()), done = () => R.every(Boolean), pat = i => M.PATTERNS.find(q => q.id === ORDER[i]).p;
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), at = pl.where(), p = pat(cur()), k = at ? Math.floor(at.f * 16 + 1e-6) : -1, cw = (w - 16) / 16;
      for (let i = 0; i < 16; i++) { const x = 8 + cw * (i + 0.5); if (i % 4 === 0) dot(c, x, 46, 3, C.mute); if (p[i]) dot(c, x, 26, Math.min(7, cw * 0.38) + (i === k ? 2.5 : 0), C.gold); else ring(c, x, 26, 3, i === k ? C.cyan : C.dimfill, 1.5); }
      const f = frame(0, 62, w, h - 62, [36, 14, 42, 34], -1, 13, 0.5, 5.5); axes(c, f, t(done() ? 'ch8.cv.x' : 'ch8.cv.hidden'), t('ch8.cv.y')); yTicks(c, f, [1, 2, 3, 4, 5]);
      if (done()) { xTicks(c, f, [0, 3, 6, 9, 12]); const pts = R.map((v, i) => [M.syncIndex(pat(i)), v, 'ABCDE'[i]]).sort((a, b) => a[0] - b[0]); line(c, pts.map(([x, y]) => [f.X(x), f.Y(y)]), C.cyan, 2); pts.forEach(([x, y, s]) => { dot(c, f.X(x), f.Y(y), 10, C.gold); say(c, s, f.X(x), f.Y(y), '#0c0e13', 'center'); }); }
    },
    text() {
      const n = R.filter(Boolean).length; marks.forEach((id, i) => document.getElementById(id).setAttribute('aria-pressed', String(R[cur()] === i + 1)));
      put('#l7N', t('ch8.read.of', { n })); put('#l7P', 'ABCDE'[cur()]); put('#l7X', done() ? String(M.syncIndex(pat(cur()))) : '—');
      const best = R.map((v, i) => [v, M.syncIndex(pat(i))]).filter(x => x[0] === Math.max(...R)), xs = best.map(x => x[1]);
      putHTML('#l7Say', t('ch8.say.' + (!done() ? 'wait' : best.length === 5 ? 'flat' : best.length > 1 ? 'tie' : xs[0] === 0 ? 'low' : xs[0] === 12 ? 'high' : 'mid'), { n, x: xs.sort((a, b) => a - b).join(t('ch8.say.and')) }));
    }
  });
  const go = () => { sim.text(); sim.dirty = true; pl.refresh(); };
  which = group(pats, go);
  pl = tie(sim, AU.player('l7Play', { spec: () => stepSpec(pat(cur()), 100, true) }));
  marks.forEach((id, i) => document.getElementById(id).addEventListener('click', () => { R[cur()] = i + 1; go(); }));
  $('#l7Again').addEventListener('click', () => { R.fill(0); go(); }); langHooks.push(() => sim.text());
}

/* ───────── lab 8 (ch10): cycles that are counted differently ───────── */
{
  const cv = $('#l8Cv'), ids = ['l8ban', 'l8teen', 'l8rupak', 'l8paid', 'l8ruch', 'l8kop', 'l8ewe', 'l8jembe']; let which, pl;
  const cyc = () => M.cycle(which()), len = () => cyc().len / num('l8V');
  // what each position is: 'strong' (clap, beat or bell), 'open' (wave) or 'weak'
  const kind = (q, i) => { if (q.on) return q.on.includes(i) ? 'strong' : 'weak'; if (q.id === 'ban') return i ? 'weak' : 'strong'; if (!q.starts.includes(i)) return 'weak'; return (q.id === 'teen' && i === 8) || (q.id === 'rupak' && i === 0) ? 'open' : 'strong'; };
  const sim = reg(cv, {
    draw() {
      const q = cyc(), { c, w, h } = fit(cv), cx = w / 2, cy = h / 2, Rr = Math.min(w, h) / 2 - 40, at = pl.where(), ang = f => -Math.PI / 2 + 2 * Math.PI * f, P = (r, f) => [cx + r * Math.cos(ang(f)), cy + r * Math.sin(ang(f))];
      let cur = -1; if (at) q.pos.forEach((f, i) => { if (f <= at.f + 1e-6) cur = i; });
      q.g.forEach((g, k) => { const a = q.pos[q.starts[k]], b = k + 1 < q.g.length ? q.pos[q.starts[k + 1]] : 1; c.strokeStyle = k % 2 ? C.cyan : C.violet; c.lineWidth = 5; c.beginPath(); c.arc(cx, cy, Rr - 24, ang(a) + 0.05, ang(b) - 0.05); c.stroke(); const [x, y] = P(Rr - 44, (a + b) / 2); if (q.id !== 'ban') say(c, String(g), x, y, C.mute, 'center'); });
      ring(c, cx, cy, Rr, C.line, 1.5);
      q.pos.forEach((f, i) => {
        const [x, y] = P(Rr, f), k = kind(q, i), s = q.id === 'ban' ? t('ch10.cv.ban' + i) : q.syl ? q.syl[i] : String(i + 1);
        if (i === cur) dot(c, x, y, 15, rgba(C.gold, 0.35)); if (k === 'strong') dot(c, x, y, 8.5, C.gold); else if (k === 'open') ring(c, x, y, 8, C.gold, 2.5); else dot(c, x, y, 4.5, C.mute);
        const [tx, ty] = P(Rr + 24, f); say(c, s, tx, ty, k === 'weak' ? C.mute : C.ink, 'center');
      });
      if (at) { const f = calm.matches ? q.pos[Math.max(0, cur)] : at.f; line(c, [[cx, cy], P(Rr - 32, f)], C.ink, 1.5); }
    },
    text() {
      const q = cyc(); put('#l8Vo', t('u.times', { v: fmt(num('l8V'), 1) })); put('#l8N', String(q.n)); put('#l8G', q.id === 'ban' ? '—' : q.g.join('+')); put('#l8L', sec(len() / 1000, 1));
      putHTML('#l8Say', t('ch10.say.' + q.id));
    }
  });
  const go = () => { sim.text(); sim.dirty = true; pl.refresh(); };
  which = group(ids, go);
  pl = tie(sim, AU.player('l8Play', { spec() { const q = cyc(), ev = []; q.pos.forEach((f, i) => { const k = kind(q, i); if (q.on) { if (i % 3 === 0) ev.push({ f, v: 'soft' }); if (k === 'strong') ev.push({ f, v: 'bell' }); } else ev.push(k === 'strong' ? { f, v: q.id === 'ban' ? 'wood' : 'drum' } : k === 'open' ? { f, v: 'hat', g: 1 } : { f, v: 'lo', g: 0.5 }); }); return { len: len() / 1000, ev }; } }));
  onIn(['l8V'], go); langHooks.push(() => sim.text());
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
