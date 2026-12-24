'use strict';
// Checks the page's models against published tables and separate calculations, pins the prose numbers, and verifies copy
// parity and REGISTRY.json. Run: node earth/climate/what-causes-ice-ages/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M), D = M.D;
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);

/* ch3: Berger's own table for his 1978 solution (NOAA Paleoclimatology, file bein1.dat): eccentricity, perihelion, tilt */
for (const [k, e, om, ob] of [[0, 0.016724, 102.04, 23.446], [-11, 0.019529, 278.41, 24.201], [-50, 0.013158, 49.69, 24.410], [-100, 0.038742, 358.49, 23.709]]) { const o = M.orbit(k); near(`e ${k}`, o.e, e, 2e-6); near(`perihelion ${k}`, o.om, om, 0.01); near(`tilt ${k}`, o.tilt, ob, 0.001); }
/* and Laskar et al. 2004 (la2004.asc; counted from 2000, so allow for that): a separate solution */
for (const [k, e, ob, om] of [[-11, 0.01959737478, 0.4224860257, 4.8634577910], [-50, 0.01460015175, 0.4260582942, 0.8368973314], [-100, 0.04006000254, 0.4130265592, 6.2669563057]]) { const o = M.orbit(k), d = Math.abs(o.om - om / M.RAD) % 360; near(`e against Laskar ${k}`, o.e, e, 0.0016); near(`tilt against Laskar ${k}`, o.tilt, ob / M.RAD, 0.06); ok(`perihelion against Laskar ${k}`, Math.min(d, 360 - d) < 2.5, d); }

/* ch4: mid-June and mid-December sunlight at 60 degrees in the same table, calories a day per square centimetre with 1.95 cal/cm2/min */
for (const [k, jun, dec, sdec] of [[0, 984, 50, 1050], [-11, 1079, 39, 998], [-50, 1023, 39, 1065], [-100, 1029, 46, 1025]]) { const q = 4.184e4 / 86400, s0 = 1.95 * 4.184e4 / 60, o = M.orbit(k); near(`60 N June ${k}`, M.daily(o, 60, 90, s0) / q, jun, 1.5); near(`60 N December ${k}`, M.daily(o, 60, 270, s0) / q, dec, 1); near(`60 S December ${k}`, M.daily(o, -60, 270, s0) / q, sdec, 1.5); }
/* mid-July at 65 N in the 1991 table (orbit91, 1360 W/m2), with that table's own elements */
for (const [e, om, tilt, w] of [[0.017236, 101.37, 23.446, 426.76], [0.018988, 16.68, 24.019, 452.48]]) near(`65 N July ${w}`, M.daily({ e, om, tilt }, 65, 120, 1360), w, 0.1);
/* brute force: add up the day hour by hour, and the year day by day over the whole globe */
{
  const o = { e: 0.05, tilt: 24, om: 200 }, sd = Math.sin(24 * M.RAD) * Math.sin(50 * M.RAD), cd = Math.sqrt(1 - sd * sd), r = (1 - 0.05 ** 2) / (1 + 0.05 * Math.cos((50 - 380) * M.RAD)); let s = 0; const N = 20000; for (let i = 0; i < N; i++) s += Math.max(0, Math.sin(40 * M.RAD) * sd + Math.cos(40 * M.RAD) * cd * Math.cos((i + 0.5) / N * 2 * Math.PI)); near('one day added up', M.daily(o, 40, 50), 1361 / r ** 2 * s / N, 0.05);
  let sum = 0, T = 0; for (let j = 0; j < 720; j++) { const lon = j / 2, v = (lon - 380) * M.RAD, rr = (1 - 0.0025) / (1 + 0.05 * Math.cos(v)), w = rr * rr; let g = 0; for (let i = -89.5; i < 90; i++) g += M.daily(o, i, lon) * Math.cos(i * M.RAD) * M.RAD / 2; sum += g * w; T += w; } near('whole Earth, whole year added up', sum / T, M.yearMean(o), 0.05);
  let a = 0, all = 0; for (let j = 0; j < 36000; j++) { const lon = j / 100, w = ((1 - 0.0025) / (1 + 0.05 * Math.cos((lon - 380) * M.RAD))) ** 2; all += w; if (lon < 180) a += w; } near('length of the summer half', M.summerDays(o), a / all * 365.2422, 0.05);
}
{ const o = M.orbit(0), y = v => M.yearMean({ ...o, e: v }); ok('tilt and closest month leave the yearly total alone', M.yearMean({ e: 0.02, tilt: 22, om: 0 }) === M.yearMean({ e: 0.02, tilt: 24.5, om: 180 }) && y(0.05) > y(0)); }
/* the two hemispheres: tilt pushes both summers the same way, the closest month pushes them opposite ways */
{ const o = M.orbit(0), n = a => M.daily({ ...o, ...a }, 65, 90), s = a => M.daily({ ...o, ...a }, -65, 270); ok('more tilt, stronger summer in both hemispheres', n({ tilt: 24.5 }) - n({ tilt: 22.1 }) > 30 && s({ tilt: 24.5 }) - s({ tilt: 22.1 }) > 30); near('closest in June: north gains what the south loses', n({ om: 270 }) - n({ om: 90 }), s({ om: 90 }) - s({ om: 270 }), 1e-9); ok('and north does gain', n({ om: 270 }) > n({ om: 90 }) + 25); }
{ const js = M.juneSeries(), at = (a, b) => { let k = a; for (let i = a; i <= b; i++) if (js[i + 800] < js[k + 800]) k = i; return k; }; ok('weakest June sunlight before the melting, about 24,000 years ago', at(-30, -14) === -24, at(-30, -14)); ok('June sunlight is about at its low point now', Math.abs(at(-9, 9)) <= 1, at(-9, 9)); }
near('range over 800,000 years', Math.max(...M.juneSeries().slice(0, 801)) - Math.min(...M.juneSeries().slice(0, 801)), 122.9, 0.2);

/* ch5: the ice edge, against a separate grid model stepped forward in time */
function budyko(q, bright, y0) {
  const N = 2000, y = Array.from({ length: N }, (_, i) => (i + 0.5) / N), m = M.EBM; let T = y.map(v => v < y0 ? 10 : -30);
  for (let it = 0; it < 3000; it++) { const Tb = M.mean(T); T = T.map((t, i) => { const s = q * (1 - 0.241 * (3 * y[i] ** 2 - 1)), a = t < m.Tc ? bright : m.dark; return t + 0.05 * (s * (1 - a) - m.A - m.B * t + m.C * (Tb - t)); }); }
  return { y: T.filter(t => t >= m.Tc).length / N, T: M.mean(T) };
}
/* with ice brighter than ground the grid has a band of resting edges, so compare the balance at the edge instead of racing it there */
for (const [b, f] of [[0.62, 1], [0.62, 0.97], [0.5, 1], [0.5, 0.93]]) { const F = M.ebm(b), q = M.EBM.Q * f, y = F.settle(0.95, q), g = budyko(q, b, y); near(`edge holds ${b} ${f}`, g.y, y, 0.01); near(`mean temperature ${b} ${f}`, g.T, F.Tbar(q, y), 0.3); }
{ const F = M.ebm(0.62), Q = M.EBM.Q; ok('below the fold everything freezes', F.settle(0.95, F.qFold * 0.999) === 0 && F.settle(0.95, F.qFold * 1.001) > 0); ok('a frozen Earth stays frozen until the threshold', F.settle(0, F.qIced * 0.999) === 0 && F.settle(0, F.qIced * 1.001) === 1);
  let bad = 0; for (let b = 0.32; b < 0.701; b += 0.02) { const G = M.ebm(b); for (let p = 85; p <= 135; p += 0.5) for (const y0 of [0, 0.5, 0.95, 1]) { const y = G.settle(y0, Q * p / 100); if (!(y >= 0 && y <= 1)) bad++; else if (y > 0 && y < 1 && Math.abs(G.qOf(y) - Q * p / 100) > 0.01) bad++; } } ok('every setting rests on the curve', bad === 0, bad); }

/* ch6: the end point by algebra, the lag by a separate run, and its independence of the push */
for (const g of [0, 0.3, 0.5]) for (const w of [0.1, 0.8, 2]) { const R = M.lag({ gain: g, wait: w, years: 80 }); near(`end ${g} ${w}`, R.T[R.T.length - 1], 1 / (1 - g), 0.005); }
for (const w of [0.1, 0.5, 1, 2]) { const L = [0, 0.1, 0.2, 0.3, 0.4, 0.5].map(g => M.lag({ gain: g, wait: w }).behind); ok(`lag hardly moves with the push, wait ${w}`, Math.max(...L) - Math.min(...L) <= 0.02 * L[0] + 1, L.map(x => x.toFixed(0)).join()); }
{ const w = 0.8, h = 0.3; /* no push: ramp through two filters; on the ramp the second lags the first by w */ const R = M.lag({ gain: 0, wait: w }), i = R.t.findIndex(t => t >= 9.5), T = (t => (t - 3 - h * (1 - Math.exp(-(t - 3) / h))) / 7)(R.t[i]); near('ramp solution', R.T[i], T, 1e-3); }
near('190 to 278 ppm', M.co2Force(190, 278), 5.35 * Math.log(278 / 190), 1e-9);

/* ch7: Imbrie model against finer steps written separately; the two facts of the 1980 abstract (cooling since 6,000 years ago, for 23,000 more) */
{
  const R = M.imbrie(), J = Array.from({ length: 1101 }, (_, i) => M.june65(i - 1000)), P = J.slice(200, 1001), m = M.mean(P), sd = Math.sqrt(M.mean(P.map(v => (v - m) ** 2))); let y = 0; const out = []; for (let s = 0; s <= 1100 * 20; s++) { const k = s / 20, i = Math.min(1099, Math.floor(k)), x = -((J[i] + (J[i + 1] - J[i]) * (k - i)) - m) / sd; if (s % 20 === 0 && k >= 200) out.push(y); y += 0.05 * (x > y ? 0.4 : 1.6) / 17 * (x - y); }
  ok('finer steps agree', Math.max(...out.map((v, i) => Math.abs(v - R.y[i]))) < 0.03); near('growing pace', R.grow, 42.5, 1e-9); near('melting pace', R.melt, 10.625, 1e-9);
  const lo = R.y.slice(780, 801), a = 780 + lo.indexOf(Math.min(...lo)); near('least ice', a - 800, -6, 1.5); const hi = R.y.slice(800, 835), b = hi.indexOf(Math.max(...hi)); near('next turn', b, 23, 2);
  const LR = Array.from({ length: 801 }, (_, i) => M.lr(800 - i)); ok('correlation with the stack is only moderate', M.corr(R.y.slice(0, 801), LR) > 0.4 && M.corr(R.y.slice(0, 801), LR) < 0.6); const s = M.imbrie({ b: 0 }); near('no asymmetry, same pace', s.grow, s.melt, 1e-9);
}
/* ch8: known rhythms first, then the stack; a second method (correlation with sine waves by least squares) */
{
  const P = [], per = []; for (let p = 15; p <= 200; p += 0.5) per.push(p); const S = M.spectrum(M.windowOf('made', 0), 2, per), peak = (a, b) => { let q = 0, at = 0; per.forEach((p, i) => { if (p >= a && p <= b && S[i] > q) { q = S[i]; at = p; } }); return at; }; near('finds 100', peak(80, 130), 100, 4); near('finds 41', peak(35, 47), 41, 1); near('finds 23', peak(18, 25), 23, 0.5); void P;
  const mb = M.bands(M.windowOf('made', 0), 2); ok('and in the right order', mb.p100 > mb.p41 && mb.p41 > mb.p21); near('pure 41', M.bands(Array.from({ length: 301 }, (_, i) => Math.sin(2 * Math.PI * i * 2 / 41)), 2).p41, 1, 0.1);
  const a = M.bands(M.windowOf('real', 0), 2), b = M.bands(M.windowOf('real', 1200), 2); ok('100 leads now, 41 led then', a.p100 > 2 * a.p41 && b.p41 > 5 * b.p100); for (let s = 0; s <= 2000; s += 100) ok(`window ${s} is full`, M.windowOf('real', s).length === 301);
  ok('sunlight itself has almost no 100,000-year rhythm', M.bands(M.juneSeries().slice(200, 801), 1).p100 < 0.001);
}
/* ch11: no order reversed, moves within the limit, nothing moved at zero */
for (const s of [1, 3, 9]) for (const m of [0, 4, 10]) { const R = M.retune(M.noise(s), m); ok(`moves ${s} ${m}`, R.moves.every(v => Math.abs(v) <= m) && R.moves.every((v, i) => !i || M.KNOT + v - R.moves[i - 1] > 0)); near(`match ${s} ${m}`, R.after, M.corr(R.rec, M.target()), 1e-9); if (!m) near('unmoved', R.after, R.before, 1e-9); }
/* the public records */
ok('records are complete', D.lr04.length === 1301 && D.co2.length === 801 && D.temp.length === 801 && D.cave.length === 641, [D.lr04.length, D.co2.length, D.temp.length, D.cave.length]);
near('LR04 today 3.23', M.lr(0), 3.23, 0.005); near('LR04 around 18,000 years (mean of 4.88, 5.02 and 4.96)', M.lr(18), 4.953, 0.006); ok('carbon dioxide before industry never reached 300', Math.max(...D.co2.slice(1)) < 300);

const want = {"ch3.emin":"0.004","ch3.emax":"0.053","ch3.tilt":"23.4","ch3.e":"0.017","ch4.now":"478","ch4.melt":"527","ch4.grow":"441","ch4.lo":"434","ch4.hi":"557","ch4.year":"0.5","ch4.days":"186","ch4.rest":"179","ch5.edge":"67","ch5.one":"5","ch5.fold":"96","ch5.thaw":"130","ch6.f":"2.0","ch6.t":"1.6","ch6.min":"174","ch7.g":"42.5","ch7.m":"10.6","ch7.r":"0.5","ch8.a0":"56","ch8.b0":"18","ch8.a12":"3","ch8.b12":"71","ch8.sun":"0.1","ch9.k":"1.5","ch11.n4":"0.2","ch11.n8":"0.35","ch11.c0":"0.47"};
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);
ok('every bound number is pinned', Object.keys(B).every(k => want[k] != null));

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs'));
  const raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const left = (unprefill(raw, Z).replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed CJK in index.html', left.length === 0, left.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.')), miss = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout, a draft until registration', PJ.layout === 'essay' && PJ.status === undefined);
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== 'what-causes-ice-ages') for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === 'what-causes-ice-ages'); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live'), c.relatedPages.join()); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
