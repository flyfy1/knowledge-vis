/* How poems keep time: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.PoemModels, D = window.PoemData;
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
  for (const s of sims) { if (s.vis && s.step) s.step(now); if (s.vis && s.dirty) { s.dirty = false; s.draw(); s.cvs.forEach(cv => { if (cv.__vis) cv.dataset.drawn = String(1 + Number(cv.dataset.drawn || 0)); }); } }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));


const seg2 = (c, a, b, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; if (dash) c.setLineDash(dash); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); if (dash) c.setLineDash([]); };
const label = (c, s, x, y, col, al) => { c.font = FONT; c.fillStyle = col; c.textAlign = al || 'left'; c.fillText(s, x, y); };
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const path = (c, pts, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); };

/* ───────── helpers shared by the labs ───────── */
const LEVEL = '<path d="M3 11H25" stroke="#63c7e6" stroke-width="5"/>', SLASH = '<path d="M8 19L20 3" stroke="#e9b949" stroke-width="5"/>';
const markSvg = k => `<svg viewBox="0 0 28 22" width="22" height="17" aria-hidden="true" focusable="false">${k === 'P' ? LEVEL : SLASH}</svg>`;
const words = w => w.map(k => t(k === 'P' ? 'u.l' : 'u.o')).join(effLang() === 'zh' ? '' : ' ');
const sp = () => (effLang() === 'en' ? ' ' : '');
const two = x => { const k = Math.pow(10, Math.max(0, Math.floor(Math.log10(x)) - 1)); return Math.round(x / k) * k; };
/* a chance in words: a percentage when it is large, otherwise 1 in N with two leading figures */
function odds(p) {
  if (p >= 0.1) return u('pct', fmt(100 * p));
  const N = two(1 / p), g = (v, unit) => fmt(v / unit, v / unit < 10 && (v / unit) % 1 ? 1 : 0), key = N < 1e6 ? 'onein' : N < 1e8 ? 'mid' : N < 1e9 ? 'big' : N < 1e12 ? 'vast' : 'huge';
  const zh = effLang() === 'zh', unit = { onein: 1, mid: zh ? 1e4 : 1e6, big: zh ? 1e8 : 1e6, vast: zh ? 1e8 : 1e9, huge: 1 }[key];
  return t('u.' + key, { v: g(N, unit) });
}

/* ───────── sound: short tones made on the device, only after a press ─────────
   A score is { ev: [{ at: seconds, hi: strong or level?, len }], len }. The same clock moves the marker when sound is unavailable. */
const AU = (() => {
  let ctx = null, cur = null; const log = [];
  const now = () => (cur && cur.audio ? ctx.currentTime : performance.now() / 1000);
  function tone(e, at, bus) {
    const o = ctx.createOscillator(), g = ctx.createGain(), len = e.len;
    o.type = e.kind === 'tone' ? 'sine' : 'triangle'; o.frequency.setValueAtTime(e.f0, at); if (e.f1 !== e.f0) o.frequency.linearRampToValueAtTime(e.f1, at + len);
    g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(e.g, at + 0.008); g.gain.setValueAtTime(e.g, at + len * 0.6); g.gain.exponentialRampToValueAtTime(0.0001, at + len);
    o.connect(g); g.connect(bus); o.start(at); o.stop(at + len + 0.02);
  }
  function stop() {
    if (!cur) return; const c = cur; cur = null; clearTimeout(c.timer);
    if (c.bus) { c.bus.gain.setValueAtTime(1, ctx.currentTime); c.bus.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.02); setTimeout(() => c.bus.disconnect(), 80); }
    c.p.ui(); if (c.p.onStop) c.p.onStop();
  }
  function start(p) {
    stop();
    if (!ctx) { const AC = window.AudioContext || window.webkitAudioContext; try { ctx = AC ? new AC() : null; } catch (e) { ctx = null; } }
    const score = p.score(), me = cur = { p, score, audio: false, bus: null, t0: null, timer: 0 }; p.ui();
    const go = audio => {
      if (cur !== me || me.t0 != null) return; me.audio = audio; me.t0 = now() + 0.08;
      if (audio) { me.bus = ctx.createGain(); me.bus.connect(ctx.destination); score.ev.forEach(e => tone(e, me.t0 + e.at, me.bus)); }
      log.push({ id: p.id, audio, n: score.ev.length }); me.timer = setTimeout(() => { if (cur === me) stop(); }, (score.len + 0.15) * 1000);
    };
    if (!ctx) go(false); else if (ctx.state === 'running') go(true); else { ctx.resume().then(() => go(true), () => go(false)); setTimeout(() => go(false), 700); }
  }
  function player(id, playKey, score, onStop) {
    const btn = document.getElementById(id), p = { id, score, onStop };
    p.on = () => !!cur && cur.p === p;
    p.where = () => (p.on() && cur.t0 != null ? now() - cur.t0 : null);
    p.stop = () => { if (p.on()) stop(); };
    p.ui = () => { btn.setAttribute('aria-pressed', String(p.on())); btn.textContent = t(p.on() ? 'au.stop' : playKey); };
    btn.addEventListener('click', () => (p.on() ? stop() : start(p))); langHooks.push(p.ui); return p;
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  window.__poemAudio = () => ({ ctx: !!ctx, playing: cur ? cur.p.id : null, log: log.slice() }); // read-only view for the tests
  return { player };
})();
const STRESS = s => (s ? { kind: 'beat', f0: 520, f1: 500, g: 0.32 } : { kind: 'beat', f0: 330, f1: 325, g: 0.13 });
const LEVELS = k => (k === 'P' ? { kind: 'tone', f0: 330, f1: 330, g: 0.22, len: 0.36 } : { kind: 'tone', f0: 300, f1: 215, g: 0.24, len: 0.17 });
/* moves an outline from item to item; only touches the page when the item changes */
function follow(p, root, sel, at) {
  let last = -1;
  const tick = () => { const w = p.where(); let i = -1; if (w != null) { const s = at(); for (let k = 0; k < s.length && s[k] <= w; k++) i = k; } if (i !== last) { const L = $$(root + ' ' + sel); if (L[last]) L[last].classList.remove('at'); if (L[i]) L[i].classList.add('at'); last = i; } if (p.on()) requestAnimationFrame(tick); else { $$(root + ' .at').forEach(e => e.classList.remove('at')); last = -1; } };
  return () => requestAnimationFrame(tick);
}

/* ───────── ch3: scan a line ───────── */
(() => {
  if (!$('#c3S')) return;
  let L = M.LINES[0], m = M.guess(L), k = -1;
  const list = () => M.readings(L).filter(M.usual);
  function build() {
    const f = M.feet(m), bad = M.conflicts(L, m), act = document.activeElement, back = act && act.dataset && act.dataset.y;
    $('#c3S').innerHTML = f.map((x, i) => `<span class="ft"><span class="pr">${[2 * i, 2 * i + 1].map(j => { const s = L.s[j]; return `<button type="button" lang="en" class="sy${M.isFree(s[2]) ? '' : ' fix'}${bad.includes(j) ? ' no' : ''}" data-y="${j}" aria-pressed="${!!m[j]}"><span>${s[0]}${s[1] ? '' : '·'}</span><i></i></button>`; }).join('')}</span><small>${t('ch3.foot.' + x)}</small></span>`).join('');
    $$('#c3S .sy').forEach((e, j) => e.setAttribute('aria-label', t('ch3.syl.aria', { s: L.s[j][0], i: j + 1, v: t(m[j] ? 'ch3.v.s' : 'ch3.v.w') })));
    if (back != null) { const e = $(`#c3S [data-y="${back}"]`); if (e) e.focus({ preventScroll: true }); }
    const R = M.readings(L), U = R.filter(M.usual).length, strict = M.strict(m), usual = M.usual(m), turned = m[0] === 1 && m[1] === 0;
    const heavy = [0, 2, 4, 6, 8].filter(i => m[i] && !(i === 0 && turned)).length, diff = turned ? 1 + [3, 5, 7, 9].filter(i => !m[i]).length : [1, 3, 5, 7, 9].filter(i => !m[i]).length;
    put('#c3B', String(m.reduce((a, b) => a + b, 0))); put('#c3U', t('ch3.read.uv', { n: fmt(R.length), u: U })); put('#c3C', String(bad.length));
    put('#c3Src', t('ch3.src.' + L.id));
    putHTML('#c3Say', t('ch3.say.' + (strict ? 'strict' : usual ? 'usual' : 'heavy'), { d: diff, o: heavy, x: bad.length ? t('ch3.say.conf', { c: bad.length }) : '' }));
  }
  const p = AU.player('c3Play', 'au.play', () => ({ ev: m.map((s, i) => ({ at: i * 0.34, len: s ? 0.24 : 0.14, ...STRESS(s) })), len: 3.6 }));
  const run = follow(p, '#c3S', '.sy', () => m.map((_, i) => i * 0.34)); $('#c3Play').addEventListener('click', run);
  const set = (v, i) => { p.stop(); m = v; k = i == null ? -1 : i; build(); };
  $('#c3L').addEventListener('change', e => { L = M.LINES.find(x => x.id === e.target.value); set(M.guess(L)); });
  $('#c3S').addEventListener('click', e => { const b = e.target.closest('.sy'); if (!b) return; const j = Number(b.dataset.y), v = m.slice(); v[j] = v[j] ? 0 : 1; set(v); });
  $('#c3Guess').addEventListener('click', () => set(M.guess(L))); $('#c3Strict').addEventListener('click', () => set(M.STRICT.slice()));
  $('#c3Next').addEventListener('click', () => { const l = list(); let i = k; if (i < 0) i = l.findIndex(x => x.join() === m.join()); i = (i + 1) % l.length; set(l[i].slice(), i); });
  langHooks.push(build); build();
})();

/* ───────── ch4: build a regulated poem ───────── */
(() => {
  if (!$('#c4P')) return;
  let seq = [];
  const n = () => Number(radio('c4n')), len = () => Number(radio('c4l')), pat = k => M.lineOf(k, n());
  $('#c4P').innerHTML = M.NAMES.map(k => `<button type="button" class="btn" data-k="${k}"><span></span><span class="mk"></span></button>`).join('');
  function sync() {
    const N = len(), S = n(), full = seq.length >= N, left = M.poems(N, S, seq).length, br = seq.map((k, i) => M.breaks(k, i, seq[i - 1], S)), bad = br.filter(b => b.length).length;
    $$('#c4P .btn').forEach(b => { const k = b.dataset.k; b.disabled = full; b.children[0].textContent = t('ch4.type.' + k); b.children[1].innerHTML = pat(k).map(markSvg).join(''); b.setAttribute('aria-label', t('ch4.pick', { i: Math.min(N, seq.length + 1), k: t('ch4.type.' + k), w: words(pat(k)) })); });
    $('#c4R').innerHTML = seq.map((k, i) => `<li class="${br[i].length ? 'bad' : ''}" aria-label="${t('ch4.row', { i: i + 1, k: t('ch4.type.' + k), w: words(pat(k)) })}"><span>${i + 1}</span><span class="mk">${pat(k).map(markSvg).join('')}</span><em>${br[i].length ? br[i].map(x => t('ch4.br.' + x)).join(effLang() === 'zh' ? '；' : '; ') : t('ch4.fine')}</em></li>`).join('');
    $('#c4Undo').disabled = !seq.length; $('#c4Auto').disabled = full || !left;
    const all = Math.pow(4, N); put('#c4K', t('ch4.k', { k: seq.length, n: N })); put('#c4Left', fmt(left)); put('#c4All', fmt(all));
    const st = !seq.length ? 'start' : full ? bad ? 'doneBad' : 'done' : bad ? 'bad' : 'go', nx = full || bad ? [] : M.follow(seq.length, seq[seq.length - 1], S);
    putHTML('#c4Say', t('ch4.say.' + st, { l: left, b: bad, a: fmt(all), x: nx.map(k => t('ch4.type.' + k)).join(' / ') }));
  }
  $('#c4P').addEventListener('click', e => { const b = e.target.closest('.btn'); if (b && seq.length < len()) { seq.push(b.dataset.k); sync(); } });
  $('#c4Undo').addEventListener('click', () => { seq.pop(); sync(); }); $('#c4Clear').addEventListener('click', () => { seq = []; sync(); });
  $('#c4Auto').addEventListener('click', () => { const w = M.poems(len(), n(), seq)[0]; if (w) { seq = w; sync(); } });
  onRadio('c4n', sync); onRadio('c4l', () => { seq = seq.slice(0, len()); sync(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch6: one poem, two sets of sounds ───────── */
(() => {
  if (!$('#c6Poem')) return;
  const MARKS = 'āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ', V = 'aeiouv';
  const pin = (s, n) => { const i = s.search(/a|e/) >= 0 ? s.search(/a|e/) : s.includes('ou') ? s.indexOf('o') : s.search(/[aeiouv](?![aeiouv])/); return (s.slice(0, i) + MARKS[V.indexOf(s[i]) * 4 + n - 1] + s.slice(i + 1)).replace(/v/g, 'ü'); };
  let sel = null, P, J;
  const how = () => radio('c6h'), poem = () => D.poems.find(x => x.id === $('#c6P').value);
  function info() {
    if (!sel) { put('#c6Info', t('ch6.pickone')); $('#c6Info').__h = null; return; }
    const x = P.lines[sel[0]][sel[1]], mk = J.marks[sel[0]][sel[1]], s = sp();
    putHTML('#c6Info', t('ch6.info', { c: `<b lang="zh">${x[0]}</b>`, y: pin(x[1], x[2]), a: t('ch6.cls.' + x[3]), b: t('ch6.now', { n: x[2] }), two: x[4] ? t('ch6.two', { v: t(x[3] === 'P' ? 'ch6.lg.l' : 'ch6.lg.o') }) + s : '', m: t('ch6.mk.' + mk) + s, lost: x[3] !== 'P' && x[2] <= 2 ? t('ch6.lost') : '' }));
  }
  function sync() {
    P = poem(); const h = how(), A = M.judge(P.lines, 'then'), B = M.judge(P.lines, 'now'); J = h === 'now' ? B : A;
    const w = P.lines[0].length, act = document.activeElement, back = act && act.dataset && act.dataset.c;
    $('#c6Poem').className = 'poem' + (w === 7 ? ' w7' : P.lines.length > 4 ? ' two' : '');
    $('#c6Poem').innerHTML = P.lines.map((l, i) => `<div class="ln" lang="zh">${l.map((x, j) => { const k = J.marks[i][j]; return `<button type="button" class="hz ${J.T[i][j] === 'P' ? 'l' : 'o'}${x[3] === 'R' ? ' ru' : ''}${k === 'off' ? ' xx' : k === 'ok' ? '' : ' fr'}${sel && sel[0] === i && sel[1] === j ? ' sel' : ''}" data-c="${i}-${j}">${x[0]}<small>${pin(x[1], x[2])}</small>${markSvg(J.T[i][j])}${x[4] ? '<u></u>' : ''}</button>`; }).join('')}</div>`).join('');
    if (back) { const e = $(`#c6Poem [data-c="${back}"]`); if (e) e.focus({ preventScroll: true }); }
    const all = P.lines.flat(), r = all.filter(x => x[3] === 'R').length, k = all.filter(M.LEVELNOW).length, c = J.c;
    put('#c6Ok', `${c.ok} / ${J.n}`); put('#c6Fr', String(c.free + c.special + c.bend + c.rescue)); put('#c6Off', String(c.off)); put('#c6R', t('ch6.read.rv', { r, k }));
    const st = h === 'then' ? A.c.off || A.broken ? 'odd' : 'clean' : B.c.off > A.c.off || B.broken > A.broken ? 'now' : k ? 'nowsame' : 'nowsame0';
    putHTML('#c6Say', t('ch6.say.' + st, { x: c.off, l: J.broken, x0: A.c.off, k, y: B.broken !== A.broken ? t('ch6.say.links', { l0: A.broken, l: B.broken }) + sp() : '' })); info();
  }
  const flat = () => { const out = []; let at = 0; J.T.forEach(l => { l.forEach((k, j) => { out.push([at, k]); at += j === l.length - 4 ? 0.56 : 0.42; }); at += 0.35; }); return { ev: out, len: at }; };
  const p = AU.player('c6Play', 'ch6.btn.play', () => { const f = flat(); return { ev: f.ev.map(([at, k]) => ({ at, ...LEVELS(k) })), len: f.len }; });
  const run = follow(p, '#c6Poem', '.hz', () => flat().ev.map(e => e[0])); $('#c6Play').addEventListener('click', run);
  $('#c6P').addEventListener('change', () => { p.stop(); sel = null; sync(); }); onRadio('c6h', () => { p.stop(); sync(); });
  $('#c6Poem').addEventListener('click', e => { const b = e.target.closest('.hz'); if (!b) return; sel = b.dataset.c.split('-').map(Number); $$('#c6Poem .sel').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); info(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch8: metre by accident ───────── */
(() => {
  const cv1 = $('#c8Cv1'), cv2 = $('#c8Cv2'); if (!cv1) return;
  const g = () => ({ l: radio('c8l'), h: radio('c8h'), p: num('c8P') / 100, n: num('c8N') });
  const REAL = { en: ['alice', 0.403], zh: ['cry', 0.285] }, real = (l, h) => { const d = M.PROSE[REAL[l][0]]; return d[h] / d.n; };
  function sync() {
    const { l, h, p, n } = g(), a = M.chance(l, h, p, 1), b = M.chance(l, h, p, n);
    put('#c8Pl', t(l === 'en' ? 'ch8.ctl.pe' : 'ch8.ctl.pz')); put('#c8Po', u('pct', fmt(100 * p))); put('#c8No', String(n));
    put('#c8A', odds(a)); put('#c8Bl', t('ch8.read.all', { n })); put('#c8B', odds(b)); put('#c8D', u('pct', fmt(100 * real(l, h), 1)));
    putHTML('#c8Say', t('ch8.say.' + (n === 1 ? 'one' : 'many'), { a: odds(a), b: odds(b), n }));
  }
  const S = reg([cv1, cv2], { draw() {
    const { l, h, p, n } = g(), col = C.gold;
    { const { c, w, h: H } = fit(cv1), rl = real(l, h), pts = Array.from({ length: 36 }, (_, i) => 0.25 + i / 100), top = 1.18 * Math.max(rl, ...pts.map(x => M.chance(l, h, x, 1))), X = v => 50 + (v - 0.25) / 0.35 * (w - 70), Y = v => H - 44 - v / top * (H - 62);
      const step = [0.0005, 0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2].find(s => top / s <= 4);
      for (let v = 0; v <= top; v += step) { seg2(c, [46, Y(v)], [w - 12, Y(v)], C.grid, 1); label(c, fmt(100 * v, step < 0.001 ? 2 : step < 0.01 ? 1 : 0) + '%', 42, Y(v), C.mute, 'right'); }
      for (const v of [0.3, 0.4, 0.5, 0.6]) label(c, fmt(100 * v) + '%', X(v), H - 32, C.mute, 'center');
      seg2(c, [X(p), 14], [X(p), H - 44], C.mute, 1, [3, 4]); path(c, pts.map(x => [X(x), Y(M.chance(l, h, x, 1))]), col, 2.5);
      dot(c, X(REAL[l][1]), Y(rl), 5, C.cyan); dot(c, X(p), Y(M.chance(l, h, p, 1)), 5, col); label(c, t(l === 'en' ? 'ch8.cv1.xe' : 'ch8.cv1.xz'), w - 12, H - 12, C.mute, 'right'); }
    { const { c, w, h: H } = fit(cv2), max = l === 'en' ? 14 : 8, v = Array.from({ length: max }, (_, i) => Math.log10(M.chance(l, h, p, i + 1))), low = Math.floor(v[max - 1]), step = Math.max(1, Math.ceil(-low / 4)), X = i => 62 + (i - 1) / (max - 1) * (w - 84), Y = e => 16 + e / low * (H - 66);
      for (let e = 0; e >= low; e -= step) { seg2(c, [58, Y(e)], [w - 12, Y(e)], C.grid, 1); label(c, e === 0 ? '1' : '10', e === 0 ? 52 : 34, Y(e), C.mute, 'right'); if (e) { c.font = FONT.replace('12px', '11px'); c.textAlign = 'left'; c.fillText('−' + -e, 35, Y(e) - 6); } }
      for (let i = 1; i <= max; i += max > 8 && w < 420 ? 2 : 1) label(c, String(i), X(i), H - 34, C.mute, 'center');
      path(c, v.map((e, i) => [X(i + 1), Y(e)]), C.dimfill, 2); v.forEach((e, i) => dot(c, X(i + 1), Y(e), i + 1 === n ? 6 : 3.5, i + 1 === n ? col : C.mute)); label(c, t('ch8.cv2.x'), w - 12, H - 12, C.mute, 'right'); }
  } });
  const go = () => { sync(); S.dirty = true; };
  onRadio('c8l', () => { const z = radio('c8l') === 'zh', N = $('#c8N'); N.max = z ? 8 : 14; if (Number(N.value) > Number(N.max)) N.value = N.max; $('#c8P').value = z ? 50 : 40; go(); });
  onRadio('c8h', go); onIn(['c8P', 'c8N'], go); langHooks.push(sync); sync();
})();

/* ───────── ch9: from speech to metronome ───────── */
(() => {
  const cv = $('#c9Cv'); if (!cv) return;
  const L = () => M.TIMED.find(x => x.id === radio('c9l')), T = () => M.timing(L(), num('c9E') / 100, num('c9P'));
  const S = reg(cv, { step() { if (p.on()) S.dirty = true; }, draw() {
    const { c, w, h } = fit(cv), l = L(), d = T(), end = 4300, X = v => 12 + v / end * (w - 24), base = h * 0.5;
    for (let s = 0; s <= 4; s++) { seg2(c, [X(s * 1000), 12], [X(s * 1000), h - 30], C.grid, 1); label(c, u('s', s), X(s * 1000), h - 14, C.mute, s ? 'center' : 'left'); }
    l.s.forEach((x, i) => { const top = x[1] ? h * 0.16 : h * 0.36; c.fillStyle = x[1] ? C.gold : '#8b93a3'; c.fillRect(X(d.start[i]) + 1, top, Math.max(2, X(d.start[i] + d.dur[i]) - X(d.start[i]) - 2), base - top); });
    const next = d.next + d.lead, on = d.at.map(i => d.start[i]).concat(num('c9P') ? [next] : []);
    if (num('c9P')) { c.setLineDash([3, 4]); c.strokeStyle = C.gold; c.strokeRect(X(next) + 1, h * 0.16, X(M.STRONG) - X(0) - 2, base - h * 0.16); c.setLineDash([]); label(c, t('ch9.cv.next'), Math.min(X(next), w - 58), h * 0.16 - 10, C.mute); }
    on.slice(1).forEach((b, i) => { const a = on[i], y = base + 16 + (i % 2) * 34, m = (X(a) + X(b)) / 2; seg2(c, [X(a), y], [X(b), y], C.cyan, 2); seg2(c, [X(a), y - 5], [X(a), y + 5], C.cyan, 2); seg2(c, [X(b), y - 5], [X(b), y + 5], C.cyan, 2); label(c, fmt(b - a), m, y + 14, C.ink, 'center'); });
    const at = p.where(); if (at != null && at >= 0) seg2(c, [X(Math.min(end, at * 1000)), 8], [X(Math.min(end, at * 1000)), h - 30], C.red, 2);
  } });
  const p = AU.player('c9Play', 'au.play', () => { const l = L(), d = T(), ev = l.s.map((x, i) => ({ at: d.start[i] / 1000, len: Math.max(0.06, d.dur[i] / 1000 * 0.85), ...STRESS(x[1]) })); if (num('c9P')) { const a = (d.next + d.lead) / 1000; if (d.lead) ev.push({ at: d.next / 1000, len: 0.13, ...STRESS(0) }); ev.push({ at: a, len: 0.25, ...STRESS(1) }); } return { ev, len: (num('c9P') ? d.next + d.lead + M.STRONG : d.total) / 1000 }; }, () => { S.dirty = true; });
  function sync() {
    const l = L(), e = num('c9E') / 100, q = num('c9P'), d = T(), lo = Math.min(...d.gaps), hi = Math.max(...d.gaps), base = M.timing(l, 0, 0), k = d.dur.map((x, i) => x / base.dur[i]);
    put('#c9Eo', u('pct', fmt(100 * e))); put('#c9Po', u('ms', fmt(q))); putHTML('#c9T', l.s.map(x => (x[1] ? `<strong>${x[0]}</strong>` : x[0])).join(' '));
    put('#c9M', u('ms', fmt(d.mean))); put('#c9R', t('ch9.range', { a: fmt(lo), b: fmt(hi) })); put('#c9C', u('pct', fmt(100 * d.cv)));
    const st = base.cv < 1e-9 ? 'even0' : e === 0 ? 'raw' : e === 1 ? 'full' : 'mid', pc = x => u('pct', fmt(100 * x));
    putHTML('#c9Say', t('ch9.say.' + st, { r: fmt(hi / lo, 1), e: pc(e), s: pc(Math.min(...k)), l: pc(Math.max(...k)) }) + (q ? sp() + t('ch9.say.pause', { o: fmt(d.over), q: fmt(d.over / d.mean, 1) }) : ''));
  }
  const go = () => { p.stop(); sync(); S.dirty = true; };
  onRadio('c9l', go); onIn(['c9E', 'c9P'], go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
