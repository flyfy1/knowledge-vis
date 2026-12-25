/* Why concert halls sound good: i18n runtime, sound, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows arts/music/how-instruments-make-sound/app.js. */
(() => {
'use strict';
const M = window.HallModels;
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

/* ───────── sound ─────────
   A lab renders one short sound ({chs, sr}: one or two arrays from models.js, never above M.PEAK) and plays it once.
   No audio context exists until a reader presses play. The largest gain is GMAX, so the output never passes M.PEAK * GMAX = 0.75. */
const AU = (() => {
  const GMAX = 2.5;
  let ctx = null, master = null, vol = 0.4;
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
        const { chs, sr } = render(), y = chs[0], b = ctx.createBuffer(chs.length, y.length, sr); chs.forEach((q, i) => b.copyToChannel(q, i));
        p.bus = ctx.createGain(); p.bus.connect(master); p.src = ctx.createBufferSource(); p.src.buffer = b; p.src.connect(p.bus);
        p.len = y.length / sr; p.t0 = ctx.currentTime + 0.05; p.src.onended = () => { if (p.tok === tok) p.stop(); }; p.src.start(p.t0);
        log.push({ id, channels: chs.length, peak: Math.max(...chs.map(M.peak)), len: p.len }); if (log.length > 64) log.shift();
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
  window.__hallAudio = () => ({ ctx: !!ctx, state: ctx ? ctx.state : null, target: level(), max: GMAX, gain: master ? master.gain.value : null, playing: players.filter(p => p.playing).map(p => p.id), sounding: players.filter(p => p.src).map(p => p.id), log: log.slice() });
  return { player };
})();
const mix = (sim, p) => { sim.player = p; p.sim = sim; return p; };
const secs = x => t('u.s', { v: fmt(x, x < 0.0995 ? 3 : x < 0.995 ? 2 : 1) }), dbs = (x, d) => t('u.db', { v: (x > 0 ? '+' : '') + fmt(x, d || 0) });

/* ───────── lab 1 (ch1): the first reflections ───────── */
{
  const st = () => M.arrivals(num('l1W'), num('l1H'), num('l1D'), num('l1X') / 100), col = { direct: C.gold, side: C.cyan, ceil: C.violet, other: C.dimfill };
  const sim = reg($('#l1Cv'), {
    draw() {
      const { c, w, h } = fit(this.cv), W = num('l1W'), H = num('l1H'), D = num('l1D'), x = num('l1X') / 100 * W / 2, a = st(), wide = w > 620, tl = 118;
      // plan, stage on the left; section across the hall
      const boxW = wide ? w * 0.56 - 24 : w - 24, s = wide ? Math.min(boxW / 45, (h - tl - 62) / 36, (w * 0.44 - 24) / 36) : Math.min(boxW / 45, (h - tl - 78) / 61), px = 12, py = 30, mid = py + 18 * s;
      const X = m => px + (m + 3) * s, Y = m => mid + m * s;
      say(c, t('ch1.cv.plan'), px, 14, C.ink);
      c.strokeStyle = C.mute; c.lineWidth = 2; c.strokeRect(X(-3), Y(-W / 2), 45 * s, W * s);
      const src = [X(0), Y(0)], ear = [X(D), Y(x)];
      for (const q of [-1, 1]) { const f = (q * W / 2) / (q * W - x), hit = [X(D * f), Y(q * W / 2)]; line(c, [src, hit, ear], C.cyan, 1.8); }
      line(c, [src, ear], C.gold, 2.4); dot(c, src[0], src[1], 6, C.gold); dot(c, ear[0], ear[1], 5.5, C.ink);
      const sx = wide ? w * 0.56 + 12 : 12, fl = wide ? py + 36 * s : py + 36 * s + 26 + 24 * s, cx = sx + 18 * s, S = (m, z) => [cx + m * s, fl - z * s];
      say(c, t('ch1.cv.sect'), sx, wide ? 14 : py + 36 * s + 13, C.ink);
      const [bx, by] = S(-W / 2, H); c.strokeStyle = C.mute; c.lineWidth = 2; c.strokeRect(bx, by, W * s, H * s);
      const s0 = S(0, M.SRC_Z), e0 = S(x, M.EAR_Z), f = (H - M.SRC_Z) / (2 * H - M.SRC_Z - M.EAR_Z); line(c, [s0, S(x * f, H), e0], C.violet, 1.8);
      for (const q of [-1, 1]) line(c, [s0, S(q * W / 2, M.SRC_Z + (M.EAR_Z - M.SRC_Z) * (q * W / 2) / (q * W - x)), e0], C.cyan, 1.8);
      line(c, [s0, e0], C.gold, 2.4); dot(c, s0[0], s0[1], 5, C.gold); dot(c, e0[0], e0[1], 5, C.ink);
      // time line, 0 to 100 ms; height in dB below the direct sound, 24 dB in all
      const L = 14, R = w - 14, base = h - 34, top = h - tl + 18, T = v => L + 4 + (R - L - 8) * v / 100;
      say(c, t('ch1.cv.time'), L, h - tl + 4, C.ink);
      c.fillStyle = rgba(C.cyan, 0.08); c.fillRect(T(0), top, T(80) - T(0), base - top);
      for (const p of a.all.slice().reverse()) { if (p.t > 100) continue; const hh = (base - top) * Math.max(0.05, 1 + M.db(p.e) / 24); c.fillStyle = col[p.kind]; c.fillRect(T(p.t) - 2.5, base - hh, 5, hh); }
      line(c, [[L, base], [R, base]], C.line, 1); for (const v of [0, 20, 40, 60, 80, 100]) say(c, String(v), T(v), base + 12, C.mute, v === 100 ? 'right' : v ? 'center' : 'left'); say(c, t('ch1.cv.x'), R, base + 27, C.mute, 'right');
    },
    text() {
      const W = num('l1W'), H = num('l1H'), a = st(), m = v => t('u.m', { v }); put('#l1Wo', m(W)); put('#l1Ho', m(H)); put('#l1Do', m(num('l1D'))); put('#l1Xo', t('u.pct', { v: num('l1X') }));
      put('#l1G', t('u.ms', { v: fmt(a.gap, 0) })); put('#l1F', t('ch1.val.' + a.first.kind)); put('#l1N', String(a.early)); put('#l1L', t('u.pct', { v: fmt(100 * a.lateral, 0) }));
      putHTML('#l1Say', t('ch1.say.' + a.first.kind, { g: fmt(a.gap, 0), m: fmt(a.gap / 1000 * M.C, 1) }) + (a.gap > 35 ? ' ' + t('ch1.say.late') : ''));
    }
  });
  onIn(['l1W', 'l1H', 'l1D', 'l1X'], () => { sim.text(); sim.dirty = true; }); langHooks.push(() => sim.text());
}

/* ───────── lab 2 (ch3): counting rays against two formulas ───────── */
{
  let R, F, S, D = null, key = ''; const st = () => { const k = [R(), num('l2A'), F(), S()].join(); if (k !== key) { key = k; D = M.decay(R(), num('l2A') / 100, F(), S()); } return D; };
  const at = d => { const i = d.curve.findIndex(q => q.t >= d.TS); return d.curve[i < 0 ? d.curve.length - 1 : i].L; };
  const sim = reg($('#l2Cv'), {
    draw() {
      const { c, w, h } = fit(this.cv), d = st(), L = 44, Rr = w - 14, T = 34, B = h - 44, tm = d.span, X = v => L + (Rr - L) * v / tm, Y = v => T + (B - T) * v / -60;
      let x = L; for (const [k, col] of [['ray', C.gold], ['sab', C.cyan], ['eyr', C.violet]]) { say(c, t('ch3.cv.' + k), x, 14, col); x += c.measureText(t('ch3.cv.' + k)).width + 18; }
      for (const v of [0, -20, -40, -60]) { line(c, [[L, Y(v)], [Rr, Y(v)]], C.grid, 1); say(c, fmt(v), L - 7, Y(v), C.mute, 'right'); }
      c.save(); c.beginPath(); c.rect(L, T - 2, Rr - L, B - T + 4); c.clip();
      line(c, [[X(0), Y(0)], [X(d.TS), Y(-60)]], C.cyan, 2, [7, 5]); line(c, [[X(0), Y(0)], [X(d.TE), Y(-60)]], C.violet, 2, [3, 4]);
      const p = d.curve.filter(q => q.L > -75).map(q => [X(q.t), Y(q.L)]); line(c, p, C.gold, 3); c.restore();
      line(c, [[L, B], [Rr, B]], C.line, 1); const p10 = Math.pow(10, Math.floor(Math.log10(tm / 4))), stp = [1, 2, 5, 10].map(q => q * p10).find(q => tm / q <= 5), dg = Math.max(0, -Math.floor(Math.log10(stp) + 1e-9)); for (let v = 0; v <= tm * 0.98; v += stp) say(c, fmt(v, dg), X(v), B + 12, C.mute, 'center'); say(c, t('ch3.cv.x'), Rr, B + 30, C.mute, 'right');
    },
    text() {
      const d = st(), hang = F() && S(), drop = Math.max(-60, at(d)), rel = 100 * (d.TS / d.T - 1);
      put('#l2Ao', t('u.pct', { v: fmt(100 * d.mean, 0) })); put('#l2T', hang ? t('ch3.val.none') : secs(d.T)); put('#l2S', secs(d.TS)); put('#l2E', secs(d.TE)); put('#l2P', drop <= -60 ? t('ch3.val.over') : dbs(drop));
      putHTML('#l2Say', t('ch3.say.' + (hang ? 'hang' : Math.abs(rel) < 5 ? 'fit' : rel > 0 ? 'long' : 'short'), { p: fmt(Math.abs(rel), 0), t: secs(d.T), s: secs(d.TS), d: fmt(-drop, 0) }) + (F() && d.aF >= 1 ? ' ' + t('ch3.say.cap', { a: fmt(100 * d.mean, 0) }) : ''));
    }
  });
  let wait = 0; const go = () => { sim.text(); sim.dirty = true; };
  R = group(['l2box', 'l2class', 'l2hall'], go); F = toggle('l2Fl', go); S = toggle('l2M', go); onIn(['l2A'], () => { clearTimeout(wait); wait = setTimeout(go, 40); }); /* counting takes a moment on a phone: wait until the slider rests */ langHooks.push(() => sim.text());
}

/* ───────── lab 3 (ch4): notes running into each other ───────── */
{
  let D, pl, Q = null, key = '', wait = 0; const st = () => ({ T: num('l3T'), g: num('l3G') / 1000 });
  // picture and sound come from the same array
  const buf = () => { const s = st(), k = [s.T, s.g, D()].join(); if (k !== key) { key = k; const y = M.soundRun(s.T, s.g, D()); Q = { y, env: M.envelope(y, M.SR) }; } return Q; };
  const sim = reg($('#l3Cv'), {
    draw() {
      const { c, w, h } = fit(this.cv), s = st(), q = buf(), L = 40, R = w - 12, T = 34, B = h - 44, len = q.y.length / M.SR, X = v => L + (R - L) * v / len, Y = v => T + (B - T) * v / -50;
      say(c, t('ch4.cv.top'), 12, 14, C.ink);
      for (const v of [0, -20, -40]) { line(c, [[L, Y(v)], [R, Y(v)]], C.grid, 1); say(c, fmt(v), L - 6, Y(v), C.mute, 'right'); }
      const bw = (R - L) / q.env.length + 0.4; q.env.forEach(e => { const hh = Math.max(0, B - Y(Math.max(-50, e.L))); c.fillStyle = e.t < M.NOTES * s.g ? C.gold : C.violet; c.fillRect(X(e.t) - bw / 2, B - hh, bw, hh); });
      for (let i = 0; i < M.NOTES; i++) line(c, [[X(i * s.g), B], [X(i * s.g), B + 6]], C.cyan, 2);
      const a = calm.matches ? null : pl.where(); if (a != null) line(c, [[X(a * len), T - 6], [X(a * len), B]], C.ink, 1.6);
      line(c, [[L, B], [R, B]], C.line, 1); const step = len > 6 ? 2 : len > 2.5 ? 1 : 0.5; for (let v = 0; v <= len - step * 0.3; v += step) say(c, fmt(v, step < 1 ? 1 : 0), X(v), B + 15, C.mute, 'center'); say(c, t('ch4.cv.x'), R, B + 32, C.mute, 'right');
    },
    text() {
      const s = st(), d = D(), l = M.leftover(s.T, s.g), k = M.c80Room(s.T);
      put('#l3To', secs(s.T)); put('#l3Go', t('u.ms', { v: fmt(1000 * s.g) })); put('#l3L', d ? t('ch4.val.dry') : l < -60 ? t('ch4.val.gone') : dbs(l)); put('#l3C', d ? t('ch4.val.dry') : dbs(k, 1)); put('#l3B', d ? t('ch4.val.dry') : String(Math.ceil(s.T / s.g - 1e-9)));
      putHTML('#l3Say', d ? t('ch4.say.dry') : t('ch4.say.' + (l > 0 ? 'mud' : l > -10 ? 'blend' : 'clear'), { l: fmt(Math.abs(l)) }));
    }
  });
  const go = () => { sim.text(); clearTimeout(wait); wait = setTimeout(() => { sim.dirty = true; pl.refresh(); }, 110); };
  D = toggle('l3D', go); pl = mix(sim, AU.player('l3Play', () => ({ chs: [buf().y], sr: M.SR })));
  onIn(['l3T', 'l3G'], go); for (const [id, T] of [['l3p1', 0.3], ['l3p2', 2], ['l3p3', 6]]) $('#' + id).addEventListener('click', () => { $('#l3T').value = T; go(); }); langHooks.push(() => sim.text());
}

/* ───────── lab 4 (ch6): one reflection at two ears ───────── */
{
  let B, pl, Q = null, key = ''; const st = () => ({ a: num('l4A'), g: Math.pow(10, num('l4G') / 20), b: B() });
  const buf = () => { const s = st(), k = [s.a, s.g, s.b].join(); if (k !== key) { key = k; Q = M.soundEars(s.a, 0.02, s.b, s.g); } return Q; };
  const sim = reg($('#l4Cv'), {
    draw() {
      const { c, w, h } = fit(this.cv), s = st(), y = buf(), wide = w > 560, R = wide ? Math.min(h, w * 0.42) : 190, cx = wide ? R * 0.5 + 6 : w / 2, cy = wide ? h * 0.55 : 132, r = 22, len = wide ? R * 0.42 : 88;
      // the listener from behind, with the directions of the copies
      say(c, t('ch6.cv.head'), 12, 14, C.ink); c.fillStyle = C.grid; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill(); c.strokeStyle = C.mute; c.lineWidth = 2; c.stroke(); dot(c, cx - r, cy, 6, C.cyan); dot(c, cx + r, cy, 6, C.gold);
      const ray = q => { const f = s.a * Math.PI / 180, dx = q * Math.sin(f), dy = -Math.cos(f), x1 = cx + dx * (r + 12), y1 = cy + dy * (r + 12), x2 = cx + dx * len, y2 = cy + dy * len, n = Math.atan2(y1 - y2, x1 - x2); line(c, [[x2, y2], [x1, y1]], C.ink, 2.2); c.fillStyle = C.ink; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 - 10 * Math.cos(n + 0.45), y1 - 10 * Math.sin(n + 0.45)); c.lineTo(x1 - 10 * Math.cos(n - 0.45), y1 - 10 * Math.sin(n - 0.45)); c.fill(); };
      ray(1); if (s.b && s.a) ray(-1);
      // 12 ms of both signals, from the array that is played
      const x0 = wide ? R + 26 : 12, x1 = w - 12, T = wide ? 34 : 226, Bm = h - 40, md = (T + Bm) / 2, N = Math.round(0.012 * M.SR2), i0 = 30000; let mx = 1e-9; for (let i = 0; i < N; i++) mx = Math.max(mx, Math.abs(y[0][i0 + i]), Math.abs(y[1][i0 + i]));
      say(c, t('ch6.cv.l'), x0, wide ? 14 : 206, C.cyan); const lw = c.measureText(t('ch6.cv.l')).width; say(c, t('ch6.cv.r'), x0 + lw + 18, wide ? 14 : 206, C.gold);
      line(c, [[x0, md], [x1, md]], C.line, 1); [[0, C.cyan, 3.4], [1, C.gold, 1.7]].forEach(([k, col, lwid]) => line(c, Array.from({ length: N }, (_, i) => [x0 + (x1 - x0) * i / (N - 1), md - (Bm - T) / 2 * y[k][i0 + i] / mx]), col, lwid));
      say(c, t('ch6.cv.x'), x1, h - 16, C.mute, 'right');
    },
    text() {
      const s = st(), v = M.alike(s.a, 0.02, s.b, s.g); put('#l4Ao', t('u.deg', { v: s.a })); put('#l4Go', dbs(num('l4G')));
      put('#l4E', t('u.us', { v: fmt(1e6 * M.earGap(s.a)) })); put('#l4S', fmt(v, 2)); put('#l4U', t('u.pct', { v: fmt(100 * (1 - v)) }));
      putHTML('#l4Say', t('ch6.say.' + (s.a === 0 ? 'top' : v > 0.8 ? 'near' : 'side'), { v: fmt(v, 2) }));
    }
  });
  let wait = 0; const go = () => { sim.text(); cancelAnimationFrame(wait); wait = requestAnimationFrame(() => { sim.dirty = true; }); pl.refresh(); };
  B = toggle('l4B', go); pl = mix(sim, AU.player('l4Play', () => ({ chs: buf(), sr: M.SR2 }))); onIn(['l4A', 'l4G'], go); langHooks.push(() => sim.text());
}

/* ───────── lab 5 (ch8): a hall filling up ───────── */
{
  let K; const N = 2000, st = () => M.house(N, num('l5P'), num('l5S'), K() === 'soft');
  const sim = reg($('#l5Cv'), {
    draw() {
      const { c, w, h } = fit(this.cv), soft = K() === 'soft', q = st(), L = 40, R = w - 14, T = 36, B = h - 44, top = q.empty > 6 ? 14 : 5, X = p => L + (R - L) * p / N, Y = v => B - (B - T) * v / top;
      say(c, t('ch8.cv.area'), L, 14, C.gold); const m = c.measureText(t('ch8.cv.area')).width; say(c, t('ch8.cv.head'), L + m + 18, 14, C.violet);
      for (let v = 0; v <= top; v += top > 6 ? 4 : 1) { line(c, [[L, Y(v)], [R, Y(v)]], C.grid, 1); say(c, String(v), L - 7, Y(v), C.mute, 'right'); }
      c.fillStyle = rgba(C.cyan, 0.14); c.fillRect(L, Y(2), R - L, Y(1.7) - Y(2));
      line(c, Array.from({ length: 81 }, (_, i) => { const p = N * i / 80; return [X(p), Y(M.house(N, p, num('l5S'), soft).T)]; }), C.gold, 2.6);
      dot(c, X(N), Y(q.heads), 6, C.violet); dot(c, X(q.p), Y(q.T), 7, C.ink); dot(c, X(q.p), Y(q.T), 4, C.gold);
      line(c, [[L, B], [R, B]], C.line, 1); for (const p of w < 420 ? [0, 1000, 2000] : [0, 500, 1000, 1500, 2000]) say(c, fmt(p), X(p), B + 12, C.mute, p === 2000 ? 'right' : 'center'); say(c, t('ch8.cv.x'), R, B + 30, C.mute, 'right');
    },
    text() {
      const q = st(), soft = K() === 'soft', d = 100 * (q.heads / q.full - 1); put('#l5Po', fmt(num('l5P'))); put('#l5So', t('u.m2', { v: fmt(num('l5S'), 2) }));
      put('#l5T', secs(q.T)); put('#l5E', secs(q.empty)); put('#l5F', secs(q.full)); put('#l5H', secs(q.heads));
      putHTML('#l5Say', t('ch8.say.' + (soft ? 'soft' : 'wood'), { e: fmt(q.empty, 1), f: fmt(q.full, 1), r: fmt(q.empty / q.full, 1) }) + ' ' + t('ch8.say.' + (Math.abs(d) < 3 ? 'same' : d > 0 ? 'less' : 'more'), { h: fmt(q.heads, 1) }));
    }
  });
  const go = () => { sim.text(); sim.dirty = true; }; K = group(['l5wood', 'l5soft'], go); onIn(['l5P', 'l5S'], go); langHooks.push(() => sim.text());
}

applyLang();
requestAnimationFrame(frameLoop);
window.__essayReady = true;
})();
