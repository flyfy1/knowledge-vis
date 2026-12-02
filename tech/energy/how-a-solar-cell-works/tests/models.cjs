'use strict';
// Pins the page's models against closed forms, brute-force scans and independent recomputation, and the prose
// numbers ({=…} bindings and the literal numbers that are model inputs) against them. Also: copy parity,
// no hand-typed Chinese in index.html outside pre-fill, every literal key app.js uses exists, loss-diagram bars.
// Run: node tech/energy/how-a-solar-cell-works/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eq = (name, key, want) => ok(name, B[key] === want, `${key} = ${JSON.stringify(B[key])}, expected ${want}`);
const K = M.K;

/* ch1: the sunlight model */
{
  const T = M.tables();
  // total power equals Pin; Stefan–Boltzmann identity for the prefactor
  near('ch1 spectrum integrates to 1,000 W/m²', T.Ptot, 1000, 0.05);
  near('ch1 σT⁴ from PREF·q·(kT)⁴·π⁴/15', M.PREF * K.q * Math.pow(K.k * K.Tsun, 4) * Math.pow(Math.PI, 4) / 15, K.sigma * Math.pow(K.Tsun, 4), K.sigma * Math.pow(K.Tsun, 4) * 1e-6);
  // independent Simpson integral of the photon flux above 1.12 eV
  let s = 0; const a = 1.12, b = 12, N = 20000, h = (b - a) / N;
  for (let i = 0; i <= N; i++) s += (i === 0 || i === N ? 1 : i % 2 ? 4 : 2) * M.sunFlux(a + i * h);
  near('ch1 photons above 1.12 eV (Simpson vs table)', M.photonsAbove(1.12) / (s * h / 3), 1, 1e-4);
  // Wien peak in energy: E = 2.8214 kT
  near('ch1 power peak at 2.8214 kT', M.peakEnergy(), 2.821439 * K.k * K.Tsun, 1e-4);
  for (const g of [0.67, 1.12, 1.68, 2.5]) { const sp = M.spectrumSplit(g); near(`ch1 three parts add to 1 at ${g} eV`, sp.below + sp.therm + sp.usable, 1, 1e-9); }
  eq('ch1 Si gap wavelength', 'ch1.nmSi', '1,107');
  ok('ch1 Si split 23 / 33 / 44', B['ch1.below'] === '23' && B['ch1.therm'] === '33' && B['ch1.use'] === '44', [B['ch1.below'], B['ch1.therm'], B['ch1.use']].join());
  ok('ch1 peak 1.40 eV, 883 nm; Ge 38; 1.68 eV below 47', B['ch1.peak'] === '1.40' && B['ch1.peakNm'] === '883' && B['ch1.useGe'] === '38' && B['ch1.belowWide'] === '47');
  // the ultimate efficiency peaks somewhere in the middle (the trade-off of the chapter)
  ok('ch1 usable fraction lower at both 0.67 and 2.5 eV than at 1.12', M.spectrumSplit(0.67).usable < M.spectrumSplit(1.12).usable && M.spectrumSplit(2.5).usable < M.spectrumSplit(1.12).usable);
}

/* ch2: the one-diode cell */
{
  const vt = K.k * 298.15;
  near('ch2 ideal Voc closed form', M.cellIV({ rs: 0, rsh: Infinity }).voc, vt * Math.log(0.041 / 3e-14 + 1), 1e-7);
  near('ch2 ideal Jsc = JL', M.cellIV({ rs: 0, rsh: Infinity }).jsc, 0.041, 1e-9);
  // the maximum-power point against a brute-force scan of the implicit equation J = JL − J0(e^((V+JRs)/Vt) − 1) − (V+JRs)/Rsh
  for (const o of [{}, { rs: 2 }, { rsh: 200 }, { G: 200 }]) {
    const P = M.cellParams(o), r = M.cellIV(o);
    let best = 0;
    for (let V = 0; V <= 0.8; V += 0.0002) {
      let lo = -0.1, hi = 0.1;   // J by bisection on the implicit equation
      for (let i = 0; i < 80; i++) { const J = (lo + hi) / 2, vd = V + J * P.rs, g = P.jlG - P.j0 * Math.expm1(vd / P.vt) - vd / P.rsh - J; if (g > 0) lo = J; else hi = J; }
      const J = (lo + hi) / 2; if (J > 0 && V * J > best) best = V * J;
    }
    near(`ch2 Pmp vs brute force ${JSON.stringify(o)}`, r.pmp, best, best * 2e-4);
  }
  ok('ch2 bindings 41.0 / 0.718 / 83 / 24.4 / 25.0 / 21.8', B['ch2.jsc'] === '41.0' && B['ch2.voc'] === '0.718' && B['ch2.ff'] === '83' && B['ch2.eff'] === '24.4' && B['ch2.effIdeal'] === '25.0' && B['ch2.rs2'] === '21.8',
    ['jsc', 'voc', 'ff', 'eff', 'effIdeal', 'rs2'].map(k => B['ch2.' + k]).join());
  ok('ch2 low light 0.657 V, 21.5%', B['ch2.voc100'] === '0.657' && B['ch2.g100'] === '21.5');
  near('ch2 Voc drops by Vt·ln10 at a tenth of the light (ideal)', M.vocIdeal() - M.vocIdeal({ G: 100 }), vt * Math.log(10), 1e-4);
}

/* ch3: Shockley–Queisser */
{
  // J0 closed form against numerical integration of E² e^(−E/kT)
  const kT = K.k * 300; let s = 0; const a = 1.12, b = 1.12 + 60 * kT, N = 20000, h = (b - a) / N;
  for (let i = 0; i <= N; i++) { const E = a + i * h; s += (i === 0 || i === N ? 1 : i % 2 ? 4 : 2) * E * E * Math.exp(-E / kT); }
  near('ch3 radiative J0 closed form', M.j0Rad(1.12) / (K.q * M.PREF * s * h / 3), 1, 1e-6);
  // MPP against a scan
  const c = M.dbCell(1.12, M.EMAX, 1); let best = 0;
  for (let v = 0; v < c.voc; v += 1e-4) best = Math.max(best, v * (c.jl - c.j0 * Math.expm1(v / c.vt)));
  near('ch3 MPP vs scan', c.pmp, best, best * 1e-6);
  for (const g of [0.8, 1.12, 1.6, 2.2]) { const r = M.sq(g); near(`ch3 five parts add to 1 at ${g}`, r.below + r.therm + r.vloss + r.ffloss + r.eff, 1, 1e-6); }
  // a scan agrees with the golden-section optimum
  let bx = 0, bf = 0; for (let g = 0.8; g <= 2; g += 0.005) { const e = M.sq(g).eff; if (e > bf) { bf = e; bx = g; } }
  near('ch3 best gap by scan', M.sqBest(1).x, bx, 0.006);
  ok('ch3 bindings 1.27 eV / 30.2 / Si 29.7, 0.87 V, 9.6 + 4.5', B['ch3.bestEg'] === '1.27' && B['ch3.best'] === '30.2' && B['ch3.si'] === '29.7' && B['ch3.siVoc'] === '0.87' && B['ch3.vloss'] === '9.6' && B['ch3.ffloss'] === '4.5',
    ['bestEg', 'best', 'si', 'siVoc', 'vloss', 'ffloss'].map(k => B['ch3.' + k]).join());
  eq('ch3 1,000 suns', 'ch3.x1000', '36.5');
  near('ch3 concentration raises Voc by Vt·ln1000', M.sq(1.12, 1000).voc - M.sq(1.12, 1).voc, K.k * 300 * Math.log(1000), 2e-6);
  ok('ch3 prose: above 28% from 1.0 to 1.6 eV', [1.0, 1.2, 1.4, 1.6].every(g => M.sq(g).eff > 0.28) && M.sq(0.95).eff < 0.28 && M.sq(1.65).eff < 0.28);
  near('ch3 prose: Vt ln 1000 ≈ 0.18 V', K.k * 300 * Math.log(1000), 0.18, 0.005);
  // the blackbody limit sits below the AM1.5G value quoted (about 33% at 1.34 eV)
  ok('ch3 model limit below the quoted AM1.5G ~33%', M.sqBest(1).f < 0.33 && M.sqBest(1).f > 0.29);
}

/* ch4: module, shading, P&O, losses */
{
  // unshaded module = 60 × one cell scaled by area
  const cell = M.cellIV({ jl: 0.041 * 244, j0: 3e-14 * 244, rs: 0.3 / 244, rsh: 3000 / 244 });
  near('ch4 unshaded module = 60 cells', M.moduleMpp(0, true).P, 60 * cell.pmp, 0.05);
  // the global maximum against a dense current scan
  for (const [s, b] of [[0.5, true], [0.75, true], [0.75, false]]) {
    let best = 0; const Imax = M.moduleIsc();
    for (let I = 0; I <= Imax; I += Imax / 3000) { const v = M.moduleV(I, s, b).V; if (v > 0) best = Math.max(best, v * I); }
    near(`ch4 global MPP vs scan s=${s} bypass=${b}`, M.moduleMpp(s, b).P, best, 0.3);
  }
  ok('ch4 two peaks at 50% shade', M.modulePeaks(0.5, true).length === 2);
  ok('ch4 one peak unshaded', M.modulePeaks(0, true).length === 1);
  // P&O settles on a local maximum (the high-voltage one) when shaded
  const pk = M.modulePeaks(0.5, true).sort((a, b) => b.V - a.V)[0];
  near('ch4 P&O at the high-voltage peak (50%)', M.perturbObserve(0.5, true).P, pk.P, 2);
  ok('ch4 bindings 357 / 234 / 205 / 106 / 50 / 166 / 182', B['ch4.p0'] === '357' && B['ch4.p50'] === '234' && B['ch4.po50'] === '205' && B['ch4.po75'] === '106' && B['ch4.heat75'] === '50' && B['ch4.heatNo'] === '166' && B['ch4.pNo'] === '182',
    ['p0', 'p50', 'po50', 'po75', 'heat75', 'heatNo', 'pNo'].map(k => B['ch4.' + k]).join());
  ok('ch4 prose: P&O loses "一成多" at 50% (10–20%)', (() => { const r = 1 - M.perturbObserve(0.5, true).P / M.moduleMpp(0.5, true).P; return r > 0.1 && r < 0.2; })());
  // bypass: the diode carries the surplus, the shaded section sits at −0.4 V
  const r = M.moduleV(9, 0.75, true), nb = M.moduleV(9, 0.75, false);
  ok('ch4 bypass caps the shaded section at −0.4 V', Math.abs(r.V - (-0.4 + 40 * M.cellV(9, M.modCell(0)))) < 1e-6 && r.Isub < 9);
  ok('ch4 without bypass the shaded cell sits at breakdown', Math.abs(nb.vShaded - (-18)) < 1e-9);
  const L = M.lossChain();
  near('ch4 NOCT: 20 + 25 × 800/800 = 45 °C', M.cellTemp(), 45, 1e-12);
  near('ch4 temperature factor 1 − 0.0035 × 20', L.temp, 0.93, 1e-12);
  near('ch4 PR = product of system factors', L.pr, 0.93 * 0.98 * 0.98 * 0.985 * 0.975 * 0.98, 1e-12);
  near('ch4 AC = cell × CTM × PR', L.ac, L.cell * 0.92 * L.pr, 1e-12);
  ok('ch4 bindings 45 °C, 7%, 24.4 → 22.5 → 18.9, PR 84', B['ch4.tc'] === '45' && B['ch4.temp'] === '7' && B['ch4.cell'] === '24.4' && B['ch4.mod'] === '22.5' && B['ch4.ac'] === '18.9' && B['ch4.pr'] === '84');
  // the loss diagram's bar widths are 8 units per percentage point of the chain
  const dg = fs.readFileSync(path.join(DIR, 'figures', 'dg-loss.html'), 'utf8');
  for (const st of L.steps) { const m = dg.match(new RegExp(`id="lw-${st.k}" x="80" y="\\d+" width="([\\d.]+)"`)); ok(`ch4 loss bar ${st.k}`, m && Math.abs(Number(m[1]) - st.eff * 800) < 0.06, m && m[1]); }
}

/* ch5: yield */
{
  // with no atmosphere the numerical day integral equals the closed form (Duffie & Beckman)
  for (const [nd, lat] of [[80, 35], [172, 35], [355, 35], [172, 60], [10, 0]]) near(`ch5 H0 day ${nd} lat ${lat}`, M.dayPOA(nd, { lat, tilt: 0, space: true, dMin: 5 }), M.h0Closed(nd, lat), 2e-3);
  // tilt equal to latitude at the equinox in space: the panel sees the sun like a horizontal plane at the equator
  near('ch5 equinox, tilt = latitude ≡ equator', M.dayPOA(81, { lat: 40, tilt: 40, space: true, dMin: 5 }), M.dayPOA(81, { lat: 0, tilt: 0, space: true, dMin: 5 }), 0.01);
  // the coarse sampling the page uses is close to a fine one
  near('ch5 coarse vs fine sampling', M.yieldOf().kwh, M.yieldOf({ dDay: 1, dMin: 2 }).kwh, 3);
  near('ch5 air mass at zenith ≈ 1', M.airMass(1), 1, 0.001);
  near('ch5 Meinel at zenith: 1361 × 0.7 (mean distance)', M.dni(1, 91) / M.eccentricity(91), 1361 * 0.7, 1);
  const y = M.yieldOf();
  near('ch5 CF = kWh / 8760', y.cf, y.kwh / 8760, 1e-12);
  near('ch5 months add to the year', y.months.reduce((a, b) => a + b, 0), y.kwh, 1e-6);
  ok('ch5 bindings 1,552 / 1,305 / 14.9 / 32° / 1,141 / 808', B['ch5.poa'] === '1,552' && B['ch5.kwh'] === '1,305' && B['ch5.cf'] === '14.9' && B['ch5.best'] === '32' && B['ch5.flat'] === '1,141' && B['ch5.wall'] === '808',
    ['poa', 'kwh', 'cf', 'best', 'flat', 'wall'].map(k => B['ch5.' + k]).join());
  ok('ch5 desert 1,810 / 20.7, north 881 / 10.1', B['ch5.desert'] === '1,810' && B['ch5.cfDesert'] === '20.7' && B['ch5.north'] === '881' && B['ch5.cfNorth'] === '10.1');
  ok('ch5 best tilt below latitude at 35°', M.bestTilt({}).tilt < 35 && M.bestTilt({}).tilt > 25);
  ok('ch5 prose: close to the 1,300 kWh/kW toy plant of how-electricity-is-priced ch10', Math.abs(y.kwh - 1300) < 20);
  ok('ch8 prose range 900–1,800: north and desert', Number(B['ch5.north'].replace(',', '')) < 900 && Number(B['ch5.desert'].replace(',', '')) > 1800);
}

/* ch6: tandem */
{
  const t = M.tandem(1.68, 1.12);
  near('ch6 currents split the photons above 1.12 eV', t.jTop + t.jBot, M.dbCell(1.12, M.EMAX).jl, 1e-6);
  ok('ch6 2T ≤ 4T', t.eff2 <= t.eff4 + 1e-12);
  // the series optimum against a current scan
  let best = 0; const jm = Math.min(t.top.jl, t.bot.jl);
  for (let j = 0; j < jm; j += jm / 20000) best = Math.max(best, j * (t.top.vOf(j) + t.bot.vOf(j)));
  near('ch6 2T MPP vs scan', t.eff2, best / M.tables().Ptot, 1e-6);
  // with matched currents the series stack is nearly as good as four terminals
  const bm = M.tandemBestTop(1.12, 2), tm = M.tandem(bm.x, 1.12);
  ok('ch6 at the 2T optimum currents nearly match', Math.abs(tm.mismatch) < 0.05, tm.mismatch);
  ok('ch6 bindings 21.6 / 17.5 / 36.3 / 40.4 / 1.77 / 40.9 / 24.3', B['ch6.jt'] === '21.6' && B['ch6.jb'] === '17.5' && B['ch6.e2'] === '36.3' && B['ch6.e4'] === '40.4' && B['ch6.bestEg'] === '1.77' && B['ch6.best'] === '40.9' && B['ch6.e150'] === '24.3',
    ['jt', 'jb', 'e2', 'e4', 'bestEg', 'best', 'e150'].map(k => B['ch6.' + k]).join());
  ok('ch6 prose: at 1.5 eV the 2T stack is below single-junction Si', M.tandem(1.5, 1.12).eff2 < M.sq(1.12).eff);
}

/* ch7: degradation */
{
  let s = 0; for (let t = 0; t < 30; t++) s += Math.pow(0.98, t);
  near('ch7 life energy geometric sum', M.lifeEnergy(1, 0.02, 30), (1 - Math.pow(0.98, 30)) / 0.02, 1e-9);
  near('ch7 break-even makes the totals equal', M.lifeEnergy(0.28, M.breakEvenD(), 30), M.lifeEnergy(0.22, 0.004, 30), 1e-9);
  near('ch7 crossover: outputs equal', 0.28 * Math.pow(0.98, M.crossYear()), 0.22 * Math.pow(0.996, M.crossYear()), 1e-12);
  near('ch7 T80', Math.pow(1 - 0.02, M.t80(0.02)), 0.8, 1e-12);
  ok('ch7 bindings 15 / 2 / 2.2 / 17 / 71 / 56 / 11', B['ch7.cross'] === '15' && B['ch7.gain'] === '2' && B['ch7.be'] === '2.2' && B['ch7.gain1'] === '17' && B['ch7.r5'] === '71' && B['ch7.t80Si'] === '56' && B['ch7.t80T'] === '11',
    ['cross', 'gain', 'be', 'gain1', 'r5', 't80Si', 't80T'].map(k => B['ch7.' + k]).join());
  ok('ch7 prose: first year about a quarter more (28/22)', Math.abs(0.28 / 0.22 - 1.25) < 0.03);
}

/* literal numbers in the prose that are model inputs */
{
  const zh = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8');
  ok('ch2 inputs 41 mA, 0.3, 3,000', zh.includes('每平方厘米光生电流 41 毫安，串联电阻 0.3 欧·平方厘米，并联电阻 3,000 欧·平方厘米') && M.CELL.jl === 0.041 && M.CELL.rs === 0.3 && M.CELL.rsh === 3000);
  ok('ch4 inputs 244 cm², −18 V, 0.4 V, −0.35%/°C, 45 °C', zh.includes('244 平方厘米') && zh.includes('−18 伏') && zh.includes('0.4 伏') && zh.includes('−0.35%/°C') && M.MOD.area === 244 && M.MOD.vbr === -18 && M.MOD.vbp === -0.4 && M.LOSS.gamma === -0.0035 && M.LOSS.noct === 45);
  ok('ch5 inputs 35°, 30°, 0.64, albedo 0.2, diffuse 10%', zh.includes('北纬 35°、倾角 30°、晴天比例 0.64') && M.SITE.lat === 35 && M.SITE.tilt === 30 && M.SITE.sky === 0.64 && M.SITE.albedo === 0.2 && M.SITE.diffuse === 0.1);
  ok('ch7 inputs 22%, 0.4%, 28%, 2%', zh.includes('效率 22%，每年衰减 0.4%') && zh.includes('默认叠层效率 28%、每年衰减 2%') && M.LIFE.effSi === 0.22 && M.LIFE.dSi === 0.004 && M.LIFE.effT === 0.28 && M.LIFE.dT === 0.02);
  ok('ch1 inputs 5,772 K, 1,361, 1,000', zh.includes('5,772 K') && zh.includes('1,361 瓦') && K.Tsun === 5772 && K.Gsc === 1361 && K.Pin === 1000);
  ok('ch6 1.68 eV top gap', zh.includes('上层取 1.68 eV') && M.GAPS.pvkWide === 1.68);
}

/* copy and markup hygiene */
{
  const kz = Object.keys(Z).sort(), ke = Object.keys(E).sort();
  ok('copy keys zh = en', kz.join() === ke.join());
  const pj = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  ok('page.json status live (registered)', pj.status === 'live');
  if (!(pj.languages && pj.languages.en === 'stub')) {
    const cjk = /[㐀-鿿＀-￯]/; const bad = ke.filter(k => cjk.test(E[k]));
    ok('no CJK in English copy', bad.length === 0, bad.slice(0, 5).join());
  }
  const { unprefill } = require(path.join(ROOT, 'scripts', 'lib', 'prefill.cjs'));
  const raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const html = unprefill(raw, Z);
  const leftover = (html.replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[一-鿿]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed Chinese in index.html', leftover.length === 0, leftover.slice(0, 5).join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in app.js / models.js', !/[一-鿿]/.test(app) && !/[一-鿿]/.test(fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.'));
  const missing = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key app.js uses exists', missing.length === 0, missing.join());
  const reg = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  ok('every registry anchor is a chapter', reg.concepts.every(c => /^#ch\d+$/.test(c.anchor) && raw.includes(`id="${c.anchor.slice(1)}"`)));
  ok('at most 8 concepts (+ frontier)', reg.concepts.length <= 9);
  ok('frontier has an application edge from a teaching concept', reg.proposedEdges.some(e => /^(?!pv-frontier)[a-z-]+>pv-frontier:application$/.test(e) && reg.concepts.some(c => e.startsWith(c.id + '>'))));
  ok('every model control exists', ['c1G', 'c2G', 'c2Rs', 'c2Rsh', 'c3G', 'c3X', 'c4S', 'c4Bp', 'c4Run', 'c5Lat', 'c5Tilt', 'c5Sky', 'c6T', 'c6B', 'c7E', 'c7D'].every(id => raw.includes(`id="${id}"`)));
}

console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
