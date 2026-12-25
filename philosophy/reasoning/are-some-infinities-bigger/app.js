/* Are some infinities bigger than others?: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.InfinityModels;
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
function loop() {
  for (const s of sims) { if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const setv = (id, v) => { document.getElementById(id).value = v; };
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));

const dot = (c, x, y, col, r = 4) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const seg = (c, x1, y1, x2, y2, col, w = 1.5, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.setLineDash([]); };
const word = (c, s, x, y, col, al = 'center') => { c.fillStyle = col; c.textAlign = al; c.fillText(s, x, y); };
const range = (n, f) => [...Array(n).keys()].map(f);
const gap = () => (effLang() === 'zh' ? '' : ' ');
const join = L => L.filter(Boolean).join(gap());
const f0 = x => fmt(x, 0);
const int = x => (x < 0 ? '−' + -x : String(x));

/* ───────── ch2: the full hotel ───────── */
(() => {
  const read = () => ({ arrive: radio('c2A'), rule: radio('c2R') });
  function sync() {
    const o = read(), H = M.hotel(o), n = num('c2N'), c = o.arrive === 'many' ? num('c2C') : 1, s = o.arrive === 'one' ? 1 : num('c2S');
    $('#c2C').closest('label').hidden = o.arrive !== 'many'; $('#c2S').closest('label').hidden = o.arrive === 'one';
    put('#c2No', String(n)); put('#c2Co', String(num('c2C'))); put('#c2So', String(num('c2S')));
    const r = M.newRoom(o.arrive, o.rule, c, s); put('#c2O', t('ch2.room', { v: f0(M.oldRoom(o.rule, n)) })); put('#c2W', r === null ? t('ch2.none') : t('ch2.room', { v: f0(r) }));
    $('#c2W').className = r === null ? 'r' : 'c'; put('#c2D', String(H.doubled)); put('#c2E', String(H.empty));
    putHTML('#c2Say', t(`ch2.say.${o.rule}.${o.arrive}`, { e: H.empty }));
  }
  const S = reg($('#c2Cv'), { draw() {
    const { c, w, h } = fit($('#c2Cv')), o = read(), H = M.hotel(o), cols = w < 420 ? 6 : 10, rows = 5, top = 24, dx = w / cols, dy = (h - top - 4) / rows;
    let x = 6; for (const [col, k] of [[C.gold, 'old'], [C.cyan, 'new'], [C.dimfill, 'free']]) { const s = t('ch2.cv.' + k); c.fillStyle = col; c.fillRect(x, 7, 10, 10); word(c, s, x + 15, 12, C.mute, 'left'); x += c.measureText(s).width + 28; }
    range(cols * rows, i => i).forEach(i => { const X = (i % cols) * dx + 2, Y = top + Math.floor(i / cols) * dy + 2, who = H.rooms[i][0], col = !who ? C.dimfill : who.old ? C.gold : C.cyan;
      c.fillStyle = !who ? 'transparent' : who.old ? 'rgba(233,185,73,.13)' : 'rgba(99,199,230,.15)'; c.fillRect(X, Y, dx - 4, dy - 4); c.strokeStyle = col; c.lineWidth = 1.2; c.setLineDash(who ? [] : [3, 3]); c.strokeRect(X, Y, dx - 4, dy - 4); c.setLineDash([]);
      word(c, String(i + 1), X + dx / 2 - 2, Y + 11, C.mute); if (who) word(c, who.old ? String(who.old) : o.arrive === 'one' ? '★' : o.arrive === 'coach' ? t('ch2.cv.seat', { s: who.s }) : who.c + '·' + who.s, X + dx / 2 - 2, Y + (dy - 4) * 0.68, col); });
  } });
  const go = () => { sync(); S.dirty = true; };
  onRadio('c2A', go); onRadio('c2R', go); onIn(['c2N', 'c2C', 'c2S'], go); langHooks.push(sync);
})();

/* ───────── ch3: choose the pairing rule ───────── */
(() => {
  const read = () => ({ target: radio('c3T'), rule: radio('c3R') });
  function sync() {
    const o = read(), R = M.pairing(o), N = 10 ** num('c3N'), v = M.share(o.target, N);
    put('#c3L', f0(R.lonely)); put('#c3M', f0(R.missed)); put('#c3D', f0(R.doubled)); put('#c3No', f0(N)); put('#c3Sl', t(o.target === 'int' ? 'ch3.read.shareint' : 'ch3.read.share')); put('#c3S', u('pct', fmt(v * 100, v < 0.1 ? 1 : v < 0.5 && o.target === 'int' ? 2 : 0)));
    const bad = [R.lonely && 'lonely', R.missed && 'missed', R.doubled && 'doubled'].filter(Boolean);
    putHTML('#c3Say', join([t('ch3.say.' + (bad.length === 0 ? 'perfect' : bad.length > 1 ? 'mixed' : bad[0])), bad.length ? t('ch3.say.not') : '']));
  }
  const S = reg($('#c3Cv'), { draw() {
    const { c, w, h } = fit($('#c3Cv')), o = read(), R = M.pairing(o), T = M.TARGETS[o.target], k = w < 420 ? 7 : 12, dx = (w - 24) / k, X = i => 12 + dx * (i + 0.5), a = 48, b = h - 48, idx = new Map(range(400, i => [T.at(i + 1), i]));
    word(c, t('ch3.cv.top'), 12, 14, C.gold, 'left'); word(c, t('ch3.cv.' + o.target), 12, h - 12, C.cyan, 'left');
    const hit = new Set(R.links.filter(x => x !== null)); c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip();
    range(k * 2, i => i).forEach(i => { const x = R.links[i]; if (x === null || !idx.has(x)) return; seg(c, X(i), a + 13, X(idx.get(x)), b - 13, i < k ? C.mute : C.line, 1.4); }); c.restore();
    range(k, i => i).forEach(i => { const lone = R.links[i] === null; dot(c, X(i), a, C.bg, 13); c.strokeStyle = lone ? C.red : C.gold; c.lineWidth = 1.6; c.setLineDash(lone ? [3, 3] : []); c.beginPath(); c.arc(X(i), a, 12.5, 0, 7); c.stroke(); word(c, String(i + 1), X(i), a, lone ? C.red : C.gold);
      const y = T.at(i + 1), miss = !hit.has(y); dot(c, X(i), b, C.bg, 14); c.strokeStyle = miss ? C.red : C.cyan; c.setLineDash(miss ? [3, 3] : []); c.beginPath(); c.arc(X(i), b, 13.5, 0, 7); c.stroke(); c.setLineDash([]); word(c, int(y), X(i), b, miss ? C.red : C.cyan); });
  } });
  const go = () => { sync(); S.dirty = true; };
  onRadio('c3T', go); onRadio('c3R', go); onIn(['c3N'], go); langHooks.push(sync);
})();

/* ───────── ch4: walk every fraction ───────── */
(() => {
  const read = () => ({ p: num('c4p'), q: num('c4q'), path: radio('c4P'), skip: radio('c4K') === 'yes' }), fr = a => a[0] + '/' + a[1];
  function sync() {
    const o = read(), R = M.walk(o), never = R.pos === null; put('#c4po', String(o.p)); put('#c4qo', String(o.q)); $('#c4K').hidden = o.path === 'row';
    put('#c4O', never ? t('ch4.never') : t('ch4.no', { v: f0(R.pos) })); $('#c4O').className = never ? 'r' : 'g'; put('#c4C', never ? '—' : f0(R.cells)); put('#c4X', never ? '—' : f0(R.skipped)); put('#c4B', never ? '—' : (R.prev ? fr(R.prev) : '—') + ', ' + fr(R.next));
    const low = R.P !== o.p; putHTML('#c4Say', join([low ? t('ch4.say.low', { a: o.p + '/' + o.q, b: R.P + '/' + R.Q }) : '', t('ch4.say.' + (o.path === 'row' ? (never ? 'never' : 'row') : o.skip ? 'diag' : 'all'), { x: R.P + '/' + R.Q, n: f0(R.pos || 0), k: f0(R.cells || 0) })]));
  }
  $('input[name="c4K"]').closest('.seg').id = 'c4K';
  const S = reg($('#c4Cv'), { draw() {
    const { c, w, h } = fit($('#c4Cv')), o = read(), R = M.walk(o), k = w < 420 ? 7 : 9, rows = 7, L = 24, T = 26, dx = (w - L) / k, dy = (h - T) / rows, X = p => L + dx * (p - 0.5), Y = q => T + dy * (q - 0.5), row = o.path === 'row';
    word(c, t('ch4.cv.p'), w - 4, 9, C.mute, 'right'); word(c, t('ch4.cv.q'), 4, 9, C.mute, 'left');
    const cells = row ? range(k + 1, i => [i + 1, 1]) : range(M.queue(k + rows, 1), i => { const [p, d] = M.unqueue(i + 1); return [p, d]; }), lim = R.cells === null ? cells.length : Math.min(R.cells, cells.length);
    c.save(); c.beginPath(); c.rect(L, T, w - L, h - T); c.clip(); for (let i = 1; i < lim; i++) { const [a, b] = cells[i - 1], [p, q] = cells[i]; seg(c, X(a), Y(b), X(p), Y(q), p === 1 && !row ? C.line : C.dimfill, p === 1 && !row ? 1 : 2, p === 1 && !row ? [3, 4] : null); } c.restore();
    const seen = new Map(cells.map(([p, q], i) => [p + '/' + q, i])), red = (p, q) => M.gcd(p, q) > 1;
    for (let q = 1; q <= rows; q++) for (let p = 1; p <= k; p++) { const i = seen.has(p + '/' + q) ? seen.get(p + '/' + q) : 1e9, done = i < lim, me = p === R.P && q === R.Q, skip = red(p, q) && o.skip && !row; const s = p + '/' + q, tw = c.measureText(s).width / 2 + 4;
      c.fillStyle = me ? C.gold : C.bg; c.fillRect(X(p) - tw, Y(q) - 10, tw * 2, 20); word(c, s, X(p), Y(q), me ? '#0c0e13' : skip ? C.dimfill : done ? C.gold : C.mute); if (skip) seg(c, X(p) - tw + 2, Y(q), X(p) + tw - 2, Y(q), C.dimfill, 1.4); }
  } });
  const go = () => { sync(); S.dirty = true; };
  onRadio('c4P', go); onRadio('c4K', go); onIn(['c4p', 'c4q'], go); langHooks.push(sync);
})();

/* ───────── ch5: corner a number that is not on the list ───────── */
(() => {
  let extra = 0, key = '', H = null; const MAX = 5;
  const get = () => { const o = { list: radio('c5L'), extra, n: num('c5N') }, k = JSON.stringify(o); if (k !== key) { key = k; H = M.hunt(o); } return H; };
  function sync() {
    const R = get(), n = num('c5N'); put('#c5No', String(n)); put('#c5M', t('ch5.met', { v: n })); put('#c5W', '1/3' + [...String(n)].map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('')); put('#c5K', R.known ? '0.' + R.known + '…' : t('ch5.yet')); put('#c5A', String(extra)); $('#c5Add').disabled = extra >= MAX;
    putHTML('#c5Say', join([t('ch5.say.' + (extra ? 'again' : 'first'), { n, k: extra, x: '0.' + R.missing + '…', o: extra ? M.show(R.added[0]) : '' }), t('ch5.say.' + (extra ? 'hotel' : radio('c5L')))]));
  }
  const S = reg($('#c5Cv'), { draw() {
    const { c, w, h } = fit($('#c5Cv')), n = num('c5N'), st = get().now.steps, k = Math.min(5, n), dy = (h - 26) / 5, L = 12, W = w - 24, A = [Math.max(0, n - k), n];
    word(c, t('ch5.cv.head', { a: A[0] + 1, b: n }), L, 11, C.mute, 'left'); word(c, t('ch5.cv.rest', { b: n }), L + W, 11, C.gold, 'right');
    for (let i = 0; i < k; i++) { const s = st[A[0] + i], y = 26 + i * dy, bar = y + 20, bh = Math.max(12, dy - 34); word(c, t('ch5.cv.no', { n: A[0] + i + 1, x: M.show(s.x) }), L, y + 8, s.x.kind === 'added' ? C.violet : C.cyan, 'left'); if (!s.inside) word(c, t('ch5.cv.' + (s.at < 0 ? 'left' : 'right')), L + W, y + 8, C.mute, 'right');
      for (let j = 0; j < 3; j++) { c.fillStyle = j === s.j ? 'rgba(233,185,73,.45)' : '#1a1f2b'; c.fillRect(L + W * j / 3 + 1, bar, W / 3 - 2, bh); }
      if (s.inside) { seg(c, L + W * s.at, bar - 4, L + W * s.at, bar + bh + 3, s.x.kind === 'added' ? C.violet : C.cyan, 3); }
      if (i < k - 1) { seg(c, L + W * s.j / 3 + 1, bar + bh, L + W * s.j / 3 + 1, bar + bh + 5, C.gold, 1.5); seg(c, L + W * (s.j + 1) / 3 - 1, bar + bh, L + W * (s.j + 1) / 3 - 1, bar + bh + 5, C.gold, 1.5); } }
  } });
  const go = () => { sync(); S.dirty = true; };
  onRadio('c5L', () => { extra = 0; go(); }); onIn(['c5N'], go); $('#c5Add').addEventListener('click', () => { if (extra < MAX) extra++; go(); }); $('#c5Clr').addEventListener('click', () => { extra = 0; go(); }); langHooks.push(sync);
})();

/* ───────── ch6: which collections can still be numbered ───────── */
(() => {
  const set = L => (L.length ? '{' + L.join(', ') + '}' : t('ch6.empty')), box = $('#c6T');
  const name = (op, x) => (op === 'join' ? t('ch6.' + x[0], { v: x[1] }) : op === 'pair' ? '(' + x.join(', ') + ')' : op === 'text' ? x : set(x));
  function sync() {
    const op = radio('c6O'), all = op === 'all', n = num('c6N'), j = num('c6J'), pat = radio('c6P'), B = M.BUILD[op];
    $('#c6Pat').hidden = !all; $('#c6N').closest('label').hidden = all; $('#c6J').closest('label').hidden = !all; put('#c6No', String(n)); put('#c6Jo', String(j)); box.textContent = '';
    const row = (a, b, on) => { const d = document.createElement('div'); d.setAttribute('role', 'row'); if (on) d.className = 'on'; for (const [tag, s] of [['span', a], ['b', b]]) { const e = document.createElement(tag); e.setAttribute('role', 'cell'); e.textContent = s; d.appendChild(e); } box.appendChild(d); };
    if (all) { const a = Math.max(1, j - 5); for (let k = a; k < a + 6; k++) row(String(M.ENDLESS[pat](k)), k > j ? '?' : f0(M.partial(pat, k)), k === j); }
    else { const a = Math.max(1, n - 3); for (let k = a; k < a + 8; k++) row(String(k), name(op, B.item(k)), k === n); }
    put('#c6Il', t(all ? 'ch6.read.cut' : 'ch6.read.item', { v: all ? M.ENDLESS[pat](j) : n })); put('#c6I', all ? f0(M.partial(pat, j)) : name(op, B.item(n))); put('#c6Bl', t(all ? 'ch6.read.final' : 'ch6.read.back')); put('#c6B', all ? t('ch6.nofinal') : String(B.back(B.item(n)))); $('#c6B').className = all ? 'r' : 'c';
    put('#c6V', t(all ? 'ch6.no' : M.roundTrip(op, 2000) ? 'ch6.yes' : 'ch6.no')); $('#c6V').className = all ? 'r' : 'n'; putHTML('#c6Say', t('ch6.say.' + op));
  }
  onRadio('c6O', sync); onRadio('c6P', sync); onIn(['c6N', 'c6J'], sync); langHooks.push(sync);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
