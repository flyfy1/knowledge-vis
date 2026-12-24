/* Why you cannot divide by zero: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.ZeroModels;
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

const dot = (c, x, y, col, r = 4) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const path = (c, pts, col, w = 2.4, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]); };
const range = (n, f) => [...Array(n).keys()].map(f);
const narrow = w => w < 420;
/* formulas break after '=' or between terms, never inside brackets or a product with a single factor */
const glue = s => s.replace(/\([^()]*\)/g, m => m.replace(/ /g, '\u00a0')).replace(/([\wv]) × (?=[\d])/g, '$1\u00a0×\u00a0').replace(/ ([=≠]) /g, '\u00a0$1 ');

/* ───────── ch3: top and bottom both on the way to 0 ───────── */
(() => {
  const read = () => ({ c: num('c3C'), p: num('c3P'), q: num('c3Q'), k: num('c3K') });
  const pow = n => (n === 0 ? '1' : n === 1 ? 'x' : 'x' + '²³'[n - 2]);
  const top = o => (o.p === 0 ? String(o.c) : (o.c === 1 ? '' : o.c + ' ') + pow(o.p));
  function sync() {
    const o = read(), R = M.race(o), v = x => M.short(x);
    put('#c3Co', String(o.c)); put('#c3Po', pow(o.p)); put('#c3Qo', pow(o.q)); put('#c3Ko', '± ' + M.short(R.x, 3));
    put('#c3L', v(R.left)); put('#c3R', v(R.right)); put('#c3F', `${/x/.test(top(o)) ? '(' + top(o) + ')' : top(o)} ÷ ${o.q === 1 ? 'x' : pow(o.q)}`);
    putHTML('#c3Say', t('ch3.say.' + (o.p === 0 ? 'one' : 'both')) + ' ' + t('ch3.say.' + R.kind, { c: o.c }));
  }
  const S = reg($('#c3Cv'), { draw() {
    const { c, w, h } = fit($('#c3Cv')), o = read(), R = M.race(o), Y = 12, f = frame(w, h, [34, 14, 34, 40], -1, 1, -Y, Y);
    c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.Y(0)); c.lineTo(f.R, f.Y(0)); c.moveTo(f.X(0), f.T); c.lineTo(f.X(0), f.B); c.stroke();
    c.fillStyle = C.mute; c.textAlign = 'right'; [-10, -5, 0, 5, 10].forEach(y => c.fillText(M.fmt(y), f.L - 8, f.Y(y))); c.textAlign = 'center'; [-1, 1].forEach(x => c.fillText(M.fmt(x), f.X(x) + (x < 0 ? 8 : -6), f.B + 14)); c.fillText('x = 0', f.X(0), f.B + 14); c.textAlign = 'left'; c.fillText(t('ch3.cv.y'), 6, 14);
    for (const s of [-1, 1]) { const pts = []; for (let i = 1; i <= 400; i++) { const x = s * i / 400, y = R.at(x); if (Math.abs(y) <= Y) pts.push([f.X(x), f.Y(y)]); } if (pts.length) path(c, pts, s < 0 ? C.cyan : C.gold, 2.6); }
    c.strokeStyle = C.red; c.lineWidth = 1.5; if (R.kind === 'meet' || R.kind === 'zero') { c.beginPath(); c.arc(f.X(0), f.Y(R.kind === 'meet' ? o.c : 0), 6, 0, Math.PI * 2); c.stroke(); }
    for (const [x, y, col] of [[-R.x, R.left, C.cyan], [R.x, R.right, C.gold]]) {
      if (Math.abs(y) <= Y) dot(c, f.X(x), f.Y(y), col, 5);
      else { const up = y > 0, py = up ? f.T + 2 : f.B - 2, px = f.X(x); c.fillStyle = col; c.beginPath(); c.moveTo(px, py + (up ? -8 : 8)); c.lineTo(px - 6, py + (up ? 4 : -4)); c.lineTo(px + 6, py + (up ? 4 : -4)); c.fill(); }
    }
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c3C', 'c3P', 'c3Q', 'c3K'], go); langHooks.push(sync);
})();

/* ───────── ch4: choose a value for 1 ÷ 0 ───────── */
(() => {
  function sync() {
    const v = num('c4V'), one = radio('c4M') === 'one', R = M.invent({ v, prod: one ? 1 : 0 }), s = x => M.short(x, 4);
    put('#c4Vo', s(v)); put('#c4N', `${R.broken} / ${R.rows.length}`);
    putHTML('#c4B', R.rows.map(r => `<tr><td>${glue(t('ch4.law.' + r.id))}</td><td>${s(r.l)}</td><td>${s(r.r)}</td><td class="${r.ok ? 'y' : 'x'}">${t(r.ok ? 'ch4.ok' : 'ch4.no')}</td></tr>`).join(''));
    putHTML('#c4Say', t('ch4.say.' + (one ? (v === 0 ? 'onezero' : 'one') : v === 0 ? 'nought' : 'usual'), { v: s(v), n: R.broken }));
  }
  onIn(['c4V'], sync); onRadio('c4M', sync); langHooks.push(sync);
})();

/* ───────── ch6: four systems side by side ───────── */
(() => {
  const V = { n0: 0, n1: 1, n2: 2, m1: -1, inf: 'inf' }, O = { add: '+', sub: '-', mul: '*', div: '/' }, SYS = ['real', 'circle', 'ieee', 'wheel'];
  const show = (r, sys) => (r === null ? `<span class="w x">${t('ch6.none')}</span>` : r === 'absent' ? `<span class="w q">${t('ch6.absent')}</span>` : r === 'inf' ? (sys === 'ieee' ? '+∞' : '∞') : r === '-inf' ? '−∞' : r === 'bot' ? (sys === 'ieee' ? 'NaN' : '⊥') : M.short(r, 4));
  const sym = { '+': '+', '-': '−', '*': '×', '/': '÷' }, name = a => (a === 'inf' ? '∞' : M.short(a, 4)), par = a => (a === -1 ? '(−1)' : name(a));
  function sync() {
    const a = V[$('#c6A').value], b = V[$('#c6B').value], op = O[$('#c6O').value];
    const rows = [[a, op, b], [a, '-', a, 0], [a, '/', a, 1], [0, '*', a, 0]];
    putHTML('#c6T', rows.map(([x, o, y, want], i) => `<tr class="${i ? '' : 'ans'}"><td>${i ? name(x) : par(x)} ${sym[o]} ${par(y)}</td>` + SYS.map(s => { const r = M[s](x, o, y); return `<td class="${i ? (r === want ? 'y' : r === 'absent' ? 'q' : 'x') : ''}">${show(r, s)}</td>`; }).join('') + '</tr>').join(''));
    const main = SYS.map(s => M[s](a, op, b)), ok = r => r !== null && r !== 'absent';
    putHTML('#c6Say', t('ch6.say.' + (typeof main[0] === 'number' ? 'plain' : ok(main[1]) ? 'circle' : main[2] !== 'bot' ? 'signed' : 'bot'), { e: `${par(a)} ${sym[op]} ${par(b)}` }) + ' ' + t('ch6.say.' + (a === 'inf' ? 'inf' : a === 0 ? 'zero' : 'finite')));
  }
  ['#c6A', '#c6O', '#c6B'].forEach(q => $(q).addEventListener('change', sync)); $('#c6O').value = 'div'; $('#c6A').value = 'n1'; langHooks.push(sync);
})();

/* ───────── ch9: name the gap ───────── */
(() => {
  const read = () => ({ d: num('c9D'), e: num('c9E'), b: Number(radio('c9B').slice(1)) }), sup = n => String(n).replace(/\d/g, x => '⁰¹²³⁴⁵⁶⁷⁸⁹'[x]), digit = o => (o.b === 16 ? 'F' : String(o.b - 1));
  function sync() {
    const o = read(), R = M.nines(o), g = (o.d === 1 ? '' : o.d + ' × ') + '10⁻' + sup(o.e);
    put('#c9Do', String(o.d)); put('#c9Eo', '10⁻' + sup(o.e)); put('#c9G', g); put('#c9N', String(R.n)); put('#c9L', `1/${o.b}${sup(R.n)}`);
    putHTML('#c9Say', t('ch9.say.' + (o.b === 10 ? 'ten' : 'other'), { g, n: R.n, x: digit(o), b: o.b, num: '0.' + digit(o).repeat(3) + '…' }));
  }
  const S = reg($('#c9Cv'), { draw() {
    const { c, w, h } = fit($('#c9Cv')), o = read(), R = M.nines(o), lg = Math.log10(o.b), G = -Math.log10(R.gap), end = Math.max(2, Math.ceil(G + lg + 0.2)), f = frame(w, h, [44, 18, 52, 18], 0, end, 0, 1), y = f.Y(0.42);
    path(c, [[f.L, y], [f.R, y]], C.mute, 1.5); c.fillStyle = C.mute; c.textAlign = 'center'; const step = end > (narrow(w) ? 5 : 9) ? (end > 10 && narrow(w) ? 4 : 2) : 1; for (let i = 0; i <= end; i += step) { path(c, [[f.X(i), y - 4], [f.X(i), y + 4]], C.mute, 1); c.fillText(i === 0 ? '1' : '10⁻' + sup(i), f.X(i), y + 20); }
    c.textAlign = 'right'; c.fillText(t('ch9.cv.x'), w - 8, h - 12);
    const X = f.X(G); path(c, [[X, 30], [X, y + 6]], C.red, 2, [5, 4]); c.fillStyle = C.red; c.textAlign = X > w / 2 ? 'right' : 'left'; c.fillText(t('ch9.cv.g'), X + (X > w / 2 ? -7 : 7), 36);
    for (let i = 1; i <= R.n; i++) dot(c, f.X(i * lg), y, i === R.n ? C.green : C.gold, i === R.n ? 6 : o.b === 2 ? 3 : 4.5);
    c.fillStyle = C.gold; c.textAlign = 'left'; c.fillText(t('ch9.cv.d', { x: digit(o) }), 6, 14);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c9D', 'c9E'], go); onRadio('c9B', go); langHooks.push(sync);
})();

/* ───────── ch10: minus times minus ───────── */
(() => {
  function sync() { const r = radio('c10R'), R = M.signs(r); put('#c10L', M.fmt(R.left)); put('#c10X', M.fmt(R.right)); put('#c10N', `${M.fmt(R.bad)} / ${M.fmt(R.tried)}`); putHTML('#c10Say', t('ch10.say.' + r, { n: M.fmt(R.bad) })); }
  const S = reg($('#c10Cv'), { draw() {
    const { c, w, h } = fit($('#c10Cv')), r = radio('c10R'), s = Math.min(w - 2, h - 2) / 12, x0 = (w - 12 * s) / 2, y0 = (h - 12 * s) / 2, at = (i, j) => [x0 + (i + 0.5) * s, y0 + (j + 0.5) * s];
    c.textAlign = 'center'; c.font = `${s < 24 ? 10.5 : s < 27 ? 11 : 13}px -apple-system,"PingFang SC",system-ui,sans-serif`; c.fillStyle = C.mute; c.fillText('×', ...at(0, 0));
    for (let i = 0; i < 11; i++) { const v = i - 5; c.fillStyle = C.mute; c.fillText(M.fmt(v), ...at(i + 1, 0)); c.fillText(M.fmt(-v), ...at(0, i + 1)); }
    for (let i = 0; i < 11; i++) for (let j = 0; j < 11; j++) { const a = i - 5, b = 5 - j, v = M.times(a, b, r), q = a < 0 && b < 0, [x, y] = at(i + 1, j + 1); c.fillStyle = q ? (r === 'plus' ? 'rgba(122,214,160,.22)' : 'rgba(240,122,109,.24)') : v > 0 ? 'rgba(233,185,73,.16)' : v < 0 ? 'rgba(99,199,230,.14)' : 'rgba(255,255,255,.05)'; c.fillRect(x - s / 2 + 1, y - s / 2 + 1, s - 2, s - 2); c.fillStyle = v > 0 ? C.gold : v < 0 ? C.cyan : C.mute; c.fillText(M.fmt(v), x, y); }
  } });
  const go = () => { sync(); S.dirty = true; };
  onRadio('c10R', go); langHooks.push(sync);
})();

/* ───────── ch11: find the bad line ───────── */
(() => {
  let picked = null;
  const box = $('#c11S');
  function sync() {
    const id = radio('c11P'), x = num('c11X'), P = M.proof(id, x), s = v => M.short(v, 4), open = picked !== null;
    put('#c11Xo', 'x = ' + x); $('#c11Xw').hidden = id === 'root';
    putHTML('#c11S', P.lines.map((L, i) => `<li class="${open ? (L.ok ? 'good' : 'bad') : ''}${picked === i ? ' pick' : ''}${open && i === P.first ? ' first' : ''}"><button type="button" data-i="${i}" aria-pressed="${picked === i}"><i>${i + 1}</i><span>${glue(t(`ch11.${id}.${i}`))}</span><span class="val">${open ? `${s(L.l)} ${L.ok ? '=' : '≠'} ${s(L.r)}` : '?'}</span><span class="why">${t(`ch11.${id}.w${i}`)}</span></button></li>`).join(''));
    const hit = picked === P.first;
    putHTML('#c11Say', !open ? t('ch11.say.wait') : (id === 'solve' && x !== 3 ? '' : t(hit ? 'ch11.say.hit' : 'ch11.say.miss', { i: P.first + 1, k: picked + 1 }) + ' ') + t('ch11.say.' + (id === 'classic' ? (x === 0 ? 'classic0' : 'classic') : id === 'solve' ? (x === 3 ? 'solve' : 'solveoff') : 'root'), { x, l: s(x - 3), r: s(2 * x - 6) }));
    $('#c11Z').disabled = !open;
  }
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const i = Number(b.dataset.i); picked = i; sync(); const again = box.querySelector(`button[data-i="${i}"]`); if (again) again.focus({ preventScroll: true }); });
  $('#c11Z').addEventListener('click', () => { picked = null; sync(); });
  onRadio('c11P', () => { picked = null; if (radio('c11P') === 'solve') setv('c11X', 3); sync(); }); onIn(['c11X'], sync); langHooks.push(sync);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
