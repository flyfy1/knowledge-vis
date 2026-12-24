/* The trolley problem: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.TrolleyModels;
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

/* percent grid shared by two charts */
function grid(c, f, ticks) {
  c.strokeStyle = C.grid; c.lineWidth = 1; c.fillStyle = C.mute; c.textAlign = 'right';
  for (const y of ticks) { c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.fillText(Math.round(y * 100) + '%', f.L - 8, f.Y(y)); }
}
const dot = (c, x, y, col, r = 4) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const path = (c, pts, col, w = 2.4, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]); };

/* ───────── ch2: a town that allows the exception ───────── */
(() => {
  const read = () => ({ uses: num('c2U'), away: num('c2A') / 100, risk: num('c2R') / 1000, leak: num('c2L') / 100 }); let o = read();
  const TOP = 0.5, life = x => fmt(x, Math.abs(x) < 9.95 && Math.abs(x - Math.round(x)) > 0.04 ? 1 : 0), share = x => u('pct', fmt(x * 100, x < 0.0995 ? 1 : 0).replace(/\.0$/, ''));
  function sync() {
    o = read(); const R = M.town(o), even = !isFinite(R.even) ? t('ch2.even.never') : R.even > 1 ? t('ch2.even.over') : share(R.even);
    put('#c2Uo', String(o.uses)); put('#c2Ao', share(o.away)); put('#c2Ro', u('pct', fmt(o.risk * 100, 1))); put('#c2Lo', share(o.leak));
    put('#c2S', life(R.saved)); put('#c2X', life(R.lost)); put('#c2N', (R.net > 1e-9 ? '+' : R.net < -1e-9 ? '−' : '') + life(Math.abs(R.net))); put('#c2E', even);
    putHTML('#c2Say', t('ch2.say.' + (o.leak === 0 ? 'secret' : Math.abs(R.net) < 1e-9 ? 'even' : R.net > 0 ? 'gain' : 'loss'), { e: even }));
  }
  const S = reg($('#c2Cv'), { draw() {
    const { c, w, h } = fit($('#c2Cv')), R = M.town(o), top = Math.max(R.saved * 1.6, Math.min(M.town({ ...o, away: TOP }).lost, Math.max(R.saved * 3, R.lost * 1.15))) || 1, f = frame(w, h, [w < 420 ? 80 : 62, 16, 40, 44], 0, TOP, 0, top);
    const step = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000].find(s => top / s <= 5) || 2000;
    c.textAlign = 'right'; c.fillStyle = C.mute; for (let y = 0; y <= top; y += step) { c.strokeStyle = C.grid; c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.fillText(String(y), f.L - 8, f.Y(y)); }
    axes(c, f, t('ch2.cv.x'), ''); c.textAlign = 'center'; [0, 10, 20, 30, 40, 50].forEach(v => c.fillText(v + '%', f.X(v / 100) - (v === 50 ? 8 : 0), f.B + 11));
    c.textAlign = 'left'; c.fillText(t('ch2.cv.y'), 6, 10); legend(c, { L: 0, R: w - 4, T: 18 }, [[C.green, t('ch2.cv.gain')], [C.red, t('ch2.cv.loss')]]);
    path(c, [[f.L, f.Y(R.saved)], [f.R, f.Y(R.saved)]], C.green); const end = M.town({ ...o, away: 1 }).lost, x1 = end > 0 ? Math.min(TOP, top / end) : TOP; path(c, [[f.L, f.Y(0)], [f.X(x1), f.Y(end * x1)]], C.red);
    if (R.even <= TOP) { path(c, [[f.X(R.even), f.Y(R.saved)], [f.X(R.even), f.B]], C.gold, 1.5, [4, 4]); dot(c, f.X(R.even), f.Y(R.saved), C.gold, 5); }
    dot(c, f.X(o.away), f.Y(Math.min(top, R.lost)), C.ink, 6);
  } });
  onIn(['c2U', 'c2A', 'c2R', 'c2L'], () => { sync(); S.dirty = true; }); langHooks.push(sync);
})();

/* ───────── ch4: six stories, six rules ───────── */
(() => {
  const read = () => ({ id: radio('c4C'), n: Number(radio('c4N')) }); let now = read(), prev = null;
  function sync() {
    const d = prev ? M.changed(prev, now) : { features: [], rules: [] };
    put('#c4Desc', t('ch4.desc.' + now.id));
    putHTML('#c4T', M.RULES.map(r => { const v = M.verdict(r, now.id, now.n); return `<li data-rule="${r}" class="${d.rules.includes(r) ? 'chg' : ''}"><span class="r">${t('ch4.r.' + r)}</span><span class="v ${v}">${t('ch4.v.' + v)}${M.own(r, now.id) ? '' : ' ' + t('ch4.star')}</span><span class="y">${t(`ch4.y.${r}.${M.reason(r, now.id, now.n)}`)}</span></li>`; }).join(''));
    const f = d.features.map(k => t('ch4.feat.' + k)).join(t('u.sep')), r = d.rules.map(k => t('ch4.r.' + k)).join(t('u.sep'));
    const key = !prev ? 'start' : d.rules.length ? 'changed' : d.features.length === 1 && d.features[0] === 'touch' ? 'touch' : 'none';
    putHTML('#c4Say', t('ch4.say.' + key, { c: t('ch4.case.' + now.id), f, r }) + (now.n >= 1000 ? ' ' + t('ch4.say.big') : ''));
  }
  const S = reg($('#c4Cv'), { draw() {
    const { c, w, h } = fit($('#c4Cv')), id = now.id, y = h * (id === 'drop' || id === 'push' ? 0.8 : 0.42), y2 = h * 0.8, xs = w * 0.3, xf = w - (id === 'drop' || id === 'push' ? 58 : 78), track = C.mute;
    const man = (x, yy, col) => dot(c, x, yy, col, 7), say = (s, x, yy, al = 'center') => { c.fillStyle = C.mute; c.textAlign = al; c.fillText(s, x, yy); };
    path(c, [[8, y], [w - 8, y]], track, 3); c.fillStyle = C.red; c.fillRect(12, y - 12, 34, 24);
    const k = Math.min(5, now.n); for (let i = 0; i < k; i++) man(xf + (i - (k - 1) / 2) * 15, y, C.cyan); say(t('ch4.cv.n', { n: M.group(now.n) }), xf, y - 24);
    if (id === 'driver' || id === 'switch' || id === 'loop') {
      c.strokeStyle = track; c.lineWidth = 3; c.beginPath(); c.moveTo(xs, y); c.bezierCurveTo(xs + 34, y, xs + 24, y2, xs + 62, y2);
      if (id === 'loop') { c.lineTo(w - 40, y2); c.bezierCurveTo(w - 6, y2, w - 2, y, w - 24, y); } else c.lineTo(w - 8, y2);
      c.stroke(); const xo = Math.min(w - 90, xs + w * 0.28); man(xo, y2, C.gold); say(t('ch4.cv.one'), xo, y2 - 20);
      if (id === 'driver') { man(29, y, C.ink); say(t('ch4.cv.you'), 29, y - 24); } else { path(c, [[xs - 22, y + 34], [xs - 6, y + 12]], C.ink, 2.5); man(xs - 26, y + 40, C.ink); say(t('ch4.cv.you'), xs - 40, y + 41, 'right'); }
    } else if (id === 'fumes') {
      const xm = w * 0.36; c.fillStyle = C.violet; c.fillRect(xm - 12, y + 16, 24, 22); path(c, [[xm, y + 16], [xm, y]], C.violet, 3); man(xm - 34, y + 28, C.ink); say(t('ch4.cv.you'), xm - 48, y + 29, 'right');
      const bx = w * 0.56, by = y + 32, bw = Math.min(130, w - bx - 8), bh = h - by - 6; path(c, [[bx, by], [bx + bw, by], [bx + bw, by + bh], [bx, by + bh], [bx, by]], C.line, 2); man(bx + 18, by + bh / 2, C.gold); say(t('ch4.cv.one'), bx + 32, by + bh / 2 + 1, 'left');
      path(c, [[xm + 14, y + 30], [bx - 4, by + bh / 2]], C.violet, 2, [4, 4]); say(t('ch4.cv.gas'), (xm + bx) / 2 + 6, h - 12);
    } else {
      const xb = w * 0.4, yb = h * 0.42, hw = Math.min(58, w * 0.17); path(c, [[xb - hw, h - 8], [xb - hw, yb], [xb + hw, yb], [xb + hw, h - 8]], track, 3); man(xb + (id === 'push' ? 9 : 0), yb - 11, C.gold); say(t('ch4.cv.one'), xb + (id === 'push' ? 22 : 13), yb - 12, 'left');
      if (id === 'drop') { path(c, [[xb - 13, yb], [xb + 13, yb]], C.gold, 6); const xl = xb - hw - 26; path(c, [[xl + 1, y - 42], [xl + 13, y - 60]], C.ink, 2.5); man(xl - 4, y - 38, C.ink); say(t('ch4.cv.you'), xl - 6, y - 58); }
      else { man(xb - 15, yb - 11, C.ink); path(c, [[xb - 9, yb - 11], [xb + 3, yb - 11]], C.ink, 3); say(t('ch4.cv.you'), xb - 28, yb - 12, 'right'); }
    }
  } });
  const go = () => { const q = read(); if (q.id === now.id && q.n === now.n) return; prev = now; now = q; sync(); S.dirty = true; };
  onRadio('c4C', go); onRadio('c4N', go); langHooks.push(sync);
})();

/* ───────── ch5: eight ways to answer. The answers live in the page's own controls and nowhere else. ───────── */
(() => {
  const read = () => ['c5s', 'c5l', 'c5f'].map(n => { const v = radio(n); return v === '' || v == null ? null : Number(v); }), of = k => M.limits([...k].map(Number));
  let a = read();
  function sync() {
    a = read(); const k = a.filter(v => v != null).length, m = M.limits(a);
    put('#c5N', m ? pct(m.lo) : '–'); put('#c5P', m ? pct(m.hi) : '–'); putHTML('#c5Say', t('ch5.say.' + (!k ? 'none' : k === 1 ? 'one' : 'some'), m ? { k, a: pct(m.lo), b: pct(m.hi) } : {}));
  }
  const S = reg($('#c5Cv'), { draw() {
    const { c, w, h } = fit($('#c5Cv')), top = 26, row = (h - top - 6) / 8, L = w < 420 ? 116 : 140, R = w - 74, any = a.some(v => v != null), X = s => L + (R - L) * s / 0.51; c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch5.cv.y'), 6, 12);
    M.KEYS.forEach((k, i) => { const y = top + row * (i + 0.5), s = of(k), hit = any && a.every((v, j) => v == null || String(v) === k[j]); c.fillStyle = hit ? C.gold : C.mute; c.textAlign = 'left'; c.fillText([...k].map(x => u(x === '1' ? 'yes' : 'no')).join(' · '), 6, y);
      c.fillStyle = C.grid; c.fillRect(L, y - 1, R - L, 2); c.fillStyle = hit ? C.gold : any ? C.dimfill : C.cyan; c.fillRect(X(s.lo), y - row * 0.32, X(s.hi) - X(s.lo), row * 0.64); c.fillStyle = C.ink; c.fillText(fmt(s.lo * 100, 0) + '–' + pct(s.hi), R + 8, y); });
  } });
  const go = () => { sync(); S.dirty = true; };
  ['c5s', 'c5l', 'c5f'].forEach(n => onRadio(n, go)); $('#c5Clear').addEventListener('click', () => { ['c5s', 'c5l', 'c5f'].forEach(n => { document.querySelector(`input[name="${n}"][value=""]`).checked = true; }); go(); }); langHooks.push(sync);
})();

/* ───────── ch6: two invented places ───────── */
(() => {
  const one = x => fmt(x * 100, 1).replace(/\.0$/, ''), read = () => ({ p: num('c6A') / 100, q: num('c6B') / 100 }); let o = read(), R = M.agree(o.p, o.q);
  function sync() {
    o = read(); R = M.agree(o.p, o.q); const g = u('pts', fmt(R.gap * 100, 0)), c = u('pts', one(R.cost));
    put('#c6Ao', pct(o.p)); put('#c6Bo', pct(o.q)); put('#c6G', g); put('#c6S', u('pct', one(R.same))); put('#c6D', u('pct', one(R.diff))); put('#c6C', c);
    putHTML('#c6Say', t('ch6.say.' + (R.gap < 0.005 ? 'zero' : R.gap < 0.395 ? 'small' : 'big'), { g, c }));
  }
  const S = reg($('#c6Cv'), { draw() {
    const { c, w, h } = fit($('#c6Cv')), foot = 104, side = Math.min((w - 60) / 2, h - foot - 50), s = side / 10, x0 = [w / 2 - 14 - side, w / 2 + 14];
    [[o.p, 'a'], [o.q, 'b']].forEach(([p, k], j) => { c.textAlign = 'left'; c.fillStyle = C.ink; c.fillText(t('ch6.cv.' + k) + ' ' + pct(p), x0[j], 14); const n = Math.round(p * 100); for (let i = 0; i < 100; i++) dot(c, x0[j] + s * (i % 10 + 0.5), 28 + s * (Math.floor(i / 10) + 0.5), i < n ? C.cyan : C.dimfill, s * 0.36); });
    const y = 28 + side + 16; dot(c, x0[0] + 5, y, C.cyan, 5); c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch6.cv.yes'), x0[0] + 16, y); dot(c, x0[1] + 5, y, C.dimfill, 5); c.fillStyle = C.mute; c.fillText(t('ch6.cv.no'), x0[1] + 16, y);
    [['same', R.same, C.gold], ['diff', R.diff, C.violet]].forEach(([k, v, col], i) => { const yy = h - 80 + i * 44; c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch6.cv.' + k), 8, yy); c.fillStyle = C.grid; c.fillRect(8, yy + 11, w - 70, 12); c.fillStyle = col; c.fillRect(8, yy + 11, (w - 70) * v, 12); c.fillStyle = C.ink; c.fillText(u('pct', one(v)), w - 54, yy + 17); });
  } });
  onIn(['c6A', 'c6B'], () => { sync(); S.dirty = true; }); langHooks.push(sync);
})();

/* ───────── ch7: one difference, and what a smaller study would see ───────── */
(() => {
  let K = 'lang', R = null, n = 80; const P = () => M.PAIRS[K], sg = x => (x > 0 ? '+' : x < 0 ? '−' : '') + fmt(Math.abs(x) * 100, 0), prob = x => (x > 0.99 ? '>99%' : pct(x));
  function sync() {
    K = radio('c7K'); n = M.SIZES[num('c7N')]; R = M.compare(P().a, P().b); const pw = M.power(R.p1, R.p2, n);
    put('#c7No', M.group(n)); put('#c7D', u('pts', sg(R.d))); put('#c7I', sg(R.lo) + ' … ' + sg(R.hi)); put('#c7O', M.group(P().a[1]) + ' / ' + M.group(P().b[1])); put('#c7P', prob(pw));
    putHTML('#c7Say', t('ch7.say.' + (!(R.lo > 0 || R.hi < 0) ? 'none' : pw >= 0.8 ? 'strong' : 'clear'), { n: M.group(n), p: prob(pw) }));
  }
  const S = reg($('#c7Cv'), { draw() {
    const { c, w, h } = fit($('#c7Cv')), L = lang === 'en' ? 92 : 78, X = v => L + (w - L - 18) * v, y0 = 40; c.textAlign = 'left'; c.fillStyle = C.ink; c.fillText(t('ch7.cv.top'), 6, 12);
    [0, 0.25, 0.5, 0.75, 1].forEach(v => { c.strokeStyle = C.grid; c.lineWidth = 1; c.beginPath(); c.moveTo(X(v), 26); c.lineTo(X(v), y0 + 56); c.stroke(); c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(Math.round(v * 100) + '%', X(v) - (v === 1 ? 8 : 0), y0 + 68); });
    [['a', R.p1, R.w1, C.cyan], ['b', R.p2, R.w2, C.gold]].forEach(([k, p, q, col], i) => { const y = y0 + i * 34; c.fillStyle = col; c.textAlign = 'left'; c.fillText(t(`ch7.g.${K}.${k}`), 6, y); path(c, [[X(q[0]), y], [X(q[1]), y]], col, 4); dot(c, X(p), y, col, 6); });
    const f = frame(w, h, [y0 + 118, 18, 40, 46], 0, M.SIZES.length - 1, 0, 1); c.textAlign = 'left'; c.fillStyle = C.ink; c.fillText(t('ch7.cv.pow'), 6, y0 + 98); grid(c, f, [0, 0.5, 1]); axes(c, f, t('ch7.cv.x'), ''); c.textAlign = 'center'; M.SIZES.forEach((v, i) => { if (w > 420 || i % 2 === 0) c.fillText(String(v), f.X(i), f.B + 11); });
    const pts = []; for (let i = 0; i <= 70; i++) { const s = i / 10; pts.push([f.X(s), f.Y(M.power(R.p1, R.p2, 20 * 2 ** s))]); } path(c, pts, C.violet); dot(c, f.X(num('c7N')), f.Y(M.power(R.p1, R.p2, n)), C.ink, 6);
  } });
  const go = () => { sync(); S.dirty = true; };
  onRadio('c7K', go); onIn(['c7N'], go); langHooks.push(sync);
})();

/* ───────── ch8: stop, get round, or neither ───────── */
(() => {
  const read = () => ({ kmh: num('c8V'), sight: num('c8D'), react: num('c8T') / 10, mu: num('c8M') / 10 }); let o = read(), R = M.road(o);
  const low = x => fmt(Math.floor(x), 0);                                     // round a top speed down, never up
  function sync() {
    o = read(); R = M.road(o); put('#c8Vo', u('kmh', String(o.kmh))); put('#c8Do', u('m', String(o.sight))); put('#c8To', u('sec', fmt(o.react, 1))); put('#c8Mo', fmt(o.mu, 1));
    put('#c8S', u('m', fmt(R.stop, 1))); put('#c8W', u('m', fmt(R.swerve, 1))); put('#c8H', R.kind === 'stop' ? t('ch8.hit.none') : u('kmh', fmt(R.hit, 0))); put('#c8X', u('kmh', low(R.top)));
    putHTML('#c8Say', t('ch8.say.' + (R.kind === 'neither' && Math.round(R.hit) >= o.kmh ? 'late' : R.kind), { t: u('kmh', low(R.top)), v: u('kmh', String(o.kmh)), h: u('kmh', fmt(R.hit, 0)) }));
  }
  const S = reg($('#c8Cv'), { draw() {
    const { c, w, h } = fit($('#c8Cv')), f = frame(w, h, [42, 14, 40, 42], 20, 130, 0, 125), run = g => { const a = []; for (let k = 20; k <= 130; k += 1) a.push([f.X(k), f.Y(g(R.at(k)))]); return a; }, stop = run(q => q.stop), side = run(q => q.swerve);
    c.save(); c.beginPath(); c.rect(f.L, f.T, f.R - f.L, f.B - f.T); c.clip(); c.fillStyle = 'rgba(233,185,73,.16)';
    c.beginPath(); c.moveTo(...side[0]); side.forEach(q => c.lineTo(...q)); stop.map((q, i) => [q[0], Math.min(q[1], side[i][1])]).reverse().forEach(q => c.lineTo(...q)); c.fill(); path(c, side, C.cyan); path(c, stop, C.gold); c.restore();
    c.fillStyle = C.mute; c.textAlign = 'right'; [0, 40, 80, 120].forEach(y => { c.strokeStyle = C.grid; c.lineWidth = 1; c.beginPath(); c.moveTo(f.L, f.Y(y)); c.lineTo(f.R, f.Y(y)); c.stroke(); c.fillText(String(y), f.L - 8, f.Y(y)); });
    axes(c, f, t('ch8.cv.x'), ''); c.textAlign = 'center'; [20, 50, 80, 110].forEach(v => c.fillText(String(v), f.X(v), f.B + 11)); c.textAlign = 'left'; c.fillText(t('ch8.cv.y'), 6, 10); legend(c, { L: 0, R: w - 4, T: 16 }, [[C.gold, t('ch8.cv.stop')], [C.cyan, t('ch8.cv.swerve')]]);
    dot(c, f.X(o.kmh), f.Y(o.sight), C.ink, 7);
  } });
  onIn(['c8V', 'c8D', 'c8T', 'c8M'], () => { sync(); S.dirty = true; }); langHooks.push(sync);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
