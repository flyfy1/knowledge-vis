/* When is a true belief knowledge? i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from content.<lang>.md). */
(() => {
'use strict';
const M = window.BeliefModels;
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
const tint = (sel, k) => { const e = $(sel); if (e) e.className = k; };
const num = id => Number(document.getElementById(id).value);
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));
const click = (sel, fn) => $(sel).addEventListener('click', fn);

/* chart helpers */
function frame(w, h, m, x0, x1, y0, y1) {
  const L = m[3], R = w - m[1], T = m[0], B = h - m[2];
  return { L, R, T, B, X: x => L + (R - L) * (x - x0) / (x1 - x0), Y: y => B - (B - T) * (y - y0) / (y1 - y0) };
}
function legend(c, x0, y, right, items) {
  let x = x0; c.textAlign = 'left';
  for (const [col, label] of items) {
    const w = c.measureText(label).width + 30; if (x + w > right && x > x0) { x = x0; y += 18; }
    c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y); c.stroke(); c.fillStyle = C.mute; c.fillText(label, x + 18, y); x += w;
  }
}
const dot = (c, x, y, col, r = 4) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
const path = (c, pts, col, w = 2.4, dash) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.setLineDash([]); };
const trim = s => s.replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
const gap = () => (effLang() === 'zh' ? '' : ' ');
const share = (x, d = 1) => u('pct', trim(fmt(x * 100, d))), bare = (x, d = 1) => trim(fmt(x * 100, d));
const on = id => document.getElementById(id).checked;
const onChk = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('change', fn));

/* ───────── ch1: three conditions, eight cases ───────── */
(() => {
  const IDS = ['c1T', 'c1B', 'c1R'], state = () => IDS.map(on);
  function sync() { const s = state(); put('#c1N', t('ch1.name.' + M.threeKey(...s))); tint('#c1N', M.threeOk(...s) ? 'g' : ''); put('#c1V', t('ch1.v.' + (M.threeOk(...s) ? 'yes' : 'no'))); putHTML('#c1Say', t('ch1.say.' + M.threeKey(...s))); }
  const S = reg($('#c1Cv'), { draw() {
    const { c, w, h } = fit($('#c1Cv')), s = state(), r = Math.min(62, w / 5, (h - 60) / 3.1), x = w / 2, y = h / 2 + 2, P = [[x, y - r * 0.62], [x - r * 0.66, y + r * 0.5], [x + r * 0.66, y + r * 0.5]], L = ['true', 'believed', 'reason'];
    const ring = i => { c.moveTo(P[i][0] + r, P[i][1]); c.arc(P[i][0], P[i][1], r, 0, Math.PI * 2); };
    c.save(); c.beginPath(); c.rect(3, 3, w - 6, h - 6); c.clip();
    s.forEach((v, i) => { c.beginPath(); if (!v) c.rect(0, 0, w, h); ring(i); c.clip('evenodd'); });
    c.fillStyle = M.threeOk(...s) ? C.gold : C.dimfill; c.fillRect(0, 0, w, h); c.restore();
    c.strokeStyle = C.line; c.lineWidth = 1.5; c.strokeRect(3, 3, w - 6, h - 6);
    s.forEach((v, i) => { c.strokeStyle = v ? C.gold : C.mute; c.lineWidth = v ? 2.5 : 1.5; c.beginPath(); ring(i); c.stroke(); });
    c.fillStyle = C.ink; c.textAlign = 'center'; c.fillText(t('ch1.cv.' + L[0]), x, P[0][1] - r - 11);
    c.textAlign = 'center'; c.fillText(t('ch1.cv.' + L[1]), P[1][0] - r * 0.35, P[1][1] + r + 13); c.fillText(t('ch1.cv.' + L[2]), P[2][0] + r * 0.35, P[2][1] + r + 13);
  } });
  onChk(IDS, () => { sync(); S.dirty = true; }); langHooks.push(sync);
})();

/* ───────── ch2: the stopped clock ───────── */
(() => {
  let seed = 0, seen = null;
  const read = () => { const stop = num('c2S'), look = num('c2L'), going = radio('c2G') === 'going'; return { stop, look, going, r: M.clock(stop, look, going) }; };
  function sync() {
    const { stop, look, going, r } = read(), f = M.hhmm(stop, true), n = M.hhmm(look, false);
    put('#c2So', f); put('#c2Lo', n); put('#c2W', M.hhmm(r.shows, true)); put('#c2T', n); put('#c2R', t('ch2.v.' + (r.right ? 'right' : 'wrong'))); tint('#c2R', r.right ? 'n' : 'r');
    put('#c2P', going ? t('ch2.share.going') : '1/720'); put('#c2H', seen == null || going ? t('ch2.none') : t('ch2.count', { n: M.group(seen) }));
    document.getElementById('c2Run').disabled = going;
    putHTML('#c2Say', t('ch2.say.' + (going ? 'going' : r.right ? 'lucky' : 'wrong'), { f: M.hhmm(r.shows, true), n, d: r.off }));
  }
  const S = reg($('#c2Cv'), { draw() {
    const { c, w, h } = fit($('#c2Cv')), { look, stop, going, r } = read(), R = Math.min(70, h * 0.29), x = Math.min(w * 0.3, 150), y = R + 14, col = r.right ? C.green : C.red;
    c.strokeStyle = C.mute; c.lineWidth = 2; c.beginPath(); c.arc(x, y, R, 0, Math.PI * 2); c.stroke();
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, q = i % 3 ? 0.9 : 0.82; path(c, [[x + Math.sin(a) * R * q, y - Math.cos(a) * R * q], [x + Math.sin(a) * R * 0.97, y - Math.cos(a) * R * 0.97]], C.mute, 1.5); }
    const hand = (a, l, wd) => path(c, [[x, y], [x + Math.sin(a) * l, y - Math.cos(a) * l]], C.ink, wd); hand(r.shows / 720 * Math.PI * 2, R * 0.5, 4); hand((r.shows % 60) / 60 * Math.PI * 2, R * 0.78, 2.5); dot(c, x, y, C.ink, 3.5);
    const tx = x + R + 22; c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(t('ch2.cv.face'), tx, y - 38); c.fillText(t('ch2.cv.real'), tx, y + 12);
    c.font = '600 19px ui-monospace,Menlo,Consolas,monospace'; c.fillStyle = C.ink; c.fillText(M.hhmm(r.shows, true), tx, y - 17); c.fillStyle = col; c.fillText(M.hhmm(look, false), tx, y + 33); c.font = FONT;
    const L = 14, W = w - 28, top = h - 58, X = m => L + W * m / M.DAY; c.fillStyle = going ? C.gold : C.dimfill; c.fillRect(L, top, W, 16);
    if (!going) for (const m of [stop, stop + M.FACE]) { c.fillStyle = C.gold; c.fillRect(X(m) - 1.5, top - 5, 3, 26); }
    c.fillStyle = C.cyan; c.beginPath(); c.moveTo(X(look), top - 6); c.lineTo(X(look) - 6, top - 16); c.lineTo(X(look) + 6, top - 16); c.fill();
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText('0:00', L, h - 18); c.textAlign = 'center'; c.fillText('12:00', w / 2, h - 18); c.textAlign = 'right'; c.fillText('24:00', w - 14, h - 18);
  } });
  const go = () => { sync(); S.dirty = true; };
  onIn(['c2S'], () => { seen = null; go(); }); onIn(['c2L'], go); onRadio('c2G', go);
  click('#c2Hit', () => { const { stop, look } = read(); document.getElementById('c2L').value = look >= M.FACE ? stop + M.FACE : stop; go(); });
  click('#c2Run', () => { seed++; seen = M.glances(num('c2S'), 100000, 7919 * seed); go(); }); langHooks.push(sync);
})();

/* ───────── ch5: a field of barn fronts ───────── */
(() => {
  let seed = 1; const read = () => { const f = num('c5F'); return { f, b: M.barns(f), way: radio('c5W') }; };
  function sync() {
    const { f, b, way } = read(); put('#c5Fo', t('ch5.of', { n: f })); put('#c5One', t('ch5.v.true')); put('#c5R', share(b.field, 0)); put('#c5C', share(b.county, 1)); put('#c5H', share(b[way], 1));
    putHTML('#c5Say', t('ch5.say.' + (f === 0 ? 'none' : way), { f, r: b.real, p: bare(b.field, 0), q: bare(b.county, 1) }));
  }
  const S = reg($('#c5Cv'), { draw() {
    const { c, w, h } = fit($('#c5Cv')), { f } = read(), fake = M.layout(f, 7919 * seed), n = 10, step = (w - 20) / n, a = Math.min(26, step * 0.74);
    for (let i = 0; i < M.FIELD; i++) {
      const x = 10 + step * (i % n + 0.5), y = h * (i < n ? 0.36 : 0.76), no = fake.has(i), col = no ? C.red : C.green;
      c.beginPath(); c.moveTo(x - a / 2, y + a / 2); c.lineTo(x - a / 2, y - a * 0.1); c.lineTo(x, y - a * 0.6); c.lineTo(x + a / 2, y - a * 0.1); c.lineTo(x + a / 2, y + a / 2); c.closePath();
      if (no) { c.strokeStyle = col; c.lineWidth = 1.8; c.setLineDash([3, 2]); c.stroke(); c.setLineDash([]); } else { c.fillStyle = col; c.fill(); }
      if (i === 7) { c.strokeStyle = C.gold; c.lineWidth = 2.5; c.beginPath(); c.arc(x, y, a * 0.86, 0, Math.PI * 2); c.stroke(); }
    }
    c.textAlign = 'right'; c.fillStyle = C.gold; c.fillText(t('ch5.cv.this'), w - 10, 13);
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c5F'], go); onRadio('c5W', go); click('#c5Mix', () => { seed++; go(); }); langHooks.push(sync);
})();

/* ───────── ch6: nearby worlds ───────── */
(() => {
  const read = () => { const story = radio('c6S'), reach = num('c6R'), ws = M.worlds(story); return { story, reach, ws, j: M.judge(ws, reach) }; };
  function sync() {
    const { story, reach, j } = read(); put('#c6Ro', t('ch6.ring', { n: reach })); putHTML('#c6Desc', t('ch6.desc.' + story));
    put('#c6A', t('ch6.v.' + (j.sensitive ? 'yes' : 'no'))); tint('#c6A', j.sensitive ? 'n' : 'r'); put('#c6B', t('ch6.v.' + (j.safe ? 'yes' : 'no'))); tint('#c6B', j.safe ? 'n' : 'r'); put('#c6U', t('ch6.u.' + M.STORIES[story].usual));
    putHTML('#c6Say', t('ch6.say.a' + (j.sensitive ? 1 : 0), { k: j.near }) + gap() + t('ch6.say.b' + (j.safe ? 1 : 0), { n: reach, m: j.wrong }) + gap() + t('ch6.say.' + (j.sensitive === j.safe ? 'same' : 'part')));
  }
  const S = reg($('#c6Cv'), { draw() {
    const { c, w, h } = fit($('#c6Cv')), { reach, ws, j } = read(), x = w / 2, y = (h - 40) / 2, gap = (Math.min(w, h - 40) / 2 - 6) / (M.RINGS + 0.5);
    c.fillStyle = 'rgba(233,185,73,.10)'; c.beginPath(); c.arc(x, y, gap * (reach + 0.5), 0, Math.PI * 2); c.fill(); c.strokeStyle = C.gold; c.lineWidth = 1.5; c.stroke();
    for (let k = 1; k <= M.RINGS; k++) { c.strokeStyle = C.grid; c.lineWidth = 1; c.beginPath(); c.arc(x, y, gap * k, 0, Math.PI * 2); c.stroke(); }
    c.textAlign = 'center'; c.fillStyle = C.gold; c.fillText(t('ch6.cv.near'), x, h - 30); c.fillStyle = C.mute; c.fillText(t('ch6.cv.placed'), x, h - 12);
    for (const q of ws) {
      const a = q.ring ? (q.i / M.SIZE[q.ring - 1] + q.ring * 0.07) * Math.PI * 2 : 0, X = x + Math.cos(a) * gap * q.ring, Y = y + Math.sin(a) * gap * q.ring, r = q.ring ? 4.2 : 6.5;
      if (q.b) dot(c, X, Y, q.t ? C.green : C.red, r); else { c.fillStyle = C.bg; c.strokeStyle = q.t ? C.green : C.red; c.lineWidth = 1.8; c.beginPath(); c.arc(X, Y, r - 0.6, 0, Math.PI * 2); c.fill(); c.stroke(); }
      if (!q.t && q.ring === j.near) { c.strokeStyle = C.ink; c.lineWidth = 1.5; c.beginPath(); c.arc(X, Y, 8, 0, Math.PI * 2); c.stroke(); }
      if (!q.ring) { c.strokeStyle = C.gold; c.lineWidth = 2; c.beginPath(); c.arc(X, Y, 9.5, 0, Math.PI * 2); c.stroke(); }
    }
  } });
  const go = () => { sync(); S.dirty = true; }; onIn(['c6R'], go); onRadio('c6S', go); langHooks.push(sync);
})();

/* ───────── ch9: patches against cases ───────── */
(() => {
  function sync() {
    const p = radio('c9P'), q = M.column(p); put('#c9Rule', t('ch9.rule.' + p)); put('#c9A', String(q.ok)); put('#c9B', String(q.clash)); put('#c9C', String(q.open));
    putHTML('#c9List', q.rows.map(r => `<li class="${r.mark === 'clash' ? 'chg' : ''}"><span class="r">${t('ch9.case.' + r.id)}</span><span class="v ${r.mark}">${t('ch9.mark.' + r.mark)}</span><span class="y">${t('ch9.line.' + r.book + r.says)}${r.mark === 'ok' ? '' : gap() + t('ch9.why.' + p + '-' + r.id)}${r.own ? gap() + '<span class="own">' + t('ch9.mark.own') + '</span>' : ''}</span></li>`).join(''));
    putHTML('#c9Say', t('ch9.say.' + (q.open ? 'mixed' : 'clean'), { n: q.clash, m: q.open }));
  }
  onRadio('c9P', sync); langHooks.push(sync);
})();

applyLang(); requestAnimationFrame(loop); window.__essayReady = true;
})();
