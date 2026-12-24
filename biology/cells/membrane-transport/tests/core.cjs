'use strict';
// Membrane transport core checks. Written by claude-opus-5-5 (2026-11-09) for the older parallel edition;
// extended by claude-opus-5-6 (2026-12-24) for the unified lesson: closed pores, water channels, plant cell, urea, cotransport.
// Pins every numeric claim the page makes; run with `node tests/core.cjs`.
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const dir = path.resolve(__dirname, '..');
const M = require(path.join(dir, 'model.js'));
const { STR: STRINGS } = require(path.join(dir, 'i18n.js'));
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`);
let checks = 0; const ok = (c, m) => { assert.ok(c, m); checks++; };
const both = (key, s) => { for (const l of ['zh', 'en']) ok(STRINGS[l][key].includes(s), `${l}.${key} quotes ${s}`); };

// ---- step 0: random walkers ----
// conservation, determinism, net flow from crowded to sparse, crossings continue at equilibrium
const eqGap = [], winNet = [];
for (const seed of [1, 2, 3, 4, 5]) {
  const s = M.makeDiffusion(160, 40, seed), s2 = M.makeDiffusion(160, 40, seed);
  s.step(800); s2.step(800);
  assert.deepEqual(s.count(), s2.count(), 'seeded runs repeat'); checks++;
  const c = s.count(); ok(c.in + c.out === 200, 'molecules conserved');
  ok(s.inward > s.outward, 'early net flow goes inward (160 out vs 40 in)');
  // the crowded side sends more across: net inflow in the next 1000-step window while outside is still ahead
  const i1 = s.inward, o1 = s.outward, c1 = s.count(); s.step(1000);
  if (c1.out - c1.in > 40) { winNet.push(s.inward - i1 - (s.outward - o1)); }
  s.step(8000);
  const e = s.count(); ok(Math.abs(e.in - e.out) <= 50, 'near equal after 9,800 steps, within 3.5σ of binomial noise (' + e.in + '/' + e.out + ')'); eqGap.push(Math.abs(e.in - e.out));
  const i0 = s.inward, o0 = s.outward; s.step(1000);
  ok(s.inward - i0 > 15 && s.outward - o0 > 15, 'crossings continue both ways at equilibrium (quiz)');
}
ok(eqGap.reduce((x, y) => x + y, 0) / eqGap.length <= 25, 'average gap at equilibrium within binomial noise');
ok(winNet.length >= 3 && winNet.reduce((x, y) => x + y, 0) > 0, 'net inflow while the outside is more crowded (' + winNet.join(',') + ')');
// equal start: no systematic net flow; reversed start: net flow reverses
{ let net = 0; for (let seed = 1; seed <= 8; seed++) { const s = M.makeDiffusion(100, 100, seed); s.step(2000); net += s.inward - s.outward; } ok(Math.abs(net) < 8 * 40, 'equal sides: net flow ≈ 0 on average (' + net + ')'); }
{ const s = M.makeDiffusion(40, 160, 9); s.step(800); ok(s.outward > s.inward, 'more inside: net flow outward'); }
{ const s = M.makeDiffusion(160, 40, 3, 0); s.step(3000); ok(s.inward === 0 && s.outward === 0 && s.count().out === 160, 'all pores closed: no crossings'); }
{ const a = M.makeDiffusion(160, 40, 3, 1), b = M.makeDiffusion(160, 40, 3, 4); a.step(1500); b.step(1500); ok(a.inward + a.outward < b.inward + b.outward && a.inward > 0, 'one pore lets fewer through than four'); }
// pores: the membrane is passable only at the gaps
ok(M.inPore(0.2) && M.inPore(0.8) && !M.inPore(0.3) && !M.inPore(0.5), 'pore geometry');

// ---- step 1: carrier saturation ----
near(M.occupancy(5), 0.5, 1e-12, 'half the carriers busy at Km = 5 mM'); both('s1f', '5 mM');
near(M.jCarrier(1e6), 10, 1e-4, 'ceiling Jmax = 10');
for (const mult of [0.5, 1, 1.5, 2]) for (let c = 1; c <= 50; c++) {
  near(M.jCarrier(c, 0, mult), mult * M.jCarrier(c), 1e-12, 'curve scales with carrier number');
  ok(M.jCarrier(c + 1, 0, mult) > M.jCarrier(c, 0, mult), 'monotone');
  const r = M.jCarrier(2 * c, 0, mult) / M.jCarrier(c, 0, mult); ok(r > 1 && r < 2, 'doubling never doubles the carrier flux');
  near(M.jSimple(2 * c) / M.jSimple(c), 2, 1e-12, 'lipid flux doubles');
  ok(M.jCarrier(c, 0, mult) > 4 * M.jSimple(c), 'carriers far above the lipid line on the whole range of both sliders');
}
near(M.jCarrier(2) / M.jCarrier(1), 1.714, 0.001, 'Co = 1 → factor ≈ 1.71'); near(M.jCarrier(80) / M.jCarrier(40), 1.059, 0.001, 'Co = 40 → factor ≈ 1.06');
ok(M.jCarrier(50, 0, 2) < 22, 'carrier curve fits the 0–22 axis');

// ---- step 2: size and time ----
for (let R = 1; R <= 50; R++) {
  near(M.cInside(M.tHalf(R), R), 0.5, 1e-12, 't½ gives half'); near(M.cInside(M.t90(R), R), 0.9, 1e-12, 't90 gives 90%');
  near(M.tHalf(2 * R) / M.tHalf(R), 2, 1e-12, 'doubling R doubles t½');
  // the ODE dCi/dt = P(A/V)(Co − Ci) with A/V = 3/R matches the closed form
  let c = 0; const dt = 0.001; for (let tt = 0; tt < 3 - 1e-9; tt += dt) c += dt * M.P2 * (3 / R) * (1 - c);
  near(c, M.cInside(3, R), 2e-3, 'Euler vs closed form');
}
near(M.tHalf(10), 2.31, 0.005, 'R = 10 → t½ ≈ 2.31 s'); ok(M.t90(50) < 60, 'largest cell reaches 90% inside the 60-s chart');
// sphere geometry: A/V = 3/R
for (const R of [1, 7, 50]) near((4 * Math.PI * R * R) / (4 / 3 * Math.PI * R ** 3), 3 / R, 1e-12, 'A/V = 3/R');

// ---- step 3: osmosis ----
near(M.vEq(300), 1, 1e-12, 'isotonic keeps volume'); near(M.vEq(500), 0.76, 1e-12, 'hypertonic 500 → 0.76'); near(M.vEq(200), 1.3, 1e-12, 'hypotonic 200 → 1.3');
both('hypo', '200'); both('iso', '300'); both('hyper', '500'); both('s3g', '0.4 + 0.6 × 300');
near(M.burstCout(), 150, 1e-9, 'burst threshold reached at 150 mOsm/L');
for (let c = 100; c <= 600; c += 10) {
  const s = M.simVolume(c), ve = M.vEq(c);
  near(M.cInsideOsm(ve), c, 1e-9, 'at equilibrium inside = outside');
  if (c < 150) ok(s.burstAt !== null && s.burstAt < M.OSMO.T, 'bursts below 150 (c=' + c + ')');
  else { ok(s.burstAt === null, 'no burst at ≥ 150 (c=' + c + ')'); if (c !== 150) near(s.vs.at(-1), ve, 0.01, 'reaches equilibrium within 10 s (c=' + c + ')'); }
  ok((s.vs[1] > 1) === (c < 300) || c === 300, 'water direction: in when hypotonic');
  ok(ve >= 0.6 && (ve <= 1.7 || s.burstAt !== null), 'curve inside the 0.6–1.7 axis');
}
for (const c of [160, 200, 500]) { const a = M.simVolume(c), b = M.simVolume(c, true); ok(Math.abs(b.vs[100] - 1) < Math.abs(a.vs[100] - 1), 'channels closed: slower at 1 s (c=' + c + ')'); near(M.simVolume(c, true, { ...M.OSMO, T: 200 }).vs.at(-1), M.vEq(c), 0.01, 'same end point (c=' + c + ')'); }
near(M.OSMO.k / M.OSMO.kSlow, 4, 1e-12, 'four times slower');
ok(M.tonicity(200) === 'hypo' && M.tonicity(300) === 'iso' && M.tonicity(500) === 'hyper', 'tonicity names');

// ---- step 4: pump and leak ----
const P = M.PUMP;
near(M.steadyNa(1, 1), 12, 0.05, 'default steady state ≈ 12 mM'); both('s4f', '12 mM'); both('s4e', '145');
for (let s = 0.1; s <= 1.5 + 1e-9; s += 0.1) for (const l of [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2]) {
  const ss = M.steadyNa(s, l);
  near(M.leak(ss, l), M.pumpFlux(ss, s), 1e-9, 'steady state: leak = pump');
  ok(ss > 0 && ss < P.Co, 'steady state between 0 and 145');
  const tr = M.simNa(P.Co, s, l, { ...P, T: 3000 }); near(tr.cs.at(-1), ss, 0.05, 'simulation settles to the steady state');
  near(ss, M.steadyNa(s / l, 1), 1e-9, 'only the ratio pump/leak matters');
  ok(M.leak(0, l) <= 4 && M.pumpFlux(150, s) <= 4, 'curves fit the 0–4 axis');
}
near(M.steadyNa(0.5, 1), 45.1, 0.1, 'ATP 50% → ≈ 45 mM'); near(M.steadyNa(1, 2), 45.1, 0.1, 'leak ×2 → same ≈ 45 mM');
// ---- step 9: osmolarity is not tonicity ----
{ const a = M.simTonic(300, 0), b = M.simTonic(300, 300), c = M.simTonic(0, 300);
  ok(a.vs.every(v => Math.abs(v - 1) < 1e-9), '300 salt: nothing changes');
  near(Math.min(...b.vs), 0.744, 0.002, '300 + 300: shrinks first'); near(b.vs.at(-1), 1, 0.01, 'and comes back'); ok(b.burstAt === null, 'no burst');
  ok(c.burstAt !== null, '300 urea bursts'); near(c.burstAt, 7.46, 0.03, 'burst time'); }

// ---- step 8: plant cell ----
near(M.plantEq(0).P, 0.67, 0.005, 'pure water: 0.67 MPa'); both('x8p2', '0.67 MPa'); near(M.plantEq(0).v, 1.08, 0.005, 'pure water volume');
near(M.plantEq(300).P, 0, 1e-9, 'no pressure at 300'); near(M.plantEq(600).v, 0.55, 1e-9, '600 → 0.55');
for (let c = 0; c < 300; c += 10) { const e = M.plantEq(c); near(M.PLANT.RT * (M.cPlant(e.v) - c), e.P, 1e-6, 'wall pressure balances osmosis'); ok(e.P > M.plantEq(c + 10).P - 1e-9, 'pressure falls as the outside gets saltier'); }

// ---- step 10: what the sodium difference pays for ----
near(145 / 12, 12.1, 0.05, 'concentration factor'); near(M.CO.R * M.CO.T / M.CO.F * 1000, 26.73, 0.005, 'mV per factor e'); near(Math.exp(70 / 26.73), 13.7, 0.05, 'voltage factor'); near(12.1 * 13.7, 166, 0.5, 'the printed factors give the printed product');
near(M.glucoseMax(12, 70, 1), 166, 0.6, 'one Na⁺'); near(M.glucoseMax(12, 70, 2), 27500, 50, 'two Na⁺'); both('x10c3', '166'); both('x10c4', '27,500');
near(M.glucoseMax(145, 0, 2), 1, 1e-9, 'nothing left: 1 to 1'); near(M.naPay(12, 70), 13.2, 0.05, 'kJ per mole of Na⁺');
for (let n = 5; n <= 145; n += 5) for (const v of [0, 35, 70, 90]) near(Math.exp(2 * M.naPay(n, v) * 1000 / (M.CO.R * M.CO.T)), M.glucoseMax(n, v, 2), M.glucoseMax(n, v, 2) * 1e-9, 'energy and ceiling agree');

// ---- worked numbers in the text ----
near(9 / 58.44, 0.154, 0.0005, 'mol per litre'); near(9 / 58.44 * 2 * 1000, 308, 0.5, 'saline'); both('x3c3', '308 mOsm/L');
near(5 / 58.44 * 2000, 170, 2, '0.5% salt ≈ 170 mOsm/L'); both('s3g', '170');
{ const D = 6.7e-10, tm = x => x * x / (2 * D); near(tm(1e-5), 0.07, 0.006, '10 µm'); near(tm(1e-3) / 60, 12, 0.5, '1 mm'); near(tm(1e-2) / 3600, 20.7, 0.1, '1 cm'); }
near(Math.LN2, 0.69, 0.005, 'half-time factor');

ok(M.steadyNa(0, 1) === P.Co, 'no pump → no gradient');
{ const tr = M.simNa(M.steadyNa(1, 1), 0, 1); ok(tr.cs.every((c, i) => i === 0 || c >= tr.cs[i - 1]), 'ATP cut: inside Na⁺ only rises'); ok(tr.cs.at(-1) > 130 && tr.cs.at(-1) < 145, 'approaches 145 within 300 min'); }
ok(M.NA_PER_ATP === 3 && M.K_PER_ATP === 2, '3 Na⁺ out, 2 K⁺ in per ATP'); both('s4e', '3'); ok(/3 Na⁺/.test(STRINGS.en.formula) && /3 个 Na⁺/.test(STRINGS.zh.formula), 'formula: 3 Na⁺ out');

// ---- bilingual parity ----
const zk = Object.keys(STRINGS.zh).sort(), ek = Object.keys(STRINGS.en).sort();
assert.deepEqual(zk, ek, 'zh/en key sets match'); checks++;
const ph = s => (s.match(/\{[a-zA-Z0-9]+\}/g) || []).sort().join();
for (const k of zk) { assert.equal(ph(STRINGS.zh[k]), ph(STRINGS.en[k]), 'placeholders for ' + k); checks++; }
for (const k of zk) ok(k === 'foot' || !/[A-Za-z]{3}/.test(STRINGS.en[k]) || STRINGS.zh[k] !== STRINGS.en[k], 'zh text differs from en for ' + k);
for (const l of ['zh', 'en']) ok(STRINGS[l].foot.includes('claude-opus-5-5') && STRINGS[l].foot.includes('claude-opus-5-6'), 'footer names both models');
for (const l of ['zh', 'en']) for (const k of zk) ok(!/左图|右图|left chart|right chart|left panel|right panel/i.test(STRINGS[l][k]), 'no left/right figure references in ' + k);

// ---- every key referenced in HTML/app exists ----
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8'), app = fs.readFileSync(path.join(dir, 'app.js'), 'utf8');
for (const m of html.matchAll(/data-i18n(?:-html|-aria)?="([^"]+)"/g)) ok(STRINGS.zh[m[1]] !== undefined, 'missing key ' + m[1]);
for (const m of app.matchAll(/\bt\('([A-Za-z0-9_]+)'[,)]/g)) ok(STRINGS.zh[m[1]] !== undefined, 'app key ' + m[1]);
for (const id of ['no0', 'ni0', 'run0', 'reset0', 'co1', 'car1', 'R2', 'play2', 'cout3', 'hypo3', 'iso3', 'hyper3', 'aqua3', 'po0', 'cout8', 'na10', 'mv10', 'p9c', 's4', 'l4', 'cut4', 'restore4', 'checkQuiz']) ok(html.includes(`id="${id}"`), 'control ' + id);
ok(!html.includes('canvas-label-guard'), 'no label guard');
ok(/page-provenance/.test(html), 'authorship label on the page');

// ---- deep links land on existing step anchors ----
const hrefs = [...html.matchAll(/href="([^"]+#step\d+)"/g)].map(m => m[1]);
for (const l of ['zh', 'en']) for (const v of Object.values(STRINGS[l])) for (const m of v.matchAll(/href="([^"]+#step\d+)"/g)) hrefs.push(m[1]);
for (const h of new Set(hrefs)) {
  if (h.startsWith('#')) continue;
  const [rel, anchor] = h.split('#'), target = path.join(dir, rel, 'index.html');
  ok(fs.existsSync(target), 'link target ' + h);
  ok(fs.readFileSync(target, 'utf8').includes(`id="${anchor}"`), 'anchor ' + h);
}
ok(fs.existsSync(path.join(dir, '../../../biology/cells/membrane-transport/index.html')), 'comparison link target exists');
for (let i = 0; i <= 11; i++) ok(html.includes(`id="step${i}"`) && html.includes(`href="#step${i}"`), 'step ' + i);

console.log(`PASS membrane-transport core: ${checks} checks · ${zk.length} bilingual keys · ${new Set(hrefs).size} deep links · equilibrium gap ${eqGap.join('/')}`);
