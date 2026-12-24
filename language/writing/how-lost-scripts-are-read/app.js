/* How lost scripts are read: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.ScriptModels, D = window.ScriptData, P = window.SignPaths;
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

const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const seg2 = (c, a, b, col, w, dash) => { c.strokeStyle = col; c.lineWidth = w; if (dash) c.setLineDash(dash); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); if (dash) c.setLineDash([]); };
const label = (c, s, x, y, col, al) => { c.font = FONT; c.fillStyle = col; c.textAlign = al || 'left'; c.fillText(s, x, y); };
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const ring = (c, x, y, r, col, w) => { c.strokeStyle = col; c.lineWidth = w || 1.5; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke(); };
const path = (c, pts, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); };

/* ───────── signs as shapes: nothing here depends on a font ───────── */
const SVGNS = 'viewBox="0 0 40 40" aria-hidden="true" focusable="false"';
const gsvg = (i, col, size) => { const g = M.glyph(i, 40), z = size || 34; return `<svg ${SVGNS} width="${z}" height="${z}"><g fill="none" stroke="${col || 'currentColor'}" stroke-width="2.6" stroke-linecap="round">${g.lines.map(l => `<path d="M${l[0].toFixed(1)} ${l[1].toFixed(1)}L${l[2].toFixed(1)} ${l[3].toFixed(1)}"/>`).join('')}${g.ring ? `<circle cx="${g.ring[0].toFixed(1)}" cy="${g.ring[1].toFixed(1)}" r="4"/>` : ''}</g>${g.dot ? `<circle cx="${g.dot[0].toFixed(1)}" cy="${g.dot[1].toFixed(1)}" r="3.2" fill="${col || 'currentColor'}"/>` : ''}</svg>`; };
const drawGlyph = (c, i, x, y, z, col) => { const g = M.glyph(i, z); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = Math.max(1.4, z * 0.065); c.lineCap = 'round'; g.lines.forEach(l => { c.beginPath(); c.moveTo(x + l[0], y + l[1]); c.lineTo(x + l[2], y + l[3]); c.stroke(); }); if (g.ring) { c.beginPath(); c.arc(x + g.ring[0], y + g.ring[1], g.ring[2], 0, 7); c.stroke(); } if (g.dot) { c.beginPath(); c.arc(x + g.dot[0], y + g.dot[1], g.dot[2], 0, 7); c.fill(); } };
const wordSvg = (w, last, size) => `<span class="gw">${w.map((g, i) => gsvg(g, last && i === w.length - 1 ? C.gold : '', size)).join('')}</span>`;
const esvg = k => { const p = P['e_' + k], s = 34 / 1000 * Math.min(1, Math.max(0.6, p.k)), w = p.w * s, h = p.h * s; return `<svg viewBox="0 0 38 38" width="38" height="38" aria-hidden="true" focusable="false"><path fill="currentColor" transform="translate(${((38 - w) / 2).toFixed(2)} ${((38 - h) / 2).toFixed(2)}) scale(${s.toFixed(5)})" d="${p.d}"/></svg>`; };

/* ───────── ch2: count the different signs ───────── */
(() => {
  const cv1 = $('#c2Cv1'), cv2 = $('#c2Cv2'); if (!cv1) return;
  const KIND = { kana: 'syllables', latin: 'letters', han: 'words' }, G = {}; for (const k of Object.keys(KIND)) G[k] = M.growth(D[k]);
  const len = () => Math.round(20 * Math.pow(75, num('c2N') / 100)), which = () => radio('c2t');
  function sync() {
    const n = len(), k = which(), g = G[k], m = g[n], e = M.mackay(n, m), a = Math.round(n * 2 / 3), fresh = m - g[a];
    put('#c2No', fmt(n)); put('#c2M', fmt(m)); put('#c2E', isFinite(e) ? fmt(e) : t('ch2.noest')); put('#c2F', t('ch2.fresh', { f: fresh, k: n - a }));
    putHTML('#c2Say', t('ch2.say.' + (n < 100 ? 'short' : fresh / (n - a) < 0.05 ? 'flat' : 'rise'), { n: fmt(n), m: fmt(m), f: fresh, k: fmt(n - a), e: isFinite(e) ? fmt(e) : '∞' }));
    const q = radio('c2q'); putHTML('#c2Ans', q ? t('ch2.ans.' + (q === KIND[k] ? 'right' : 'wrong')) + (q === KIND[k] ? ' ' + t('ch2.src.' + k) : '') : t('ch2.ans.none'));
  }
  const S = reg([cv1, cv2], { draw() {
    const n = len(), k = which(), g = G[k], seq = D[k];
    { const { c, w, h } = fit(cv1), z = w < 420 ? 26 : 32, cols = Math.floor((w - 12) / z), rows = Math.floor((h - 10) / z), cap = cols * rows, from = Math.max(0, Math.ceil((n - cap) / cols) * cols), x0 = (w - cols * z) / 2, y0 = (h - rows * z) / 2;
      const seen = new Set(seq.slice(0, from)); for (let i = from; i < n; i++) { const p = i - from; drawGlyph(c, seq[i], x0 + (p % cols) * z, y0 + Math.floor(p / cols) * z, z, seen.has(seq[i]) ? '#8b93a3' : C.gold); seen.add(seq[i]); } }
    { const { c, w, h } = fit(cv2), top = k === 'han' ? 520 : 100, X = v => 40 + v / 1500 * (w - 56), Y = v => h - 30 - v / top * (h - 46);
      for (const v of k === 'han' ? [0, 250, 500] : [0, 50, 100]) { seg2(c, [36, Y(v)], [w - 10, Y(v)], C.grid, 1); label(c, String(v), 32, Y(v), C.mute, 'right'); }
      path(c, Array.from({ length: n + 1 }, (_, i) => [X(i), Y(g[i])]), C.cyan, 2.5); dot(c, X(n), Y(g[n]), 5, C.cyan);
      label(c, t('ch2.cv2.x'), w - 12, h - 12, C.mute, 'right'); }
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c2N'], go); onRadio('c2t', () => { $$('input[name="c2q"]').forEach(e => { e.checked = false; }); go(); }); onRadio('c2q', go);
  langHooks.push(sync); sync();
})();

/* ───────── ch3: three names in rings ───────── */
(() => {
  if (!$('#c3c1')) return;
  const picks = ['', '', ''];
  function sync() {
    const r = M.tryNames(picks);
    M.CARTS.forEach((c, i) => {
      const cell = (g, k) => { const x = r.letter[g]; return `<span class="eg${x ? r.bad.includes(g) ? ' bad' : ' on' : ''}">${esvg(g)}<b>${x || '?'}</b></span>`; };
      putHTML('#c3' + c.id, c.signs.map(cell).join('') + c.tail.map(g => `<span class="eg off">${esvg(g)}<b>·</b></span>`).join(''));
      $('#c3' + c.id).setAttribute('aria-label', t('ch3.row', { n: i + 1, k: c.signs.length, s: c.signs.map(g => r.letter[g] || '?').join(' ') }));
    });
    put('#c3K', String(r.known)); put('#c3B', String(r.bad.length));
    const wrong = r.rows.findIndex(x => x.long), all = picks.every(Boolean);
    const st = !picks.some(Boolean) ? 'start' : wrong >= 0 ? 'long' : r.bad.length ? 'clash' : all ? 'done' : picks[0] === 'PTOLMEES' ? picks[1] || picks[2] ? 'two' : 'one' : 'loose';
    putHTML('#c3Say', t('ch3.say.' + st, wrong >= 0 ? { r: wrong + 1, a: picks[wrong].length, b: M.CARTS[wrong].signs.length } : { b: r.bad.length, k: r.known }));
  }
  [0, 1, 2].forEach(i => $('#c3n' + (i + 1)).addEventListener('change', e => { picks[i] = e.target.value; sync(); }));
  const load = v => () => { v.forEach((x, i) => { picks[i] = x; $('#c3n' + (i + 1)).value = x; }); sync(); };
  $('#c3One').addEventListener('click', load(['PTOLMEES', '', ''])); $('#c3Zero').addEventListener('click', load(['', '', '']));
  langHooks.push(sync); sync();
})();

/* ───────── ch5: the grid ───────── */
(() => {
  if (!$('#c5Words')) return;
  const G = M.GRID, ORDER = [[1, 0, 2], [2, 1, 0], [0, 2, 1], [1, 2, 0]], NOUN = ['A', 'B', 'C', 'D'];
  let cells = Array(12).fill(null), hold = null, head = -1;
  $('#c5Words').innerHTML = G.families.map((f, i) => `<div class="fam"><span class="nm">${NOUN[i]}</span>${ORDER[i].map(c => `<span class="wd"><i>${c + 1}</i>${wordSvg(f[c], true, 30)}</span>`).join('')}</div>`).join('');
  const full = () => G.families.flatMap(f => f.map(w => w[w.length - 1]));
  function sync(keep) {
    const j = M.judgeGrid(cells, G), nm = j.ok && head >= 0 ? M.namings(cells, G.headings[head], G.town) : [], sol = nm.length === 1 ? nm[0] : null;
    const act = document.activeElement, back = keep && act && act.dataset ? [act.dataset.s, act.dataset.c] : null;
    $('#c5Tray').innerHTML = full().slice().sort((a, b) => a - b).map(g => `<button type="button" class="sg${hold === g ? ' hold' : ''}${cells.includes(g) ? ' used' : ''}" data-s="${g}" aria-pressed="${hold === g}" aria-label="${t('ch5.sign', { n: g + 1 })}">${gsvg(g)}</button>`).join('');
    $('#c5Grid').innerHTML = `<tr><td></td>${[1, 2, 3].map(c => `<th scope="col">${sol ? sol.vp[c - 1] : c}</th>`).join('')}</tr>` + NOUN.map((n, r) => `<tr><th scope="row">${sol ? sol.cp[r] : n}</th>${[0, 1, 2].map(c => { const g = cells[r * 3 + c]; return `<td><button type="button" class="sg cell" data-c="${r * 3 + c}" aria-label="${t('ch5.cell', { r: n, c: c + 1, s: g == null ? t('ch5.empty') : t('ch5.sign', { n: g + 1 }) })}">${g == null ? '' : gsvg(g)}${sol ? `<b>${sol.cp[r] + sol.vp[c]}</b>` : ''}</button></td>`; }).join('')}</tr>`).join('');
    if (back) { const e = back[0] != null ? $(`#c5Tray [data-s="${back[0]}"]`) : back[1] != null ? $(`#c5Grid [data-c="${back[1]}"]`) : null; if (e) e.focus({ preventScroll: true }); }
    $('#c5Heads').innerHTML = G.headings.map((h, i) => `<button type="button" class="hd${head === i ? ' hold' : ''}" data-h="${i}" aria-pressed="${head === i}" aria-label="${t('ch5.head', { n: i + 1 })}"${j.ok ? '' : ' disabled'}>${wordSvg(h, false, 30)}<b>${sol ? M.readWord(h, cells, sol) : '?'}</b></button>`).join('');
    put('#c5P', j.placed + ' / 12'); put('#c5R', j.rows + ' / 4'); put('#c5C', j.cols + ' / 3'); put('#c5W', j.ok ? head < 0 ? fmt(144) : String(nm.length) : '—');
    const st = !j.placed ? 'start' : j.placed < 12 ? 'part' : !j.ok ? 'bad' : head < 0 ? 'grid' : sol ? 'yes' : G.headings[head].length !== 4 ? 'len' : 'clash';
    putHTML('#c5Say', t('ch5.say.' + st, { p: j.placed, w: sol ? M.readWord(G.headings[0], cells, sol) : '' }));
  }
  $('#c5Tray').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (!b) return; const g = Number(b.dataset.s); hold = hold === g ? null : g; sync(true); });
  $('#c5Grid').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b) return; const i = Number(b.dataset.c); if (hold != null) { cells = cells.map(g => (g === hold ? null : g)); cells[i] = hold; hold = null; } else if (cells[i] != null) { hold = cells[i]; cells[i] = null; } head = -1; sync(true); });
  $('#c5Heads').addEventListener('click', e => { const b = e.target.closest('[data-h]'); if (!b || b.disabled) return; const h = Number(b.dataset.h); head = head === h ? -1 : h; sync(); const x = $(`#c5Heads [data-h="${h}"]`); if (x) x.focus({ preventScroll: true }); });
  $('#c5Row').addEventListener('click', () => { const f = full(); cells = cells.map((g, i) => (i < 3 ? f[i] : f.slice(0, 3).includes(g) ? null : g)); hold = null; head = -1; sync(); });
  $('#c5All').addEventListener('click', () => { cells = full(); hold = null; head = -1; sync(); });
  $('#c5Zero').addEventListener('click', () => { cells = Array(12).fill(null); hold = null; head = -1; sync(); });
  langHooks.push(() => sync()); sync();
})();

/* ───────── ch6: a letter-for-letter cipher of growing length ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return;
  const LB = M.logBig(D.big), U = M.unicity(M.KEYBITS, M.H0, 1); let turn = 0, res = null;
  function sync() {
    const n = num('c6N'), how = radio('c6h'); res = M.solve(D, turn % 8, n, 1 + Math.floor(turn / 8) % 3, how, LB); res.n = n; res.how = how;
    const p = Math.round(res.right * 100), show = Math.min(n, 150);
    let out = ''; for (let i = 0; i < show; i++) { const g = String.fromCharCode(97 + res.d[res.c[i]]), good = g === res.x[i]; out += good ? g : `<i>${g}</i>`; } putHTML('#c6Text', out + (n > show ? ' …' : ''));
    put('#c6No', fmt(n)); put('#c6R', u('pct', p)); put('#c6S', new Set(res.c).size + ' / 26'); put('#c6B', t('ch6.bits', { a: fmt(Math.min(M.KEYBITS, n * (M.H0 - 1))), b: fmt(M.KEYBITS) }));
    putHTML('#c6Say', t('ch6.say.' + (n < U ? 'under' : how === 'count' ? 'count' : p >= 90 ? 'read' : p >= 50 ? 'part' : 'low'), { n: fmt(n), p }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), X = v => 44 + v / 600 * (w - 58), Y = v => h - 30 - v * (h - 60);
    for (const v of [0, 0.5, 1]) { seg2(c, [40, Y(v)], [w - 10, Y(v)], C.grid, 1); label(c, u('pct', v * 100), 38, Y(v), C.mute, 'right'); }
    seg2(c, [X(U), Y(0)], [X(U), Y(1) - 4], C.red, 1.5, [5, 4]); label(c, t('ch6.cv.u', { v: Math.round(U) }), X(U) - 4, 12, C.red);
    path(c, M.LENS.map((n, i) => [X(n), Y(D.curve.count[i])]), C.gold, 2.5); path(c, M.LENS.map((n, i) => [X(n), Y(D.curve.pairs[i])]), C.cyan, 2.5);
    ring(c, X(res.n), Y(res.right), 6, C.ink, 2.5);
    label(c, t('ch6.cv.x'), w - 12, h - 12, C.mute, 'right');
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c6N'], go); onRadio('c6h', go); $('#c6New').addEventListener('click', () => { turn++; go(); });
  langHooks.push(sync); sync();
})();

/* ───────── ch9: how many readings survive ───────── */
(() => {
  const cv = $('#c9Cv'); if (!cv) return;
  const memo = {}, get = (l, s, k) => memo[l + s + k] || (memo[l + s + k] = M.survivors(k, l, s));
  const st = () => ({ k: num('c9K'), l: radio('c9l'), s: $('#c9S').checked ? 1 : 0 });
  function sync() {
    const { k, l, s } = st(), r = get(l, s, k);
    putHTML('#c9Words', M.INSCR.map((w, i) => `<span class="wd${i < k ? '' : ' hid'}">${wordSvg(w, false, 28)}</span>`).join(''));
    put('#c9Ko', String(k)); put('#c9N', fmt(r.n)); put('#c9T', fmt(M.INSCR.slice(0, k).flat().length));
    putHTML('#c9List', r.n ? r.list.slice(0, 4).map(x => `<span>${x.join(' ')}</span>`).join('') + (r.n > 4 ? `<span class="more">${t('ch9.more', { n: fmt(r.n - 4) })}</span>` : '') : `<span class="more">${t('ch9.nothing')}</span>`);
    putHTML('#c9Say', t('ch9.say.' + (!r.n ? 'none' : r.n > 1 ? 'many' : l === 'a' ? 'one' : 'false'), { k, n: fmt(r.n) }));
  }
  const S = reg(cv, { draw() {
    const { k, l, s } = st(), { c, w, h } = fit(cv), X = v => 46 + (v - 1) / 6 * (w - 72), Y = v => (v ? h - 62 - Math.log10(v) / 3 * (h - 84) : h - 34);
    for (const v of [0, 1, 10, 100, 1000]) { seg2(c, [42, Y(v)], [w - 14, Y(v)], v ? C.grid : C.line, 1); label(c, fmt(v), 38, Y(v), C.mute, 'right'); }
    for (const [q, col] of [['b', C.red], ['a', C.green]]) { const pts = [1, 2, 3, 4, 5, 6, 7].map(i => [X(i), Y(get(q, s, i).n)]); path(c, pts, col, q === l ? 3 : 1.5); pts.forEach(p => dot(c, p[0], p[1], q === l ? 4 : 2.5, col)); }
    ring(c, X(k), Y(get(l, s, k).n), 9, C.ink, 2.5); label(c, t('ch9.cv.x'), w - 14, h - 12, C.mute, 'right');
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c9K'], go); onRadio('c9l', go); $('#c9S').addEventListener('change', go);
  langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
