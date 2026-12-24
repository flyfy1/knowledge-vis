/* Do animals have language: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.AnimalModels;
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

const setN = (id, v) => { document.getElementById(id).value = v; };
const pct = (x, d) => u('pct', fmt(100 * x, d));
const click = (id, fn) => document.getElementById(id).addEventListener('click', fn);

const deg = a => a * Math.PI / 180;
const arc = (c, x, y, r, a, b, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.arc(x, y, r, a, b); c.stroke(); };
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ───── ch2: read a dance ───── */
{
  let phase = 0, last = 0;
  const T = () => num('c2T'), A = () => num('c2A'), S = () => num('c2S');
  const comb = reg($('#c2Cv1'), { step(now) { const dt = Math.min(0.1, (now - (last || now)) / 1000); last = now; if (!calm.matches) { phase += dt; this.dirty = true; } }, draw() {
    const { c, w, h } = fit($('#c2Cv1')), x0 = w / 2, y0 = h / 2 + 8, L = Math.min(w, h) * 0.26, a = deg(A()), t = T();
    const dir = [Math.sin(a), -Math.cos(a)], nor = [Math.cos(a), Math.sin(a)];
    const at = (u, v) => [x0 + dir[0] * u + nor[0] * v, y0 + dir[1] * u + nor[1] * v];
    seg2(c, [x0, 34], [x0, h - 14], C.mute, 1, [4, 4]); label(c, t2('up'), x0, 18, C.mute, 'center');
    const loop = s => Array.from({ length: 31 }, (_, i) => { const q = Math.PI * i / 30; return at(L * Math.cos(q), s * L * 0.95 * Math.sin(q)); });
    path(c, loop(1), C.dimfill, 2); path(c, loop(-1), C.dimfill, 2);
    seg2(c, at(-L, 0), at(L, 0), C.gold, 3); const tip = at(L, 0); path(c, [at(L - 9, -7), tip, at(L - 9, 7)], C.gold, 3);
    const back = 1.4, cyc = 2 * (t + back); let p = calm.matches ? t / 2 : phase % cyc; const side = p < t + back ? 1 : -1; if (side < 0) p -= t + back;
    let pos; if (p < t) { const wig = calm.matches ? 0 : 3 * Math.sin(phase * 9); pos = at(-L + 2 * L * p / t, wig); } else { const q = Math.PI * (p - t) / back; pos = at(L * Math.cos(q), side * L * 0.95 * Math.sin(q)); }
    dot(c, pos[0], pos[1], 6, C.ink);
  } });
  const t2 = k => t('ch2.cv.' + k);
  const map = reg($('#c2Cv2'), { draw() {
    const { c, w, h } = fit($('#c2Cv2')), x0 = w / 2, y0 = h / 2, R = Math.min(w, h) / 2 - 26, k = R / 5, hd = deg(M.heading(S(), A())), at = (q, r) => [x0 + Math.sin(q) * r, y0 - Math.cos(q) * r];
    for (let i = 1; i <= 5; i++) arc(c, x0, y0, i * k, 0, 7, C.grid, 1);
    label(c, t2('n'), x0, 12, C.mute, 'center');
    const sun = at(deg(S()), R + 12); seg2(c, [x0, y0], at(deg(S()), R), C.mute, 1, [4, 4]); dot(c, sun[0], sun[1], 8, '#f0a060');
    const d = M.reach(radio('c2k'), T());
    c.fillStyle = 'rgba(233,185,73,.16)'; c.beginPath(); c.moveTo(x0, y0); c.arc(x0, y0, R, hd - Math.PI / 2 - deg(11.7), hd - Math.PI / 2 + deg(11.7)); c.fill();
    seg2(c, [x0, y0], at(hd, R), C.dimfill, 1);
    for (const q of ['vf', 'sch', 'new']) { const p = at(hd, M.reach(q, T()) * k); dot(c, p[0], p[1], 4, C.cyan); }
    const p = at(hd, d * k); dot(c, p[0], p[1], 7, C.gold); dot(c, x0, y0, 5, C.ink);
  } });
  function text() {
    const a = A(), hd = M.heading(S(), a), ds = ['vf', 'sch', 'new'].map(q => M.reach(q, T()));
    put('#c2Ao', a === 0 ? t('ch2.up') : Math.abs(a) === 180 ? t('ch2.down') : t(a < 0 ? 'ch2.left' : 'ch2.right', { a: Math.abs(a) })); put('#c2To', u('s', fmt(T(), 1))); put('#c2So', t('ch2.dir.' + M.compass(S())));
    put('#c2D', t('ch2.dir.' + M.compass(hd)) + ' ' + u('deg', fmt(hd))); put('#c2K', u('km', fmt(M.reach(radio('c2k'), T()), 1))); put('#c2R', u('km', `${fmt(Math.min(...ds), 1)}–${fmt(Math.max(...ds), 1)}`));
    putHTML('#c2Say', t('ch2.say.' + (a === 0 ? 'sun' : Math.abs(a) === 180 ? 'away' : a < 0 ? 'left' : 'right'), { a: Math.abs(a), d: t('ch2.dir.' + M.compass(hd)), k: fmt(M.reach(radio('c2k'), T()), 1) }));
    comb.dirty = map.dirty = true;
  }
  onIn(['c2A', 'c2T', 'c2S'], text); onRadio('c2k', text); langHooks.push(text);
}

/* ───── ch3: bits ───── */
{
  const s = reg($('#c3Cv'), { draw() {
    const { c, w, h } = fit($('#c3Cv')), x0 = w / 2, y0 = h / 2, R = Math.min(w, h) / 2 - 12, range = num('c3R') * 1000;
    const wa = 2 * Math.PI / 2 ** M.dirBits(num('c3A')), wr = R / 2 ** M.distBits(num('c3D'), range), mid = M.MEAN / range * R, q = deg(-50);
    c.fillStyle = '#1b2130'; c.beginPath(); c.arc(x0, y0, R, 0, 7); c.fill(); arc(c, x0, y0, R, 0, 7, C.line, 1.5);
    c.fillStyle = 'rgba(99,199,230,.16)'; c.beginPath(); c.moveTo(x0, y0); c.arc(x0, y0, R, q - wa / 2, q + wa / 2); c.fill();
    const lo = Math.min(R - wr, Math.max(0, mid - wr / 2)), hi = lo + Math.max(1.5, wr); c.fillStyle = C.gold; c.beginPath(); c.arc(x0, y0, hi, q - wa / 2, q + wa / 2); c.arc(x0, y0, lo, q + wa / 2, q - wa / 2, true); c.fill();
    dot(c, x0, y0, 5, C.ink);
  } });
  function text() {
    const a = M.dirBits(num('c3A')), d = M.distBits(num('c3D'), num('c3R') * 1000), n = 2 ** (a + d);
    put('#c3Ao', '±' + u('deg', num('c3A'))); put('#c3Do', '±' + u('m', num('c3D'))); put('#c3Ro', u('km', num('c3R')));
    put('#c3X', u('bits', fmt(a, 1))); put('#c3Y', u('bits', fmt(d, 1))); put('#c3Z', u('bits', fmt(a + d, 1))); put('#c3N', t('ch3.one', { n: fmt(n) }));
    putHTML('#c3Say', t('ch3.say', { b: fmt(a + d, 1), n: fmt(n), a: fmt(360 / 2 ** a), m: fmt(Math.round(num('c3R') * 1000 / 2 ** d / 10) * 10) })); s.dirty = true;
  }
  onIn(['c3A', 'c3D', 'c3R'], text); langHooks.push(text);
  click('c3P', () => { setN('c3A', 12); setN('c3D', 150); setN('c3R', 14); text(); });
}

/* ───── ch4: whom to believe ───── */
{
  let seed = 4, r = null;
  const s = reg($('#c4Cv'), { draw() {
    const { c, w, h } = fit($('#c4Cv')), L = 46, R = w - 14, top = 16, bot = h - 34, X = i => L + i / M.CALLS * (R - L), Y = v => bot - v * (bot - top), cut = num('c4C') / 100, knows = radio('c4k') === 'who';
    for (const v of [0, 0.5, 1]) { seg2(c, [L, Y(v)], [R, Y(v)], C.grid, 1); label(c, u('pct', fmt(100 * v)), L - 6, Y(v), C.mute, 'right'); }
    for (const v of [0, 20, 40, 60]) label(c, String(v), X(v), bot + 12, C.mute, v === 60 ? 'right' : 'center'); label(c, t('ch4.cv.x'), (L + R) / 2, bot + 26, C.mute, 'center');
    seg2(c, [L, Y(cut)], [R, Y(cut)], C.red, 1.5, [6, 4]);
    const pts = i => [[X(0), Y(0.5)]].concat(r.line[i].map((v, n) => [X(n + 1), Y(v)]));
    if (knows) { path(c, pts(0), C.cyan, 2.5); path(c, pts(1), C.gold, 2.5); } else path(c, pts(0), C.green, 2.5);
  } });
  function text() {
    const a = num('c4A') / 100, b = num('c4B') / 100, cut = num('c4C') / 100, knows = radio('c4k') === 'who'; r = M.trust(a, b, cut, knows, seed); const o = M.trust(a, b, cut, !knows, seed);
    for (const i of ['A', 'B', 'C']) put(`#c4${i}o`, u('pct', num('c4' + i)));
    put('#c4N', fmt(r.needless)); put('#c4I', fmt(r.ignored)); put('#c4O', t('ch4.other', { n: o.needless, i: o.ignored }));
    $('#c4Lw').hidden = !knows; $('#c4Lp').hidden = knows;
    const e = r.end.map(v => fmt(100 * v, 1)), on = r.end.map(v => v >= cut), k = !knows ? (on[0] ? 'poolrun' : 'poolstay') : on[0] && on[1] ? 'both' : on[0] ? 'one' : on[1] ? 'two' : 'none';
    putHTML('#c4Say', t('ch4.say.' + k, { a: e[0], b: e[1], c: num('c4C') })); s.dirty = true;
  }
  onIn(['c4A', 'c4B', 'c4C'], text); onRadio('c4k', text); click('c4New', () => { seed++; text(); }); langHooks.push(text);
}

/* ───── ch5: three listeners ───── */
{
  const does = p => t('ch5.does.' + p.join(''));
  function text() {
    const who = radio('c5k'), J = M.judged(who), k = num('c5N'), ok = J.filter(x => x.ok).length;
    $('#c5L').innerHTML = J.map(x => `<li class="${x.ok ? 'ok' : 'no'}"><b>${t('ch5.call.' + x.s)}</b><span><small>${t('ch5.pred')}</small>${does(x.p)}</span><span><small>${t('ch5.seen')}</small>${does(x.seen)}</span><i>${t(x.ok ? 'u.yes' : 'u.no')}</i></li>`).join('');
    put('#c5No', t('ch5.kinds', { k })); put('#c5A', t('u.of', { a: ok, b: 6 })); put('#c5B', fmt(M.learned(who, k))); put('#c5C', fmt(M.messages(k)));
    putHTML('#c5Say', t('ch5.say.' + who, { l: fmt(M.learned(who, k)), m: fmt(M.messages(k)) }));
  }
  onIn(['c5N'], text); onRadio('c5k', text); langHooks.push(text);
}

/* ───── ch6: codas, drawn and (on a press) heard ───── */
{
  let ac = null, nodes = [], out = null, started = -1, len = 0;
  const now = () => (ac && started >= 0 ? ac.currentTime - started : -1);
  const list = () => M.clicks(radio('c6r'), num('c6T'), $('#c6O').checked);
  const s = reg($('#c6Cv'), { step() { if (started >= 0) { this.dirty = true; if (now() > len) started = -1; } }, draw() {
    const { c, w, h } = fit($('#c6Cv')), L = 18, R = w - 18, y = h - 40, X = v => L + v / 2 * (R - L), T = list();
    seg2(c, [L, y], [R, y], C.mute, 1.5); for (const v of [0, 0.5, 1, 1.5, 2]) { seg2(c, [X(v), y], [X(v), y + 5], C.mute, 1); label(c, u('s', fmt(v, 1)), X(v), y + 18, C.mute, v === 0 ? 'left' : v === 2 ? 'right' : 'center'); }
    T.forEach((v, i) => seg2(c, [X(v), y], [X(v), 26], $('#c6O').checked && i === T.length - 1 ? C.cyan : C.gold, 4));
    const p = now(); if (p >= 0 && p <= 2) seg2(c, [X(p), 12], [X(p), y], C.ink, 1.5);
  } });
  // fade what is sounding to silence before the sources stop, so that a change in mid-play makes no extra click
  const stop = () => { if (out && nodes.length) { const q = ac.currentTime; out.gain.setValueAtTime(out.gain.value, q); out.gain.linearRampToValueAtTime(0, q + 0.02); nodes.forEach(n => { try { n.stop(q + 0.03); } catch (e) { /* already over */ } }); } nodes = []; out = null; started = -1; };
  function play() {
    if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); window.__animalAudio = ac; }
    if (ac.resume) ac.resume(); stop();
    const buf = ac.createBuffer(1, Math.round(ac.sampleRate * 0.012), ac.sampleRate), d = buf.getChannelData(0), f = M.rng(9);
    for (let i = 0; i < d.length; i++) d[i] = (2 * f() - 1) * Math.exp(-i / (ac.sampleRate * 0.002)) * Math.min(1, i / (ac.sampleRate * 0.0005), (d.length - 1 - i) / (ac.sampleRate * 0.002)); // rises from zero, ends at zero
    const g = ac.createGain(), bp = ac.createBiquadFilter(); g.gain.value = 0.12; bp.type = 'bandpass'; bp.frequency.value = 2500; bp.Q.value = 0.8; bp.connect(g); g.connect(ac.destination); out = g;
    const t0 = ac.currentTime + 0.08, T = list(); for (const v of T) { const n = ac.createBufferSource(); n.buffer = buf; n.connect(bp); n.start(t0 + v); nodes.push(n); }
    started = t0; len = T[T.length - 1] + 0.15; s.dirty = true;
  }
  function text() {
    stop(); const n = Number(radio('c6f')), b = M.boxes(n);
    put('#c6To', u('s', fmt(num('c6T'), 1))); put('#c6A', fmt(b)); put('#c6B', u('bits', fmt(Math.log2(b), 1)));
    putHTML('#c6Say', t('ch6.say.' + (n === 4 ? 'all' : 'part'), { n: fmt(b), b: fmt(Math.log2(b), 1) })); s.dirty = true;
  }
  click('c6Play', play); onIn(['c6T'], text); $('#c6O').addEventListener('change', text); onRadio('c6r', text); onRadio('c6f', text); langHooks.push(text);
}

/* ───── ch9: nesting and memory ───── */
{
  const s = reg($('#c9Cv'), { draw() {
    const { c, w, h } = fit($('#c9Cv')), who = radio('c9k'), n = num('c9N'), m = num('c9M'), str = M.PROBES(n)[0][0], tr = M.hear(who, m, str).trace, L = 34, R = w - 14, top = 18, bot = h - 34, X = i => L + i / 12 * (R - L), Y = v => bot - v / 6.4 * (bot - top);
    for (let v = 0; v <= 6; v += 2) { seg2(c, [L, Y(v)], [R, Y(v)], C.grid, 1); label(c, String(v), L - 8, Y(v), C.mute, 'right'); }
    if (who === 'count') seg2(c, [L, Y(m)], [R, Y(m)], C.red, 1.5, [6, 4]);
    [...str].forEach((x, i) => label(c, x, X(i + 0.5), bot + 16, x === 'A' ? C.cyan : C.gold, 'center'));
    path(c, tr.flatMap((v, i) => (i ? [[X(i), Y(tr[i - 1])], [X(i), Y(v)]] : [[X(0), Y(v)]])), C.green, 2.5);
  } });
  function text() {
    const who = radio('c9k'), n = num('c9N'), m = num('c9M'), P = M.PROBES(n), sc = M.score(who, m, n);
    put('#c9No', t('ch9.lay', { n })); put('#c9Mo', String(m)); $('#c9M').disabled = who !== 'count';
    $('#c9L').innerHTML = P.map(([x, y]) => { const z = M.hear(who, m, x).yes; return `<li class="${z === y ? 'ok' : 'no'}"><b>${[...x].map(q => `<u class="${q}">${q}</u>`).join('')}</b><span><small>${t('ch9.true')}</small>${t(y ? 'ch9.nested' : 'ch9.not')}</span><span><small>${t('ch9.says')}</small>${t(z ? 'ch9.nested' : 'ch9.not')}</span><i>${t(z === y ? 'u.yes' : 'u.no')}</i></li>`; }).join('');
    put('#c9A', t('u.of', { a: P.slice(0, 2).filter(([x, y]) => M.hear(who, m, x).yes === y).length, b: 2 })); put('#c9B', t('u.of', { a: sc, b: 4 }));
    putHTML('#c9Say', t('ch9.say.' + (who !== 'count' ? who : n < m ? 'fits' : n === m ? 'edge' : 'over'), { n, m })); s.dirty = true;
  }
  onIn(['c9N', 'c9M'], text); onRadio('c9k', text); langHooks.push(text);
}

applyLang(); requestAnimationFrame(loop); window.__essayReady = true;
})();
