/* How does Google Translate work: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.TranslationModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6' };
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
const io = new IntersectionObserver(es => es.forEach(e => { for (const s of sims) if (s.cv === e.target) { s.vis = e.isIntersecting; s.dirty = true; } }), { rootMargin: '60px' });
function reg(cv, o) { o.cv = cv; o.vis = false; o.dirty = true; sims.push(o); io.observe(cv); return o; }
window.addEventListener('resize', () => sims.forEach(s => { s.dirty = true; }));
function loop() {
  for (const s of sims) if (s.vis && s.dirty) { s.dirty = false; s.draw(); s.cv.dataset.drawn = String(1 + Number(s.cv.dataset.drawn || 0)); }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const radio = name => document.querySelector(`input[name="${name}"]:checked`).value;
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));
const line = (c, a, b, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); };
const label = (c, s, x, y, col, al) => { c.font = FONT; c.fillStyle = col; c.textAlign = al || 'left'; c.fillText(s, x, y); };
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const path = (c, pts, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); };
const pct = (x, d) => u('pct', fmt(100 * x, d));
const words = L => L.map(x => `<b lang="de">${x}</b>`).join(t('u.sep'));

/* ───── ch3: which word goes with which ───── */
{
  const chosen = () => M.PAIRS.filter((p, i) => $(`#c3P${i}`).checked);
  function text() {
    const P = chosen(), r = num('c3R'); put('#c3Ro', fmt(r));
    if (!P.length) { $('#c3T').innerHTML = ''; put('#c3A', '–'); put('#c3B', '–'); put('#c3C', '–'); putHTML('#c3Say', t('ch3.say.none')); return; }
    const A = M.align(P, r), B = A.G.map(g => Object.assign({ g }, M.best(A.t, g))), sure = B.filter(b => b.p >= 0.9), stuck = M.align(P, 60), S = A.G.filter(g => M.best(stuck.t, g).tie);
    $('#c3T').innerHTML = `<tr><td></td>${A.E.map(e => `<th scope="col" lang="en">${e}</th>`).join('')}</tr>` + A.G.map(g => `<tr><th scope="row" lang="de">${g}</th>${A.E.map(e => { const v = A.t[g][e]; return `<td style="background:rgba(233,185,73,${(0.75 * v).toFixed(2)})"${v > 0.6 ? ' class="hi"' : ''}>${fmt(100 * v)}</td>`; }).join('')}</tr>`).join('');
    put('#c3A', fmt(P.length)); put('#c3B', t('u.of', { a: sure.length, b: A.G.length })); put('#c3C', A.t.der && A.t.der.the != null ? fmt(A.t.der.the, 3) : '–');
    const k = r === 0 ? 'zero' : S.length === A.G.length ? 'allstuck' : S.length ? 'stuck' : sure.length === A.G.length ? 'done' : 'more';
    putHTML('#c3Say', t('ch3.say.' + k, { r, n: sure.length, m: A.G.length, w: words(S) }));
  }
  onIn(['c3R'], text); M.PAIRS.forEach((p, i) => $(`#c3P${i}`).addEventListener('change', text)); langHooks.push(text);
}

/* ───── ch4: every order of the words ───── */
{
  function text() {
    const job = radio('c4k'), n = num('c4N'), R = M.rank(job, n), J = M.JOBS[job], top = R.list[0], flat = R.level > 1;
    put('#c4No', t('ch4.lines', { n })); put('#c4G', J.g); put('#c4W', J.w); put('#c4A', fmt(R.n)); put('#c4B', flat ? '–' : fmt(R.place)); put('#c4C', pct(R.right.p, 1));
    const shown = R.list.slice(0, 5);
    $('#c4L').innerHTML = flat ? `<li><b>${t('ch4.level')}</b></li>` : shown.map(x => `<li class="${x.s === J.right ? 'ok' : ''}"><b lang="en">${x.s}</b><span class="bar"><i style="width:${Math.max(0.5, 100 * x.p).toFixed(1)}%"></i></span><u>${pct(x.p, 1)}</u></li>`).join('');
    $('#c4T').innerHTML = M.TEXT.map((s, i) => `<li class="${i < n ? '' : 'off'}" lang="en">${s}</li>`).join('');
    putHTML('#c4Say', t('ch4.say.' + (flat ? 'flat' : top.s === J.right ? 'good' : 'turned'), { n: fmt(R.n), s: `<b lang="en">${top.s}</b>`, p: pct(top.p, 1), k: fmt(R.place), q: pct(R.right.p, 1) }));
  }
  onIn(['c4N'], text); onRadio('c4k', text); langHooks.push(text);
}

/* ───── ch6: overlap score ───── */
{
  function text() {
    const two = radio('c6r') === 'two', max = Number(radio('c6m')), L = M.scores(two, max), id = radio('c6c'), x = L.find(q => q.id === id);
    $('#c6L').innerHTML = L.map(q => `<li class="${q.ok ? 'ok' : 'no'}"><b lang="en">${q.s}</b><span class="bar"><i style="width:${Math.max(0.5, 100 * q.score).toFixed(1)}%"></i></span><u>${fmt(q.score, 3)}</u><em>${t(q.ok ? 'ch6.ok' : 'ch6.no')}</em></li>`).join('');
    $('#c6R2').hidden = !two;
    $('#c6P').innerHTML = x.P.map((p, i) => `<div><span>${t('ch6.run', { n: i + 1 })}</span><b>${t('u.of', { a: p.hit, b: p.all })}</b></div>`).join('') + `<div><span>${t('ch6.short')}</span><b>× ${fmt(x.brief, 3)}</b></div>`;
    const good = L.filter(q => q.ok), bad = L.filter(q => !q.ok), over = bad.filter(q => good.some(g => q.score > g.score + 1e-9)).length, zero = good.filter(q => q.score === 0).length;
    putHTML('#c6Say', t('ch6.say', { b: over, z: zero, x: `<b lang="en">${x.s}</b>`, s: fmt(x.score, 3) }) + ' ' + t(x.P.some(p => !p.hit) ? 'ch6.whyzero' : 'ch6.how', { n: max }));
  }
  onRadio('c6r', text); onRadio('c6m', text); onRadio('c6c', text); langHooks.push(text);
}

/* ───── ch7: there and back ───── */
{
  function text() {
    const p = num('c7P') / 100, c = num('c7C') / 100, how = radio('c7k'), r = M.back(p, c, how), all = r.he + r.she;
    put('#c7Po', u('pct', num('c7P'))); put('#c7Co', u('pct', num('c7C')));
    const bar = (he, she, ask) => `<i class="he" style="width:${100 * he}%"></i><i class="she" style="width:${100 * she}%"></i><i class="ask" style="width:${100 * ask}%"></i>`;
    $('#c7B1').innerHTML = bar(p, 1 - p, 0); $('#c7B2').innerHTML = bar(r.he, r.she, r.ask);
    put('#c7H1', pct(p)); put('#c7H2', all ? pct(r.he / all) : '–'); put('#c7A', pct(r.right, 1)); put('#c7W', pct(r.wrong, 1)); put('#c7Q', pct(r.ask, 1));
    putHTML('#c7Say', t('ch7.say.' + (c === 1 ? 'full' : how), { p: pct(p), h: all ? pct(r.he / all) : '–', w: pct(r.wrong, 1), a: pct(r.ask, 1), c: pct(c) }));
  }
  onIn(['c7P', 'c7C'], text); onRadio('c7k', text); langHooks.push(text);
}

/* ───── ch8: how much text, and how clean ───── */
{
  let seed = 1; const memo = new Map(), run = (n, bad) => { const k = `${seed}/${n}/${bad}`; if (!memo.has(k)) memo.set(k, M.learn(n, bad, seed)); return memo.get(k); };
  const size = () => M.SIZES[num('c8N')], bad = () => num('c8D') / 100;
  const s = reg($('#c8Cv'), { draw() {
    const { c, w, h } = fit($('#c8Cv')), L = 34, R = w - 20, top = 16, bot = h - 40, n = M.SIZES.length - 1, X = i => L + i / n * (R - L), Y = v => bot - v / M.WORDS * (bot - top);
    for (const v of [0, 20, 40]) { line(c, [L, Y(v)], [R, Y(v)], C.grid, 1); label(c, String(v), L - 8, Y(v), C.mute, 'right'); }
    M.SIZES.forEach((v, i) => label(c, String(v), X(i), bot + 14, C.mute, 'center')); label(c, t('ch8.cv.x'), (L + R) / 2, bot + 30, C.mute, 'center');
    line(c, [X(num('c8N')), top], [X(num('c8N')), bot], C.mute, 1);
    const pts = b => M.SIZES.map((v, i) => [X(i), Y(run(v, b).right)]);
    path(c, pts(0), C.cyan, 2); path(c, pts(bad()), C.gold, 3); pts(bad()).forEach(p => dot(c, p[0], p[1], 3.5, C.gold)); dot(c, X(num('c8N')), Y(run(size(), bad()).right), 6, C.ink);
  } });
  function text() {
    const r = run(size(), bad()), z = run(size(), 0); put('#c8No', fmt(size())); put('#c8Do', u('pct', num('c8D')));
    $('#c8W').innerHTML = r.state.map(v => `<i class="${v}"></i>`).join(''); $('#c8W').setAttribute('aria-label', t('ch8.grid', { a: r.right, b: r.wrong, c: r.never }));
    put('#c8A', t('u.of', { a: r.right, b: M.WORDS })); put('#c8B', fmt(r.wrong)); put('#c8C', fmt(r.never));
    putHTML('#c8Say', t('ch8.say.' + (r.right === M.WORDS ? 'all' : r.never ? 'never' : 'wrong'), { n: fmt(size()), a: r.right, b: r.wrong, c: r.never }) + (num('c8D') ? ' ' + t('ch8.say.clean', { z: z.right }) : '')); s.dirty = true;
  }
  onIn(['c8N', 'c8D'], text); $('#c8New').addEventListener('click', () => { seed++; text(); }); langHooks.push(text);
}

applyLang(); requestAnimationFrame(loop); window.__essayReady = true;
})();
