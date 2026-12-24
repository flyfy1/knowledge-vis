/* How many languages are there: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.LangModels, D = window.LangData;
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

/* ───────── ch2: what goes into the total ───────── */
{
  const boxes = M.KINDS.map(k => document.getElementById('c2' + k));
  const on = () => M.KINDS.filter((k, i) => boxes[i].checked);
  const choose = ks => { boxes.forEach((b, i) => { b.checked = ks.includes(M.KINDS[i]); }); text(); };
  const versus = (n, m) => (n === m ? t('u.same') : u(n > m ? 'more' : 'less', fmt(Math.abs(n - m))));
  const s = reg($('#c2Cv'), { draw() {
    const { c, w, h } = fit($('#c2Cv')), L = 14, R = w - 14, X = v => L + v / 9000 * (R - L), y = h - 62, n = M.tally(on());
    seg2(c, [L, y], [R, y], C.mute, 1.5);
    for (let v = 0; v <= 9000; v += 1000) seg2(c, [X(v), y], [X(v), y + 5], C.mute, 1);
    for (const v of [0, 3000, 6000, 9000]) label(c, fmt(v), X(v), y + 16, C.mute, v === 0 ? 'left' : v === 9000 ? 'right' : 'center');
    M.MARKS.forEach(([k, v], i) => { const top = 18 + (2 - i) * 24; seg2(c, [X(v), top + 8], [X(v), y], C.cyan, 1.5); label(c, `${t('ch2.cv.' + k)} ${fmt(v)}`, X(v) + 4, top, C.cyan, 'right'); });
    dot(c, X(n), y, 7, C.gold);
    const s2 = `${t('ch2.cv.you')} ${fmt(n)}`, half = c.measureText(s2).width / 2 + 2;
    label(c, s2, Math.max(half, Math.min(w - half, X(n))), y + 42, C.gold, 'center');
  } });
  function text() {
    const n = M.tally(on()), iso = D.iso.living, d = n - iso;
    M.KINDS.forEach(k => put('#c2n' + k, fmt(M.SIZE[k])));
    put('#c2A', fmt(n)); put('#c2B', versus(n, iso)); put('#c2C', versus(n, M.MARKS[2][1]));
    putHTML('#c2Say', t('ch2.say.' + (n === 0 ? 'zero' : d > 0 ? 'more' : d < 0 ? 'less' : 'same'), { n: fmt(n), d: fmt(Math.abs(d)) })); s.dirty = true;
  }
  boxes.forEach(b => b.addEventListener('change', text));
  click('c2P1', () => choose(['spoken', 'sign'])); click('c2P2', () => choose(M.KINDS.filter(k => k !== 'book'))); click('c2P3', () => choose(M.KINDS));
  langHooks.push(text);
}

/* ───────── ch3: one line through fourteen pairs ───────── */
{
  const list = $('#c3L');
  function text() {
    const c = num('c3C'), r = M.cut(c);
    put('#c3Co', String(c));
    list.innerHTML = M.PAIRS.map((p, i) => `<li class="${r.v[i] === 1 ? 'one' : 'two'}"><span class="nm">${t('ch3.p.' + p.id)}</span><span class="tr"><i style="width:${p.d / 0.8}%"></i><u style="left:${c / 0.8}%"></u></span><small>${t('ch3.row', { d: fmt(p.d, 1), i: p.iso, g: p.glo })}</small></li>`).join('');
    put('#c3A', u('of14', r.one)); put('#c3I', u('of14', r.iso)); put('#c3G', u('of14', r.glo));
    putHTML('#c3Say', t('ch3.say.line', { c, one: r.one, two: 14 - r.one, iso: r.iso, glo: r.glo }));
  }
  onIn(['c3C'], text); langHooks.push(text);
}

/* ───────── ch5: a hundred lines of descent ───────── */
{
  let seed = 3, key = '', ev = [], st = null;
  const s = reg([$('#c5Cv1'), $('#c5Cv2')], { draw() {
    const b = num('c5B'), d = num('c5D'), T = num('c5T');
    { const { c, w, h } = fit($('#c5Cv1')), L = 50, R = w - 14, top = 16, bot = h - 40, H = M.HORIZON;
      const hi = x => M.grown(b, d, x) + 2 * M.spread(b, d, x), lo = x => Math.max(0, M.grown(b, d, x) - 2 * M.spread(b, d, x));
      const max = Math.max(120, hi(T), hi(0), ...st.line.map(p => p[1])) * 1.05, X = v => L + v / H * (R - L), Y = v => bot - v / max * (bot - top);
      const p10 = 10 ** Math.floor(Math.log10(max / 3)), step = [1, 2, 5, 10].map(k => k * p10).find(k => max / k <= 4.5);
      for (let v = 0; v <= max; v += step) { seg2(c, [L, Y(v)], [R, Y(v)], C.grid, 1); label(c, fmt(v), L - 6, Y(v), C.mute, 'right'); }
      for (let v = 0; v <= H; v++) label(c, String(v), X(v), bot + 13, C.mute, 'center');
      label(c, t('ch5.cv1.x'), (L + R) / 2, bot + 30, C.mute, 'center');
      const xs = Array.from({ length: 41 }, (_, i) => i / 40 * T);
      c.fillStyle = 'rgba(233,185,73,.13)'; c.beginPath(); xs.forEach((x, i) => (i ? c.lineTo(X(x), Y(hi(x))) : c.moveTo(X(x), Y(hi(x))))); xs.slice().reverse().forEach(x => c.lineTo(X(x), Y(lo(x)))); c.fill();
      c.setLineDash([5, 4]); path(c, xs.map(x => [X(x), Y(M.grown(b, d, x))]), C.mute, 1.5); c.setLineDash([]);
      path(c, st.line.map(p => [X(p[0]), Y(p[1])]), C.gold, 2); dot(c, X(T), Y(st.tot), 4, C.gold); }
    { const { c, w, h } = fit($('#c5Cv2')), L = 50, R = w - 14, top = 14, bot = h - 28, max = Math.max(4, st.size[0] || 0), Y = v => bot - v / max * (bot - top), bw = (R - L) / M.N0;
      for (const v of [0, max]) { seg2(c, [L, Y(v)], [R, Y(v)], C.grid, 1); label(c, fmt(v), L - 6, Y(v), C.mute, 'right'); }
      st.size.forEach((v, i) => { c.fillStyle = i < 6 ? C.cyan : C.dimfill; c.fillRect(L + i * bw, Y(v), Math.max(1, bw - 0.6), bot - Y(v)); });
      label(c, t('ch5.cv2.x'), (L + R) / 2, bot + 15, C.mute, 'center'); }
  } });
  function text() {
    const b = num('c5B'), d = num('c5D'), T = num('c5T'), k = [b, d, seed].join();
    if (k !== key) { key = k; ev = M.history(b, d, seed); }
    st = M.at(ev, T);
    put('#c5Bo', u('perky', fmt(b, 1))); put('#c5Do', u('perky', fmt(d, 1))); put('#c5To', u('ky', String(T)));
    const m = M.grown(b, d, T), mean = fmt(m, m < 10 ? 1 : 0);
    put('#c5N', u('kinds', fmt(st.tot))); put('#c5M', u('kinds', mean)); put('#c5X', u('pct', fmt(100 * st.lost / M.N0))); put('#c5S', st.tot ? pct(st.top) : '–');
    putHTML('#c5Say', t('ch5.say.' + (T === 0 || b + d === 0 ? 'still' : st.tot === 0 ? 'zero' : b > d ? 'grow' : b < d ? 'shrink' : 'even'), { m: mean, n: fmt(st.tot), g: st.lost }));
    s.dirty = true;
  }
  onIn(['c5B', 'c5D', 'c5T'], text); click('c5New', () => { seed++; text(); }); langHooks.push(text);
}

/* ───────── ch6: India 2011, two groupings ───────── */
{
  function text() {
    const k = radio('c6k'), n = num('c6N'), L = M.LISTS[k], sh = M.share(k, n), need = M.half(k), hi = L[0][1];
    put('#c6No', u('top', n));
    $('#c6L').innerHTML = L.map(([id, v], i) => `<li class="${i < n ? 'on' : ''}"><span class="nm">${t('ch6.n.' + id)}</span><span class="tr"><i style="width:${100 * v / M.LISTS.lang[0][1]}%"></i></span><b>${pct(v / M.INDIA, 1)}</b></li>`).join('');
    put('#c6A', pct(sh, 1)); put('#c6H', u('kinds', need)); put('#c6P', effLang() === 'zh' ? u('yi', fmt(hi / 1e8, 2)) : u('mil', fmt(hi / 1e6)));
    putHTML('#c6Say', t('ch6.say.' + (sh >= 0.5 ? 'over' : 'under'), { n, s: pct(sh, 1), h: need }));
  }
  onIn(['c6N'], text); onRadio('c6k', text); langHooks.push(text);
}

/* ───────── ch8: to the end of 2100 ───────── */
{
  const every = r => { if (!(r > 0)) return t('u.none'); const w = 365.25 / 7 / r; return w < 10 ? u('weeks', fmt(w, 1)) : u('months', fmt(12 / r, 1)); };
  const s = reg($('#c8Cv'), { draw() {
    const { c, w, h } = fit($('#c8Cv')), r = num('c8R'), g = num('c8G') / 100, L = 50, R = w - 16, top = 16, bot = h - 26, X = v => L + v / M.YEARS * (R - L), Y = v => bot - v / 7500 * (bot - top);
    for (const v of [0, 2000, 4000, 6000]) { seg2(c, [L, Y(v)], [R, Y(v)], C.grid, 1); label(c, fmt(v), L - 6, Y(v), C.mute, 'right'); }
    for (const v of [2027, 2050, 2075, 2101]) label(c, String(v), X(v - 2027), bot + 14, C.mute, v === 2101 ? 'right' : 'center');
    const y = Y(M.START - 1500); seg2(c, [L, y], [R, y], C.cyan, 1.5, [5, 4]);
    path(c, Array.from({ length: 149 }, (_, i) => [X(i / 2), Y(M.START - M.lostBy(r, g, i / 2))]), C.gold, 2.5);
    dot(c, R, Y(M.START - M.lostBy(r, g, M.YEARS)), 4.5, C.gold);
    label(c, t('ch8.cv.brom'), L + 6, Y(700), C.cyan); seg2(c, [L + 14, Y(700) - 10], [L + 14, y + 4], C.cyan, 1);
  } });
  function text() {
    const r = num('c8R'), G = num('c8G'), g = G / 100, lost = M.lostBy(r, g, M.YEARS), all = lost >= M.START;
    put('#c8Ro', u('yr', fmt(r, 1))); put('#c8Go', u('pct', fmt(G, 1)));
    put('#c8A', u('kinds', fmt(lost))); put('#c8B', u('kinds', fmt(M.START - lost))); put('#c8C', every(r)); put('#c8D', all ? t('u.none') : every(r * Math.exp(g * M.YEARS)));
    putHTML('#c8Say', t('ch8.say.' + (r === 0 ? 'zero' : all ? 'all' : lost < 1500 ? 'under' : 'over'), { l: fmt(lost), p: pct(lost / M.START) })); s.dirty = true;
  }
  const preset = k => () => { setN('c8R', M.PRESET[k][0]); setN('c8G', M.PRESET[k][1]); text(); };
  click('c8P1', preset('elcat')); click('c8P2', preset('simons')); click('c8P3', preset('slogan'));
  onIn(['c8R', 'c8G'], text); langHooks.push(text);
}

/* ───────── ch9: two incomplete lists ───────── */
{
  let seed = 1, r = null;
  const col = [C.dimfill, C.gold, C.cyan, C.green];
  const s = reg($('#c9Cv'), { draw() {
    const { c, w, h } = fit($('#c9Cv')), q = Math.min((w - 12) / 40, (h - 12) / 25), x0 = (w - q * 40) / 2, y0 = (h - q * 25) / 2;
    r.cell.forEach((v, i) => { c.fillStyle = col[v]; c.fillRect(x0 + (i % 40) * q, y0 + Math.floor(i / 40) * q, q - 1, q - 1); });
  } });
  function text() {
    const [a, b, cp, hd] = ['c9A', 'c9B', 'c9C', 'c9H'].map(i => num(i) / 100);
    r = M.lists(a, b, cp, hd, seed);
    const e = fmt(r.est), x = fmt(M.expected(a, b, cp, hd));
    ['c9A', 'c9B', 'c9C', 'c9H'].forEach(i => put(`#${i}o`, u('pct', num(i))));
    put('#c9S', fmt(r.seen)); put('#c9M', fmt(r.m)); put('#c9E', e); put('#c9X', x);
    putHTML('#c9Say', t('ch9.say.' + (cp && hd ? 'both' : cp ? 'copy' : hd ? 'hard' : 'fair'), { e, x })); s.dirty = true;
  }
  onIn(['c9A', 'c9B', 'c9C', 'c9H'], text); click('c9New', () => { seed++; text(); }); langHooks.push(text);
}

applyLang(); requestAnimationFrame(loop); window.__essayReady = true;
})();
