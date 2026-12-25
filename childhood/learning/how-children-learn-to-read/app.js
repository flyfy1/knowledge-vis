/* How children learn to read: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated
   from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   The runtime head follows childhood/learning/how-children-learn-to-count/app.js. */
(() => {
'use strict';
const M = window.ReadModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dim: '#7b8496', dimfill: '#3a4254' };
const FONT = '12px -apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif';
const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
const pct = (x, d) => t('u.pct', { v: fmt(x * 100, d == null ? 0 : d) });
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
let lastT = 0;
function loop(now) {
  const dt = lastT ? Math.min(0.1, (now - lastT) / 1000) : 0; lastT = now;
  for (const s of sims) { if (s.vis && s.step) s.step(dt); if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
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
function line(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
function dot(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }

const text = (c, s, x, y, col, align) => { c.font = FONT; c.fillStyle = col; c.textAlign = align || 'left'; c.fillText(s, x, y); };

/* ───────── ch2: a made-up script ───────── */
{
  const cv = $('#c2Cv'), B = $$('#c2Signs button'), known = new Set();
  // eight sound signs and three meaning marks, each drawn in a 24 x 24 box
  const G = ['M5 5 L12 12 L5 19 M13 5 L20 12 L13 19', 'M5 8 V16 M5 12 H19 M19 5 V19', 'M5 14 A7 7 0 0 1 19 14 Z M12 14 V20', 'M6 5 H18 L6 19 H18 Z', 'M12 4 L19 12 L12 20 L5 12 Z M12 4 V20', 'M4 8 H20 M4 16 H20 M9 8 V16', 'M6 5 V19 H19 M12 5 V13 H19', 'M5 19 C5 7 19 17 19 5 M5 5 H11'];
  const MARK = ['M12 4 A8 8 0 1 0 12.01 4 Z', 'M4 9 Q8 5 12 9 T20 9 M4 16 Q8 12 12 16 T20 16', 'M12 20 V9 M12 9 L6 4 M12 9 L18 4 M12 14 L7 11 M12 14 L17 11'], P = G.map(d => new Path2D(d)), Q = MARK.map(d => new Path2D(d));
  const glyph = (c, p, x, y, s, col) => { c.save(); c.translate(x, y); c.scale(s / 24, s / 24); c.strokeStyle = col; c.lineWidth = 2.4; c.lineCap = c.lineJoin = 'round'; c.stroke(p); c.restore(); };
  const mode = () => radio('c2m');
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), list = M.script(mode(), known), nc = w < 520 ? 4 : 6, nr = 24 / nc, cw = w / nc, rh = (h - 8) / nr, s = w < 520 ? 17 : 26;
      list.forEach((x, i) => {
        const col = x.state === 'ok' ? C.gold : x.state === 'near' ? C.violet : x.state === 'off' ? C.red : C.dim, cx = cw * (i % nc + 0.5), y = 4 + rh * Math.floor(i / nc) + (rh - s - 18) / 2;
        const parts = mode() === 'cmp' ? [Q[M.SIGNS[i].m], P[M.SIGNS[i].p]] : [...M.WORDS[i]].map(l => P[M.LETTERS.indexOf(l)]);
        parts.forEach((p, j) => glyph(c, p, cx + (j - parts.length / 2) * (s + 1), y, s, mode() === 'cmp' && !j && x.state ? C.cyan : col));
        if (x.state) text(c, x.state === 'ok' ? x.said : x.rule + '→' + x.said, cx, y + s + 11, col, 'center');
      });
    },
  });
  B.forEach((b, k) => { b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${G[k]}"/></svg><span></span>`; b.addEventListener('click', () => { if (known.has(k)) known.delete(k); else known.add(k); update(); }); });
  function update() {
    const n = M.tally(M.script(mode(), known)), k = known.size;
    B.forEach((b, i) => { b.setAttribute('aria-pressed', String(known.has(i))); b.lastChild.textContent = mode() === 'cmp' ? M.PARTS[i] : M.LETTERS[i]; });
    put('#c2K', String(k)); put('#c2N', String(n.ok)); put('#c2B', String(n.near + n.off));
    putHTML('#c2Say', t('ch2.say.' + mode(), { k, n: n.ok, b: n.off, m: n.near, q: n.off })); sim.dirty = true;
  }
  $('#c2All').addEventListener('click', () => { M.first(8).forEach(i => known.add(i)); update(); }); $('#c2None').addEventListener('click', () => { known.clear(); update(); });
  onRadio('c2m', update); [0, 1, 2].forEach(i => known.add(i)); langHooks.push(update); update();
}

/* ───────── ch4: thirteen languages ───────── */
{
  const cv = $('#c4Cv'), P = () => ({ what: radio('c4w'), g: M.EURO[num('c4G')], drop: $('#c4D').checked });
  const sim = reg(cv, {
    draw() {
      const p = P(), { c, w, h } = fit(cv), f = frame(w, h, [30, 12, 42, 36], 5.3, 8.8, 0, 104);
      [0, 25, 50, 75, 100].forEach(v => { line(c, [[f.L, f.Y(v)], [f.R, f.Y(v)]], C.grid, 1); text(c, String(v), f.L - 8, f.Y(v), C.mute, 'right'); });
      text(c, t('ch4.cv.y'), 8, 13, C.mute); text(c, t('ch4.cv.x'), f.R, f.B + 18, C.mute, 'right'); // no ages on the axis: the chart is not a norm
      M.EURO.forEach(g => { c.globalAlpha = p.drop && g.key === 'sc' ? 0.35 : 1; dot(c, f.X(g.age), f.Y(g[p.what]), 5, g.grade === 1 ? C.cyan : C.violet); c.globalAlpha = 1; });
      [['g1', C.cyan], ['g2', C.violet]].forEach(([k, col], i) => { const y = f.B - 30 + i * 18; dot(c, f.R - 84, y, 5, col); text(c, t('ch4.cv.' + k), f.R - 74, y, C.mute); });
      const x = f.X(p.g.age), y = f.Y(p.g[p.what]), name = t('ch4.g.' + p.g.key); c.strokeStyle = C.gold; c.lineWidth = 2.5; c.beginPath(); c.arc(x, y, 9, 0, 7); c.stroke();
      if (p.g[p.what] < 50) text(c, name, x + 15, y, C.gold);
      else { const ty = f.Y(p.g[p.what] < 60 ? 34 : 44), tw = c.measureText(name).width / 2; line(c, [[x, y + 9], [x, ty - 9]], C.gold, 1, [3, 3]); text(c, name, Math.max(f.L + tw + 4, Math.min(f.R - tw - 2, x)), ty, C.gold, 'center'); }
    },
  });
  function update() {
    const p = P(), g = t('ch4.g.' + p.g.key), v = fmt(p.g[p.what], 0) + '%';
    put('#c4Go', g); put('#c4V', v); put('#c4A', p.g.key === 'sc' ? t('na') : t('u.age', { v: fmt(p.g.age - M.euro('sc').age, 1) })); put('#c4N', String(p.g.n)); put('#c4R', fmt(M.ageLink(p.what, p.drop), 2));
    putHTML('#c4Say', t('ch4.say.' + (p.g.grade === 2 ? 'second' : p.g.key === 'sc' || p.g.key === 'da' ? p.g.key : 'other'), { g, v })); sim.dirty = true;
  }
  onRadio('c4w', update); onIn(['c4G', 'c4D'], update); langHooks.push(update); update();
}

/* ───────── ch5: self-teaching ───────── */
{
  const cv = $('#c5Cv'), P = () => ({ p: num('c5P') / 100, k: num('c5K'), n: num('c5N') });
  const sim = reg(cv, {
    draw() {
      const p = P(), { c, w, h } = fit(cv), f = frame(w, h, [52, 14, 42, 40], 0, 5000, 0, 300);
      [0, 100, 200, 300].forEach(v => { line(c, [[f.L, f.Y(v)], [f.R, f.Y(v)]], C.grid, 1); text(c, String(v), f.L - 8, f.Y(v), C.mute, 'right'); });
      [0, 2500, 5000].forEach(v => text(c, fmt(v), f.X(v), f.B + 13, C.mute, v === 5000 ? 'right' : 'center'));
      text(c, t('ch5.cv.y'), 8, 13, C.mute); text(c, t('ch5.cv.x'), f.R, f.B + 31, C.mute, 'right');
      const curve = q => Array.from({ length: 51 }, (_, i) => [f.X(i * 100), f.Y(M.selfTeach(i * 100, q, p.k).words)]), now = curve(p.p), full = curve(1);
      line(c, full, C.mute, 1.5, [5, 4]); line(c, now, C.gold, 2.5); dot(c, f.X(p.n), f.Y(M.selfTeach(p.n, p.p, p.k).words), 6, C.gold);
      c.font = FONT; const x2 = f.L + 32 + c.measureText(t('ch5.cv.now')).width + 18; // legend above the plot, clear of both curves
      line(c, [[f.L, 33], [f.L + 22, 33]], C.gold, 2.5); text(c, t('ch5.cv.now'), f.L + 28, 33, C.gold); line(c, [[x2, 33], [x2 + 22, 33]], C.mute, 1.5, [5, 4]); text(c, t('ch5.cv.full'), x2 + 28, 33, C.mute);
    },
  });
  function update() {
    const p = P(), r = M.selfTeach(p.n, p.p, p.k);
    put('#c5Po', pct(p.p)); put('#c5Ko', String(p.k)); put('#c5No', fmt(p.n)); put('#c5W', fmt(r.words, 0)); put('#c5T', pct(r.text)); put('#c5S', fmt(r.wins, 0));
    putHTML('#c5Say', t('ch5.say.' + (!p.n ? 'none' : !p.p ? 'zero' : p.p === 1 ? 'full' : 'mid'), { n: fmt(p.n), p: pct(p.p), e: fmt(r.wins, 0) })); sim.dirty = true;
  }
  onIn(['c5P', 'c5K', 'c5N'], update); langHooks.push(update); update();
}

/* ───────── ch6: two weak clues ───────── */
{
  const list = $('#c6L');
  function update() {
    const it = M.ITEMS.find(x => x.key === radio('c6i')), zh = it.kind === 'zh', part = $('#c6Pa'); part.disabled = !zh; part.parentNode.style.opacity = zh ? '' : '.45';
    const on = { sound: $('#c6So').checked, part: zh && part.checked, sentence: $('#c6Se').checked }, left = M.left(it, on), W = t('ch6.words.' + it.key).split('|'), any = on.sound || on.part || on.sentence, hit = left.includes(it.answer);
    list.innerHTML = W.map((w, i) => `<li${left.includes(i) ? '' : ' class="out"'}>${w}</li>`).join('');
    put('#c6H', t('ch6.hint.' + it.key)); put('#c6S', t('ch6.sent.' + it.key)); put('#c6N', String(left.length));
    const key = !any ? 'none' : !left.length ? 'zero' : left.length > 1 ? (hit ? 'many' : 'lost') : hit ? 'right' : 'wrong';
    putHTML('#c6Say', t('ch6.say.' + key, { n: left.length, w: W[left[0]], a: W[it.answer] }));
  }
  onRadio('c6i', update); ['c6So', 'c6Pa', 'c6Se'].forEach(i => document.getElementById(i).addEventListener('change', update)); langHooks.push(update); update();
}

/* ───────── ch8: the product ───────── */
{
  const cv = $('#c8Cv'), P = () => ({ w: num('c8W') / 100, l: num('c8L') / 100 });
  const sim = reg(cv, {
    draw() {
      const p = P(), { c, w, h } = fit(cv), s = Math.min(w - 40, h - 56), x0 = (w - s) / 2, y1 = 30 + s, a = M.understood(p.w, p.l);
      c.fillStyle = 'rgba(233,185,73,.28)'; c.fillRect(x0, y1 - s * p.l, s * p.w, s * p.l); c.strokeStyle = C.line; c.lineWidth = 1; c.strokeRect(x0, y1 - s, s, s);
      line(c, [[x0, y1], [x0 + s * p.w, y1]], C.cyan, 4); line(c, [[x0, y1], [x0, y1 - s * p.l]], C.violet, 4);
      if (a > 0) { const pts = []; for (let i = 0; i <= 80; i++) { const x = a + (1 - a) * i / 80; pts.push([x0 + s * x, y1 - s * a / x]); } line(c, pts, C.gold, 1.5, [5, 4]); }
      text(c, t('ch8.cv.w') + ' ' + pct(p.w), x0 + s, y1 + 14, C.cyan, 'right'); text(c, t('ch8.cv.l') + ' ' + pct(p.l), x0, 16, C.violet);
      c.font = FONT; const lab = t('ch8.cv.a') + ' ' + pct(a), lw = c.measureText(lab).width; if (s * p.w > lw + 12 && s * p.l > 22) text(c, lab, x0 + s * p.w / 2, y1 - s * p.l / 2, C.ink, 'center');
    },
  });
  function update() {
    const p = P(), a = M.understood(p.w, p.l), up = x => Math.min(1, x + 0.1);
    put('#c8Wo', pct(p.w)); put('#c8Lo', pct(p.l)); put('#c8A', pct(a)); put('#c8Gw', pct(M.understood(up(p.w), p.l) - a, 1)); put('#c8Gl', pct(M.understood(p.w, up(p.l)) - a, 1));
    putHTML('#c8Say', t('ch8.say.' + (!a ? 'zero' : p.w === p.l ? 'same' : p.w < p.l ? 'w' : 'l'))); sim.dirty = true;
  }
  onIn(['c8W', 'c8L'], update); $('#c8Swap').addEventListener('click', () => { const v = $('#c8W').value; $('#c8W').value = $('#c8L').value; $('#c8L').value = v; update(); });
  langHooks.push(update); update();
}

/* ───────── ch9: a small window ───────── */
{
  const cv = $('#c9Cv'); let i = 0, seen = null; const chars = () => [...t('ch9.text')], range = () => { const n = chars().length, r = num('c9R'), f = M.stops(n, r)[i]; return [Math.max(0, f - Number(t('ch9.left'))), Math.min(n - 1, f + r), f]; };
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), T = chars(), zh = effLang() === 'zh', step = zh ? 22 : 10.4, nc = Math.floor((w - 20) / step), rh = Math.min(38, (h - 8) / Math.ceil(T.length / nc)), x0 = (w - nc * step) / 2, y0 = (h - rh * Math.ceil(T.length / nc)) / 2, [a, b, f] = range();
      T.forEach((ch, k) => {
        const x = x0 + (k % nc + 0.5) * step, y = y0 + (Math.floor(k / nc) + 0.45) * rh;
        if (k < a || k > b) { c.fillStyle = C.dimfill; c.fillRect(x - step * 0.42, y - 8, step * 0.84, 16); } else { c.font = zh ? '17px -apple-system,"PingFang SC","Microsoft YaHei",sans-serif' : '15px ui-monospace,Menlo,Consolas,monospace'; c.fillStyle = C.ink; c.textAlign = 'center'; if (ch !== ' ') c.fillText(ch, x, y); }
        if (k === f) dot(c, x, y + 13, 2.5, C.red);
      });
    },
  });
  function update() {
    const n = M.stops(chars().length, num('c9R')).length; i = Math.min(i, n - 1); const [a, b] = range(), end = i === n - 1;
    put('#c9Ro', String(num('c9R'))); put('#c9I', String(i + 1)); put('#c9N', String(n)); put('#c9S', String(b - a + 1)); $('#c9Next').disabled = end; $('#c9Next').style.opacity = end ? '.45' : '';
    putHTML('#c9Say', t('ch9.say.' + (end ? 'end' : i ? 'go' : 'start'), { i: i + 1, n })); sim.dirty = true;
  }
  onIn(['c9R'], () => { i = 0; update(); }); $('#c9Next').addEventListener('click', () => { i++; update(); }); $('#c9Again').addEventListener('click', () => { i = 0; update(); });
  langHooks.push(() => { if (seen !== effLang()) { seen = effLang(); i = 0; $('#c9R').value = t('ch9.start'); } update(); });
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
