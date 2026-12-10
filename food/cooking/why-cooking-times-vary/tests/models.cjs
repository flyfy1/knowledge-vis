'use strict';
// Pins the page's models against exact series solutions, grid refinement, energy balances and independent
// recomputation, and the prose numbers ({=…} bindings and the literal model inputs quoted in the prose) against them.
// Also: copy parity, every literal key app.js uses exists, every id app.js binds exists in a partial.
// Run: node food/cooking/why-cooking-times-vary/tests/models.cjs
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
const eq = (name, key, want) => ok(name, B[key] === want, `${key} = ${JSON.stringify(B[key])}, expected ${want}`);
const a = M.alphaOf(M.MEAT), aE = M.alphaOf(M.EGG);

/* solver: finite volumes against the exact series (slab and sphere, pinned and finite Biot) */
{
  for (const [shape, Bi] of [['slab', Infinity], ['slab', 2], ['slab', 0.5], ['sphere', Infinity], ['sphere', 5]]) {
    const R = 0.015, h = isFinite(Bi) ? Bi * M.MEAT.k / R : 1e9;
    const Bd = M.body({ shape, R, T0: 5, N: 80, cap: null }), dt = 0.5;
    for (const tt of [120, 400, 900]) {
      while (Bd.t < tt - 1e-9) Bd.step(dt, 100, h);
      const Fo = a * Bd.t / (R * R);
      const want = 100 + (5 - 100) * M.series(shape, Bi, Fo, 0, 80);
      near(`solver ${shape} Bi=${Bi} centre at ${tt} s vs series`, Bd.centre(), want, 0.35);
      const wantMid = 100 + (5 - 100) * M.series(shape, Bi, Fo, 0.5, 80);
      near(`solver ${shape} Bi=${Bi} half-radius at ${tt} s vs series`, Bd.at(0.5 * R), wantMid, 0.35);
    }
  }
  // eigenvalues: λ tan λ = Bi for the slab; pinned limits π/2 and π; C(slab, pinned) = 4/π, C(sphere, pinned) = 2
  for (const Bi of [0.1, 1, 10]) { const [l] = M.eigen('slab', Bi, 1)[0]; near(`slab eigen λ tan λ = Bi (${Bi})`, l * Math.tan(l), Bi, 1e-9); }
  near('slab pinned λ1 = π/2', M.eigen('slab', Infinity, 1)[0][0], Math.PI / 2, 1e-12);
  near('slab pinned C1 = 4/π', M.eigen('slab', Infinity, 1)[0][1], 4 / Math.PI, 1e-12);
  near('sphere pinned C1 = 2', M.eigen('sphere', Infinity, 1)[0][1], 2, 1e-12);
  near('series at Fo = 0 is 1 (slab, 60 terms, centre)', M.series('slab', Infinity, 1e-6, 0.3, 400), 1, 0.01);
  // grid refinement: 40 cells (the page's default) within 0.2 °C of 160 cells
  const run = N => { const Bd = M.body({ R: 0.015, T0: 5, N }); while (Bd.t < 600) Bd.step(0.5, 100, 600); return Bd.centre(); };
  near('grid: N = 40 vs N = 160 at 600 s', run(40), run(160), 0.2);
  // implicit Euler is stable far beyond the explicit limit dr²/(2α); the page's own step exceeds it for thin cells
  const R = 0.04, N = 40, dr = R / N, dtExp = dr * dr / (2 * a), dtPage = M.autoDt(R);
  ok('autoDt exceeds the explicit stability limit (so the scheme must be implicit)', dtPage > dtExp, `${dtPage} vs ${dtExp}`);
  const Bd = M.body({ R, T0: 5, N, cap: null }); let mono = true, prev = Bd.centre();
  for (let k = 0; k < 400; k++) { Bd.step(20 * dtExp, 100, 1e5); const c = Bd.centre(); if (c < prev - 1e-9 || c > 100 + 1e-9) mono = false; prev = c; }
  ok('implicit step 20× the explicit limit: centre rises monotonically and stays below the wall', mono);
  // energy balance: heat in through the surface = heat stored (slab, no cap, per unit face area of one face)
  const Be = M.body({ R: 0.015, T0: 5, N: 60, cap: null }); let qin = 0;
  for (let k = 0; k < 600; k++) { const s0 = Be.surface(100, 300); Be.step(1, 100, 300); const s1 = Be.surface(100, 300); qin += 300 * (100 - (s0 + s1) / 2) * 1; }
  rel('energy: surface heat in = heat stored (slab)', Be.energy(5), qin, 0.01);
  // cylinder sits between slab and sphere
  const ts = M.timeMin('water', 3, 'slab'), tc = M.timeMin('water', 3, 'cyl'), tp = M.timeMin('water', 3, 'sphere');
  ok('shape order: sphere < cylinder < slab', tp < tc && tc < ts, [tp, tc, ts].join(' < '));
  // the evaporation cap: nothing above 100 °C in a 170 °C pan, and the excess counted
  const pan = M.slabCook({ medium: 'pan', thickCm: 3 });
  ok('cap: no cell above 100 °C in the pan', Math.max(...pan.body.T) <= 100 + 1e-9 && pan.body.evap > 0);
}

/* ch1: transfer coefficients, Biot numbers, times */
{
  near('ch1 alpha = k/(rho c) = 1.25e-7', a * 1e7, 0.46 / (1050 * 3500) * 1e7, 1e-12);
  near('ch1 linearised radiation 4σεT³-type coefficient at 60/180 °C', M.hRad(60, 180), 0.9 * 5.670e-8 * ((333.15 ** 4 - 453.15 ** 4) / (333.15 - 453.15)), 1e-9);
  const lit = ['water', 600, 'steam', 1500, 'fan', 35, 'oven', 20, 'pan', 150, 'low', 18, 'bath', 200];
  for (let i = 0; i < lit.length; i += 2) ok(`ch1 medium h ${lit[i]} = ${lit[i + 1]} (footer)`, M.MEDIA[lit[i]].h === lit[i + 1]);
  ok('ch1 meat k 0.46, rho 1,050, c 3.5 kJ; egg 0.54, 1,035, 3.6 kJ (footer)', M.MEAT.k === 0.46 && M.MEAT.rho === 1050 && M.MEAT.c === 3500 && M.EGG.k === 0.54 && M.EGG.rho === 1035 && M.EGG.c === 3600);
  // Biot recomputed by hand: h × half-thickness / k
  eq('ch1 Bi water 3 cm', 'ch1.biW', (600 * 0.015 / 0.46).toFixed(0));
  eq('ch1 Bi still oven', 'ch1.biO', (20 * 0.015 / 0.46).toFixed(2));
  // ordering the prose relies on: steam ≤ water, pan fastest of the hot methods, low oven and bath slowest
  const T = k => Number(B['ch1.' + k]);
  ok('ch1 times: steam < water < fan < oven < low < bath; pan < water', T('steam') < T('water') && T('water') < T('fan') && T('fan') < T('oven') && T('oven') < T('low') && T('low') < T('bath') && T('pan') < T('water'));
  ok('ch1 room-temperature start saves little (< 20%)', T('room') < T('water') && T('room') > 0.8 * T('water'));
  ok('ch1 grey band: pan ≥ water > low ≈ 0', Number(B['ch1.greyPan']) >= Number(B['ch1.greyWater']) && Number(B['ch1.greyLow']) < 5);
  ok('ch1 bindings', B['ch1.alpha'] === '1.25' && B['ch1.hrad'] === '13' && B['ch1.biF'] === '1.1' && B['ch1.water'] === '14' && B['ch1.steam'] === '13' && B['ch1.pan'] === '12' && B['ch1.fan'] === '17' && B['ch1.oven'] === '25' && B['ch1.low'] === '47' && B['ch1.bath'] === '79' && B['ch1.room'] === '12' && B['ch1.greyPan'] === '53' && B['ch1.greyWater'] === '48' && B['ch1.greyLow'] === '0',
    JSON.stringify(Object.fromEntries(Object.entries(B).filter(([k]) => k.startsWith('ch1.')))));
  // stir-fry claim: a 2 mm slice takes about 1/25 of a 1 cm piece in boiling water (square law, pinned surface)
  const t1 = M.timeMin('water', 1), t02 = M.timeMin('water', 0.2);
  ok('ch1 stir-fry: 2 mm slower than the pure square law (1/25) because Bi ≈ 1', t02 / t1 > 1 / 25 && B['ch1.slice'] === (t02 * 60).toFixed(0) && B['ch1.sliceX'] === (t1 / t02).toFixed(0) && B['ch1.slice'] === '8' && B['ch1.sliceX'] === '13', `${t02 * 60} s, ratio ${t1 / t02}`);
  near('ch1 Bi of a 2 mm slice in boiling water ≈ 1.3', 600 * 0.001 / 0.46, 1.3, 0.01);
}

/* ch2: the square law and its breakdown */
{
  // pinned surface: exactly 4 by the Fourier number (series, centre, 5 → 57 °C)
  const th = (57 - 100) / (5 - 100), Fo = M.root(F => M.series('slab', Infinity, F, 0, 80) - th, 1e-4, 3);
  ok('ch2 pinned slab: time ratio for 2L is exactly 4', Math.abs((Fo * 0.02 ** 2 / a) / (Fo * 0.01 ** 2 / a) - 4) < 1e-12);
  // the one-term formula of the eq paragraph vs the series (slab and sphere), late enough for one term to dominate
  const oneTerm = (lam, C, thx) => Math.log(C / thx) / (lam * lam);
  rel('ch2 eq: slab one-term Fo vs series', oneTerm(Math.PI / 2, 4 / Math.PI, th), Fo, 0.01);
  const FoS = M.root(F => M.series('sphere', Infinity, F, 0, 80) - th, 1e-4, 3);
  rel('ch2 eq: sphere one-term Fo vs series', oneTerm(Math.PI, 2, th), FoS, 0.01);
  ok('ch2 sphere λ² is four times the slab\'s', Math.abs((Math.PI ** 2) / ((Math.PI / 2) ** 2) - 4) < 1e-12);
  // L²/α for 1.5 cm in minutes
  eq('ch2 tau3', 'ch2.tau3', (0.015 ** 2 / a / 60).toFixed(0));
  // ratio and exponent consistency
  near('ch2 exponent = log2 of the ratio (water 3→6 cm)', Number(B['ch2.eW']), Math.log2(M.timeMin('water', 6) / M.timeMin('water', 3)), 0.006);
  ok('ch2 water exponent near 2, oven well below, oven rises with thickness', Number(B['ch2.eW']) > 1.85 && Number(B['ch2.eO']) < 1.3 && Number(B['ch2.eO4']) > Number(B['ch2.eO']));
  ok('ch2 bindings', B['ch2.w1'] === '1.8' && B['ch2.w2'] === '6.4' && B['ch2.w4'] === '24' && B['ch2.wr'] === '3.5' && B['ch2.wr4'] === '3.7' && B['ch2.o1'] === '6.3' && B['ch2.o2'] === '14.5' && B['ch2.o4'] === '36' && B['ch2.or'] === '2.3' && B['ch2.or4'] === '2.5' && B['ch2.eW'] === '1.93' && B['ch2.eO'] === '1.20' && B['ch2.eO4'] === '1.50' && B['ch2.slab3'] === '14' && B['ch2.cyl3'] === '7' && B['ch2.sph3'] === '5' && B['ch2.tau3'] === '30',
    JSON.stringify(Object.fromEntries(Object.entries(B).filter(([k]) => k.startsWith('ch2.')))));
  // turkey arithmetic in the prose: 4× the weight → cube root 1.587 → square 2.52
  near('ch2 turkey: (4^(1/3))² ≈ 2.5', Math.cbrt(4) ** 2, 2.52, 0.01);
}

/* ch3: the egg */
{
  near('ch3 yolk radius fraction = cbrt(1/3)', M.yolkRho(), Math.cbrt(1 / 3), 1e-12);
  near('ch3 Williams A at the yolk edge ≈ 0.76 (recalled constant)', M.williamsA(M.yolkRho()), 0.76, 0.01);
  near('ch3 Williams A at the centre = 2 (pinned sphere C1)', M.williamsA(0), M.eigen('sphere', Infinity, 1)[0][1], 1e-12);
  near('ch3 57 g egg volume ≈ 55 ml', 57 / M.EGG.rho * 1000, 55, 0.5);
  // numerical egg vs the exact series with the same finite Biot number
  const R = M.eggR(57), Bi = M.EGGM.h * R / M.EGG.k, th = (63 - 100) / (5 - 100);
  const FoB = M.root(F => M.series('sphere', Bi, F, M.yolkRho(), 80) - th, 1e-4, 2);
  rel('ch3 soft time: solver vs series (Bi = hR/k)', M.egg().times.soft, FoB * R * R / aE, 0.01);
  // the one-term formula is the first term of the pinned series
  const one = R * R / (Math.PI ** 2 * aE) * Math.log(M.williamsA(M.yolkRho()) * (5 - 100) / (63 - 100));
  near('ch3 formula = first term of the pinned series', M.egg().formula, one, 1e-9);
  ok('ch3 order: formula < pinned series < finite-h solver', Number(B['ch3.formula']) < Number(B['ch3.pinned']) && Number(B['ch3.pinned']) < Number(B['ch3.soft']));
  ok('ch3 order soft < jammy < hard; room < fridge; small < standard < big', Number(B['ch3.soft']) < Number(B['ch3.jammy']) && Number(B['ch3.jammy']) < Number(B['ch3.hard']) && Number(B['ch3.room']) < Number(B['ch3.soft']) && Number(B['ch3.small']) < Number(B['ch3.soft']) && Number(B['ch3.soft']) < Number(B['ch3.big']));
  // size scales as the radius squared (mass^(2/3)) for a pinned surface
  const w = g => M.williams(g, 5, 100, 63);
  near('ch3 Williams time ∝ mass^(2/3)', w(70) / w(45), Math.pow(70 / 45, 2 / 3), 1e-9);
  ok('ch3 egg cannot reach 80 °C white at Everest boiling point', M.boilAtAltitude(8849) < 80 && M.boilAtAltitude(8849) > 69);
  ok('ch3 bindings', B['ch3.R'] === '2.4' && B['ch3.rho'] === '0.69' && B['ch3.A'] === '0.75' && B['ch3.soft'] === '5.6' && B['ch3.jammy'] === '8.2' && B['ch3.hard'] === '12.9' && B['ch3.formula'] === '4.3' && B['ch3.pinned'] === '4.7' && B['ch3.room'] === '4.5' && B['ch3.big'] === '6.3' && B['ch3.small'] === '4.8' && B['ch3.lhasaHard'] === '16',
    JSON.stringify(Object.fromEntries(Object.entries(B).filter(([k]) => k.startsWith('ch3.')))));
}

/* ch4: collagen against water */
{
  near('ch4 tender at 95 °C = 2.5 h (anchor)', M.tenderH(95), 2.5, 1e-9);
  near('ch4 tender at 60 °C = 48 h (anchor)', M.tenderH(60), 48, 1e-9);
  near('ch4 collagen fraction at the tender time = 0.9', M.collagenX(80, M.tenderH(80)), 0.9, 1e-12);
  // Arrhenius by hand: E/R from the two anchors, k ratio between two temperatures
  const EoR = Math.log(48 / 2.5) / (1 / 333.15 - 1 / 368.15);
  near('ch4 E/R from the two anchors', M.COLL.EoR, EoR, 1e-6);
  near('ch4 Ea in kJ/mol', Number(B['ch4.ea']), EoR * 8.314 / 1000, 0.5);
  near('ch4 Q10 at 85 °C', Number(B['ch4.q10']), Math.exp(EoR * (1 / 358.15 - 1 / 368.15)), 0.05);
  // first-order integration by Euler matches the closed form
  let X = 0; const k = M.kColl(70), dtH = 1e-3; for (let t = 0; t < 10; t += dtH) X += dtH * k * (1 - X);
  near('ch4 Euler-integrated collagen at 70 °C, 10 h', X, M.collagenX(70, 10), 1e-3);
  ok('ch4 water loss rises with temperature; tender time falls', M.weq(55) < M.weq(62) && M.weq(62) < M.weq(70) && M.tenderH(70) > M.tenderH(80) && M.tenderH(80) > M.tenderH(95));
  ok('ch4 bindings', B['ch4.t95'] === '2.5' && B['ch4.t60'] === '48' && B['ch4.t70'] === '19' && B['ch4.t80'] === '8.3' && B['ch4.t100'] === '1.7' && B['ch4.ea'] === '86' && B['ch4.q10'] === '2.2' && B['ch4.w95'] === '35' && B['ch4.w60'] === '16' && B['ch4.w70'] === '31',
    JSON.stringify(Object.fromEntries(Object.entries(B).filter(([k]) => k.startsWith('ch4.')))));
}

/* ch5: sous-vide come-up times follow the square law */
{
  const r1 = Number(B['ch5.near3']) / Number(B['ch5.near15']), r2 = Number(B['ch5.near6']) * 60 / Number(B['ch5.near3']);
  ok('ch5 doubling thickness: come-up time roughly ×3–4 each step', r1 > 2.8 && r1 < 4.2 && r2 > 2.8 && r2 < 4.2, `${r1}, ${r2}`);
  ok('ch5 bath at least five times slower than boiling water (prose: 五倍多)', Number(B['ch1.bath']) / Number(B['ch1.water']) > 5 && Number(B['ch1.bath']) / Number(B['ch1.water']) < 6);
  ok('ch5 bindings', B['ch5.near15'] === '25' && B['ch5.near3'] === '80' && B['ch5.near6'] === '4.6', JSON.stringify([B['ch5.near15'], B['ch5.near3'], B['ch5.near6']]));
}

/* ch6: carry-over */
{
  // evaporation coefficient by hand at 70 °C: hm = hc/(ρ c), vapour densities from Antoine
  const rv = T => M.vapourKPa(T) * 1000 * 0.018015 / (8.314 * (T + M.K0));
  const hm = 5 / (1.2 * 1006), hev = hm * 2.35e6 * (rv(70) - 0.5 * rv(22)) / (70 - 22);
  near('ch6 evaporative h at 70 °C', M.REST_H(70).evap, hev, 1e-9);
  near('ch6 water vapour density at 100 °C ≈ 0.59 kg/m³', rv(100), 0.598, 0.01);
  const pan = M.rest({ medium: 'pan', thickCm: 3, pull: 52 }), low = M.rest({ medium: 'low', thickCm: 3, pull: 52 });
  ok('ch6 the centre rises after pulling, more after a hard sear than a low oven', pan.rise > 0 && low.rise > 0 && pan.rise > 3 * low.rise);
  ok('ch6 without evaporation the rise is larger', M.rest({ medium: 'pan', thickCm: 3, pull: 52, evap: false }).rise > pan.rise);
  // carry-over is driven by the stored heat above the pull temperature: the mean temperature at pull exceeds the peak
  const c = M.cookTo({ R: 0.015, T0: 5, Tinf: 170, h: 150, N: 40 }, 52), meanT = c.body.energy(0) / (1050 * 3500 * 0.015);
  ok('ch6 peak below the no-loss equilibrium (mean temperature at the pull)', pan.peak < meanT && meanT > 52, `${pan.peak} vs ${meanT}`);
  ok('ch6 bindings', B['ch6.panRise'] === '12' && B['ch6.panPeak'] === '64' && B['ch6.panTp'] === '5' && B['ch6.panNo'] === '16' && B['ch6.lowRise'] === '2.3' && B['ch6.lowCook'] === '41' && B['ch6.panCook'] === '11' && B['ch6.roastRise'] === '10' && B['ch6.roastTp'] === '43' &&B['ch6.roastCook'] === '2.0' && B['ch6.hEvap'] === '38' && B['ch6.hConv'] === '11',
    JSON.stringify(Object.fromEntries(Object.entries(B).filter(([k]) => k.startsWith('ch6.')))));
}

/* ch7: boiling point */
{
  near('ch7 water boils at 100 °C at 101.325 kPa (Antoine)', M.boilAtKPa(101.325), 100, 0.05);
  near('ch7 Antoine inverts', M.vapourKPa(M.boilAtKPa(64.5)), 64.5, 1e-6);
  near('ch7 Antoine high range: 120 °C ≈ 198.5 kPa (steam tables)', M.vapourKPa(120), 198.5, 1.5);
  near('ch7 ISA at sea level', M.pressureAt(0), 101.325, 1e-9);
  // independent check with Clausius–Clapeyron (constant latent heat 2,257 kJ/kg) at Lhasa's pressure
  const cc = 1 / (1 / 373.15 - Math.log(M.pressureAt(3650) / 101.325) * 8.314 / (2257 * 18.015)) - 273.15;
  near('ch7 Lhasa boiling point vs Clausius–Clapeyron', M.boilAtAltitude(3650), cc, 1);
  // ISA by the hypsometric approximation (scale height ~8.4 km) for a sanity check
  near('ch7 ISA at 3,650 m vs exp(−h/8.4 km)', M.pressureAt(3650), 101.325 * Math.exp(-3650 / 8400), 2.5);
  near('ch7 pressure cooker 1 atm gauge ≈ 120–121 °C', M.cookerT(100), 120.5, 0.6);
  near('ch7 cooker in Lhasa uses the local pressure', M.cookerT(100, 3650), M.boilAtKPa(M.pressureAt(3650) + 100), 1e-12);
  near('ch7 cooker time in minutes = ch4 model at the cooker temperature', Number(B['ch7.cookerMin']), M.tenderH(M.cookerT(100)) * 60, 0.5);
  ok('ch7 bindings', B['ch7.p3650'] === '65' && B['ch7.b1000'] === '97' && B['ch7.b2000'] === '93' && B['ch7.b3650'] === '88' && B['ch7.b5000'] === '83' && B['ch7.b8849'] === '70' && B['ch7.cooker'] === '121' && B['ch7.cookerL'] === '114' && B['ch7.cooker70'] === '115' && B['ch7.lhasaH'] === '4.4' && B['ch7.cookerMin'] === '24' && B['ch7.lhasaSoft'] === '7.2',
    JSON.stringify(Object.fromEntries(Object.entries(B).filter(([k]) => k.startsWith('ch7.')))));
  ok('ch7 prose: Lhasa pressure under two-thirds of sea level', M.pressureAt(3650) / 101.325 < 2 / 3);
}

/* ch8: microwave as a source inside the solver */
{
  near('ch8 outer 1 cm share of one face\'s power', M.microwave().outer, (1 - Math.exp(-1)) / (1 - Math.exp(-4)), 1e-12);
  // energy: absorbed power × time ≈ heat stored + heat lost through the surface (small) + evaporation (cap)
  const P = { thickCm: 4, watts: 500, gram: 500, min: 2 }, r = M.microwave(P);
  const stored = r.body.energy(5) * 2 + r.body.evap * 2;   // two halves of the symmetric slab, per unit face area
  const area = 0.5 / (1050 * 0.04), input = 500 * 120 / area;
  rel('ch8 energy stored ≈ energy absorbed (losses to cool air are small)', stored, input, 0.03);
  ok('ch8 surface > 1 cm in > centre; thin piece heats far more at the centre', r.surface > r.at1cm && r.at1cm > r.centre && M.microwave({ thickCm: 1.5 }).centre > r.centre + 5);
  ok('ch8 bindings', B['ch8.outer'] === '64' && B['ch8.centre'] === '25' && B['ch8.at1'] === '36' && B['ch8.surf'] === '59' && B['ch8.thin'] === '38',
    JSON.stringify(Object.fromEntries(Object.entries(B).filter(([k]) => k.startsWith('ch8.')))));
}

/* ch9: D and z, lethality along the centre curve */
{
  near('ch9 7 logs at 60 °C = 26 min (anchor)', M.holdMin(60), 26, 1e-9);
  near('ch9 one z step cuts D tenfold', M.dMin(60) / M.dMin(60 + M.LETH.z), 10, 1e-9);
  near('ch9 74 °C needs about 5 s', M.holdMin(74) * 60, 26 * 60 * Math.pow(10, -14 / 5.6), 1e-9);
  // independent integration along a separately computed centre curve (trapezoid on a 1 s grid)
  const Bd = M.body({ R: 0.015, T0: 5, N: 30 }); let logs = 0, tSafe = Infinity, prev = Bd.centre();
  while (Bd.t < 3 * 3600 && tSafe === Infinity) { Bd.step(1, 60, M.MEDIA.bath.h); const c = Bd.centre(); logs += (1 / 60) * 0.5 * (1 / M.dMin(prev) + 1 / M.dMin(c)); prev = c; if (logs >= 7) tSafe = Bd.t; }
  rel('ch9 time to 7 logs at the centre (60 °C, 3 cm): page vs independent run', M.pasteurise({ bathT: 60, thickCm: 3 }).tSafe, tSafe, 0.02);
  ok('ch9 total time with come-up exceeds the hold alone, and less than come-up + hold', Number(B['ch9.safe60']) > Number(B['ch9.h60']) && Number(B['ch9.safe60']) < Number(B['ch9.near60']) + Number(B['ch9.h60']));
  ok('ch9 bindings', B['ch9.D60'] === '3.7' && B['ch9.z'] === '5.6' && B['ch9.h55'] === '3.4' && B['ch9.h60'] === '26' && B['ch9.h63'] === '7.6' && B['ch9.h65'] === '3.3' && B['ch9.h74'] === '5' && B['ch9.safe60'] === '87' && B['ch9.near60'] === '80' && B['ch9.safe65'] === '55',
    JSON.stringify(Object.fromEntries(Object.entries(B).filter(([k]) => k.startsWith('ch9.')))));
}

/* ch11: the worked example */
{
  near('ch11 scaling factor = fan-oven time ratio 5 cm / 2.5 cm to 63 °C', Number(B['ch11.ratio']), M.timeMin('fan', 5, 'slab', 5, 63) / M.timeMin('fan', 2.5, 'slab', 5, 63), 0.05);
  ok('ch11 factor sits between 2 and 4 (prose)', Number(B['ch11.ratio']) > 2 && Number(B['ch11.ratio']) < 4);
  ok('ch11 pulling at the stated temperature carries over to about 63 °C', Math.abs(M.rest({ medium: 'fan', thickCm: 5, pull: Number(B['ch11.pull']) }).peak - 63) < 1);
  ok('ch11 bindings', B['ch11.ratio'] === '2.9' && B['ch11.est'] === '75' && B['ch11.pull'] === '53' && B['ch11.peak'] === '63', JSON.stringify([B['ch11.ratio'], B['ch11.est'], B['ch11.pull'], B['ch11.peak']]));
}

/* literal model inputs quoted in the prose */
{
  const zh = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8'), en = fs.readFileSync(path.join(DIR, 'content.en.md'), 'utf8');
  for (const s of ['0.46', '600', '1,500', '35', '20', '2.5 小时', '48 小时', '26 分钟', '1 厘米']) ok(`zh prose quotes model input "${s}"`, zh.includes(s));
  for (const s of ['0.46', '600', '1,500', '35', '20', '2.5 hours', '48 hours', '26 minutes', '1 cm']) ok(`en prose quotes model input "${s}"`, en.includes(s));
  ok('model inputs match the prose: 26 min, 2.5 h, 48 h, 1 cm penetration', M.holdMin(60) === 26 && M.COLL.tTender95 === 2.5 && M.COLL.tTender60 === 48 && M.microwave().outer > 0);
}

/* copy and wiring */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('copy: zh and en have the same keys', JSON.stringify(zk) === JSON.stringify(ek));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  const lit = [...app.matchAll(/\bt\('([a-z0-9.]+)'/gi)].map(m => m[1]).filter(k => !k.endsWith('.'));
  const missing = lit.filter(k => Z[k] == null);
  ok('app.js: every literal t() key exists', missing.length === 0, missing.join(', '));
  const quoted = [...app.matchAll(/'(ui\.[a-z]+)'/g)].map(m => m[1]).filter(k => Z[k] == null);
  ok('app.js: every quoted ui key exists', quoted.length === 0, quoted.join(', '));
  const html = fs.readdirSync(path.join(DIR, 'figures')).map(f => fs.readFileSync(path.join(DIR, 'figures', f), 'utf8')).join('\n');
  const ids = [...new Set([...app.matchAll(/(?:\$\('#|getElementById\(')([A-Za-z0-9]+)/g)].map(m => m[1]))];
  const absent = ids.filter(id => id !== 'langToggle' && !new RegExp(`id="${id}"`).test(html));
  ok('app.js: every id it binds exists in a partial', absent.length === 0, absent.join(', '));
  const btnIds = [...app.matchAll(/'(c\d[A-Za-z0-9]+)'/g)].map(m => m[1]);
  const absentB = btnIds.filter(id => !new RegExp(`id="${id}"`).test(html));
  ok('app.js: every quoted control id exists', absentB.length === 0, absentB.join(', '));
}

console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
