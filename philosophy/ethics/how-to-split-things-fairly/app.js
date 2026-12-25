/* How to split things fairly: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.FairModels;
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
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));

const WHO = [C.gold, C.cyan, C.violet], who = i => t('p.' + i), dot = (c, x, y, col, r = 4) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const ln = (c, pts, col, w = 2, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]); };
const txt = (c, s, x, y, col = C.mute, al = 'left') => { c.fillStyle = col; c.textAlign = al; c.fillText(s, x, y); };
const join = a => a.join(t('u.sep')), trim0 = (x, d = 1) => fmt(x, d).replace(/\.0+$/, ''), eur = x => u('eur', trim0(x, 2));
const PART = ['#f07a6d', '#ebe8e0', '#9a7355', '#c9a36a'];

/* ───────── ch1: you cut, the other chooses ───────── */
(() => {
  const read = () => ({ x: num('c1X'), o: radio('c1O'), k: $('#c1K').checked }); let o = read();
  function sync() {
    o = read(); const R = M.cutChoose(o.x, o.o), pts = x => trim0(x, 1), k = o.x === M.halfAt(M.YOU) ? 'safe' : R.tie ? 'tie' : R.you > 50 ? 'gain' : 'loss';
    put('#c1Xo', String(o.x)); put('#c1Y', pts(R.you)); put('#c1W', pts(R.worst)); put('#c1T', pts(R.they)); putHTML('#c1Say', t('ch1.say.' + k, { you: pts(R.you), worst: pts(R.worst) }));
  }
  const S = reg($('#c1Cv'), { draw() {
    const { c, w, h } = fit($('#c1Cv')), R = M.cutChoose(o.x, o.o), X = v => 10 + (w - 20) * v / 100, bh = 62;
    ['s', 'c', 'h', 'n'].forEach((k, i) => txt(c, t('dg.half.' + k), X(25 * i + 12.5), 12, C.mute, 'center'));
    [['you', M.YOU, C.gold, 48, true], ['they', M.OTHERS[o.o], C.cyan, 48 + bh + 58, false]].forEach(([k, W, col, y, mine]) => {
      txt(c, t('ch1.cv.' + k), X(0), y - 14, col);
      W.forEach((p, i) => { const a = 25 * i, b = a + 25, m = Math.max(a, Math.min(b, o.x)); [[a, m, true], [m, b, false]].forEach(([p0, p1, left]) => { if (p1 <= p0) return; const gone = left === R.takesLeft && !R.tie; c.globalAlpha = gone === mine ? 0.22 : 0.85; c.fillStyle = PART[i]; c.fillRect(X(p0), y, X(p1) - X(p0) - (p1 === b ? 2 : 0), bh); c.globalAlpha = 1; }); });
      const label = (s, x) => { const tw = c.measureText(s).width; if (tw + 12 > w) return; c.fillStyle = C.bg; c.fillRect(x - tw / 2 - 5, y + bh / 2 - 10, tw + 10, 20); txt(c, s, x, y + bh / 2, C.ink, 'center'); };
      W.forEach((p, i) => label(String(p), X(25 * i + 12.5)));
      if (mine || o.k) { const H = M.halfAt(W); ln(c, [[X(H), y + bh + 2], [X(H), y + bh + 14]], col, 3); const s = t('ch1.cv.half'), tw = c.measureText(s).width; txt(c, s, Math.min(X(H) + 6, w - tw - 4), y + bh + 14, col); }
    });
    ln(c, [[X(o.x), 24], [X(o.x), 48 + 2 * bh + 62]], C.ink, 2.5); c.fillStyle = C.ink; c.beginPath(); c.moveTo(X(o.x) - 6, 22); c.lineTo(X(o.x) + 6, 22); c.lineTo(X(o.x), 32); c.fill();
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c1X'], go); onRadio('c1O', go); $('#c1K').addEventListener('change', go); langHooks.push(sync);
})();

/* ───────── ch2: three people, step by step ───────── */
(() => {
  let R, at = 0, ts; const pc = q => trim0(M.num(q) * 100, 1);
  function load() { ts = M.TASTES[radio('c2T')]; R = radio('c2M') === 'last' ? M.lastDiminisher(ts) : M.selfridgeConway(ts); at = 0; }
  const done = () => at === R.steps.length;
  function sync() {
    const s = at ? R.steps[at - 1] : null, other = s ? (s.other != null ? s.other : s.third) : null;
    put('#c2Step', (at ? at + ' / ' + R.steps.length + '  ' : '') + t('ch2.st.' + (s ? s.k : 'start'), s ? { a: who(s.who), b: other != null ? who(other) : '' } : {}));
    $('#c2Next').disabled = $('#c2End').disabled = done(); $('#c2Reset').disabled = !at;
    const env = M.envies(R.table);
    putHTML('#c2Tb', `<table class="grid"><thead><tr><th></th>${[0, 1, 2].map(j => `<th scope="col" class="w${j}">${t('ch2.tb.of', { p: who(j) })}</th>`).join('')}</tr></thead><tbody>${R.table.map((r, i) => `<tr><th scope="row" class="w${i}">${who(i)}</th>${r.map((x, j) => `<td class="${done() ? (i === j ? 'own' : env.some(e => e[0] === i && e[1] === j) ? 'hot' : '') : ''}">${done() ? u('pct', pc(x)) : '–'}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
    put('#c2C', done() ? String(R.cuts) : '–'); put('#c2L', done() ? u('pct', pc(R.table.map((r, i) => r[i]).reduce((a, b) => (M.cmp(a, b) < 0 ? a : b)))) : '–');
    put('#c2E', done() ? (env.length ? join(env.map(e => t('ch2.envy.one', { a: who(e[0]), b: who(e[1]) }))) : t('ch2.envy.none')) : t('ch2.wait')); putHTML('#c2Say', done() ? t('ch2.say.' + (env.length ? 'enough' : 'free')) : t('ch2.say.wait'));
  }
  const S = reg($('#c2Cv'), { draw() {
    const { c, w, h } = fit($('#c2Cv')), n = ts[0].length, X = v => 10 + (w - 20) * v / n, top = 4, bandH = (h - 96) / 3, mx = Math.max(...ts.flat());
    ts.forEach((r, i) => { const y0 = top + i * bandH; txt(c, who(i), 10, y0 + 12, WHO[i]); const base = y0 + bandH - 8, H = bandH - 34; r.forEach((v, j) => { c.fillStyle = WHO[i]; c.globalAlpha = 0.55; c.fillRect(X(j) + 1, base - H * v / mx, X(j + 1) - X(j) - 2, H * v / mx); c.globalAlpha = 1; }); ln(c, [[10, base], [w - 10, base]], C.line, 1); });
    const y = h - 58, s = at ? R.steps[at - 1] : null, own = done() ? R.pieces : s ? s.own : [[], [], []]; txt(c, t('ch2.cv.cake'), 10, y - 14, C.ink); c.fillStyle = C.dimfill; c.fillRect(10, y, w - 20, 40);
    const seg = (p, col, al = 1) => p.forEach(([a, b]) => { c.globalAlpha = al; c.fillStyle = col; c.fillRect(X(M.num(a)), y, X(M.num(b)) - X(M.num(a)), 40); c.globalAlpha = 1; });
    own.forEach((p, i) => seg(p, WHO[i])); const lines = p => p.forEach(([a, b]) => [a, b].forEach(q => { const v = M.num(q); if (v > 0 && v < n) ln(c, [[X(v), y - 5], [X(v), y + 45]], C.ink, 2); }));
    if (s && !done()) { if (s.on) { seg(s.on, WHO[s.who], 0.55); lines(s.on); } if (s.left) seg(s.left, C.red, 0.7); if (s.parts) s.parts.forEach(lines); } own.forEach(lines);
  } });
  const go = () => { sync(); S.dirty = true; }, fresh = () => { load(); go(); };
  load(); onRadio('c2M', fresh); onRadio('c2T', fresh); $('#c2Next').addEventListener('click', () => { if (!done()) at++; go(); }); $('#c2End').addEventListener('click', () => { at = R.steps.length; go(); }); $('#c2Reset').addEventListener('click', () => { at = 0; go(); }); langHooks.push(sync);
})();

/* ───────── ch4: all 81 ways ───────── */
(() => {
  let V, J, lit = [], at = 0; const want = () => M.NOTIONS.filter((k, i) => $('#c4N' + i).checked);
  function sync() {
    const q = want(); lit = J.map((r, i) => (q.every(k => r[k]) ? i : -1)).filter(i => i >= 0); if (lit.length && !lit.includes(at)) at = lit[0];
    const r = J[at], has = M.NOTIONS.filter(k => r[k]); put('#c4C', lit.length + ' / 81'); put('#c4W', has.length ? join(has.map(k => t('ch4.n.' + k))) : t('ch4.now.none'));
    putHTML('#c4Tb', `<table class="grid"><thead><tr><th></th>${[0, 1, 2].map(i => `<th scope="col" class="w${i}">${who(i)}</th>`).join('')}</tr></thead><tbody>${[0, 1, 2, 3].map(j => `<tr><th scope="row">${t('ch4.i.' + j)}</th>${V.map((v, i) => `<td class="${r.a[j] === i ? 'own' : ''}">${v[j]}</td>`).join('')}</tr>`).join('')}<tr><th scope="row">${t('ch4.tb.sum')}</th>${r.own.map((x, i) => `<td class="w${i}">${x}</td>`).join('')}</tr></tbody></table>`);
    putHTML('#c4Say', t('ch4.say.' + (!q.length ? 'nothing' : lit.length ? 'some' : q.length === 1 ? 'zero1' : 'zero'), { n: lit.length })); $('#c4Next').disabled = lit.length < 2;
  }
  const S = reg($('#c4Cv'), { draw() {
    const { c, w, h } = fit($('#c4Cv')), s = Math.min(w, h) / 9; J.forEach((r, i) => { const x = (i % 9) * s, y = Math.floor(i / 9) * s, on = lit.includes(i); c.fillStyle = on ? C.gold : C.grid; c.fillRect(x + 3, y + 3, s - 6, s - 6); r.a.forEach((p, j) => { c.globalAlpha = on ? 1 : 0.35; dot(c, x + s / 2 + (j % 2 ? 5 : -5), y + s / 2 + (j > 1 ? 5 : -5), on ? ['#7a4a00', '#0b5566', '#4b2fa0'][p] : WHO[p], 3); c.globalAlpha = 1; }); if (i === at) { c.strokeStyle = C.ink; c.lineWidth = 2.5; c.strokeRect(x + 1.5, y + 1.5, s - 3, s - 3); } });
  } });
  const go = () => { sync(); S.dirty = true; }, load = () => { V = M.HOUSES[radio('c4H')]; J = M.judge(V); at = 0; };
  load(); onRadio('c4H', () => { load(); go(); }); M.NOTIONS.forEach((k, i) => $('#c4N' + i).addEventListener('change', go)); $('#c4Next').addEventListener('click', () => { at = lit[(lit.indexOf(at) + 1) % lit.length]; go(); });
  $('#c4Cv').addEventListener('click', e => { const r = e.currentTarget.getBoundingClientRect(), s = Math.min(r.width, r.height) / 9, x = Math.floor((e.clientX - r.left) / s), y = Math.floor((e.clientY - r.top) / s), i = y * 9 + x; if (x >= 0 && x < 9 && y >= 0 && y < 9 && lit.includes(i)) { at = i; go(); } }); langHooks.push(sync);
})();

/* ───────── ch5: rooms and rent ───────── */
(() => {
  const T = M.RENT, STEP = 50; let V, map, p; const name = j => t('ch5.r.' + j);
  function load() { V = M.FLATS[radio('c5F')]; map = []; for (let a = 0; a <= T; a += STEP) for (let b = 0; a + b <= T; b += STEP) map.push([a, b, !!M.settle(V, [a, b, T - a - b])]); }
  function prices(moved) { const A = $('#c5A'), B = $('#c5B'); if (+A.value + +B.value > T) (moved === 'c5A' ? B : A).value = T - (moved === 'c5A' ? +A.value : +B.value); p = [+A.value, +B.value, T - A.value - B.value]; }
  function sync() {
    const L = M.likes(V, p), R = M.settle(V, p); put('#c5Ao', eur(p[0])); put('#c5Bo', eur(p[1])); put('#c5C', eur(p[2])); put('#c5M', t('ch5.map.n', { n: map.filter(m => m[2]).length, t: map.length }));
    putHTML('#c5Tb', `<table class="grid"><thead><tr><th></th>${[0, 1, 2].map(j => `<th scope="col">${name(j)}</th>`).join('')}</tr></thead><tbody>${V.map((r, i) => `<tr><th scope="row" class="w${i}">${who(i)}</th>${r.map((v, j) => { const g = v - p[j]; return `<td class="${L[i].includes(j) ? 'own' : ''}">${(g > 0 ? '+' : g < 0 ? '−' : '') + Math.abs(g)}</td>`; }).join('')}</tr>`).join('')}</tbody></table>`);
    const list = join(R ? R.map((j, i) => t('ch5.say.pair', { p: who(i), r: name(j) })) : L.map((l, i) => t('ch5.say.want', { p: who(i), r: l.map(name).join(t('ch5.say.or')) }))), all = L.every(l => l.length === 1);
    putHTML('#c5Say', t('ch5.say.' + (R ? 'ok' : all ? 'clash' : 'empty'), { list }));
  }
  const S = reg($('#c5Cv'), { draw() {
    const { c, w, h } = fit($('#c5Cv')), side = Math.min(w - 24, (h - 58) / 0.866), x0 = (w - side) / 2, yb = h - 30, at = (a, b) => { const f = a / T, g = b / T; return [x0 + side * ((1 - f - g) + f / 2), yb - side * 0.866 * f]; };   // big at the top, middle bottom left, small bottom right
    map.forEach(([a, b, ok]) => { const [x, y] = at(a, b); dot(c, x, y, ok ? C.gold : C.dimfill, ok ? Math.max(2.4, side / 110) : 1.1); }); ln(c, [at(T, 0), at(0, T), at(0, 0), at(T, 0)], C.line, 1.5);
    txt(c, t('ch5.cv.big'), w / 2, yb - side * 0.866 - 14, C.mute, 'center'); txt(c, t('ch5.cv.mid'), Math.max(4, x0 - 8), h - 10); txt(c, t('ch5.cv.small'), Math.min(w - 4, x0 + side + 8), h - 10, C.mute, 'right');
    const [x, y] = at(p[0], p[1]); c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 8, 0, Math.PI * 2); c.stroke();
  } });
  const go = () => { sync(); S.dirty = true; }; load(); prices(); ['c5A', 'c5B'].forEach(id => onIn([id], () => { prices(id); go(); })); onRadio('c5F', () => { load(); go(); }); langHooks.push(sync);
})();

/* ───────── ch6: one road, three stops ───────── */
(() => {
  let c0, R; const read = () => { const a = num('c6A'), b = a + num('c6B'), d = b + num('c6C'); c0 = [a, b, d]; R = d ? M.fare(c0, radio('c6R')) : { pay: [0, 0, 0], total: 0, over: [] }; };
  function sync() {
    read(); ['c6A', 'c6B', 'c6C'].forEach(id => put(`#${id}o`, eur(num(id)))); R.pay.forEach((x, i) => put('#c6' + i, u('eur', fmt(x, 2)))); put('#c6S', u('eur', fmt(R.total, 2)));
    const same = [0, 1, 2].filter(i => Math.abs(R.pay[i] - c0[i]) < 1e-9), one = R.over.filter(m => [1, 2, 4].includes(m)), pair = R.over.filter(m => ![1, 2, 4].includes(m)), names = m => [0, 1, 2].filter(i => m >> i & 1).map(who);
    putHTML('#c6Say', one.length ? t('ch6.say.one', { p: one.map(m => names(m)[0]).join(t('u.and')) }) : pair.length ? t('ch6.say.pair', { p: names(pair[0]).join(t('u.and')) }) : t('ch6.say.ok') + (same.length ? t('ch6.say.tie', { p: same.map(who).join(t('u.and')) }) : ''));
  }
  const S = reg($('#c6Cv'), { draw() {
    const { c, w, h } = fit($('#c6Cv')), top = 30, row = (h - top) / 3, L = 56, W = w - L - 62, mx = Math.max(1, c0[2], ...R.pay), solo = t('ch6.cv.solo'), pay = t('ch6.cv.pay');
    c.fillStyle = C.dimfill; c.fillRect(8, 8, 12, 12); txt(c, solo, 26, 14); const x = 26 + c.measureText(solo).width + 18; [0, 1, 2].forEach(i => { c.fillStyle = WHO[i]; c.fillRect(x + 5 * i, 8, 5, 12); }); txt(c, pay, x + 22, 14);
    [0, 1, 2].forEach(i => { const y = top + row * i + row / 2, bh = Math.min(20, row * 0.3), over = R.pay[i] > c0[i] + 1e-9; txt(c, who(i), 8, y, WHO[i]); c.fillStyle = C.dimfill; c.fillRect(L, y - bh - 1, W * c0[i] / mx, bh); txt(c, fmt(c0[i], 0), L + W * c0[i] / mx + 6, y - bh / 2 - 1); c.fillStyle = WHO[i]; c.fillRect(L, y + 1, W * R.pay[i] / mx, bh); txt(c, trim0(R.pay[i], 2), L + W * R.pay[i] / mx + 6, y + bh / 2 + 1, over ? C.red : C.ink); });
  } });
  const go = () => { sync(); S.dirty = true; }; read(); onIn(['c6A', 'c6B', 'c6C'], go); onRadio('c6R', go); langHooks.push(sync);
})();

/* ───────── ch8: too little for three creditors ───────── */
(() => {
  const D = [100, 200, 300], RULES = [['share', C.cyan], ['heads', C.violet], ['garment', C.gold]], IDS = ['c8S', 'c8H', 'c8G'];
  function sync() {
    const E = num('c8E'); put('#c8Eo', String(E)); RULES.forEach(([k], i) => put('#' + IDS[i], M.claims(E, D, k).map(x => trim0(x, 1)).join(' · ')));
    putHTML('#c8Say', t('ch8.say.' + (E === 0 ? 'zero' : E === 600 ? 'full' : E <= 150 ? 'low' : E < 300 ? 'midlow' : E === 300 ? 'half' : E < 450 ? 'midhigh' : 'high'), { l: trim0((600 - E) / 3, 1) }));
  }
  const S = reg($('#c8Cv'), { draw() {
    const { c, w, h } = fit($('#c8Cv')), E = num('c8E'), narrow = w < 560, cols = narrow ? 1 : 3, gw = w / cols, gh = narrow ? h / 3 : h;
    RULES.forEach(([k, col], g) => { const x0 = narrow ? 0 : g * gw, y0 = narrow ? g * gh : 0, a = M.claims(E, D, k), base = y0 + gh - 22, H = gh - (narrow ? 58 : 70), bw = Math.min(56, (gw - 40) / 3 - 14); txt(c, t('ch8.g.' + k), x0 + 10, y0 + 14, col);
      D.forEach((d, i) => { const x = x0 + 20 + i * ((gw - 40) / 3) + ((gw - 40) / 3 - bw) / 2, dh = H * d / 300; c.fillStyle = col; c.globalAlpha = 0.85; c.fillRect(x, base - H * a[i] / 300, bw, H * a[i] / 300); c.globalAlpha = 1; c.strokeStyle = C.mute; c.lineWidth = 1.5; c.strokeRect(x, base - dh, bw, dh); txt(c, String(d), x + bw / 2, base + 12, C.mute, 'center'); txt(c, trim0(a[i], 1), x + bw / 2, base - dh - 9, C.ink, 'center'); }); });
  } });
  onIn(['c8E'], () => { sync(); S.dirty = true; }); langHooks.push(sync);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
