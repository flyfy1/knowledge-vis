'use strict';
// Pins the page's models against the NIST propane table, closed forms, brute-force integration and independent
// recomputation, and the prose numbers ({=…} bindings and the literal model inputs quoted in the prose) against them.
// Also: copy parity, every literal key app.js uses exists, every id app.js binds exists in a partial.
// Run: node tech/home/how-a-heat-pump-moves-heat/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const rel = (name, got, want, r) => ok(name, Math.abs(got / want - 1) <= r, `got ${got}, expected ${want} ± ${r * 100}%`);
const eq = (name, key, want) => { const v = B[key]; const s = typeof v === 'object' ? v.zh : v; ok(name, s === want, `${key} = ${JSON.stringify(v)}, expected ${want}`); };
const K0 = 273.15;

/* ch1: saturation against the NIST Webbook propane table (read 2026-12-02; DEF reference state) */
const NIST = [ // T °C, p bar, h_l, h_v
  [-30, 1.6783, 127.97, 540.38], [-20, 2.4452, 151.36, 552.13], [-10, 3.4528, 175.35, 563.65], [0, 4.7446, 200.00, 574.87],
  [10, 6.3660, 225.40, 585.67], [20, 8.3646, 251.64, 595.95], [30, 10.790, 278.83, 605.54], [40, 13.694, 307.15, 614.21],
  [50, 17.133, 336.80, 621.66], [60, 21.167, 368.14, 627.36]];
{
  for (const [T, p, hL, hV] of NIST) {
    rel(`ch1 psat(${T}) vs NIST`, M.psat(T), p, 0.02);
    near(`ch1 h_l(${T}) vs NIST`, M.hl(T), hL, 10);
    rel(`ch1 hfg(${T}) vs NIST`, M.hfg(T), hV - hL, 0.03);
  }
  near('ch1 tsat inverts psat', M.tsat(M.psat(-17.3)), -17.3, 1e-9);
  near('ch1 water boils at 100 °C at 1 atm', M.waterBoil(1.01325), 100, 1e-9);
  near('ch1 water psat inverts waterBoil', M.waterPsat(M.waterBoil(0.5)), 0.5, 1e-12);
  rel('ch1 propane normal boiling point −42.1 °C (NIST)', M.tsat(1.01325) + K0, -42.1 + K0, 0.004);
  near('ch1 water latent heat 2,257 kJ/kg (NIST 2,256.4)', M.WATER.hfg, 2256.4, 1);
  near('ch1 s_v(0) = NIST 2.3724', M.sv(0), 2.3724, 0.001);
  near('ch1 s_v(40) ≈ NIST 2.3399', M.sv(40), 2.3399, 0.01);
  ok('ch1 binding ratio 540, atm −43, p0 4.7, p40 13.7, L0 375, K0 90, w05 81',
    B['ch1.ratio'] === '540' && B['ch1.atm'] === '−43' && B['ch1.p0'] === '4.7' && B['ch1.p40'] === '13.7' && B['ch1.L0'] === '375' && B['ch1.K0'] === '90' && B['ch1.w05'] === '81',
    JSON.stringify(['ch1.ratio', 'ch1.atm', 'ch1.p0', 'ch1.p40', 'ch1.L0', 'ch1.K0', 'ch1.w05'].map(k => B[k])));
}

/* ch2: the cycle */
{
  for (const o of [{}, { eta: 1 }, { te: -10, tc: 50 }, { te: -25, tc: 65, eta: 0.5 }, { te: 15, tc: 20 }]) {
    const r = M.cycle(o), tag = JSON.stringify(o);
    near(`ch2 first law q_c = q_e + w ${tag}`, r.qc, r.qe + r.w, 1e-9);
    near(`ch2 COP_heat = COP_cool + 1 ${tag}`, r.copH, r.copC + 1, 1e-9);
    ok(`ch2 COP below Carnot ${tag}`, r.copH < r.carnotH && r.copC < r.carnotC);
    // isentropic end state: entropy at (pc, T2s) by the superheat formula equals s1
    const tc = o.tc == null ? 40 : o.tc, te = o.te == null ? 0 : o.te;
    if (!r.wet) near(`ch2 isentropic: s(T2s, pc) = s1 ${tag}`, M.sv(tc) + M.R290.cpv * Math.log((r.t2s + K0) / (tc + K0)), M.sv(te), 1e-9);
    near(`ch2 throttle keeps h, quality from lever rule ${tag}`, M.hl(te) + r.x4 * M.hfg(te), r.h4, 1e-9);
  }
  // limiting case: equal temperatures need no work
  near('ch2 equal temperatures: no work', M.cycle({ te: 10, tc: 10 }).w, 0, 1e-9);
  // the isentropic efficiency divides the work only
  near('ch2 η = 0.7 work = isentropic / 0.7', M.cycle().w, M.cycle({ eta: 1 }).w / 0.7, 1e-9);
  // dry fluid check: propane vapour from saturation ends superheated (NIST s_v falls with T)
  ok('ch2 default compression ends superheated', !M.cycle().wet && M.cycle().t2s > 40);
  eq('ch2 pe', 'ch2.pe', '4.7'); eq('ch2 pc', 'ch2.pc', '13.7'); eq('ch2 ratio', 'ch2.ratio', '2.9');
  ok('ch2 qe + w = qc as printed', Math.abs(Number(B['ch2.qe']) + Number(B['ch2.w']) - Number(B['ch2.qc'])) < 0.11, [B['ch2.qe'], B['ch2.w'], B['ch2.qc']].join());
  ok('ch2 COP 4.9 / 3.9, isentropic 6.6, x4 29, T2s 44 → 54, −10/50: 4.9 and 3.2',
    B['ch2.cop'] === '4.9' && B['ch2.copC'] === '3.9' && B['ch2.copIs'] === '6.6' && B['ch2.x4'] === '29' && B['ch2.t2s'] === '44' && B['ch2.t2'] === '54' && B['ch2.ratio2'] === '4.9' && B['ch2.cop2'] === '3.2',
    JSON.stringify(['ch2.cop', 'ch2.copC', 'ch2.copIs', 'ch2.x4', 'ch2.t2s', 'ch2.t2', 'ch2.ratio2', 'ch2.cop2'].map(k => B[k])));
}

/* ch3: Carnot bound by the entropy ledger, the fit */
{
  // brute force: the largest Qh/W with Qh/Th ≥ Qc/Tc and Qh = Qc + W, scanning Qc for W = 1
  for (const [to, tf] of [[7, 35], [-7, 55], [-20, 45]]) {
    const Th = tf + K0, Tc = to + K0; let best = 0;
    for (let qc = 0; qc < 40; qc += 0.0005) { const qh = qc + 1; if (qh / Th >= qc / Tc - 1e-12) best = qh; }
    near(`ch3 entropy-ledger bound = Th/(Th−Tc) at ${to}/${tf}`, best, M.carnotHeat(to, tf), 0.001);
  }
  near('ch3 Ruhnau ASHP fit at ΔT 28', M.realCop(7, 35), 6.08 - 0.09 * 28 + 0.0005 * 784, 1e-12);
  // within the drawn-solid range of the fit (ΔT ≤ 60 K; beyond it the lab draws the fit dashed as extrapolation)
  ok('ch3 real < cycle < Carnot on a grid, ΔT ≤ 60', (() => { for (let to = -25; to <= 20; to += 5) for (let tf = 30; tf <= 60; tf += 10) { if (tf - to > 60) continue; const a = M.realCop(to, tf), b = M.cycleCop(to, tf), c = M.carnotHeat(to, tf); if (!(a < b && b < c)) return false; } return true; })());
  ok('ch3 bindings 11.0 / 5.1 / 4.0, 55 °C 2.9, −7/55 2.4, saving 26%',
    B['ch3.c735'] === '11.0' && B['ch3.y735'] === '5.1' && B['ch3.r735'] === '4.0' && B['ch3.r755'] === '2.9' && B['ch3.rm755'] === '2.4' && B['ch3.save'] === '26',
    JSON.stringify(['ch3.c735', 'ch3.y735', 'ch3.r735', 'ch3.r755', 'ch3.rm755', 'ch3.save'].map(k => B[k])));
}

/* ch4: balance point */
{
  for (const k of ['std', 'cc']) { const b = M.balancePoint(k); near(`ch4 capacity = demand at ${k} balance point`, M.capacity(b, k), M.demand(b), 1e-6); }
  near('ch4 design demand 8 kW at −15 °C', M.demand(-15), 8, 1e-12);
  for (const T of [5, -10, -18, -25]) for (const k of ['std', 'cc']) { const r = M.coldPoint(T, k); near(`ch4 heat balance ${k} ${T}`, r.hp + r.backup, r.d, 1e-12); ok(`ch4 effective COP between 1 and unit COP ${k} ${T}`, r.eff >= 1 - 1e-12 && r.eff <= r.cop + 1e-12); }
  ok('ch4 bindings −5 / −12, 8 kW, 3.6 / 1.4, 6.9 / 2.1, −20: 1.2 / 1.7',
    B['ch4.balS'] === '−5' && B['ch4.balC'] === '−12' && B['ch4.d15'] === '8' && B['ch4.capS15'] === '3.6' && B['ch4.effS15'] === '1.4' && B['ch4.capC15'] === '6.9' && B['ch4.effC15'] === '2.1' && B['ch4.effS20'] === '1.2' && B['ch4.effC20'] === '1.7',
    JSON.stringify(['ch4.balS', 'ch4.balC', 'ch4.d15', 'ch4.capS15', 'ch4.effS15', 'ch4.capC15', 'ch4.effC15', 'ch4.effS20', 'ch4.effC20'].map(k => B[k])));
}

/* ch5: house and bill */
{
  const h = M.house();
  // independent recomputation of the default house: 50 m² footprint, side √50, two 2.7 m storeys, 20 m² of window
  const side = Math.sqrt(50), wall = 4 * side * 5.4 - 20;
  const ua = 0.45 * wall + 0.3 * 50 + 0.4 * 50 + 1.8 * 20 + 0.34 * 0.5 * 270;
  near('ch5 UA by hand', h.ua, ua, 1e-9);
  near('ch5 annual = UA·HDD·24', h.annual, ua * 2699 * 24 / 1000, 1e-9);
  near('ch5 design = UA·32 K', h.design, ua * 32 / 1000, 1e-9);
  const r = M.running(h.annual), rBE = M.running(h.annual, { elec: r.elecBE });
  near('ch5 at the break-even electricity price the two bills are equal', rBE.gasCost, rBE.hpCost, 1e-9);
  near('ch5 break-even ratio = SCOP / boiler', r.breakEven, 3 / 0.9, 1e-12);
  ok('ch5 prose inputs: 0.5 yuan, 2.6 yuan/m³, 10 kWh/m³, 90%, SCOP 3, Beijing 2,699, 100 m², −12 °C',
    M.PRICE.elec === 0.5 && M.PRICE.gas === 2.6 && M.PRICE.gasKwh === 10 && M.PRICE.boiler === 0.9 && M.PRICE.scop === 3 && M.HOUSE.hdd === 2699 && M.HOUSE.area === 100 && M.HOUSE.tdesign === -12);
  ok('ch5 bindings', B['ch5.ua'] === '177' && B['ch5.design'] === '5.7' && B['ch5.annual'] === '11,440' && B['ch5.perM2'] === '114' && B['ch5.old'] === '27,110' && B['ch5.oldM2'] === '271' &&
    B['ch5.passive'] === '3,730' && B['ch5.passiveM2'] === '37' && B['ch5.airShare'] === '26' && B['ch5.winShare'] === '20' && B['ch5.gasM3'] === '1,271' && B['ch5.gasCost'].zh === '3,305' &&
    B['ch5.hpKwh'] === '3,814' && B['ch5.hpCost'].zh === '1,907' && B['ch5.beRatio'] === '3.3' && B['ch5.ratio'] === '1.9' && B['ch5.elecBE'].zh === '0.87',
    JSON.stringify(Object.fromEntries(Object.entries(B).filter(([k]) => k.startsWith('ch5.')))));
  for (const k of ['ch5.gasCost', 'ch5.hpCost', 'ch5.elecBE']) ok(`ch5 money binding ${k} is per language and equal in both`, typeof B[k] === 'object' && B[k].zh === B[k].en);
}

/* ch6: refrigerant bill */
{
  const b = M.refrigerantBill('r410a');
  near('ch6 lifetime CO2e = 2 kg × 2,088 × (4% × 15 + 30%)', b.life, 2 * 2088 * (0.04 * 15 + 0.3), 1e-9);
  near('ch6 gas CO2 = heat / 0.9 × 0.202', b.gasCo2, M.house().annual / 0.9 * 0.202, 1e-9);
  near('ch6 at the break-even grid intensity nothing is avoided', M.refrigerantBill('r410a', { grid: M.gridBreakEven() }).avoided, 0, 1e-9);
  ok('ch6 AR4 GWPs as quoted: 2,088 / 675 / 1,430 / 3 / 1; R-22 1,810, ODP 0.055',
    M.REFS.r410a.gwp === 2088 && M.REFS.r32.gwp === 675 && M.REFS.r134a.gwp === 1430 && M.REFS.r290.gwp === 3 && M.REFS.r744.gwp === 1 && M.REFS.r22.gwp === 1810 && M.REFS.r22.odp === 0.055);
  ok('ch6 prose inputs: 2 kg, 15 years, 30% at end of life, grid 0.57, 0.202 kg/kWh', M.LEAK.charge === 2 && M.LEAK.years === 15 && M.LEAK.eol === 0.3 && M.LEAK.grid === 0.57 && M.LEAK.gasCo2 === 0.202);
  ok('ch6 bindings', B['ch6.lost'] === '1.8' && B['ch6.life'] === '3,758' && B['ch6.perYear'] === '251' && B['ch6.avoided'] === '394' && B['ch6.share'] === '64' &&
    B['ch6.shareR32'] === '21' && B['ch6.perYearR290'] === '0.4' && B['ch6.gridBE'] === '0.67' && B['ch6.avoided03'] === '1,424',
    JSON.stringify(Object.fromEntries(Object.entries(B).filter(([k]) => k.startsWith('ch6.')))));
}

/* ch7: coasting house, by Euler integration of C dT/dt = −UA (T − Tout) */
{
  for (const o of [{}, { mass: 'heavy' }, { level: 'old' }, { level: 'passive', mass: 'heavy', tout: -10, drop: 3 }]) {
    const k = M.coast(o), P = Object.assign({}, M.COAST, o);
    let T = P.tin, tt = 0; const dt = 1e-4;
    while (T > P.tin - P.drop) { T -= dt * (T - P.tout) / k.tau; tt += dt; }
    near(`ch7 coast hours by integration ${JSON.stringify(o)}`, tt, k.hours, 2e-3 * Math.max(1, k.hours));
    near(`ch7 banked heat = C·drop ${JSON.stringify(o)}`, k.banked, k.C * P.drop, 1e-12);
  }
  near('ch7 medium mass 165 kJ/(m²·K) → 4.58 kWh/K for 100 m²', M.coast().C, 16500 / 3600, 1e-12);
  ok('ch7 bindings 26 h, 2.5 h, 9.2 kWh, 3.1 kWh; heavy 3.9, old 1.0, passive heavy 12',
    B['ch7.tau'] === '26' && B['ch7.hours'] === '2.5' && B['ch7.banked'] === '9.2' && B['ch7.elec'] === '3.1' && B['ch7.heavy'] === '3.9' && B['ch7.old'] === '1.0' && B['ch7.passiveHeavy'] === '12',
    JSON.stringify(Object.fromEntries(Object.entries(B).filter(([k]) => k.startsWith('ch7.')))));
  near('ch7 Ofgem Oct–Dec 2026 ratio 26.32 / 7.97', Number(B['ch7.ukRatio']), 3.3, 1e-9);
  near('ch7 UK break-even SCOP = ratio × 0.9', Number(B['ch7.ukScop']), 3.0, 1e-9);
  near('ch7 Jan–Mar 2027 break-even SCOP = 32.69 / 10.96 × 0.9', Number(B['ch7.ukScop27']), 2.7, 1e-9);
  // the Electrification of Heat median SPF 2.80 sits between the two quarters' break-even values (prose: 略低 / 略高)
  ok('ch7 EoH median 2.80 below Oct–Dec 2026 break-even, above Jan–Mar 2027', 2.80 < 26.32 / 7.97 * 0.9 && 2.80 > 32.69 / 10.96 * 0.9);
}

/* copy and wiring */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('copy: zh and en have the same keys', JSON.stringify(zk) === JSON.stringify(ek));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  const lit = [...app.matchAll(/\bt\('([a-z0-9.]+)'/gi)].map(m => m[1]).filter(k => !k.endsWith('.'));   // dynamic prefixes: page.json dynamicKeys
  const missing = lit.filter(k => Z[k] == null);
  ok('app.js: every literal t() key exists', missing.length === 0, missing.join(', '));
  const html = fs.readdirSync(path.join(DIR, 'figures')).map(f => fs.readFileSync(path.join(DIR, 'figures', f), 'utf8')).join('\n');
  const ids = [...new Set([...app.matchAll(/(?:\$\('#|getElementById\(')([A-Za-z0-9]+)/g)].map(m => m[1]))];
  const absent = ids.filter(id => id !== 'langToggle' && !new RegExp(`id="${id}"`).test(html));   // langToggle is in the layout
  ok('app.js: every id it binds exists in a partial', absent.length === 0, absent.join(', '));
  const btnIds = [...app.matchAll(/'(c\d[A-Za-z0-9]+)'/g)].map(m => m[1]);
  const absentB = btnIds.filter(id => !new RegExp(`id="${id}"`).test(html));
  ok('app.js: every quoted control id exists', absentB.length === 0, absentB.join(', '));
}

console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
