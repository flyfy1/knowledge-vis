'use strict';
// node physics/mechanics/how-fluids-flow/tests/models.cjs            (a minute or two: it runs the flow solver)
// node physics/mechanics/how-fluids-flow/tests/models.cjs --refine   (also a finer grid, several minutes)
// Each model is compared with an exact solution, a published benchmark or a published table, not with itself.
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '..'), M = require(path.join(D, 'models.js'));
let n = 0; const bad = []; const ok = (c, m) => { n++; if (!c) bad.push(m); };
const near = (a, b, tol, m) => ok(Math.abs(a - b) <= tol, `${m}: ${a} against ${b} ± ${tol}`), rel = (a, b, r, m) => near(a, b, Math.abs(b) * r, m);
const bind = require(path.join(D, 'bindings.cjs'))(M), W = M.FLUID.water;

// 1 start-up between plates, against an independent finite-difference solution of u_t = ν u_yy
{ const N = 100, dt = 0.4 / N / N; let u = new Float64Array(N + 1); u[N] = 1; let s = 0; const want = [0.01, 0.05, 0.1, 0.2578, 0.6]; for (const T of want) { while (s < T - 1e-12) { const v = u.slice(); for (let i = 1; i < N; i++) v[i] = u[i] + dt * N * N * (u[i + 1] - 2 * u[i] + u[i - 1]); u = v; s += dt; } for (const y of [0.25, 0.5, 0.8]) near(M.couette(y, s), u[Math.round(y * N)], 0.003, `Couette start-up s=${T} y=${y}`); } }
near(M.couette(0.5, 0.0499999), M.couette(0.5, 0.0500001), 1e-5, 'the two series join'); near(M.couette(0.3, 50), 0.3, 1e-9, 'steady Couette is a straight line'); near(M.erfc(0.5), 0.4795001222, 1e-9, 'erfc(0.5), tables'); near(M.erfc(3), 2.209049700e-5, 1e-12, 'erfc(3), tables');
ok(M.shear('honey', 1).t90 < M.shear('oil', 1).t90 && M.shear('oil', 1).t90 < M.shear('air', 1).t90 && M.shear('air', 1).t90 < M.shear('water', 1).t90, 'order of catching up: honey, oil, air, water');

// 2–3 continuity and Bernoulli
{ const T = M.tap(0.3, 0.015, 0.2); rel(M.area(T.d) * T.v, M.area(0.015) * 0.3, 1e-12, 'tap keeps its flow'); const V = M.venturi({ Q: 5e-4, D2: 0.01, fric: false }); rel(V.thr.v / V.in.v, 6.25, 1e-9, 'speed ratio = area ratio');
  const e = V.pts.map(p => p.p + W.rho * p.v * p.v / 2); rel(Math.max(...e), Math.min(...e), 1e-10, 'Bernoulli sum constant'); near(V.lost, 0, 1e-6, 'full recovery without friction'); ok(M.venturi({ Q: 5e-4, D2: 0.01, fric: true }).lost > 2000, 'friction costs pressure'); ok(M.venturi({ Q: 1e-3, D2: 0.008, fric: true }).boil, 'the extreme setting boils'); ok(!M.venturi({ Q: 5e-4, D2: 0.012, fric: true }).boil, 'the default does not'); }

// 5–6 pipes
{ const o = { ...M.FLUID.oil, D: 0.02, V: 0.1 }, p = M.pipe(o); rel(M.poiseuille(0.01, p.dp, 1, o.mu), p.Q, 1e-12, 'f = 64/Re is Poiseuille'); rel(M.poiseuille(0.005, 1, 1, 1) * 16, M.poiseuille(0.01, 1, 1, 1), 1e-12, 'fourth power');
  let q = 0; const N = 2000, R = 0.01; for (let i = 0; i < N; i++) { const r = (i + 0.5) / N * R; q += p.dp / (4 * o.mu) * (R * R - r * r) * 2 * Math.PI * r * R / N; } rel(q, p.Q, 1e-5, 'parabola added up');
  // published smooth-pipe values (Prandtl–Kármán, standard tables): Re 1e4 0.0309, 1e5 0.0180, 1e6 0.0116
  rel(M.colebrook(1e4, 0), 0.0309, 0.005, 'friction 1e4'); rel(M.colebrook(1e5, 0), 0.0180, 0.005, 'friction 1e5'); rel(M.colebrook(1e6, 0), 0.0116, 0.006, 'friction 1e6'); const R1 = M.pipe(M.REY); ok(R1.Re > 12000 && R1.Re < 12500, 'Reynolds tube 1 near 12,200'); }

// 7 the flow solver
{ // a channel without the cylinder has an exact answer: the parabola
  const worst = (D, Re) => { const S = M.wake({ D, len: 6, Re, body: false, kick: 0 }); S.step(D * 600); let e = 0; for (let j = 1; j <= S.ny; j++) { const y = (j - 0.5) / S.ny; e = Math.max(e, Math.abs(S.ux[S.id(3 * D, j)] - 6 * S.Um * y * (1 - y)) / S.Um); } return e; };
  const e10 = worst(10, 20), e20 = worst(20, 20), e100 = worst(20, 100); ok(e20 < 0.001, `plane Poiseuille flow at Re 20, worst error ${e20}`); ok(e100 < 0.001, `plane Poiseuille flow at Re 100, worst error ${e100}`); ok(e10 > e20 && e10 < 0.002, `error falls with a finer grid: ${e10} to ${e20}`); console.log(`empty channel against the exact parabola: worst error ${(e20 * 100).toFixed(3)}% of the mean speed at Re 20, ${(e100 * 100).toFixed(3)}% at Re 100; ${(e10 * 100).toFixed(3)}% on a grid half as fine`);
  // peak drag is read after 80 time units: until about 70 the pressure waves of the start are still dying away
  const ref = M.BENCH.ref, A = M.wake({ Re: 20, kick: 0 }), a = M.measure(A, 40, 42); rel(a.cdMean, ref.cd20, 0.003, 'DFG 2D-1 drag'); near(a.cdMean, M.BENCH.cd20, 0.006, 'page number, drag at 20'); console.log(`cylinder Re 20: drag ${a.cdMean.toFixed(3)} (reference ${ref.cd20.toFixed(3)})`);
  const B = M.wake({ Re: 100 }), start = require(path.join(D, 'tools/start.cjs'))(B), b = M.measure(B, 80, 95); rel(b.cdMax, ref.cdMax100, 0.02, 'DFG 2D-2 peak drag'); rel(b.St, ref.st100, 0.02, 'DFG 2D-2 Strouhal number'); ok(b.clMax > 0.95 && b.clMax < 1.02, `DFG 2D-2 peak lift ${b.clMax}`); near(b.cdMax, M.BENCH.cdMax100, 0.006, 'page number, peak drag at 100'); near(b.St, M.BENCH.st100, 0.001, 'page number, Strouhal'); console.log(`cylinder Re 100: peak drag ${b.cdMax.toFixed(3)} (reference 3.22 to 3.24), peak lift ${b.clMax.toFixed(3)} (0.99 to 1.01), Strouhal ${b.St.toFixed(4)} (0.295 to 0.305)`);
  { // the flow the lab opens with is what this solver gives after 80 time units, and it carries on as if it had not been interrupted
    const G = require(path.join(D, 'start.js')), u8 = s => Buffer.from(s, 'base64'), p = u8(G.cells), q = u8(start.cells); ok(G.steps === start.steps && G.Re === 100 && p.length === q.length && p.every((v, i) => Math.abs(v - q[i]) <= 1), 'start.js is current (run tools/start.cjs)'); ok(G.H.every((h, i) => h.every((v, k) => Math.abs(v - start.H[i][k]) < 0.003)), 'start.js force curve is current');
    const C = M.wake({ Re: 100 }); C.load(p, G.steps); const c = M.measure(C, 81, 91); rel(c.cdMean, b.cdMean, 0.005, 'mean drag after loading'); rel(c.clMax, b.clMax, 0.03, 'peak lift after loading'); rel(c.St, b.St, 0.01, 'Strouhal number after loading'); console.log(`after loading the opening flow: mean drag ${c.cdMean.toFixed(3)} (uninterrupted ${b.cdMean.toFixed(3)}), Strouhal ${c.St.toFixed(4)}`); }
  { const S = M.wake({ Re: 120 }); S.step(12000); ok(isFinite(S.cd()) && S.cd() > 2.5 && S.cd() < 4, `still stable at Re 120, past the end of the slider: ${S.cd()}`); }
  const amp = Re => { const S = M.wake({ Re }), m = M.measure(S, 70, 76), S2 = M.measure(S, 90, 96); return [(m.clMax - m.clMin) / 2, (S2.clMax - S2.clMin) / 2]; };
  const lo = amp(45), hi = amp(50); ok(lo[1] < lo[0] && lo[1] < 0.02, `sway dies at 45: ${lo}`); ok(hi[1] > 0.03 && hi[1] > hi[0] * 0.9, `sway lasts at 50: ${hi}`); console.log(`sway of the side force after 90 time units: ${lo[1].toExponential(1)} at Re 45, ${hi[1].toFixed(3)} at Re 50`);
  if (process.argv.includes('--refine')) { const F = M.measure(M.wake({ Re: 100, D: 40, len: 12, Um: 1 / 20 }), 60, 75); console.log('finer grid', F); ok(Math.abs(F.cdMax - 3.22) < Math.abs(b.cdMax - 3.22), 'a finer grid is closer to the reference'); ok(Math.abs(F.St - ref.st100) < Math.abs(b.St - ref.st100), 'and so is its Strouhal number'); } }

// 8 falling
{ for (const [d, v] of M.GK) if (d >= 0.2 && d <= 1.4) rel(M.fall('rain', d / 1e3).v, v, 0.04, `Gunn and Kinzer ${d} mm`); const big = M.fall('rain', 4.8e-3).v / 9.07 - 1; ok(big > 0.2 && big < 0.3, `4.8 mm drop ${big}`);
  const f = M.fall('rain', 1e-5); rel(f.v, f.stokes, 0.01, 'fog is Stokes'); near(M.cdSphere(1), 27.1, 0.6, 'sphere drag at Re 1 (standard curve about 27)'); near(M.cdSphere(100), 1.09, 0.03, 'sphere drag at Re 100 (about 1.09)'); for (const R of [1e3, 1e4, 1e5, 3e5]) ok(M.cdSphere(R) > 0.38 && M.cdSphere(R) < 0.52, `sphere drag about 0.4 to 0.5 at ${R}`); ok(M.cdSphere(4e5) < 0.12, 'drag crisis');
  const dr = M.drop('rain', 1e-5), tau = (998.2 + 0.602) * 1e-10 / (18 * M.FLUID.air.mu); rel(dr.t95, tau * Math.log(20), 0.02, 'approach to terminal speed, exact for Stokes drag'); }

// 9 plate
near(M.BL.s, 0.332057, 2e-6, 'Blasius wall slope'); near(M.BL.e99, 4.91, 0.01, 'Blasius 99% thickness'); near(M.BL.at(2), 0.62977, 2e-4, 'Blasius profile at 2, Howarth table'); rel(0.075 / Math.pow(Math.log10(2.587e6) - 2, 2), 3.852e-3, 5e-4, 'ITTC 1957 worked example'); ok(M.plate('water', 7, 300).Re > 2e9 && M.plate('water', 7, 300).Re < 2.2e9, 'the ship: about 2 billion');

// 10 and the words
near(M.eddies(1e4).cells, 1e9, 1, 'a billion cells at Re 1e4'); near(M.eddies(1e4).ratio, 1000, 1e-6, 'eddy sizes 1000 : 1');
const zh = fs.readFileSync(path.join(D, 'content.zh.md'), 'utf8'), en = fs.readFileSync(path.join(D, 'content.en.md'), 'utf8');
for (const [id, v] of Object.entries({ 'ch1.cardH': '1.9', 'ch1.nuRatio': '15', 'ch2.d': '5.8', 'ch3.ideal': '19.7', 'ch5.needle': '11', 'ch5.needle2': '177', 'ch6.tap': '15,000', 'ch6.rey': '12,200', 'ch7.st': '0.30', 'ch7.err': '1.5', 'ch8.fog': '3', 'ch8.over': '27', 'ch9.ship': '48' })) ok(bind[id] === v, `prose ${id}: ${bind[id]}, expected ${v}`);
for (const id of Object.keys(bind)) ok(zh.includes(`{=${id}}`) && en.includes(`{=${id}}`), `both languages use ${id}`);
ok(M.FLUID.honey.mu / W.mu > 1e4, 'honey more than ten thousand times water'); near(W.mu / M.FLUID.air.mu, 50, 7, 'air about a fiftieth'); near(M.FLUID.oil.mu, 0.084, 0.006, 'olive oil at 20 °C, handbook'); ok(Math.sqrt(2 * 9.81 * 1000) > 100, 'a drop from 1 km without air'); near(M.pipe({ ...M.FLUID.honey, D: 0.015, V: 0.01 }).Re * 1e6, 11300, 200, 'honey in a pipe'); near(0.01 * 0.01 / W.nu, 100, 1, '1 cm cylinder at 1 cm/s is Re 100');
{ const T = fs.readFileSync(path.join(D, 'figures/tbl-mu.html'), 'utf8'); for (const k of ['air', 'water', 'oil', 'honey']) { const m = M.FLUID[k].mu; ok(T.includes(`data-i18n="ch1.t.${k}"></td><td>${M.sig(m * 1000, 3)}</td><td>${M.sig(m / W.mu, 2)}</td>`), `viscosity table, ${k}`); } }
const pj = JSON.parse(fs.readFileSync(path.join(D, 'page.json'))), rg = JSON.parse(fs.readFileSync(path.join(D, 'REGISTRY.json'))); ok(!('status' in pj), 'no status before registration'); ok(rg.concepts.length === 7, 'six concepts and the frontier'); for (const l of ['zh', 'en']) { const t = l === 'zh' ? zh : en; ok(t.includes(`# ${rg.title[l]} {#hero}`), `${l} title matches`); ok(t.includes(`desc: ${rg.desc[l]}\n`), `${l} description matches`); }
if (bad.length) { console.error(bad.map(b => 'FAIL ' + b).join('\n')); console.log(`${n - bad.length}/${n} model checks passed`); process.exit(1); } console.log(`${n}/${n} model checks passed`);
