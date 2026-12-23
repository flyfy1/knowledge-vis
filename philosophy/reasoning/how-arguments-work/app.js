/* How arguments work: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.ArgumentModels;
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


const pct = x => u('pct', fmt(x * 100, 0));
const press = (lab, k) => $$(`#${lab} [data-pre]`).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.pre === k)));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const cap = s => (effLang() === 'en' ? s.charAt(0).toUpperCase() + s.slice(1) : s);

/* ───────── ch3: truth-table checker ───────── */
(() => {
  const ROWS = ['p1', 'p2', 'c'], el = (r, k) => document.getElementById('c3' + r + k);
  const words = l => t('ch3.s.' + (l[0] === '-' ? 'n' + l[1] : l));
  const NAME = { '': 'one', '&': 'and', '|': 'or', '>': 'if', '=': 'iff' };
  const read = r => { const op = el(r, 'o').value; return op === 'off' ? null : [el(r, 'a').value, op, op ? el(r, 'b').value : 'P']; };
  const sentence = l => (l ? t('ch3.t.' + NAME[l[1]], { x: words(l[0]), y: words(l[2]) }) : t('ch3.t.off'));
  function load(k) {
    const [ps, c] = M.PRESETS[k];
    [ps[0], ps[1], c].forEach((l, i) => { const r = ROWS[i]; el(r, 'o').value = l ? l[1] : 'off'; el(r, 'a').value = l ? l[0] : 'P'; el(r, 'b').value = l ? l[2] : 'P'; });
    sync();
  }
  function sync() {
    $$('#lab3 option[data-not]').forEach(o => { o.textContent = t('ch3.l.nP').replace('P', o.dataset.not); });
    const L = ROWS.map(read), ps = L.slice(0, 2).filter(Boolean), c = L[2];
    ROWS.forEach((r, i) => {
      const op = el(r, 'o').value; el(r, 'a').disabled = op === 'off'; el(r, 'b').disabled = op === 'off' || op === '';
      document.querySelector(`#lab3 [data-row=${r}] .txt`).textContent = cap(sentence(L[i]));
    });
    press('lab3', Object.keys(M.PRESETS).find(k => same(M.PRESETS[k], [ps, c])));
    const T = M.table(ps, c), tf = v => t(v ? 'ch3.tab.T' : 'ch3.tab.F');
    const heads = [...T.letters, ...L.slice(0, 2).map((l, i) => (l ? String(i + 1) : null)).filter(Boolean), '∴'];
    putHTML('#c3H', '<tr>' + heads.map((h, i) => `<th scope="col"${i === T.letters.length || i === heads.length - 1 ? ' class="sep"' : ''}>${h}</th>`).join('') + '</tr>');
    putHTML('#c3B', T.rows.map(r => `<tr class="${r.counter ? 'bad' : r.all ? 'live' : ''}">` + T.letters.map(k => `<td>${tf(r.v[k])}</td>`).join('') + r.pv.map((v, i) => `<td${i ? '' : ' class="sep"'}>${tf(v)}</td>`).join('') + `<td class="sep">${tf(r.c)}</td></tr>`).join(''));
    put('#c3V', t(T.valid ? 'ch3.v.yes' : 'ch3.v.no')); put('#c3L', u('of', T.live).replace('{n}', T.rows.length)); put('#c3N', String(T.counters));
    const bad = T.rows.find(r => r.counter);
    const k = bad ? 'bad' : !T.consistent ? 'clash' : ps.some(p => same(p, c)) ? 'circle' : 'valid';
    putHTML('#c3Say', t('ch3.say.' + k, { n: T.rows.length, k: T.live, case: bad ? T.letters.map(q => words(bad.v[q] ? q : '-' + q)).join(t('u.sep')) : '' }));
  }
  ROWS.forEach(r => ['a', 'o', 'b'].forEach(k => el(r, k).addEventListener('change', sync)));
  $$('#lab3 [data-pre]').forEach(b => b.addEventListener('click', () => load(b.dataset.pre)));
  langHooks.push(sync); load('ac');
})();

/* ───────── ch4: three circles ───────── */
(() => {
  const ROWS = ['p1', 'p2', 'c'], el = (r, k) => document.getElementById('c4' + r + k), svg = $('#c4Svg');
  const POS = { S: [130, 132], M: [230, 132], P: [180, 216] }, RAD = 82, MID = { 1: [98, 106], 2: [262, 106], 4: [180, 262], 3: [180, 100], 5: [128, 192], 6: [232, 192], 7: [180, 160] };
  const KEY = ['S', 'M', 'P'];
  svg.innerHTML = '<defs>' + KEY.map(k => { const [x, y] = POS[k], o = `M${x - RAD} ${y}a${RAD} ${RAD} 0 1 0 ${2 * RAD} 0a${RAD} ${RAD} 0 1 0 ${-2 * RAD} 0Z`; return `<clipPath id="in${k}"><path d="${o}"/></clipPath><clipPath id="out${k}"><path clip-rule="evenodd" d="M0 0H360V330H0Z${o}"/></clipPath>`; }).join('') + '</defs>'
    + [1, 2, 3, 4, 5, 6, 7].map(r => KEY.reduce((s, k) => `<g clip-path="url(#${r & M.BIT[k] ? 'in' : 'out'}${k})">${s}</g>`, `<rect id="c4r${r}" width="360" height="330"/>`)).join('')
    + KEY.map(k => `<circle cx="${POS[k][0]}" cy="${POS[k][1]}" r="${RAD}" fill="none" stroke="${{ S: C.cyan, M: C.gold, P: C.green }[k]}" stroke-width="2"/>`).join('')
    + [1, 2, 3, 4, 5, 6, 7].map(r => `<circle id="c4d${r}" cx="${MID[r][0]}" cy="${MID[r][1]}" r="8" fill="${C.red}" stroke="${C.ink}" stroke-width="1.5"/>`).join('')
    + `<text x="98" y="38" font-size="16" text-anchor="middle" class="c" data-t="S"></text><text x="262" y="38" font-size="16" text-anchor="middle" class="g" data-t="M"></text><text x="180" y="320" font-size="16" text-anchor="middle" class="n" data-t="P"></text>`;
  const read = r => ['q', 'x', 'y'].map(k => el(r, k).value);
  function load(k) { const [ps, c] = M.SYL[k]; [...ps, c].forEach((l, i) => ['q', 'x', 'y'].forEach((n, j) => { el(ROWS[i], n).value = l[j]; })); sync(); }
  function sync() {
    const L = ROWS.map(read), ps = L.slice(0, 2), c = L[2], R = M.circles(ps, c, $('#c4Some').checked);
    ROWS.forEach((r, i) => { document.querySelector(`#lab4 [data-row=${r}] .txt`).textContent = t('ch4.t.' + L[i][0], { x: t('ch4.w.' + L[i][1]), y: t('ch4.w.' + L[i][2]) }); });
    press('lab4', Object.keys(M.SYL).find(k => same(M.SYL[k], [ps, c])));
    R.regions.forEach(([r, s]) => { $('#c4r' + r).setAttribute('fill', s === 'empty' || s === 'none' ? '#05060a' : 'rgba(163,170,184,.20)'); $('#c4d' + r).setAttribute('visibility', !R.valid && R.counter >> r & 1 ? 'visible' : 'hidden'); });
    svg.querySelectorAll('[data-t]').forEach(e => { e.textContent = t('ch4.n.' + e.dataset.t); });
    put('#c4V', t(R.valid ? 'ch3.v.yes' : 'ch3.v.no')); put('#c4T', String(R.total)); put('#c4N', String(R.against));
    putHTML('#c4Say', t('ch4.say.' + (!R.consistent ? 'clash' : R.valid ? 'valid' : R.counter ? 'bad' : 'void'), { n: R.total }));
  }
  ROWS.forEach(r => ['q', 'x', 'y'].forEach(k => el(r, k).addEventListener('change', sync)));
  $('#c4Some').addEventListener('change', sync);
  $$('#lab4 [data-pre]').forEach(b => b.addEventListener('click', () => load(b.dataset.pre)));
  langHooks.push(sync); load('middle');
})();

/* percent grid shared by the two charts */
function grid(c, f) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.fillStyle = C.mute; c.textAlign = 'right';
  for (const y of [0, 0.25, 0.5, 0.75, 1]) { c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.fillText(Math.round(y * 100) + '%', f.L - 8, f.Y(y)); }
}
function curve(c, f, ys, col, dash) {
  c.strokeStyle = col; c.lineWidth = 2.4; c.setLineDash(dash || []); c.beginPath(); ys.forEach((y, x) => (x ? c.lineTo(f.X(x), f.Y(y)) : c.moveTo(f.X(x), f.Y(y)))); c.stroke(); c.setLineDash([]);
}
const dot = (c, x, y, col, r = 4) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };

/* ───────── ch5: copied reviews ───────── */
(() => {
  const read = () => ({ copy: num('c5C') / 100, n: num('c5N'), b: num('c5B') / 100, prior: num('c5P') / 100 });
  function sync() {
    const o = read(), R = M.reviews(o), w = o.n ? R.worth : 0;
    put('#c5Co', pct(o.copy)); put('#c5No', String(o.n)); put('#c5Bo', pct(o.b)); put('#c5Po', pct(o.prior));
    put('#c5Post', pct(R.post)); put('#c5Ind', pct(R.indep)); put('#c5W', o.b >= M.EV.g ? '0' : fmt(w, 1));
    putHTML('#c5Say', t('ch5.say.' + (o.b >= M.EV.g ? 'none' : !o.n ? 'zero' : o.copy ? 'copy' : 'free'), { n: o.n, prior: pct(o.prior), worth: fmt(w, 1), post: pct(R.post), ind: pct(R.indep) }));
  }
  const S = reg($('#c5Cv'), { draw() {
    const { c, w, h } = fit($('#c5Cv')), o = read(), f = frame(w, h, [w < 340 ? 64 : 46, 18, 40, 48], 0, 20, 0, 1), at = [...Array(21).keys()].map(n => M.reviews({ ...o, n }));
    grid(c, f); c.textAlign = 'center'; for (let x = 0; x <= 20; x += 5) c.fillText(String(x), f.X(x), f.B + 13);
    axes(c, f, t('ch5.cv.x'), ''); c.textAlign = 'left'; c.fillText(t('ch5.cv.y'), f.L, 12); legend(c, { L: f.L - 8, R: f.R, T: 18 }, [[C.gold, t('ch5.cv.copy')], [C.cyan, t('ch5.cv.ind')]]);
    curve(c, f, at.map(r => r.indep), C.cyan, [5, 5]); curve(c, f, at.map(r => r.post), C.gold);
    dot(c, f.X(o.n), f.Y(at[o.n].indep), C.cyan); dot(c, f.X(o.n), f.Y(at[o.n].post), C.gold, 5.5);
  } });
  onIn(['c5C', 'c5N', 'c5B', 'c5P'], () => { sync(); S.dirty = true; }); langHooks.push(sync);
})();

/* ───────── ch8: slippery slope ───────── */
(() => {
  const read = () => ({ n: num('c8N'), p: num('c8P') / 100, ease: num('c8E') / 100, base: num('c8B') / 100 });
  function sync() {
    const o = read(), R = M.slope(o);
    put('#c8Po', pct(o.p)); put('#c8Eo', pct(o.ease)); put('#c8No', u('step', o.n)); put('#c8Bo', pct(o.base));
    put('#c8R', pct(R.reach)); put('#c8W', pct(R.withStep)); put('#c8X', u('pts', fmt(R.extra * 100, 0)));
    put('#c8S', R.stops < 0 ? t('ch8.stop.never') : t('ch8.stop.at', { v: R.stops }));
    putHTML('#c8Say', t('ch8.say.' + (o.base >= 0.5 ? 'moot' : R.reach >= 0.5 ? 'real' : 'weak'), { reach: pct(R.reach), base: pct(o.base), extra: u('pts', fmt(R.extra * 100, 0)) }));
  }
  const S = reg($('#c8Cv'), { draw() {
    const { c, w, h } = fit($('#c8Cv')), o = read(), R = M.slope(o), f = frame(w, h, [w < 340 ? 64 : 46, 18, 40, 48], 0, o.n, 0, 1);
    grid(c, f); c.textAlign = 'center'; for (let x = 0; x <= o.n; x++) if (o.n <= 6 || x % 2 === 0) c.fillText(String(x), f.X(x), f.B + 13);
    axes(c, f, t('ch8.cv.x'), ''); c.textAlign = 'left'; c.fillText(t('ch8.cv.y'), f.L, 12); legend(c, { L: f.L - 8, R: f.R, T: 18 }, [[C.gold, t('ch8.cv.left')], [C.violet, t('ch8.cv.base')]]);
    curve(c, f, R.left.map(() => o.base), C.violet, [5, 5]); curve(c, f, R.left, C.gold); R.left.forEach((y, x) => dot(c, f.X(x), f.Y(y), C.gold));
  } });
  onIn(['c8N', 'c8P', 'c8E', 'c8B'], () => { sync(); S.dirty = true; }); langHooks.push(sync);
})();

/* ───────── ch11: argument map ───────── */
(() => {
  const box = k => document.getElementById('c11-' + k), on = () => M.MAP.leaves.filter(k => box(k).checked);
  const mark = (id, up) => { const e = document.getElementById('c11' + id); e.classList.toggle('off', !up); e.querySelector('.st').textContent = t(up ? 'ch11.st.up' : 'ch11.st.down'); };
  function sync() {
    const s = on(), R = M.map(s), W = M.weak(s);
    mark('Top', R.stands); mark('Both', s.includes('v')); mark('One', R.routes.one); mark('Two', R.routes.two); mark('Gain', R.sub.gain); mark('Cheap', R.sub.cheap); mark('Tried', R.sub.tried);
    put('#c11N', u('of', R.count).replace('{n}', '2')); put('#c11S', R.stands ? String(W.single.length) : '–'); put('#c11F', R.stands ? String(W.fewest) : '–');
    putHTML('#c11Say', t('ch11.say.' + (R.stands ? 'up' : 'down'), { list: W.single.map(k => t('ch11.l.' + k)).join(t('u.list')) || t('none') }));
  }
  M.MAP.leaves.forEach(k => box(k).addEventListener('change', sync));
  $('#c11All').addEventListener('click', () => { M.MAP.leaves.forEach(k => { box(k).checked = true; }); sync(); });
  langHooks.push(sync);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
