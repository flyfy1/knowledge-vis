/* How green screen works: i18n runtime, wiring and drawing. All visible text comes from copy.*.js (generated from
   content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials (figures/dg-*.html).
   Pictures are computed in models.js and only shown here. No camera, no upload, nothing leaves the page.
   The runtime head follows arts/film/how-film-editing-works/app.js. */
(() => {
'use strict';
const M = window.KeyModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254' };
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
const io = new IntersectionObserver(es => es.forEach(e => { for (const s of sims) if (s.box === e.target) { s.vis = e.isIntersecting; s.dirty = true; } }), { rootMargin: '60px' });
// o.cv is drawn; the whole figure is watched, so a lab goes quiet only when all of it has left the screen
function reg(cv, o) { o.cv = cv; o.box = cv.closest('figure'); o.vis = false; o.dirty = true; sims.push(o); io.observe(o.box); return o; }
window.addEventListener('resize', () => sims.forEach(s => { s.dirty = true; }));
function loop() {
  for (const s of sims) if (s.vis && s.dirty) { s.dirty = false; s.draw(); }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
function group(ids, onChange) {
  let cur = null;
  const set = id => { cur = document.getElementById(id).dataset.v; ids.forEach(j => document.getElementById(j).setAttribute('aria-pressed', String(j === id))); };
  ids.forEach(id => { const b = document.getElementById(id); if (b.getAttribute('aria-pressed') === 'true') cur = b.dataset.v; b.addEventListener('click', () => { set(id); onChange(); }); });
  return () => cur;
}
function line(c, pts, color, w, dash) { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); }
function dot(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function say(c, s, x, y, color, align) { c.font = FONT; c.fillStyle = color; c.textAlign = align || 'left'; c.fillText(s, x, y); }
/* ───────── pictures: light → stored bytes → an unsmoothed enlargement ───────── */
const pct = (x, d) => t('u.pct', { v: fmt(x, d || 0) }), rgb = c => c.map(M.byte).join(' ');
const css = c => 'rgb(' + c.map(M.byte).join(',') + ')';
const px = Object.assign(document.createElement('canvas'), { width: M.W, height: M.H }), pc = px.getContext('2d', { willReadFrequently: false });
const LUT = new Uint8ClampedArray(4096).map((_, i) => M.byte(i / 4095)), lut = v => LUT[v <= 0 ? 0 : v >= 1 ? 4095 : (v * 4095 + 0.5) | 0];
function load(im) { const d = pc.createImageData(M.W, M.H), q = d.data; for (let i = 0; i < M.N; i++) { q[i * 4] = lut(im[i * 3]); q[i * 4 + 1] = lut(im[i * 3 + 1]); q[i * 4 + 2] = lut(im[i * 3 + 2]); q[i * 4 + 3] = 255; } pc.putImageData(d, 0, 0); }
// a matte is a number, not light: 0 is black, 100% is white, in even stored steps
function loadMatte(al) { const d = pc.createImageData(M.W, M.H), q = d.data; for (let i = 0; i < M.N; i++) { q[i * 4] = q[i * 4 + 1] = q[i * 4 + 2] = Math.round(255 * al[i]); q[i * 4 + 3] = 255; } pc.putImageData(d, 0, 0); }
const HAIR = [82, 8, 40, 30], GLASS = [96, 44, 40, 30], ALL = [0, 0, M.W, M.H];
// two pictures: side by side when there is room, one under the other on a phone
function slots(w, h) { const cap = 20, two = w >= 540; if (two) { const pw = Math.min((w - 26) / 2, (h - cap - 12) * 4 / 3), x0 = (w - 2 * pw - 10) / 2; return [[x0, cap + 4, pw, pw * 0.75], [x0 + pw + 10, cap + 4, pw, pw * 0.75]]; } const ph = (h - 2 * cap - 16) / 2, pw = Math.min(w - 12, ph * 4 / 3), x0 = (w - pw) / 2; return [[x0, cap, pw, pw * 0.75], [x0, 2 * cap + 8 + ph, pw, pw * 0.75]]; }
function paste(c, s, crop, label) { c.imageSmoothingEnabled = false; c.drawImage(px, ...crop, ...s); c.strokeStyle = C.line; c.lineWidth = 1; c.strokeRect(...s); say(c, label, s[0], s[1] - 10, C.mute); }
function mark(c, s, crop) { const k = s[2] / M.W; c.strokeStyle = C.gold; c.lineWidth = 1.5; c.strokeRect(s[0] + crop[0] * k, s[1] + crop[1] * k, crop[2] * k, crop[3] * k); }
function lab(id, draw, text) { const sim = reg($(id), { draw() { const { c, w, h } = fit(this.cv); draw(c, w, h); }, text }); const go = () => { sim.text(); sim.dirty = true; }; langHooks.push(() => sim.text()); return go; }
const dusk = M.dusk();
// a picture is worked out once per setting, although both the drawing and the readouts ask for it
const once = (key, f) => { let m, v; return () => { const k = key(); if (k !== m) { v = f(); m = k; } return v; }; };

/* ───────── lab 1 (ch2): mix one pixel, then try to take it apart ───────── */
{
  let who, unit; const K = M.WALLS.green, a = () => num('l1A') / 100, g = () => num('l1G') / 100, F = () => M.THINGS[who()], mixed = () => M.mix(F(), K, a());
  const back = s => unit() === 'light' ? M.unmix(mixed(), K, s) : M.unmixStored(mixed(), K, s).map(v => v < 0 || v > 1 ? v : M.dec(v)), EPS = 1e-6;
  const go = lab('#l1Cv', (c, w, h) => {
    const s = Math.min(92, (w - 90) / 3), y = 30, xs = [14, w / 2 - s / 2, w - 14 - s]; say(c, t('ch2.cv.world'), xs[0], 14, C.mute); say(c, t('ch2.cv.pixel'), w / 2, 14, C.mute, 'center'); say(c, t('ch2.cv.fore'), w - 14, 14, C.mute, 'right');
    c.fillStyle = css(K); c.fillRect(xs[0], y, s, s); c.fillStyle = css(F()); c.fillRect(xs[0], y, s * a(), s); c.fillStyle = css(mixed()); c.fillRect(xs[1], y, s, s);
    const f = back(g()), good = M.possible(f, EPS); c.fillStyle = good ? css(f.map(v => M.clamp(v))) : C.dimfill; c.fillRect(xs[2], y, s, s); if (!good) line(c, [[xs[2] + 8, y + 8], [xs[2] + s - 8, y + s - 8]], C.red, 3); for (const x of xs) { c.strokeStyle = C.line; c.lineWidth = 1; c.strokeRect(x, y, s, s); }
    for (const [p, q] of [[xs[0] + s, xs[1]], [xs[1] + s, xs[2]]]) { const m = (p + q) / 2, u = Math.min(10, (q - p) / 2 - 3); line(c, [[m - u, y + s / 2], [m + u, y + s / 2]], C.mute, 2); line(c, [[m + u - 5, y + s / 2 - 5], [m + u, y + s / 2], [m + u - 5, y + s / 2 + 5]], C.mute, 2); }
    const L = 14, W = w - 28, Y = y + s + 52, X = v => L + W * v; say(c, t('ch2.cv.all'), L, Y - 20, C.mute);
    for (let i = 0; i < W; i += 3) { const v = back(Math.max(0.01, (i + 1.5) / W)), k = M.possible(v, EPS); c.fillStyle = k ? css(v.map(q => M.clamp(q))) : C.grid; c.fillRect(L + i, Y, Math.min(3, W - i), 34); }
    line(c, [[X(a()), Y - 5], [X(a()), Y + 39]], C.ink, 2); line(c, [[X(g()), Y - 5], [X(g()), Y + 39]], C.gold, 3); dot(c, X(g()), Y + 42, 5, C.gold);
    say(c, '0', L, Y + 58, C.mute); say(c, '100%', L + W, Y + 58, C.mute, 'right');
  }, () => {
    const C0 = mixed(), f = back(g()), good = M.possible(f, EPS), lo = 100 * (unit() === 'light' ? M.alphaMin(C0, K) : M.alphaMin(C0.map(M.enc), K.map(M.enc))), exact = Math.abs(a() - g()) < 0.005; put('#l1Ao', pct(100 * a())); put('#l1Go', pct(100 * g())); put('#l1C', rgb(C0)); put('#l1T', rgb(F())); put('#l1F', good ? rgb(f.map(v => M.clamp(v))) : t('ch2.none')); put('#l1R', t('ch2.range', { v: fmt(Math.ceil(lo)) }));
    putHTML('#l1Say', t('ch2.say.' + (unit() === 'stored' ? (exact ? (Math.max(...f.map((v, i) => Math.abs(M.byte(v) - M.byte(F()[i])))) > 6 || !good ? 'storedOff' : 'storedNear') : 'storedOther') : exact ? 'exact' : good ? 'other' : 'never')));
  });
  who = group(['l1grey', 'l1skin', 'l1blond', 'l1red'], go); unit = group(['l1light', 'l1stored'], go); onIn(['l1A', 'l1G'], go);
}

/* ───────── lab 2 (ch3): which wall, and what is it compared with? ───────── */
{
  let wall, rule, hair; const now = once(() => [wall(), rule(), hair()].join(), () => { const sc = M.scene(hair()), im = M.shoot(sc, wall()), al = M.key(im, wall(), { rule: rule() }); return { sc, im, al }; });
  const go = lab('#l2Cv', (c, w, h) => { const { im, al } = now(), [p, q] = slots(w, h); load(im); paste(c, p, ALL, t('ch3.cv.photo')); load(M.over(M.lift(im, al, wall()), al, dusk)); paste(c, q, ALL, t('ch3.cv.out')); }, () => {
    const k = M.keeps(wall(), rule()), { sc, al } = now(), r = M.report(al, sc); put('#l2S', pct(100 * k.skin)); put('#l2H', pct(100 * k[hair()])); put('#l2G', pct(100 * k.grey)); put('#l2J', pct(100 * k.jeans)); put('#l2E', pct(r.soft, 1));
    putHTML('#l2Say', t('ch3.say.' + (wall() === 'red' ? 'red' : wall() === 'blue' ? 'blue' : hair() === 'blond' && rule() === 'one' ? 'blond' : rule() === 'one' ? 'one' : 'both')));
  });
  wall = group(['l2green', 'l2blue', 'l2red'], go); rule = group(['l2one', 'l2both'], go); hair = group(['l2dark', 'l2blond'], go);
}

/* ───────── lab 3 (ch4): two thresholds ───────── */
{
  let view; const sc = M.scene('dark'), lo = () => num('l3Lo') / 100, hi = () => Math.max(lo() + 0.02, num('l3Hi') / 100); let memo = '', im = null;
  const now = () => { const u = num('l3U'); if (memo !== String(u)) { im = M.shoot(sc, 'green', { noise: M.NOISE, uneven: u / 100 }); memo = String(u); } return matte(); }, matte = once(() => [num('l3U'), lo(), hi()].join(), () => M.key(im, 'green', { lo: lo(), hi: hi() }));
  const go = lab('#l3Cv', (c, w, h) => { const al = now(), [p, q] = slots(w, h), v = view(); if (v === 'photo') load(im); else if (v === 'matte') loadMatte(al); else if (v === 'truth') loadMatte(sc.a); else load(M.over(M.lift(im, al, 'green'), al, dusk)); paste(c, p, ALL, t('ch4.cv.' + v)); mark(c, p, HAIR); paste(c, q, HAIR, t('ch4.cv.zoom')); }, () => {
    const r = M.report(now(), sc); put('#l3Loo', pct(100 * lo())); put('#l3Hio', pct(100 * hi())); put('#l3Uo', pct(num('l3U'))); put('#l3W', pct(r.left, 1)); put('#l3H', pct(r.hair)); put('#l3G', pct(r.glass, 1)); put('#l3E', pct(r.soft, 1));
    putHTML('#l3Say', t('ch4.say.' + (r.left > 2 ? 'wall' : r.holes > 1 ? 'holes' : r.hair < 85 ? 'eaten' : r.soft < 10 ? 'good' : 'fair')));
  });
  view = group(['l3out', 'l3matte', 'l3truth', 'l3photo'], go); onIn(['l3Lo', 'l3Hi', 'l3U'], go);
}

/* ───────── lab 4 (ch5): four balls in front of a glowing wall ───────── */
{
  let wall; const D = () => num('l4S'), d = () => num('l4D') / 10, WHO = ['grey', 'skin', 'blond', 'leaf']; let memo = '', tab = [];
  const table = () => { const k = D() + '/' + d(); if (k !== memo) { tab = Array.from({ length: 33 }, (_, i) => M.wallShare(i / 32, D(), d(), 36)); memo = k; } return nz => { const u = nz * 32, i = Math.min(31, Math.floor(u)); return tab[i] + (tab[i + 1] - tab[i]) * (u - i); }; };
  const go = lab('#l4Cv', (c, w, h) => {
    const T = table(), K = M.WALLS[wall()], n = 96, cell = Math.min((w - 20) / 4, (h - 60) / 3.52), size = cell * 0.88, x0 = (w - 4 * cell) / 2, pitch = 2 * size + 28; const bc = document.createElement('canvas'); bc.width = n / 2; bc.height = n; const b = bc.getContext('2d');
    say(c, t('ch5.cv.before'), x0 + 4, 12, C.mute); say(c, t('ch5.cv.after'), x0 + 4, pitch + 12, C.mute);
    [0, 1].forEach(row => WHO.forEach((k, j) => { const im = b.createImageData(n / 2, n), q = im.data; for (let y = 0; y < n; y++) for (let x = 0; x < n / 2; x++) { const u = (x + 0.5) / n * 2, v = (y + 0.5) / n * 2 - 1, r2 = u * u + v * v, i = (y * n / 2 + x) * 4; if (r2 >= 1) continue; const nz = Math.sqrt(1 - r2); let L = M.lit(M.THINGS[k], nz, T(nz), K); if (row) L = M.despill(L, wall()); q[i] = lut(L[0]); q[i + 1] = lut(L[1]); q[i + 2] = lut(L[2]); q[i + 3] = 255; } b.putImageData(im, 0, 0); c.imageSmoothingEnabled = true; c.drawImage(bc, x0 + j * cell + (cell - size) / 2, row * pitch + 24, size, 2 * size); }));
  }, () => {
    const r = M.rim(M.THINGS.grey, D(), d(), wall()), k = M.KEYCH[wall()], more = C => 100 * (C[k] / C[0] - 1), m = more(r.C); put('#l4Do', t('u.m', { v: fmt(d(), 1) })); put('#l4So', t('u.m', { v: fmt(D()) })); put('#l4R', pct(100 * r.share, 1)); put('#l4X', '+' + pct(m)); put('#l4Y', '+' + pct(more(r.clean))); put('#l4K', pct(100 * r.alpha));
    putHTML('#l4Say', t('ch5.say.' + (m > 50 ? 'strong' : m > 12 ? 'some' : 'little')) + ' ' + t('ch5.say.leaf' + (wall() === 'blue' ? 'Blue' : '')));
  });
  wall = group(['l4green', 'l4blue'], go); onIn(['l4D', 'l4S'], go);
}

/* ───────── lab 5 (ch6): colour kept once for several pixels ───────── */
{
  let mode, wall; const sc = M.scene('dark'), now = once(() => wall() + mode(), () => M.key(M.coarse(M.shoot(sc, wall()), M.W, M.H, mode()), wall()));
  const go = lab('#l5Cv', (c, w, h) => { const [p, q] = slots(w, h); loadMatte(now()); paste(c, p, ALL, t('ch6.cv.matte')); mark(c, p, HAIR); paste(c, q, HAIR, t('ch6.cv.zoom')); }, () => {
    const r = M.report(now(), sc), [bw, bh] = M.CHROMA[mode()], n = M.edgeWorst(M.THINGS.grey, wall(), mode()); put('#l5N', t('ch6.each', { v: bw * bh })); put('#l5W', t('u.px', { v: n })); put('#l5E', pct(r.soft, 1)); putHTML('#l5Say', t('ch6.say.' + mode(), { v: n }));
  });
  mode = group(['l5full', 'l5half', 'l5quarter', 'l5wide'], go); wall = group(['l5green', 'l5blue'], go);
}

/* ───────── lab 6 (ch8): the same doll before two walls ───────── */
{
  let second; const sc = M.scene('dark'), first = M.shoot(sc, 'green'), one = M.report(M.key(first, 'green'), sc).soft, now = once(() => [second(), num('l6S'), num('l6B')].join(), () => M.liftTwo(first, M.shoot(sc, second(), { shift: num('l6S'), gain: 1 + num('l6B') / 100 }), 'green', second()));
  const go = lab('#l6Cv', (c, w, h) => { const q = now(), [p, z] = slots(w, h); if (q) { load(M.over(q.fg, q.al, dusk)); paste(c, p, ALL, t('ch8.cv.out')); mark(c, p, GLASS); loadMatte(q.al); paste(c, z, GLASS, t('ch8.cv.zoom')); } else { load(first); paste(c, p, ALL, t('ch8.cv.first')); load(M.shoot(sc, 'green', { shift: num('l6S'), gain: 1 + num('l6B') / 100 })); paste(c, z, ALL, t('ch8.cv.second')); } }, () => {
    const q = now(), s = num('l6S'), b = num('l6B'), r = q && M.report(q.al, sc); put('#l6So', t('u.px', { v: s })); put('#l6Bo', (b > 0 ? '+' : '') + pct(b)); put('#l6E', r ? pct(r.soft, 1) : '—'); put('#l6L', r ? pct(r.holes, 1) : '—'); put('#l6O', pct(one, 1));
    putHTML('#l6Say', t('ch8.say.' + (!q ? 'none' : s ? 'moved' : b && second() === 'black' ? (b < 0 ? 'darker' : 'brighter') : b ? 'cancel' : 'exact')));
  });
  second = group(['l6blue', 'l6black', 'l6green'], go); onIn(['l6S', 'l6B'], go);
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
