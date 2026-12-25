'use strict';
// Checks the models, the numbers in the prose, copy parity and registry names for "How Did Sailors Find Longitude?". Run: node history/technology/how-sailors-found-longitude/tests/models.cjs
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
const load = l => { const w = {}; new Function('window', fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'))(w); return w.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0; const ok = (m, c, x = '') => { n++; if (!c) { fails++; console.error('FAIL ' + m, x); } }, near = (m, a, b, tol) => ok(m, Math.abs(a - b) <= tol, `${a} vs ${b} ± ${tol}`);

/* degrees, time, kilometres: the constants of latitude-longitude */
for (const [lat, km] of [[0, 111.2], [30, 96.3], [45, 78.6], [60, 55.6]]) near(`one degree at ${lat} N`, M.kmPerDeg(lat), km, 0.05); near('4 minutes are one degree', M.minToDeg(4), 1, 1e-12); near('1 s at the equator', M.secToKm(1), 40030 / 86400, 0.001); near('half a degree is 120 s', M.secToDeg(120), 0.5, 1e-12);
/* Sun: equation of time against published extremes; sign of longitude */
{ let hi = [0, -99], lo = [0, 99]; for (let d = 1; d <= 365; d++) { const e = M.eqt(d); if (e > hi[1]) hi = [d, e]; if (e < lo[1]) lo = [d, e]; } ok('Sun fastest in early November, +16.4 min', hi[0] >= 303 && hi[0] <= 309 && Math.abs(hi[1] - 16.4) < 0.15, hi); ok('Sun slowest in mid-February, -14.2 min', lo[0] >= 41 && lo[0] <= 46 && Math.abs(lo[1] + 14.2) < 0.15, lo); near('declination in June', M.decl(172), 23.44, 0.05); near('declination in December', M.decl(355), -23.44, 0.08); }
ok('noon in the west is later, in the east earlier', M.noonAt(-30, 105) > 720 && M.noonAt(30, 105) < 720); near('30 W is two hours', M.noonAt(-30, 105) - M.noonAt(0, 105), 120, 1e-9); for (const lon of [-120, -38.5, 0, 72, 116.4]) near(`round trip ${lon}`, M.lonFrom(M.noonAt(lon, 43), 43), lon, 1e-9);
{ // the height formula peaks at noonAt, at 90 - latitude + declination, checked with a vector
  let bad = 0; for (const [lat, lon, day] of [[32, -38.5, 307], [10, 72, 43], [40, -20, 105]]) { const t = M.noonAt(lon, day); near(`noon height at ${lat} N`, M.height(lat, lon, day, t), 90 - lat + M.decl(day), 1e-9); for (const dt of [-90, 35, 110]) { const H = M.rad(dt / 4), d = M.rad(M.decl(day)), sun = [Math.cos(d) * Math.cos(H), -Math.cos(d) * Math.sin(H), Math.sin(d)], up = [Math.cos(M.rad(lat)), 0, Math.sin(M.rad(lat))]; if (Math.abs(M.deg(Math.asin(sun[0] * up[0] + sun[2] * up[2])) - M.height(lat, lon, day, t + dt)) > 1e-9) bad++; } } ok('height agrees with vectors', bad === 0); }
M.SHIPS.forEach((s, k) => { const p = M.sights(k), b = M.bestFold(p); ok(`ship ${k}: best fold within a degree`, Math.abs(M.lonFrom(b.t, s.day) - s.lon) < 1, M.lonFrom(b.t, s.day)); near(`ship ${k}: latitude`, M.latitudeAt(k, b.t), s.lat, 0.3); ok(`ship ${k}: the start of the slider is not the answer`, M.fold(p, s.from + 70) > Math.max(0.45, b.f * 1.3)); for (let t = s.from + 45; t <= s.from + 195; t++) if (M.fold(p, t) <= Math.max(0.45, b.f * 1.3) && Math.abs(M.lonFrom(t, s.day) - s.lon) > 1.25) ok(`ship ${k}: a good fold is a good longitude`, false, t); ok(`ship ${k}: fold mismatch is always a number`, Array.from({ length: 151 }, (_, i) => M.fold(p, s.from + 45 + i)).every(Number.isFinite)); });
/* fleet */
{ const R = (d, s, c, z) => { const F = M.fleet(d, s, c, z); return [M.rms(F.map(q => q[0])), M.rms(F.map(q => q[1]))]; }, a = R(10, 10, 5, true), b = R(40, 10, 5, true), c = R(40, 10, 5, false); ok('noon Sun keeps north-south bounded', b[1] < 30 && a[1] < 30); ok('east-west grows', b[0] > 2.5 * a[0]); ok('without the Sun north-south grows too', c[1] > 10 * b[1]); near('the Sun does not touch east-west', b[0], c[0], 1e-9); ok('no error in, none out', R(20, 0, 0, false).every(x => x === 0)); }
/* the Act */
ok('limits at 240, 160 and 120 s', [120, 120.1, 160, 160.1, 240, 240.1].map(M.prize).join() === '20000,15000,15000,10000,10000,0'); near('slider ends: one second a month, one minute a day', M.rate(0) * 30, 1, 0.02); ok('slider end', M.rate(100) === 60 && M.rate(59.1) === 2.8 && M.rate(66.9) === 5); ok('2.8 s a day over 42 days passes, 2.9 does not', M.prize(2.8 * 42) === 20000 && M.prize(2.9 * 42) === 15000);
/* rate and wobble */
{ const v = M.voyage(3, 0, 60, 1); ok('no wobble: the rate explains everything', v.raw[60] === 180 && v.left.every(x => x === 0)); const e = Array.from({ length: 400 }, (_, i) => M.voyage(0, 1, 81, i).left[81]); near('wobble grows with the square root of the days', M.rms(e), 9, 0.9); }
/* pendulum */
near('gravity at the pole', M.gravity(90), 9.8322, 0.0005); near('Paris to Cayenne, near the 2.5 min found in 1672', M.lostByGravity(48.85, 4.9) / 60, 2.5, 0.5); near('steel rod: half of expansion times a day', M.lostByHeat(10, M.STEEL), 86400 * 12e-5 / 2, 0.01);
/* the Moon */
near('sidereal motion', M.MOON * 24 * 27.32166, 360, 1e-9); { let bad = 0; for (let h = 0; h <= 24; h += 0.25) if (Math.abs(M.hourFor(M.almanac(h)) - h) > 0.01) bad++; ok('table read backwards gives the hour', bad === 0); }
{ const r = M.lunar(42, 1200, 1 / 60, true), q = M.lunar(42, 1200, 0, false); near('one arcminute is a little under half a degree of longitude', r.spread, 0.45, 0.03); ok('forgetting the correction costs about 17 to 19 degrees', Math.abs(M.wrap(q.lon - r.lon)) > 16 && Math.abs(M.wrap(q.lon - r.lon)) < 20); ok('local time behind Greenwich is west', r.lon < 0 && M.lunar(42, 1430, 0, true).lon > r.lon); ok('every reading of the slider lies in the table', M.lunar(2110 / 60, 0, 0, true).d >= M.TABLE[8].d - 1e-6 && M.lunar(2870 / 60, 0, 0, false).d <= 48); }
{ // clearing a distance, forwards: place a Moon at 60.27 Earth radii (parallax 57') and a star, look from the surface, bend by refraction, then clear
  const hp = M.rad(57 / 60), dist = 1 / Math.sin(hp), dir = (h, az) => [Math.cos(h) * Math.cos(az), Math.cos(h) * Math.sin(az), Math.sin(h)], ang = (u, v) => Math.acos((u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / Math.hypot(...u) / Math.hypot(...v)), up = h => { let a = h; for (let i = 0; i < 30; i++) a = h + M.refraction(a); return a; };
  for (const [hm, hs, az] of [[35.75, 49.99, 51.7], [20, 60, 80], [55, 25, 30], [45, 70, 5]]) { const moon = dir(M.rad(hm), 0).map(x => x * dist), st = dir(M.rad(hs), M.rad(az)), seen = [moon[0], moon[1], moon[2] - 1], h1 = up(M.deg(Math.asin(seen[2] / Math.hypot(...seen)))), h2 = up(hs), D = M.deg(ang(dir(M.rad(h1), 0), dir(M.rad(h2), M.rad(az)))); near(`clearing at ${hm}, ${hs}`, M.clearDistance(D, h1, h2).d, M.deg(ang(moon, st)), 0.0005); } }
{ const x = M.example(), byHand = (M.EX.t0.d - x.d) / (M.EX.t0.d - M.EX.t1.d) * 180; near('worked example, Greenwich minutes', x.g, byHand, 1e-9); near('worked example: 15 degrees an hour', -x.lon, (byHand + 170) / 4, 1e-9); ok('almanac entries as printed', M.dm(M.EX.t0.d) === '40°15′' && M.dm(M.EX.t1.d) === '38°36′'); near('almanac moves like the Moon', (M.EX.t0.d - M.EX.t1.d) / 3, M.MOON, 0.002); }
/* money: the rows of Howse 1998 */
ok('eleven payments', M.PAID.length === 11); ok('sums', M.paid(1737, 1760) === 3250 && M.paid(1762, 1765) === 10000 && M.paid(1737, 1765) === 13250 && M.paid(1737, 1773) === 22000); ok('1753 Act: already paid 1,250', M.paid(1737, 1752) === 1250);
near('28.5 arcminutes for 1 min 53.5 s', M.secToDeg(113.5) * 60, 28.5, 0.2);
{ const nm = (s, lat) => M.secToKm(s, lat) / 1.852; ok('Barbados: 39.2 s is under 10 nautical miles', nm(39.2, 13.1) > 9 && nm(39.2, 13.1) < 10); near('Barbados: 43 s is 10½', nm(43, 13.1), 10.5, 0.1); near('Jamaica: 5.1 s is about 1', nm(5.1, 18), 1.2, 0.1); near('Jamaica: 9 s is about 2', nm(9, 18), 2.1, 0.1); ok('23,065 differs from the account books by the early money only', 4315 + 10000 + 8750 === 23065 && 23065 - M.paid(1737, 1773) === 4315 - M.paid(1737, 1760)); }
/* numbers printed in the prose */
const want = {"ch1.knot":"1.00","ch2.fast":"16","ch2.slow":"14","ch2.k0":"111.2","ch2.k45":"78.6","ch2.k60":"55.6","ch2.kmin":"28","ch2.ksec":"0.46","ch3.ew":"419","ch3.ns":"20","ch5.sec":"120","ch5.rate":"2.8","ch6.gmin":"2.1","ch6.steel":"5.2","ch6.brass":"8.2","ch7.jam":"0.47","ch7.bar":"0.16","ch8.month":"27.3","ch8.rate":"0.55","ch8.per":"0.46","ch8.ratio":"27.3","ch8.par":"40","ch8.big":"18","ch8.xd":"39°32′","ch8.xg":"01:18","ch8.xh":"4","ch8.xm":"8","ch8.xl":"62.0","ch8.xn":"00:27","ch8.xb":"12.7","ch9.adv":"3,250","ch9.half":"10,000","ch9.last":"8,750","ch9.all":"22,000","ch11.eq":"14.2","ch11.sun":"04:17","ch11.early":"463","ch11.lon":"115.8","ch11.raw":"112.3"}
;
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);
ok('every bound number is pinned', Object.keys(B).every(k => want[k] != null), Object.keys(B).filter(k => want[k] == null).join());

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]), zk.filter(k => !ek.includes(k)).concat(ek.filter(k => !zk.includes(k))).join());
  ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs')), raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const left = (unprefill(raw, Z).replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed CJK in index.html', left.length === 0, left.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'); ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.')), miss = [...new Set(used)].filter(k => Z[k] == null); ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout, status left to the registrar', PJ.layout === 'essay' && (PJ.status == null || PJ.status === 'live'));
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), me = 'how-sailors-found-longitude';
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7); for (const [l, c] of [['zh', Z], ['en', E]]) { ok(`registry title is the page title (${l})`, c['doc.title'].startsWith(REG.title[l])); ok(`registry description is the page description (${l})`, c['doc.desc'] === REG.desc[l]); }
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map(); for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== me) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq)); ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join()); ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === me); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live'), c.relatedPages.filter(p => !SR.pages[p]).join()); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
