/* Why strangers cooperate: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.CoopModels;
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

/* chart helpers */
function frame(w, h, m, x0, x1, y0, y1) {
  const L = m[3], R = w - m[1], T = m[0], B = h - m[2];
  const f = { L, R, T, B, x0, x1, y0, y1 };
  f.X = x => L + (R - L) * (x - f.x0) / (f.x1 - f.x0); f.Y = y => B - (B - T) * (y - f.y0) / (f.y1 - f.y0);
  return f;
}
function axes(c, f, xLab, yLab) {
  c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.T); c.lineTo(f.L, f.B); c.lineTo(f.R, f.B); c.stroke();
  c.fillStyle = C.mute; c.font = FONT;
  if (xLab) { c.textAlign = 'right'; c.fillText(xLab, f.R, f.B + 26); }
  if (yLab) { c.textAlign = 'left'; c.fillText(yLab, f.L + 6, f.T - 10); }
}
function legend(c, f, items) {
  let x = f.L + 8, y = f.T + 10;
  c.font = FONT; c.textAlign = 'left';
  for (const [col, label] of items) {
    const w = c.measureText(label).width + 26;
    if (x + w > f.R && x > f.L + 8) { x = f.L + 8; y += 18; }
    c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke();
    c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w;
  }
}

const chk = id => document.getElementById(id).checked;
const onChk = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('change', fn));
const click = (id, fn) => document.getElementById(id).addEventListener('click', fn);
const pct = (x, d) => u('pct', fmt(x * 100, d));
function grid(c, f, xs, ys, xf, yf) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.font = FONT; c.fillStyle = C.mute;
  for (const y of ys) { const yy = f.Y(y); c.beginPath(); c.moveTo(f.L, yy); c.lineTo(f.R, yy); c.stroke(); c.textAlign = 'right'; c.fillText(yf(y), f.L - 8, yy); }
  for (const x of xs) { const xx = f.X(x); c.textAlign = 'center'; c.fillText(xf(x), xx, f.B + 13); }
}
function line(c, pts, col, w, dash) {
  c.strokeStyle = col; c.lineWidth = w || 2.4; c.setLineDash(dash || []); c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]);
}
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const same = (a, b) => Math.abs(a - b) < 1e-6;
const sep = () => (effLang() === 'zh' ? '、' : ', ');

/* ───────── ch3: the 1980 scores, entries on and off ───────── */
(() => {
  const ol = $('#c3R'), keep = new Set(M.range(15)); if (!ol) return;
  const name = i => M.A80.names[i] && i ? M.A80.names[i] : t('ch3.n.' + M.A80.ids[i]);
  function sync() {
    const focus = document.activeElement && ol.contains(document.activeElement) ? document.activeElement.id : null;
    const R = M.rank80([...keep]), out = M.range(15).filter(i => !keep.has(i)), top = R.length ? R[0].points : 1;
    const row = (i, k, v, cls) => `<li class="${cls}${i === 0 ? ' tft' : ''}"><label class="row"><input type="checkbox" id="c3_${i}" value="${i}"${keep.has(i) ? ' checked' : ''}><span class="k">${k}</span><span class="n"><span class="nm">${esc(name(i))}</span>${v == null ? '' : `<span class="bar"><i style="width:${(100 * v / 600).toFixed(1)}%"></i></span>`}</span><span class="v">${v == null ? t('na') : fmt(v, 1)}</span></label></li>`;
    ol.innerHTML = R.map((r, k) => row(r.i, k + 1, r.points, same(r.points, top) ? 'top' : '')).join('') + out.map(i => row(i, '', null, 'out')).join('');
    if (focus) { const e = document.getElementById(focus); if (e) e.focus({ preventScroll: true }); }
    const w = R[0], me = R.findIndex(r => r.i === 0);
    putHTML('#c3Say', !w ? t('ch3.say.none') : w.i === 0 ? t('ch3.say.one', { n: R.length, p: fmt(w.points, 1) }) : t('ch3.say.other', { n: R.length, w: esc(name(w.i)), p: fmt(w.points, 1), k: me < 0 ? t('na') : me + 1, q: me < 0 ? t('na') : fmt(R[me].points, 1) }));
  }
  const only = (...ids) => { keep.clear(); M.range(15).forEach(i => { if (!ids.includes(M.A80.ids[i])) keep.add(i); }); sync(); };
  ol.addEventListener('change', e => { const i = Number(e.target.value); if (e.target.checked) keep.add(i); else keep.delete(i); sync(); });
  click('c3All', () => only()); click('c3Gra', () => only('GRA')); click('c3Dow', () => only('DOW')); click('c3Both', () => only('GRA', 'DOW'));
  langHooks.push(sync); sync();
})();

/* ───────── ch4: a tournament of one's own ───────── */
(() => {
  const ol = $('#c4R'); if (!ol) return;
  const boxes = M.ORDER.map(k => document.getElementById('c4_' + k)), sel = ['q0', 'q1', 'q2', 'q3', 'q4'].map(q => document.getElementById('c4' + q));
  function sync() {
    const e = num('c4E'), field = boxes.filter(b => b.checked).map(b => b.value), code = chk('c4On') ? sel.map(s => s.value).join('') : null;
    put('#c4Eo', pct(e, 0));
    const R = field.length || code ? M.league(field, { e, code }) : [], win = R.filter(r => same(r.score, R[0].score));
    ol.innerHTML = R.map(r => { const k = R.findIndex(x => same(x.score, r.score)) + 1; return `<li class="${k === 1 ? 'top' : ''}${r.id === 'tft' ? ' tft' : ''}${r.id === 'you' ? ' me' : ''}"><div class="row"><span class="k">${k}</span><span class="n"><span class="nm">${esc(t('ch4.n.' + r.id))}</span><span class="bar"><i style="width:${(100 * r.score / 5).toFixed(1)}%"></i></span></span><span class="v">${fmt(r.score, 3)}</span></div></li>`; }).join('');
    const v = { n: R.length, e: pct(e, 0), w: win.map(r => esc(t('ch4.n.' + r.id))).join(sep()), s: R.length ? fmt(R[0].score, 2) : '' };
    const you = R.find(r => r.id === 'you');
    let s = !R.length ? t('ch4.say.none') : t(win.length > 1 ? 'ch4.say.tie' : 'ch4.say.one', v);
    if (you) s += ' ' + t('ch4.say.you', { k: R.findIndex(x => same(x.score, you.score)) + 1, n: R.length });
    putHTML('#c4Say', s);
  }
  const field = (...ids) => { boxes.forEach(b => { b.checked = !ids.length || ids.includes(b.value); }); sync(); };
  click('c4All', () => field()); click('c4Hard', () => field('tft', 'grim', 'alld')); click('c4Soft', () => field('allc', 'alld', 'rand'));
  onIn(['c4E'], sync); boxes.concat(sel).forEach(b => b.addEventListener('change', () => { if (b.tagName === 'SELECT') document.getElementById('c4On').checked = true; sync(); })); onChk(['c4On'], sync);
  langHooks.push(sync); sync();
})();

/* ───────── ch5: helping people one will not meet again ───────── */
(() => {
  const cv = $('#c5Cv'); if (!cv) return; let R;
  function sync() {
    const q = num('c5Q'), b = num('c5B'), rule = radio('rule'); R = M.repute({ q, b, rule });
    put('#c5Qo', pct(q, 0)); put('#c5Bo', fmt(b)); put('#c5N', pct(R.need, 0)); put('#c5H', pct(R.end.help, 0)); put('#c5D', pct(R.end.d, 0));
    putHTML('#c5Say', t('ch5.say.' + (q <= R.need ? 'cant' : R.end.help > 0.8 ? 'up' : R.end.help > 0.2 ? 'mid' : 'down'), { q: pct(q, 0), b: fmt(b), need: pct(R.need, 0), h: pct(R.end.help, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [66, 14, 42, 46], 0, M.REP.gens, 0, 1);
    grid(c, f, [0, 40, 80, 120], [0, 0.5, 1], String, y => pct(y, 0)); axes(c, f, t('ch5.cv.x'), '');
    [['x', C.red], ['c', C.cyan], ['d', C.green]].forEach(([k, col]) => line(c, R.path.map((p, i) => [f.X(i), f.Y(p[k])]), col));
    legend(c, { ...f, T: 4 }, [[C.green, t('ch5.cv.d')], [C.cyan, t('ch5.cv.c')], [C.red, t('ch5.cv.n')]]);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c5Q', 'c5B'], go); onRadio('rule', go); langHooks.push(sync); sync();
})();

/* ───────── ch6: contributions slipping ───────── */
(() => {
  const cv = $('#c6Cv'); if (!cv) return; let R;
  function sync() {
    const free = num('c6F'), match = num('c6M'), start = num('c6S'); R = M.drift({ free, match, start });
    const last = R.give[9], tot = R.give.reduce((s, g) => s + M.PG.y + (M.PG.a * M.PG.n - 1) * g, 0);
    put('#c6Fo', pct(free, 0)); put('#c6Mo', pct(match, 0)); put('#c6So', fmt(start)); put('#c6A', fmt(R.give[0], 1)); put('#c6B', fmt(last, 1)); put('#c6E', fmt(tot, 0) + ' / ' + fmt(320));
    putHTML('#c6Say', t('ch6.say.' + (free === 0 && match === 1 ? 'hold' : match === 1 ? 'free' : 'down'), { a: fmt(R.give[0], 1), b: fmt(last, 1) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [48, 14, 42, 32], 1, 10, 0, 20);
    grid(c, f, [1, 4, 7, 10], [0, 5, 10, 15, 20], String, String); axes(c, f, t('ch6.cv.x'), '');
    line(c, R.belief.map((v, i) => [f.X(i + 1), f.Y(v)]), C.mute, 2, [5, 4]); line(c, R.give.map((v, i) => [f.X(i + 1), f.Y(v)]), C.gold); R.give.forEach((v, i) => dot(c, f.X(i + 1), f.Y(v), 3.5, C.gold));
    legend(c, { ...f, T: 4 }, [[C.gold, t('ch6.cv.give')], [C.mute, t('ch6.cv.exp')]]);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c6F', 'c6M', 'c6S'], go); langHooks.push(sync); sync();
})();

/* ───────── ch7: fines ───────── */
(() => {
  const cv = $('#c7Cv'), cw = $('#c7Cw'); if (!cv) return; let R, N, T;
  function sync() {
    const pun = num('c7P'), hit = num('c7H'), anti = num('c7A'); T = Number(radio('len')); R = M.fines({ pun, hit, anti, T }); N = M.fines({ T });
    const tip = M.tip(hit) + anti;
    put('#c7Po', pct(pun, 0)); put('#c7Ho', fmt(hit)); put('#c7Ao', pct(anti, 0)); put('#c7T', tip > 1 ? t('never') : pct(tip, 0)); put('#c7G', fmt(R.end * 20, 1) + ' / 20'); put('#c7S', fmt(R.total) + ' / ' + fmt(N.total));
    const k = pun === 0 && anti === 0 ? 'none' : R.gap <= 0 ? (anti > 0 && pun > M.tip(hit) ? 'anti' : 'low') : R.total < N.total ? 'tipno' : anti > 0 ? 'tippaya' : 'tippay';
    putHTML('#c7Say', t('ch7.say.' + k, { a: fmt(R.total), b: fmt(N.total), T, tip: pct(Math.min(tip, 1), 0) }));
  }
  const xs = () => (T === 10 ? [1, 4, 7, 10] : [1, 10, 20, 30, 40, 50]);
  const S = reg([cv, cw], { draw() {
    { const { c, w, h } = fit(cv), f = frame(w, h, [48, 14, 42, 48], 1, T, 0, 20); grid(c, f, xs(), [0, 10, 20], String, String); axes(c, f, t('ch7.cv.x'), '');
      line(c, N.share.map((v, i) => [f.X(i + 1), f.Y(v * 20)]), C.mute, 2, [5, 4]); line(c, R.share.map((v, i) => [f.X(i + 1), f.Y(v * 20)]), C.gold); legend(c, { ...f, T: 4 }, [[C.gold, t('ch7.cv.with')], [C.mute, t('ch7.cv.without')]]); }
    { const { c, w, h } = fit(cw), lo = Math.min(0, ...R.cum), hi = T === 10 ? 300 : 1500, f = frame(w, h, [30, 14, 42, 48], 1, T, lo < 0 ? Math.floor(lo / (hi / 3)) * (hi / 3) : 0, hi), ys = []; for (let y = f.y0; y <= hi; y += hi / 3) ys.push(y);
      grid(c, f, xs(), ys.length > 5 ? ys.filter(y => y % (hi / 3 * 2) === 0) : ys, String, y => fmt(y)); axes(c, f, t('ch7.cv.x'), t('ch7.cv.y'));
      line(c, N.cum.map((v, i) => [f.X(i + 1), f.Y(v)]), C.mute, 2, [5, 4]); line(c, R.cum.map((v, i) => [f.X(i + 1), f.Y(v)]), C.green); }
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c7P', 'c7H', 'c7A'], go); onRadio('len', go); langHooks.push(sync); sync();
})();

/* ───────── ch8: a shared stock ───────── */
(() => {
  const cv = $('#c8Cv'); if (!cv) return; let R;
  function sync() {
    const p = num('c8P'), F = num('c8F'), r = num('c8R'); R = M.commons({ p, F, r }); const last = R.stock.slice(-20), avg = last.reduce((a, b) => a + b, 0) / last.length, net = R.net.slice(-20).reduce((a, b) => a + b, 0) / 20;
    put('#c8Po', pct(p, 0)); put('#c8Fo', fmt(F)); put('#c8Ro', pct(r, 0)); put('#c8S', fmt(avg)); put('#c8H', pct(R.share.slice(-20).reduce((a, b) => a + b, 0) / 20, 0)); put('#c8N', fmt(net, 1) + ' / ' + fmt(R.best, 1)); put('#c8Q', R.need > 1 ? t('never') : pct(R.need, 0));
    putHTML('#c8Say', t('ch8.say.' + (p === 0 ? 'open' : avg >= 44 ? 'ok' : avg >= 15 ? 'mid' : 'low'), { s: fmt(avg), p: pct(p, 0) }));
  }
  const S = reg(cv, { draw() {
    const { c, w, h } = fit(cv), f = frame(w, h, [48, 14, 42, 38], 0, M.CM.T, 0, 100);
    grid(c, f, [0, 20, 40, 60], [0, 25, 50, 75, 100], String, String); axes(c, f, t('ch8.cv.x'), '');
    line(c, [[f.L, f.Y(50)], [f.R, f.Y(50)]], C.mute, 1.4, [3, 4]); line(c, R.share.map((v, i) => [f.X(i), f.Y(v * 100)]), C.red, 2); line(c, R.stock.map((v, i) => [f.X(i), f.Y(v)]), C.green, 2.6);
    legend(c, { ...f, T: 4 }, [[C.green, t('ch8.cv.stock')], [C.red, t('ch8.cv.take')]]);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c8P', 'c8F', 'c8R'], go); langHooks.push(sync); sync();
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
