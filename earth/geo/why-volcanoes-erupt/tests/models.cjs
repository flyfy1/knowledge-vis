'use strict';
// Checks the page's models against closed forms, separate calculations and published figures, derives the prose numbers,
// and verifies copy parity and REGISTRY.json. Run: node earth/geo/why-volcanoes-erupt/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);

/* ch1: the crossing solved as a quadratic, not by bisection */
{ const k = 3300 * 9.81 * 1000 / 1e9, a = 5.104, b = 0.3 / k - 132.899, c = 1350 - 1120.661, P = (-b - Math.sqrt(b * b - 4 * a * c)) / (2 * a); near('melting starts where the quadratic says', M.meltDepth(), P / k, 1e-6); ok('solid at 100 km, partly molten at 40 km', M.rising(100) < M.solidus(M.gpaAt(100)) && M.rising(40) > M.solidus(M.gpaAt(40))); }

/* ch2: solubility */
{
  // Pinatubo: Rutherford and Devine 1996 give 220 ± 50 MPa, 780 °C, melt inclusions 5.5-6.4% (ion probe). Not used in the formula.
  near('Pinatubo melt', M.sol(220e6, 1053.15), 6.4, 0.4); ok('range of pressures covers the inclusions', M.sol(170e6, 1053.15) < 6.4 && M.sol(270e6, 1053.15) > 5.5);
  near('Gonnermann and Manga: 4% water is just under saturation near 100 MPa at 850 °C', M.sol(100e6, 1123.15), 3.9, 0.1);
  near('four times the pressure, twice the water (below 50 MPa)', M.sol(40e6, 1123.15) / M.sol(10e6, 1123.15), 2, 0.15);
  for (let i = 1; i < 300; i++) if (M.sol(i * 1e6, 1123) <= M.sol((i - 1) * 1e6, 1123)) ok('solubility rises with pressure', false, i);
  // gas volume by hand at the surface: n R T / P against melt
  { const d = M.sol(101325, 1123.15), g = (4 - d) / 100 * 461.5 * 1123.15 / 101325, m = (1 - (4 - d) / 100) / 2400; near('volume at the surface by hand', M.parcel(4, 0).vol / ((g + m) * 2400), 1, 1e-9); ok('several hundred times', (g + m) * 2400 > 400); }
  for (const w of [1, 3, 5]) near(`first bubble, ${w}%`, M.parcel(w, M.firstBubble(w) + 1).free, 0, 1e-9);
}
/* ch3: Giordano, Russell and Dingwell 2008, table 2, worked example */
{
  const g = M.grd({ SiO2: 62.4, TiO2: 0.55, Al2O3: 20.01, FeO: 0.03, MnO: 0.02, MgO: 3.22, CaO: 9.08, Na2O: 3.52, K2O: 0.93, P2O5: 0.12 }, 2); near('B of the worked example', g.B, 7720, 5); near('C of the worked example', g.C, 334, 0.5); near('log viscosity at 1273 K', g.A + g.B / (1273 - g.C), 3.67, 0.01);
  // rough published ranges, Gonnermann and Manga 2012: basalt 10 to 10^3, silicic 10^4 to 10^12 Pa s
  for (const [T, w] of [[1100, 0.5], [1200, 0]]) { const e = M.logEta(M.MELT.basalt, w, T + 273.15); ok(`basalt at ${T} within the published range`, e >= 1 && e <= 3.2, e); } for (const [T, w] of [[750, 5], [850, 0.1], [900, 4]]) { const e = M.logEta(M.MELT.rhyolite, w, T + 273.15); ok(`rhyolite at ${T} within the published range`, e >= 4 && e <= 12, e); }
  let bad = 0; for (let s = 50; s <= 75; s += 5) for (let T = 700; T < 1200; T += 100) for (let w = 0; w < 6; w += 0.5) { const e = (a, b, c) => M.logEta(M.mix(a), b, c + 273.15); if (e(s, w + 0.5, T) >= e(s, w, T) || e(s, w, T + 100) >= e(s, w, T)) bad++; } ok('more water or more heat always thins it', bad === 0, bad);
  { let rev = 0; for (let s = 50; s < 75; s++) for (let T = 700; T <= 1200; T += 50) for (let w = 0; w <= 5; w += 0.5) if (M.logEta(M.mix(s + 1), w, T + 273.15) < M.logEta(M.mix(s), w, T + 273.15)) rev++; ok('more silica always thickens it, over the sliders of lab 3', rev === 0, rev); ok('water slider stops at 5%', /id="c3W" min="0" max="5"/.test(fs.readFileSync(path.join(DIR, 'figures/ch3-model.html'), 'utf8'))); }
  // a second published formula, Hess and Dingwell 1996 for hydrous leucogranite: log eta = -3.545 + 0.833 ln w + (9601 - 2368 ln w) / (T - 195.7 - 32.25 ln w)
  for (const [T, w] of [[850, 4], [850, 2], [850, 1], [780, 5], [750, 4], [900, 3], [850, 0.3]]) { const l = Math.log(w), K = T + 273.15; near(`Hess and Dingwell at ${T} °C, ${w}% water`, M.logEta(M.MELT.rhyolite, w, K), -3.545 + 0.833 * l + (9601 - 2368 * l) / (K - 195.7 - 32.25 * l), 0.4); }
  ok('range over a hundred million', M.logEta(M.MELT.rhyolite, 0, 1023) - M.logEta(M.MELT.basalt, 0.5, 1423) > 8);
  const src = fs.readFileSync(path.join(ROOT, 'physics/mechanics/how-fluids-flow/models.js'), 'utf8'); near('same honey as how-fluids-flow', Number(src.match(/honey: \{ mu: ([\d.]+)/)[1]), M.HONEY, 0);
}
/* ch4: the pipe */
{
  const L = M.PIPE.L, drive = (2550 - 2500) * M.G, R = M.PIPE.R;
  // all gas leaked, constant viscosity, no turbulence: Poiseuille, u = drive R² / 8η
  { const r = M.conduit({ kind: 'rhyolite', water: 4, leak: 1, eta: 1e6, f: 0 }); near('full leak = Hagen–Poiseuille', r.u / (drive * R * R / 8e6), 1, 0.01); }
  // all gas leaked, real viscosity: flux from the integral of viscosity over depth. dP/dz = -(rho g + 8 eta u / R²)
  { const T = M.PIPE.T.rhyolite; let lo = 0, hi = 1; const top = u => { let P = 2550 * M.G * L + M.ATM; const N = 40000; for (let i = 0; i < N; i++) { P -= (2500 * M.G + 8 * Math.pow(10, M.logEta(M.MELT.rhyolite, Math.min(4, M.sol(P, T)), T)) * u / (R * R)) * L / N; if (P < M.ATM) return 0; } return P; }; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (top(m) > M.ATM) lo = m; else hi = m; } near('full leak with changing viscosity, separate integration', M.conduit({ kind: 'rhyolite', water: 4, leak: 1 }).u / lo, 1, 0.03); }
  // nothing leaked, no friction: Bernoulli with the same mixture, integral of dP/rho + u²/2 + gz
  { const r = M.conduit({ kind: 'basalt', water: 3, leak: 0, eta: 1e-3, f: 0 }); let s = 0; for (let i = 1; i < r.pts.length; i++) { const a = r.pts[i - 1], b = r.pts[i]; s += (a[1] - b[1]) * (a[2] + b[2]) / 2 / r.q; } const a = r.pts[0], b = r.pts[r.pts.length - 1]; near('no leak, no friction = Bernoulli', (s - M.G * L) / ((b[2] ** 2 - a[2] ** 2) / 2), 1, 0.01); }
  // no leak, choked: exit speed near the isothermal sound speed of the mixture, sqrt(nRT) divided by the gas share of the volume
  { const T = M.PIPE.T.rhyolite, r = M.conduit({ kind: 'rhyolite', water: 4, leak: 0 }), nn = (4 - M.sol(r.P, T)) / 100; near('blast leaves at the speed of sound', r.u * r.phi / Math.sqrt(nn * M.RG * T), 1, 0.05); }
  // the break-up depth follows the pipe's width, the break-up pressure hardly does: about 10 MPa, as in Gonnermann and Manga 2007, figure 9
  { const at = R => M.conduit({ kind: 'rhyolite', water: 4, leak: 0, R }).frag, a = at(3), b = at(25); ok('a wider pipe breaks up higher', b.z - a.z > 2000, b.z - a.z); for (const x of [a, b]) near('break-up pressure, MPa', x.P / 1e6, 10, 2); }
  const LEAK = [0, 0.5, 0.8, 0.9, 0.95, 0.98, 0.99, 0.995, 0.999, 1], seen = new Set(); let bad = [], up = [];
  for (const kind of ['basalt', 'rhyolite']) for (let w = 0.5; w <= 6; w += 0.5) { let last = Infinity; for (const leak of LEAK) { const r = M.conduit({ kind, water: w, leak }); seen.add(kind[0] + r.kind); if (r.end !== 'top' || !(r.M > 0.98 || Math.abs(r.P / M.ATM - 1) < 0.02)) bad.push([kind, w, leak, r.end, r.M, r.P].join()); if (r.u > last * 1.02) up.push([kind, w, leak].join()); last = r.u; if (kind === 'rhyolite' && r.kind === 'fountain' || kind === 'basalt' && r.kind === 'flow' && leak < 0.99) bad.push('label ' + [kind, w, leak, r.kind]); if (kind === 'basalt' && r.frag) bad.push('basalt broke ' + w); if (r.kind === 'blast' && !r.frag) bad.push('blast unbroken'); } }
  ok('every slider setting ends at one atmosphere or at the speed of sound', bad.length === 0, bad.slice(0, 5).join(' | ')); ok('more leakage never makes it faster', up.length === 0, up.slice(0, 5).join(' | ')); ok('all outcomes occur', ['bflow', 'bfountain', 'rflow', 'rpuff', 'rblast'].every(k => seen.has(k)), [...seen].join());
}
/* ch5: the cone */
{
  // one layer on flat ground: plastic dome h = sqrt(2 tau (R - r) / rho g), V = 2 pi sqrt(2 tau/rho g) (4/15) R^2.5
  for (const lt of [3, 4.5, 5.5]) { const c = 2 * Math.pow(10, lt) / (M.CONE.rho * M.G), R = Math.pow(M.CONE.vol / (2 * Math.PI * Math.sqrt(c) * 4 / 15), 0.4), k = M.cone(1, 0, lt); near(`single flow, strength 10^${lt}: reach`, k.foot / R, 1, 0.02); near('and height', k.H / Math.sqrt(c * R), 1, 0.02); }
  for (const [a, b, c] of [[40, 0, 3], [40, 0.5, 4.5], [17, 0.3, 5], [40, 1, 3], [4, 0, 5.5]]) { const k = M.cone(a, b, c); near(`volume kept ${a},${b},${c}`, k.vol / k.put, 1, 1e-4); }
  { const k = M.cone(40, 1, 3), H = Math.cbrt(3 * 40 * M.CONE.vol * Math.tan(M.CONE.rest) ** 2 / Math.PI); near('ash alone: a plain cone of that volume', k.H / H, 1, 0.01); near('and it stops at the resting angle', k.slope, 33, 0.3); }
  let last = 0; for (let t = 3; t <= 5.5; t += 0.5) { const s = M.cone(40, 0, t).slope; ok('stickier lava, steeper cone', s > last, `${t}: ${s}`); last = s; }
  near('ash layers are counted right', Array.from({ length: 40 }, (_, i) => M.isAsh(i, 0.3)).filter(Boolean).length, 12, 0);
}
/* ch6: columns */
{
  ok('130 eruptions, 1902 to 2016', M.COLUMNS.length === 130 && Math.min(...M.COLUMNS.map(e => e[1])) === 1902 && Math.max(...M.COLUMNS.map(e => e[1])) === 2016);
  // refit the power law by least squares on log height as a rough check on the published exponent, 0.226 (paper: 0.21 to 0.25 by weighting)
  { const x = M.COLUMNS.map(e => e[2]), y = M.COLUMNS.map(e => Math.log10(e[3])), mx = x.reduce((a, b) => a + b) / x.length, my = y.reduce((a, b) => a + b) / y.length, b = x.reduce((s, v, i) => s + (v - mx) * (y[i] - my), 0) / x.reduce((s, v) => s + (v - mx) ** 2, 0); near('own fit of the data', b, 0.226, 0.04); near('factor 0.345: no offset from the data on average', M.COLUMNS.reduce((s, e) => s + Math.log10(e[3] / M.colLog(e[2])), 0) / 130, 0, 0.03); }
  for (const m of [4, 5, 6, 7, 8]) near(`Mastin and others 2009 at 10^${m} kg/s`, M.colLog(m) / (0.304 * Math.pow(10, 0.241 * m)), 1, 0.16); // coefficients as printed in Aubry and others 2023; they state differences up to 15%
  const inside = M.COLUMNS.filter(e => { const q = e[3] / M.colLog(e[2]); return q >= M.BAND[0] && q <= M.BAND[1]; }).length / 130; near('band holds nine in ten', inside, 0.9, 0.02); const st = M.COLUMNS.find(e => /Helens/.test(e[0]) && Math.abs(e[2] - 6.88) < 0.05), pi = M.COLUMNS.filter(e => /Pinatubo/.test(e[0])); ok('St Helens about 14 km', st && Math.abs(st[3] - 14) < 0.6, st); ok('Pinatubo about 30 km', pi.some(e => Math.abs(e[3] - 30) < 1), JSON.stringify(pi)); near('twenty times the rate, twice the height', Math.pow(20, 0.226), 2, 0.05);
}
/* ch8, ch9, ch10 */
{
  near('Yellowstone: mean of the two gaps', ((2.1 - 1.3) + (1.3 - 0.64)) / 2, 0.73, 1e-9);
  const Phi = z => { let s = 0; const N = 4000; for (let i = 0; i < N; i++) { const x = -8 + (z + 8) * (i + 0.5) / N; s += Math.exp(-x * x / 2); } return s * (z + 8) / N / Math.sqrt(2 * Math.PI); };
  let miss = 0, fa = 0; const K = 200; for (let k = 1; k <= K; k++) { const a = M.alarm(M.unrest(k * 31, 2, 0.3), 1); miss += a.miss / K / 100; fa += a.falseA / K / 100; } near('false alarms against the normal curve', fa, 1 - Phi(1), 0.01); near('misses with 30% silent', miss, 0.7 * Phi(-1) + 0.3 * Phi(1), 0.015);
  { const V = M.unrest(5, 1, 0); let ma = 0, fb = 1e9, bad = 0; for (let l = -2.5; l <= 4; l += 0.1) { const a = M.alarm(V, l); if (a.miss < ma || a.falseA > fb) bad++; ma = a.miss; fb = a.falseA; ok('every volcano is counted once', a.hit + a.miss + a.falseA + a.calm === 200); } ok('raising the line trades false alarms for misses', bad === 0); }
}
const want = {"ch1.s0":"1,121","ch1.s100":"1,497","ch1.r100":"1,380","ch1.km":"63","ch2.pin":"6.4","ch2.b4":"4","ch2.v200":"9","ch3.wet":"70,000","ch3.dry":"5 × 10⁹","ch3.ratio":{"zh":"6 万","en":"60,000"},"ch4.uflow":"13","ch4.hfoun":"230","ch4.fblast":"5","ch4.ublast":"140","ch4.ddome":"260","ch4.fwide":"2.5","ch4.sio2":"64.5","ch5.sh":"2.5","ch5.ci":"33","ch6.n":"130","ch6.v":"45","ch6.x20":"2.0","ch7.all":{"zh":"约 27.8 万","en":"about 278,000"},"ch8.gap":{"zh":"73","en":"730,000"},"ch8.odds":{"zh":"73","en":"1 in 730,000"}};
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, JSON.stringify(B[k]) === JSON.stringify(v), `${JSON.stringify(B[k])} vs ${JSON.stringify(v)}`);
ok('every bound number is pinned', Object.keys(B).every(k => want[k] != null));

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs')), raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const left = (unprefill(raw, Z).replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed CJK in index.html', left.length === 0, left.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'); ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.')), miss = [...new Set(used)].filter(k => Z[k] == null); ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout, draft has no status', PJ.layout === 'essay' && PJ.status === undefined);
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), me = 'why-volcanoes-erupt';
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map(); for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== me) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq)); ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join()); ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === me); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
