/* Why is English spelling so weird: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.SpellingModels;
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

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const N = M.D.length;

/* ───────── ch1: one sound, many spellings; one spelling, many sounds ───────── */
{
  const all = { spell: M.guess('s', 'v') / N, read: M.guess('v', 's') / N };
  function text() {
    const d = radio('c1d'), k = radio(d === 's' ? 'c1s' : 'c1v'), L = d === 's' ? M.spellingsOf(k) : M.soundsOf(k), tot = L.reduce((a, x) => a + x.n, 0);
    $('#c1S').hidden = d !== 's'; $('#c1V').hidden = d !== 'v';
    const name = x => (d === 's' ? esc(x) : `/${M.IPA[x]}/`), me = d === 's' ? `/${M.IPA[k]}/` : k;
    $('#c1L').innerHTML = L.map(x => `<li><span lang="en">${name(x.k)}</span><span class="tr"><i style="width:${100 * x.n / L[0].n}%"></i></span><b>${x.n}</b><small lang="en">${x.ws.slice(0, 5).join(', ')}</small></li>`).join('');
    put('#c1A', u('ways', L.length)); put('#c1B', pct(L[0].n / tot)); put('#c1C', pct(all.spell)); put('#c1D', pct(all.read));
    putHTML('#c1Say', t('ch1.say.' + d, { k: me, tot, n: L.length, top: name(L[0].k), m: L[0].n }));
  }
  onRadio('c1d', text); onRadio('c1s', text); onRadio('c1v', text); langHooks.push(text);
}

/* ───────── ch3: seven long vowels ───────── */
{
  const box = id => document.getElementById('c3' + id), moved = () => M.V7.filter(v => box(v.id).checked).map(v => v.id), late = () => box('late').checked;
  const s = reg($('#c3Cv'), { draw() {
    const { c, w, h } = fit($('#c3Cv')), L = 22, R = w - 22, top = 44, bot = h - 74, X = x => L + x * (R - L), Y = y => top + y * (bot - top), on = moved();
    path(c, [[X(0), Y(0)], [X(1), Y(0)], [X(1), Y(1)], [X(0.3), Y(1)], [X(0), Y(0)]], C.line, 1.5);
    label(c, t('ch3.cv.front'), L - 8, 14, C.mute); label(c, t('ch3.cv.back'), R + 8, 14, C.mute, 'right');
    seg2(c, [L, h - 48], [R, h - 48], C.grid, 1); label(c, t('ch3.cv.glide'), w / 2, h - 58 + 22, C.mute, 'center');
    const at = new Map(), put2 = (p, v, snd, mv) => { const k = p.join(); if (!at.has(k)) at.set(k, { p, ws: [], snd, mv: false }); const o = at.get(k); o.ws.push(v.w); o.mv = o.mv || mv; };
    M.V7.forEach(v => {
      const go = on.includes(v.id), glide = v.b[1] === 1 && v.a[1] === 0;
      let to = go ? v.b : v.a, snd = go ? v.to : v.from;
      if (v.id === 'ea' && go && late()) { to = M.V7[1].b; snd = 'iː'; }
      if (go) { const A = [X(v.a[0]), Y(v.a[1])], B = glide ? [X(v.a[0]), h - 24] : [X(to[0]), Y(to[1])]; if (!glide) { seg2(c, A, B, C.gold, 1.5, [4, 4]); } dot(c, A[0], A[1], 3, C.dimfill); }
      if (go && glide) { label(c, `${v.w} ${v.to}`, v.a[0] ? R + 8 : L - 8, h - 14, C.gold, v.a[0] ? 'right' : 'left'); return; }
      put2(to, v, snd, go);
    });
    at.forEach(o => { const back = o.p[0] > 0.6, clash = o.ws.length > 1, col = clash ? C.red : o.mv ? C.gold : C.cyan; dot(c, X(o.p[0]), Y(o.p[1]), clash ? 7 : 5, col); label(c, `${o.ws.join(' = ')}  ${o.snd}`, X(o.p[0]) + (back ? -12 : 12), Y(o.p[1]) + (o.p[1] === 0 ? 14 : o.p[1] === 1 ? 14 : 0), col, back ? 'right' : 'left'); });
  } });
  function text() {
    const on = moved(), x = M.collisions(on, late()), all = on.length === 7;
    box('late').disabled = !box('ea').checked;
    put('#c3A', u('of7', on.length)); put('#c3B', u('pairs', x.length)); put('#c3C', x.length ? x.slice(0, 6).map(p => p[0] + ' = ' + p[1]).join(', ') + (x.length > 6 ? ' …' : '') : '–');
    putHTML('#c3Say', t('ch3.say.' + (!on.length ? 'none' : all && late() ? 'late' : all ? 'step' : x.length ? 'clash' : 'gap'), { n: x.length, k: on.length })); s.dirty = true;
  }
  const choose = (ids, l) => () => { M.V7.forEach(v => { box(v.id).checked = ids.includes(v.id); }); box('late').checked = l; text(); };
  const ALL = M.V7.map(v => v.id);
  click('c3P0', choose([], false)); click('c3P1', choose(['e'], false)); click('c3P2', choose(ALL, false)); click('c3P3', choose(ALL, true));
  [...ALL, 'late'].forEach(i => box(i).addEventListener('change', () => { if (!box('ea').checked) box('late').checked = false; text(); }));
  langHooks.push(text);
}

/* ───────── ch5: when each letter was heard ───────── */
{
  function text() {
    const y = num('c5Y'), S = M.WORDS.map(e => [e, M.atYear(e, y)]); let was = 0, never = 0, q = 0;
    put('#c5Yo', u('year', y));
    $('#c5L').innerHTML = S.map(([e, a]) => {
      if (!a) return `<li><span class="wd" lang="en">·</span><small>${t('ch5.st.none')}</small></li>`;
      const l = a.L.some(x => x.s === 'lost'), n = a.L.some(x => x.s === 'never'); if (l || n) q++; if (l) was++; if (n) never++;
      const st = l ? 'lost' : n ? 'never' : e.x[0].kind === 'back' && y >= e.x[0].heard ? 'back' : 'on';
      return `<li><span class="wd" lang="en">${a.L.map(x => (x.s === 'on' ? x.c : `<u class="${x.s}">${x.c}</u>`)).join('')}</span><small>${t('ch5.st.' + st)}</small></li>`;
    }).join('');
    put('#c5A', u('words', q)); put('#c5B', u('words', was)); put('#c5C', u('words', never));
    putHTML('#c5Say', t('ch5.say.' + (y < 1300 ? 'a' : y < 1550 ? 'b' : y < 1690 ? 'c' : 'd'), { q, was, never }));
  }
  onIn(['c5Y'], text); langHooks.push(text);
}

/* ───────── ch8: seven reading rules against the 200 commonest words ───────── */
{
  const box = k => document.getElementById('c8' + k);
  function text() {
    const on = M.RULES.filter(k => box(k).checked), H = num('c8H'), s = M.score(on, M.LIST), B = M.bandShare(on), n = s.filter(Boolean).length;
    let left = H, learnt = 0; const cls = s.map(ok => (ok ? 'k1' : left-- > 0 ? (learnt++, 'k2') : 'k3'));
    $('#c8L').innerHTML = M.LIST.map((e, i) => `<span class="${cls[i]}">${e.w}</span>`).join('');
    put('#c8Ho', u('words', H)); put('#c8A', u('of200', n + learnt)); put('#c8B', pct(B[0])); put('#c8C', pct(M.D.slice(-500).filter(e => M.right(e, on)).length / 500)); put('#c8D', pct(M.D.filter(e => M.right(e, on)).length / N));
    putHTML('#c8Say', t('ch8.say.' + (learnt ? 'heart' : on.length === 7 ? 'all' : on.length ? 'some' : 'none'), { n, h: learnt, m: n + learnt, r: 200 - n - learnt, k: on.length }));
  }
  const choose = v => () => { M.RULES.forEach(k => { box(k).checked = v; }); text(); };
  M.RULES.forEach(k => box(k).addEventListener('change', text)); click('c8P0', choose(false)); click('c8P1', choose(true)); onIn(['c8H'], text); langHooks.push(text);
}

/* ───────── ch9: one spelling for each sound ───────── */
{
  function text() {
    const acc = radio('c9a'), W = radio('c9n') === 'w200' ? M.LIST : M.D, r = M.reform(W, acc), o = acc === 'us' ? 'gb' : 'us';
    $('#c9L').innerHTML = W.slice(0, 48).map(e => { const a = M.respell(e, acc); return `<span class="${a !== M.respell(e, o) ? 'd' : a === e.w ? 's' : ''}"><i>${e.w}</i><b>${a}</b></span>`; }).join('');
    $('#c9G').innerHTML = r.clash.map(g => `<span><i>${g.ws.join(', ')}</i><b>${g.k}</b></span>`).join('');
    put('#c9A', u('words', r.same.length)); put('#c9B', u('groups', r.clash.length)); put('#c9C', `${fmt(r.before, 2)} → ${u('letters', fmt(r.after, 2))}`); put('#c9D', u('words', r.differ));
    putHTML('#c9Say', t('ch9.say.' + acc, { n: W.length, s: W.length - r.same.length, c: r.clash.length, d: r.differ }));
  }
  onRadio('c9a', text); onRadio('c9n', text); langHooks.push(text);
}

applyLang(); requestAnimationFrame(loop); window.__essayReady = true;
})();
