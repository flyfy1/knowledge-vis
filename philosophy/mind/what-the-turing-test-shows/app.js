/* What the Turing test shows: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.TuringModels;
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

/* ───── ch4: read a score ───── */
{
  let k = 10, share = 10 / 30, cur = 'goost';
  const n = () => num('c4N');
  const s = reg($('#c4Cv'), { draw() {
    const { c, w, h } = fit($('#c4Cv')), N = n(), J = M.judge(k, N), p = M.pmf(N), L = 14, R = w - 14, bot = h - 34, top = 46, max = Math.max(...p), X = q => L + q * (R - L), bw = Math.max(1, (R - L) / (N + 1) - (N < 80 ? 1.5 : 0));
    c.fillStyle = 'rgba(99,199,230,.13)'; c.fillRect(X(J.lo / N) - bw / 2, top, X(J.hi / N) - X(J.lo / N) + bw, bot - top);
    for (let i = 0; i <= N; i++) { const y = p[i] / max * (bot - top - 8); if (y < 0.4) continue; c.fillStyle = i >= J.lo && i <= J.hi ? C.cyan : C.dimfill; c.fillRect(X(i / N) - bw / 2, bot - y, bw, y); }
    seg2(c, [L, bot], [R, bot], C.mute, 1); for (const q of [0, 0.5, 1]) label(c, u('pct', fmt(100 * q)), X(q), bot + 16, C.mute, q === 0 ? 'left' : q === 1 ? 'right' : 'center');
    seg2(c, [X(0.3), top - 10], [X(0.3), bot], C.violet, 1.5, [5, 4]); label(c, u('pct', '30'), X(0.3), bot + 16, C.violet, 'center');
    const x = X(k / N); seg2(c, [x, 26], [x, bot], C.gold, 2.5); label(c, `${k} / ${N}`, Math.min(R - 26, Math.max(L + 26, x)), 14, C.gold, 'center');
  } });
  function text() {
    const N = n(), J = M.judge(k, N);
    put('#c4No', fmt(N)); put('#c4Ko', fmt(k));
    put('#c4A', u('pct', fmt(100 * k / N, 1))); put('#c4B', t('ch4.band', { a: J.lo, b: J.hi }));
    put('#c4F', t('ch4.f.' + (J.forecast ? 'yes' : 'no'))); put('#c4S', t('ch4.s.' + J.side));
    $$('#c4P button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === cur)));
    putHTML('#c4Say', (cur ? t('ch4.set.' + cur) + ' ' : '') + t('ch4.say.' + J.side + (J.forecast ? '1' : '0'))); s.dirty = true;
  }
  function games() { cur = null; k = Math.round(share * n()); $('#c4K').max = n(); setN('c4K', k); text(); }
  onIn(['c4N'], games); onIn(['c4K'], () => { cur = null; k = num('c4K'); share = k / n(); text(); });
  $$('#c4P button').forEach(b => b.addEventListener('click', () => { const [a, N] = M.RESULTS[b.dataset.k]; cur = b.dataset.k; setN('c4N', N); $('#c4K').max = N; k = a; share = a / N; setN('c4K', k); text(); }));
  langHooks.push(text);
}

/* ───── ch5: does a longer talk help? ───── */
{
  const MAX = 40, h = () => (fitted ? M.hint(M.TALK[fitted].a[0] / M.TALK[fitted].a[1], M.SHORT) : num('c5H') / 100), r = () => num('c5R') / 100;
  let fitted = 'eliza';
  const s = reg($('#c5Cv'), { draw() {
    const { c, w, h: H } = fit($('#c5Cv')), L = 46, R = w - 14, top = 16, bot = H - 36, X = m => L + (m - 1) / (MAX - 1) * (R - L), Y = v => bot - v * (bot - top);
    for (const v of [0, 0.5, 1]) { seg2(c, [L, Y(v)], [R, Y(v)], v === 0.5 ? C.mute : C.grid, 1, v === 0.5 ? [5, 4] : null); label(c, u('pct', fmt(100 * v)), L - 6, Y(v), C.mute, 'right'); }
    for (const m of [1, 8, 22, 40]) label(c, String(m), X(m), bot + 13, C.mute, m === 40 ? 'right' : 'center'); label(c, t('ch5.cv.x'), (L + R) / 2, bot + 27, C.mute, 'center');
    const pts = q => Array.from({ length: MAX }, (_, i) => [X(i + 1), Y(M.right(h(), i + 1, q))]);
    if (r() > 0) path(c, pts(0), C.dimfill, 2); path(c, pts(r()), C.gold, 2.5);
    const m = num('c5M'); dot(c, X(m), Y(M.right(h(), m, r())), 6, C.gold);
    if (fitted) { const T = M.TALK[fitted]; [[M.SHORT, T.a], [M.LONG, T.b]].forEach(([q, [a, b]]) => { const v = a / b, e = 1.96 * Math.sqrt(v * (1 - v) / b); seg2(c, [X(q), Y(v - e)], [X(q), Y(v + e)], C.cyan, 2); dot(c, X(q), Y(v), 5, C.cyan); }); }
  } });
  function text() {
    const m = num('c5M'), a = M.right(h(), m, r());
    put('#c5Ho', fmt(h(), 2)); put('#c5Mo', String(m)); put('#c5Ro', u('pct', num('c5R')));
    put('#c5A', u('pct', fmt(100 * a, 1))); put('#c5B', u('pct', fmt(100 - 100 * a, 1))); put('#c5C', r() > 0 ? u('pct', fmt(100 * M.Phi(h() / Math.sqrt(r()) / Math.SQRT2), 1)) : t('ch5.nolimit.' + (h() > 0 ? 'up' : h() < 0 ? 'down' : 'flat')));
    $$('#c5P button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === fitted)));
    const x = h(), g = fitted ? { p: fmt(100 * M.right(h(), M.LONG, r()), 1), o: fmt(100 * M.TALK[fitted].b[0] / M.TALK[fitted].b[1], 1) } : null, d = g && Math.abs(g.p - g.o);
    putHTML('#c5Say', fitted ? t('ch5.say.' + (d < 8 ? 'near' : 'far'), g) : t('ch5.say.' + (x > 0 ? (r() > 0 ? 'cap' : 'up') : x < 0 ? 'wrong' : 'zero'))); s.dirty = true;
  }
  onIn(['c5H'], () => { fitted = null; text(); }); onIn(['c5M', 'c5R'], text);
  $$('#c5P button').forEach(b => b.addEventListener('click', () => { fitted = b.dataset.k; setN('c5H', Math.round(100 * h())); setN('c5R', 0); setN('c5M', M.LONG); text(); }));
  langHooks.push(text);
}

/* ───── ch6: twelve rules. The reader picks one of fifteen prepared lines; there is no text box ───── */
{
  const N = 12, LINES = 15, word = Array(LINES).fill(0); let cur = 0;
  const el = (tag, cls, s) => { const e = document.createElement(tag); if (cls) e.className = cls; if (s != null) e.textContent = s; return e; };
  const said = i => M.line(t('ch6.try.' + (i + 1)), word[i]);
  const press = (cls, s, on, fn, d) => { const b = el('button', 'btn' + cls, s); b.type = 'button'; b.setAttribute('aria-pressed', String(on)); Object.assign(b.dataset, d); b.addEventListener('click', () => { fn(); draw(); const [k, v] = Object.entries(d)[0], again = $(`#c6P [data-${k}="${v}"]`); if (again) again.focus({ preventScroll: true }); }); return b; };
  function draw() {
    const L = effLang(), en = L === 'en', rules = Array.from({ length: N }, (_, i) => [t('ch6.p.' + (i + 1)), t('ch6.a.' + (i + 1))]);
    const s = said(cur).text, r = M.reply(s, rules, t('ch6.swap'), en), y = $('#c6Y'), a = $('#c6R'), [p, q] = rules[r.rule - 1][1].split('{x}');
    y.textContent = ''; let at = 0; for (const [span, cls] of [[r.key, 'kw'], [r.cut, 'cp']]) if (span) { y.append(s.slice(at, span[0]), el('span', cls, s.slice(...span))); at = span[1]; } y.append(s.slice(at));
    a.textContent = ''; a.append(p); if (q != null) a.append(el('span', 'cp', r.x), q);
    put('#c6F', t('ch6.fired.' + (!r.key ? 'none' : !r.cut ? 'key' : r.x === r.raw ? 'copy' : 'swap'), { n: r.rule, k: r.key ? s.slice(...r.key) : '', x: r.raw }));
    const box = $('#c6P'); box.textContent = '';
    for (let i = 0; i < LINES; i++) {
      box.append(press('', said(i).text, i === cur, () => { cur = i; }, { l: i })); if (i !== cur || !said(i).words.length) continue;
      const row = el('div', 'swapw'); row.setAttribute('role', 'group'); row.setAttribute('aria-label', t('ch6.swapw')); row.append(el('small', '', t('ch6.swapw')));
      said(i).words.forEach((w, k) => row.append(press('', w, k === word[i], () => { word[i] = k; }, { w: k }))); box.append(row);
    }
    const ol = $('#c6L'); ol.textContent = ''; rules.forEach(([f, g], i) => { const li = el('li', r.rule === i + 1 ? 'on' : ''); li.append(el('code', '', f.replace(/\|/g, ' | ')), el('span', '', g.replace('{x}', '…'))); ol.append(li); });
  }
  langHooks.push(draw);
}

/* ───── ch7: the answer book, written out as a number ───── */
{
  function text() {
    const V = Number(radio('c7v')), L = num('c7L'), m = num('c7M'), D = M.digits(V, L, m), per = D / m;
    put('#c7Lo', String(L)); put('#c7Mo', String(m)); putHTML('#c7A', `10<sup>${D}</sup>`); put('#c7B', t('ch7.words', { n: M.passes(V) }));
    const z = $('#c7Z'); z.textContent = ''; z.append('1'); for (let i = 0; i < m; i++) { const e = document.createElement('i'); e.className = i % 2 ? 'b' : 'a'; e.textContent = '0'.repeat(per); z.append(e); }
    putHTML('#c7Say', t('ch7.say', { d: fmt(D), p: fmt(per) }));
  }
  onIn(['c7L', 'c7M'], text); onRadio('c7v', text); langHooks.push(text);
}

/* ───── ch8: inside the room ───── */
{
  const SHAPE = ['M5 19V5H19', 'M12 4L20 19H4Z', 'M5 12A7 7 0 0 1 19 12M12 12V20', 'M4 8H20M4 16H20M12 4V20', 'M5 5L19 19M5 19H19', 'M12 5A7 7 0 1 0 12.1 5M12 12V20', 'M4 6H20L12 19Z', 'M6 5V19M18 5V19M6 12H18', 'M4 12Q8 3 12 12T20 12', 'M6 4H18V20M6 12H18', 'M12 4L19 12L12 20L5 12ZM12 4V20', 'M5 19Q5 5 19 5M5 19H19', 'M12 12A3 3 0 1 1 15 12A6 6 0 1 1 9 7', 'M4 18L9 6L14 18L19 6', 'M5 5A7 5 0 0 0 19 5M5 19A7 5 0 0 1 19 19'];
  const sign = i => `<svg class="sg" viewBox="0 0 24 24" role="img" aria-label="${t('ch8.sign', { n: i + 1 })}"><path d="${SHAPE[i]}"/></svg>`;
  let seed = 3, R = M.room(seed), i = 0, good = 0, picked = null;
  const word = s => (s < 6 ? t('ch8.thing.' + s) : s < 12 ? t('ch8.place.' + (s - 6)) : t('ch8.dunno'));
  function draw() {
    const open = $('#c8O').checked, Q = R.asks[i], mean = s => (open ? `<small>${s}</small>` : '');
    $('#c8S').innerHTML = R.story.map(l => `<li><span>${l.map(sign).join('')}</span>${mean(t('ch8.line', { x: word(l[0]), y: word(l[1]) }))}</li>`).join('');
    $('#c8Q').innerHTML = `<span>${Q.q.map(sign).join('')}</span>${mean(t(Q.q[1] === 12 ? 'ch8.askw' : 'ch8.askt', { x: word(Q.q[0]) }))}`;
    $('#c8R').innerHTML = [12, 13, 14].map((s, n) => `<li>${t('ch8.rule.' + (n + 1), { s: sign(s) })}</li>`).join('');
    $('#c8C').innerHTML = Q.choices.map(s => `<button type="button" class="btn${picked === s ? (s === Q.a ? ' ok' : ' no') : ''}" data-s="${s}"${picked !== null ? ' disabled' : ''}>${sign(s)}${mean(word(s))}</button>`).join('');
    $$('#c8C button').forEach(b => b.addEventListener('click', () => { picked = Number(b.dataset.s); if (picked === Q.a) good++; draw(); $('#c8N').focus({ preventScroll: true }); }));
    put('#c8G', t('ch8.score', { a: good, b: i + (picked !== null ? 1 : 0) })); $('#c8N').disabled = picked === null; put('#c8N', t(i === R.asks.length - 1 ? 'ch8.again' : 'ch8.next'));
    putHTML('#c8Say', t('ch8.say.' + (picked === null ? 'ask' : picked === Q.a ? 'right' : 'wrong') + (open ? 'o' : 'c')));
  }
  $('#c8O').addEventListener('change', draw);
  click('c8N', () => { if (i === R.asks.length - 1) { seed++; R = M.room(seed); i = 0; good = 0; } else i++; picked = null; draw(); });
  langHooks.push(draw);
}

applyLang(); requestAnimationFrame(loop); window.__essayReady = true;
})();
