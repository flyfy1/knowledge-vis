'use strict';
// Checks the page's models against published values and independent calculations, pins the prose numbers, and verifies copy parity,
// REGISTRY.json and HTML hygiene. Run: node earth/astronomy/how-stars-live-and-die/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);

/* ch1: exact pressure-free fall time, threshold, and the textbook Jeans mass (sphere of diameter lambda_J) */
{
  const F = M.cloud({ gas: false }), rho = 2.8 * M.MH * 1e11, c = Math.sqrt(M.KB * 10 / (2.33 * M.MH));
  near('free fall takes sqrt(3 pi / 32 G rho)', F.track[F.track.length - 1][0], 1, 0.002);
  const lam = c * Math.sqrt(Math.PI / (M.G * rho)), jeans = 4 / 3 * Math.PI * rho * Math.pow(lam / 2, 3) / M.SUN.M, q = M.cloud().Mcrit / jeans;
  ok('threshold within a factor of 3 of the Jeans mass, as the text admits', q > 1 / 3 && q < 3, q);
  near('sound speed at 10 K is about 0.19 km/s', c, 188, 3);
  const m = M.cloud().Mcrit; ok('just above falls, just below flies apart', M.cloud({ M: m * 1.02 }).collapses && !M.cloud({ M: m * 0.98 }).collapses);
  // energy conservation along the track, an independent first integral: v^2/2 = K (a ln x + 1/x - 1)
  const R = M.cloud(), K = Math.PI ** 2 / 8, i = R.track.findIndex(p => p[1] < 0.3), A = R.track[i - 1], b = R.track[i + 1], v = (b[1] - A[1]) / (b[0] - A[0]), x = R.track[i][1];
  near('energy is conserved', v * v / 2 / (K * (R.a * Math.log(x) + 1 / x - 1)), 1, 0.01);
}
/* ch2: closed-form balance, linear recovery rate, and the no-fuel solution */
{
  near('no fuel: T = 1 + t / tau', M.core({ f: 0, span: 10 }).last.T, 1 + 10 / M.TAU, 1e-6);
  for (const nu of [4, 17, 40]) { near(`new balance, nu ${nu}`, M.core({ f: 2, nu, span: 300 }).last.R, Math.pow(2, 1 / (3 + nu)), 1e-5);
    const k = 1e-4, q = M.core({ kick: k, nu, span: 2 }).last; near(`recovery rate, nu ${nu}`, Math.log(k / (q.T - 1)) / (2 / M.TAU), 3 + nu, 0.05); }
  const S = M.core({ mode: 'stiff', nu: 40, kick: 0.05 }); let T = 1.05, t = 0; while (T < 2) { const d = 1e-6 * T / (T ** 40 - T ** 4) * 50; T += d * (T ** 40 - T ** 4); t += d; }
  ok('stiff gas runs away', S.out === 'runaway'); near('runaway time, separate Euler integration', S.tOut, t * M.TAU, 0.02 * S.tOut);
  ok('stiff gas, a little cool: goes out', M.core({ mode: 'stiff', nu: 40, kick: -0.05 }).last.T < 0.95);
  near('centre of the Sun: estimate within 15% of 15.7 million K (NASA)', M.Tcentre(1, 1, 0.6) / 1.571e7, 1, 0.15);
  ok('Kelvin-Helmholtz time is tens of millions of years', M.TAU > 15 && M.TAU < 50, M.TAU);
}
/* ch3, ch4: our transcription of Hurley, Pols & Tout (2000) against COSMIC 4.3.6 (Fortran SSE, Z = 0.02, no wind):
   [mass, end of main sequence, base of giant branch, helium ignition (Myr), three points of (t, L, R)] */
const REF = [[0.5, 128762.0, 135539.0, 139474.0, [38628.6, 0.0451379, 0.488241], [77257.2, 0.0627116, 0.532854], [115886.0, 0.118399, 0.6396]], [0.8, 26518.3, 27914.0, 29015.1, [7955.48, 0.300851, 0.766827], [15911.0, 0.422239, 0.83734], [23866.4, 0.703116, 1.0315]], [1.0, 11003.1, 11582.2, 12325.1, [3300.94, 0.861039, 0.95087], [6601.88, 1.16204, 1.06181], [9902.82, 1.75154, 1.34947]], [1.25, 4869.93, 5126.25, 5516.71, [1460.98, 2.46739, 1.3151], [2921.96, 2.93886, 1.45304], [4382.94, 3.41359, 1.67346]], [1.5, 2729.25, 2804.11, 2962.41, [818.774, 5.49172, 1.60093], [1637.55, 6.31494, 1.87102], [2456.32, 7.03685, 2.35065]], [2.0, 1164.16, 1173.58, 1196.47, [349.249, 18.3174, 1.85128], [698.498, 21.397, 2.30334], [1047.75, 25.3296, 3.41267]], [3.0, 377.537, 379.787, 382.21, [113.261, 92.668, 2.31895], [226.522, 112.213, 2.89359], [339.783, 142.014, 4.34797]], [5.0, 104.016, 104.444, 104.691, [31.2048, 621.02, 3.0729], [62.4097, 782.786, 3.79096], [93.6145, 1061.68, 5.66894]], [8.0, 37.2047, 37.3168, 37.3452, [11.1614, 3193.37, 4.03563], [22.3228, 4165.2, 4.9695], [33.4843, 5889.97, 7.43086]]];
for (const [m, a, b, c, ...pts] of REF) {
  const tol = m >= 8 ? 0.002 : 1e-4;
  near(`t(MS) ${m}`, M.tMS(m) / a, 1, tol); near(`t(BGB) ${m}`, M.tBGB(m) / b, 1, tol); near(`t(He) ${m}`, M.giant(m).tHe / c, 1, tol);
  for (const [t, L, R] of pts) { const s = M.msStar(m, t); near(`L ${m} at ${t}`, s.L / L, 1, m >= 8 ? 0.02 : 0.001); near(`R ${m} at ${t}`, s.R / R, 1, m >= 8 ? 0.01 : 0.001); }
}
{ // the real Sun, and the OpenStax lifetime table
  const s = M.star(1, 4570); near('Sun: luminosity', s.L, 1, 0.06); near('Sun: radius', s.R, 1, 0.03); near('Sun: temperature', s.T, 5772, 60);
  for (const [m, t] of [[16, 10], [3.3, 500], [1.1, 9000], [0.4, 200000]]) { const q = M.tMS(m) / t; ok(`OpenStax lifetime ${m}`, q > 0.55 && q < 1.8, q); }
  for (const [l, lo, hi] of [[8.04, 4, 5.5], [8.90, 2, 2.6], [9.54, 1.2, 1.5]]) { const m = M.turnoff(10 ** (l - 6)).M; ok(`turn-off at log age ${l}`, m > lo && m < hi, m); }
  const g = M.isochrone(3500).filter(q => q.phase === 'giant'), top = Math.max(...g.map(q => q.L)); ok('old cluster has a giant branch over 1,000 Suns', top > 1000, top); ok('giants are cool', g.every(q => q.T < 5500));
  const C = M.cluster(3500, 1200, 3); ok('same seed, same cluster', JSON.stringify(C) === JSON.stringify(M.cluster(3500, 1200, 3))); ok('main sequence stars dominate', C.filter(q => q.phase === 'ms').length > 0.7 * C.length);
}
{ // independent models: Geneva grid, Ekstrom et al. 2012 table 2 (Z = 0.014), without and with rotation: [mass, H burning, He burning] in Myr
  const GEN = [[2.5, 537.935, 673.098, 236.759, 181.461], [3, 320.585, 405.366, 117.109, 95.566], [4, 152.082, 189.417, 37.75, 33.491], [5, 88.193, 109.207, 19.38, 17.501], [7, 41.721, 50.989, 6.919, 6.903]];
  const birth = m => { let a = M.tBGB(m), b = 1.6 * a; for (let i = 0; i < 50; i++) { const t = (a + b) / 2, s = M.star(m, t); if (s && s.phase === 'wd') b = t; else a = t; } return b; };
  for (const [m, h0, h1, e0, e1] of GEN) { ok(`white dwarf born within 20% of Geneva, ${m}`, birth(m) / (h0 + e0) < 1.2 && birth(m) / (h1 + e1) > 0.8, birth(m)); }
  near('the Sun becomes a white dwarf when Schroder and Smith say (12.30 Gyr)', birth(1) / 12300, 1, 0.03);
  near('1.8 Suns: about 30% later than MIST ages in Cummings et al. 2018 (NGC 7789, 1520 - 8 Myr, 1.79 Suns)', birth(1.79) / 1512, 1.3, 0.05);
  for (const [m, a, b] of [[40, 4.439, 5.698], [15, 11.015, 13.447], [3, 320.585, 405.366]]) ok(`main-sequence life of ${m} between Geneva without and with rotation`, M.tMS(m) > a && M.tMS(m) < b, M.tMS(m));
  // Fig. 3: labels and bar lengths come from the same formula
  const bars = [...fs.readFileSync(path.join(DIR, 'figures/dg-life.html'), 'utf8').matchAll(/<rect[^>]* width="([\d.]+)"/g)].map(q => Number(q[1])), num = s => parseFloat(s.replace(/,/g, '')) * (/billion/.test(s) ? 1000 : 1);
  [40, 15, 3, 1, 0.5].forEach((m, i) => { near(`Fig. 3 bar ${m}`, bars[i], 27.3 + 52.25 * Math.log10(M.tMS(m)), 0.2); ok(`Fig. 3 mass ${m}`, parseFloat(E[`dg.life.m${i + 1}`]) === m && parseFloat(Z[`dg.life.m${i + 1}`]) === m); near(`Fig. 3 label ${m}`, num(E[`dg.life.v${i + 1}`]) / M.tMS(m), 1, 0.06);
    near(`Fig. 3 Chinese label ${m}`, parseFloat(Z[`dg.life.v${i + 1}`]) * (/\u4ebf/.test(Z[`dg.life.v${i + 1}`]) ? 100 : 0.01) / M.tMS(m), 1, 0.06); });
  // ch3: local power of the mass-luminosity law
  const pw = m => Math.log(M.Lz(m * 1.05) / M.Lz(m / 1.05)) / (2 * Math.log(1.05));
  ok('fourth to fifth power near the Sun', pw(1) > 4 && pw(1) < 5 && pw(2) > 4, pw(1)); ok('close to the cube from 5 to 20', pw(5) < 3.7 && pw(20) > 2.6 && pw(5) > 3 && pw(20) < 3, [pw(5), pw(20)]); near('closer to the square at 40', pw(40), 2, 0.25);
}
/* energy from fusion: mass defects against textbook binding energies per nucleon (MeV): He-4 7.074, C-12 7.680 */
near('hydrogen to helium', M.gain.eH, 26.73 / (4 * 938.783), 1e-5); near('helium to carbon', M.gain.eHe, (7.680 - 7.074) / 931.49 / 1.00065, 1e-5);
/* ch6: Sirius B (Bond et al. 2017), Chandrasekhar's limit, Lane-Emden n = 3/2, and the fit used by stellar codes (HPT eq. 91) */
{
  near('Sirius B radius within 2%', M.dwarfOf(1.018).R / (0.008098 * 695700), 1, 0.02);
  near('limit 5.836 / mu_e^2', M.dwarf(3e4).M, 1.459, 0.004); near('limit scales as 1/mu_e^2', M.dwarf(3e4, true, 56 / 26).M / M.dwarf(3e4).M, (2 / (56 / 26)) ** 2, 1e-4);
  const a = M.dwarf(0.1, false), b = M.dwarf(10, false); near('no speed limit: M R^3 is constant', a.M * a.R ** 3 / (b.M * b.R ** 3), 1, 1e-4);
  // Lane-Emden n = 3/2: P = K rho^(5/3), K = 8 A / 5 / B^(5/3); xi1 = 3.65375, -xi1^2 theta' = 2.71406
  const Bq = 2 * 9.7395e8, Kq = 8 * 6.0023e21 / 5 / Bq ** (5 / 3), rc = Bq, al = Math.sqrt(2.5 * Kq * rc ** (-1 / 3) / (4 * Math.PI * M.G)), o = M.dwarf(1, false);
  near('Lane-Emden radius', o.R * 1e3 / (al * 3.65375), 1, 2e-3); near('Lane-Emden mass', o.M * M.SUN.M / (4 * Math.PI * al ** 3 * rc * 2.71406), 1, 2e-3);
  for (const m of [0.4, 0.6, 0.8, 1.0]) near(`published fit at ${m}`, M.dwarfOf(m).R / (M.wdRadius(m) * 695700), 1, 0.03);
  ok('no star above the limit, one without relativity', M.dwarfOf(1.5) === null && M.dwarfOf(1.5, false) !== null);
}
/* ch8: SN 1987A (Suntzeff et al. 1991 points; Seitenzahl et al. 2014 find 0.071 +- 0.003) */
{
  near('observed tail, 0.07 Suns of nickel', M.misfit(0.07).rms, 0, 0.03);
  let best = [9]; for (let m = 0.03; m < 0.15; m += 0.002) for (let h = 40; h < 130; h++) { const r = M.misfit(m, { half: h }).rms; if (r < best[0]) best = [r, m, h]; }
  near('free fit finds the half-life of cobalt-56', best[2], 77.2, 3); near('free fit finds the nickel mass', best[1], 0.071, 0.007);
  let open = [9]; for (let m = 0.03; m < 0.15; m += 0.002) for (let h = 40; h < 130; h++) { const r = M.misfit(m, { half: h, trap: false }).rms; if (r < open[0]) open = [r, m, h]; }
  near('without the leak the best half-life is about 68 days, as the text admits', open[2], 68, 1.5);
  ok('starting position is off', M.misfit(0.05, { half: 45 }).rms > 0.2); near('half-life', M.CO_HALF, 77.2, 0.1);
  let ni = 1, co = 0; const dt = 0.005; for (let t = 0; t < 201; t += dt) { const d = M.NI * ni; co += (d - M.CO * co) * dt; ni -= d * dt; }
  near('decay chain, step by step', M.tail(201, 0.07), Math.log10(0.07 * M.SUN.M / (55.94 * 1.66053907e-27) * M.CO * co / 86400 * 1.602176634e-13 * 1e7 * (0.1194 + 3.606 * M.trapped(201))), 1e-3);
  near('published formula on day 201 (instant cobalt), log 41.184', M.tail(201, 0.07), 41.184, 0.04);
}
/* prose numbers and hand-written claims next to them */
const want = {"ch1.mc":"1.6","ch1.mc30":"8","ch2.tc":{"zh":"1400","en":"14"},"ch2.tau":{"zh":"2400","en":"24"},"ch2.dr":"10","ch2.dt":"9","ch3.simple":{"zh":"110","en":"11"},"ch3.lratio":"8,000","ch3.cube":"1,000","ch3.t1":{"zh":"110","en":"11"},"ch3.t10":{"zh":"2400","en":"24"},"ch4.m110":"4.9","ch4.m800":"2.3","ch4.m3500":"1.4","ch6.sir":"5,580","ch6.sirobs":"5,630","ch6.sirnr":"8,830","ch6.mch":"1.46","ch6.cube":"400","ch7.eH":"0.7","ch7.eHe":"0.065","ch7.ratio":"11","ch7.eRest":"0.17","ch8.earths":"23,000","ch8.ns":{"zh":"5","en":"500"}};
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, JSON.stringify(B[k]) === JSON.stringify(v), `${JSON.stringify(B[k])} vs ${JSON.stringify(v)}`);
ok('ten times the mass, hundreds of times shorter', M.tMS(1) / M.tMS(10) > 200 && M.tMS(1) / M.tMS(10) < 999);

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
  ok('page.json: essay layout, no status while a draft (flip at registration)', PJ.layout === 'essay' && PJ.status == null);
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== 'how-stars-live-and-die') for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === 'how-stars-live-and-die'); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
