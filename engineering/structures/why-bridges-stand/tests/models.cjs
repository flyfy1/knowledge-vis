'use strict';
// Pins the page's models against closed forms, independent derivations and numerical checks, and the prose numbers
// ({=…} bindings and literal model inputs) against independent recomputation. Also: copy parity, no hand-typed
// Chinese in index.html outside pre-fill, every literal key app.js uses exists, registry shape.
// Run: node engineering/structures/why-bridges-stand/tests/models.cjs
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
const zh = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8');

/* ch1: truss */
{
  for (const type of ['pratt', 'howe']) for (const [d, P, k] of [[0, 100, 3], [20, 150, 1], [35, 0, 2], [0, 80, 5]]) {
    const r = M.trussSolve({ type }, M.trussLoads({}, d, P, k)), tag = `${type} d=${d} P=${P} k=${k}`;
    ok(`ch1 determinate: equations = unknowns (${tag})`, r.eqs === r.unknowns && r.eqs === 2 * r.g.J.length);
    ok(`ch1 every joint balances (${tag})`, r.residual < 1e-9, r.residual);
    // global equilibrium: reactions carry the total load; moments about the left support
    const tot = 5 * d + P, L = 60;
    near(`ch1 vertical reactions sum to the load (${tag})`, r.R.y0 + r.R.yN, tot, 1e-9);
    near(`ch1 moment about the left support (${tag})`, r.R.yN * L, d * (10 + 20 + 30 + 40 + 50) + P * 10 * k, 1e-8);
    near(`ch1 no horizontal reaction under vertical loads (${tag})`, r.R.x0, 0, 1e-9);
    // method of sections: a bottom-chord member in panel i (from bottom i to i+1) whose diagonal meets the top chord at top i
    // carries M(x_i)/h when cut, if the diagonal runs from top i; check for Pratt left half and Howe right half
    const mom = x => { let m = r.R.y0 * x; for (let j = 1; j < 6; j++) if (j * 10 < x) m -= (d + (j === k ? P : 0)) * (x - j * 10); return m; };
    for (const m of r.mem.filter(mm => mm.kind === 'top')) {
      const xa = r.g.J[m.a].x, xb = r.g.J[m.b].x;
      // top chord from top i to top i+1: moment about the bottom joint under the far end of the diagonal of that panel
      const cand = [xa, xb].map(x => -mom(x) / 8);
      ok(`ch1 top chord equals −M/h at one panel end (${tag}, ${xa}–${xb})`, cand.some(v => Math.abs(v - m.F) < 1e-8), `${m.F} vs ${cand}`);
    }
  }
  const p = M.trussSolve({}, M.trussLoads({}, 0, 100, 3)), h = M.trussSolve({ type: 'howe' }, M.trussLoads({}, 0, 100, 3));
  ok('ch1 Pratt: diagonals in tension, verticals pushed; Howe: diagonals in compression, verticals pulled',
    p.mem.filter(m => m.kind === 'diag').every(m => m.F > 0) && h.mem.filter(m => m.kind === 'diag').every(m => m.F < 0)
    && p.mem.filter(m => m.kind === 'vert').every(m => m.F <= 0) && h.mem.filter(m => m.kind === 'vert').every(m => m.F > 0));
  ok('ch1 Howe: the largest chord force moves from the top chord to the bottom chord',
    Math.abs(Math.max(...h.mem.filter(m => m.kind === 'bot').map(m => m.F)) - 187.5) < 1e-9 && Math.abs(Math.max(...h.mem.filter(m => m.kind === 'top').map(m => -m.F)) - 125) < 1e-9);
  near('ch1 midspan top chord = PL/(4h)', Math.max(...p.mem.filter(m => m.kind === 'top').map(m => -m.F)), 100 * 60 / 4 / 8, 1e-9);
  near('ch1 diagonal = shear × length/height', Math.max(...p.mem.filter(m => m.kind === 'diag').map(m => m.F)), 50 * Math.hypot(10, 8) / 8, 1e-9);
  ok('ch1 the zero-force members are verticals', p.mem.filter(m => m.F === 0).every(m => m.kind === 'vert'));
  { // the middle vertical is zero although the truck is under it: its top joint holds only the two collinear top chords
    const v3 = p.mem.find(m => m.kind === 'vert' && m.a === 3), topJ = v3.b, at = p.mem.filter(m => m.a === topJ || m.b === topJ);
    ok('ch1 middle vertical zero; its top joint has no diagonal', v3.F === 0 && at.length === 3 && at.every(m => m.kind !== 'diag'));
    const outer = p.mem.filter(m => m.kind === 'vert' && (m.a === 1 || m.a === 5));
    ok('ch1 outer zero verticals sit on unloaded bottom joints', outer.every(m => m.F === 0)); }
  { // truck at joint 1: vertical 1 lifts the whole truck, the diagonals change sign across the load
    const q = M.trussSolve({}, M.trussLoads({}, 0, 100, 1)), v1 = q.mem.find(m => m.kind === 'vert' && m.a === 1);
    near('ch1 truck at joint 1: vertical 1 in tension 100 kN', v1.F, 100, 1e-9);
    const dg = q.mem.filter(m => m.kind === 'diag');
    ok('ch1 truck at joint 1: left diagonals in compression, right in tension (mixed)', dg.some(m => m.F < -1) && dg.some(m => m.F > 1));
    near('ch1 truck at joint 1: T1–B2 diagonal = −(shear right of the load) × length/height', dg[0].F, -(100 / 6) * Math.hypot(10, 8) / 8, 1e-9);
    ok('ch1 binding v1', B['ch1.v1'] === '100');
    const dl = M.trussSolve({}, M.trussLoads({}, 20, 100, 3));
    ok('ch1 dead load puts the outer Pratt verticals in tension', dl.mem.filter(m => m.kind === 'vert' && (m.a === 1 || m.a === 5)).every(m => m.F > 0)); }
  ok('ch1 bindings', B['ch1.j'] === '12' && B['ch1.m'] === '21' && B['ch1.eq'] === '24' && B['ch1.R'] === '50' && B['ch1.top'] === '187.5' && B['ch1.bot'] === '125' && B['ch1.diag'] === '80' && B['ch1.zero'] === '3',
    ['j', 'm', 'eq', 'R', 'top', 'bot', 'diag', 'zero'].map(k => B['ch1.' + k]).join());
  ok('ch1 inputs as stated: 6 panels of 10 m, 8 m high, 100 kN', M.TRUSS.N === 6 && M.TRUSS.a === 10 && M.TRUSS.h === 8 && zh.includes('6 格，每格宽 10 米、高 8 米') && zh.includes('100 kN 的卡车'));
}

/* ch2: beam */
{
  // second moments by numerical integration of y² over thin horizontal strips
  const Inum = s => { const N = 40000; let I = 0, A = 0; const H = s.kind === 'rect' ? s.h : s.H;
    for (let i = 0; i < N; i++) { const y = -H / 2 + (i + 0.5) * H / N; let b; if (s.kind === 'rect') b = s.b; else b = Math.abs(y) > H / 2 - s.tf ? s.bf : s.tw; I += b * y * y * H / N; A += b * H / N; } return { I, A }; };
  for (const k of ['sq', 'tall', 'ibeam']) {
    const s = M.section(M.SECTIONS[k]), q = Inum(M.SECTIONS[k]);
    near(`ch2 I by strips (${k})`, q.I / s.I, 1, 1e-4); near(`ch2 area 10,000 mm² (${k})`, s.A, 10000, 1e-6);
  }
  // deflection: integrate M/EI twice numerically with y(0) = y(L) = 0, compare with the closed form
  for (const a of [3, 1, 4.5]) {
    const o = { a }, I = M.section(M.SECTIONS.ibeam).I, L = 6000, N = 6000, h = L / N, E = M.STEEL.E;
    const kap = x => M.moment(x / 1000, o) * 1e6 / (E * I); // 1/mm
    let th = 0, y = 0; const ys = [0];
    for (let i = 0; i < N; i++) { const x = (i + 0.5) * h; th += kap(x) * h; y += th * h; ys.push(y); }
    // y'' = M/EI, deflection downwards = −(y − line through ends)
    const corr = i => -(ys[i] - ys[N] * i / N);
    near(`ch2 numerical deflection at midspan a=${a}`, corr(N / 2), M.deflect(3, o, I), 1e-3 * M.deflect(3, o, I));
  }
  near('ch2 central load: PL³/48EI', M.deflect(3, {}, M.section(M.SECTIONS.sq).I), 50e3 * Math.pow(6000, 3) / (48 * 200000 * 1e8 / 12), 1e-9);
  // moment: the slope of the moment diagram is the shear
  for (const x of [1, 2.5, 4]) near(`ch2 dM/dx = V at ${x}`, (M.moment(x + 1e-6) - M.moment(x - 1e-6)) / 2e-6, M.shear(x), 1e-5);
  ok('ch2 bindings', B['ch2.M'] === '75' && B['ch2.M1'] === '41.7' && B['ch2.sSq'] === '450' && B['ch2.sTall'] === '225' && B['ch2.sIb'] === '60.9' && B['ch2.iRatio'] === '29.6' && B['ch2.dSq'] === '135' && B['ch2.dIb'] === '4.6',
    ['M', 'M1', 'sSq', 'sTall', 'sIb', 'iRatio', 'dSq', 'dIb'].map(k => B['ch2.' + k]).join());
  ok('ch2 inputs: 6 m, 50 kN, 355 MPa, 100 cm²', M.BEAM.L === 6 && M.BEAM.P === 50 && M.STEEL.fy === 355 && zh.includes('50 kN 的力压在 6 米梁的正中间') && zh.includes('100 cm²'));
}

/* ch3: column */
{
  near('ch3 finite-difference eigenvalue of −y″ = μy is π²', M.fdEigen(400), Math.PI * Math.PI, 2e-3);
  const c = M.column();
  near('ch3 Euler load by hand', c.Pcr, Math.PI ** 2 * 200000 * (Math.PI * 50 ** 4 / 64) / 3000 ** 2 / 1000, 1e-9);
  near('ch3 fixed–fixed is 4×, cantilever ¼', M.column({ K: 0.5 }).Pcr / c.Pcr, 4, 1e-12); near('ch3 cantilever', M.column({ K: 2 }).Pcr / c.Pcr, 0.25, 1e-12);
  // Perry: at Pfail the edge stress equals fy (independent evaluation by bisection)
  for (const L of [0.5, 1, 2, 3, 5]) {
    const q = M.column({ L }), e0 = L * 1000 / 1000, S = q.I / 25;
    const edge = P => P * 1000 / q.A + P * 1000 * e0 / (1 - P / q.Pcr) / S;
    let lo = 0, hi = Math.min(q.Pcr, q.Py) * 0.999999; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (edge(m) < 355) lo = m; else hi = m; }
    near(`ch3 Perry load by bisection L=${L}`, q.Pfail, lo, 1e-6 * q.Py);
    ok(`ch3 real capacity below both limits L=${L}`, q.Pfail < Math.min(q.Pcr, q.Py));
  }
  near('ch3 bow at half the Euler load doubles', M.bow({}, 0.5 * c.Pcr) / M.bow({}, 0), 2, 1e-12);
  near('ch3 bow at 90% is ×10', M.bow({}, 0.9 * c.Pcr) / M.bow({}, 0), 10, 1e-9);
  ok('ch3 short bar crushes, long bar buckles', M.column({ L: 0.5 }).mode === 'crush' && c.mode === 'buckle');
  ok('ch3 bindings', B['ch3.lamC'] === '75' && B['ch3.lam'] === '240' && B['ch3.pcr'] === '67.3' && B['ch3.py'] === '697' && B['ch3.share'] === '10' && B['ch3.pcrFix'] === '269' && B['ch3.pcrCan'] === '16.8' && B['ch3.pf'] === '64.0',
    ['lamC', 'lam', 'pcr', 'py', 'share', 'pcrFix', 'pcrCan', 'pf'].map(k => B['ch3.' + k]).join());
}

/* ch4: cables and arches */
{
  // a chain of 400 links found by shooting lies on the catenary
  for (const nn of [0.1, 0.3]) { const pts = M.chainRelax(400, nn); let e = 0; for (const [x, y] of pts) e = Math.max(e, Math.abs(-y - M.catenaryY(x, nn))); ok(`ch4 discrete chain on the catenary n=${nn}`, e < 1e-4, e); }
  // a funicular polygon of equal hanger loads has its vertices on the parabola
  { const H = 1 / (8 * 0.1), k = 50; let y = 0, V = 0.5 - 0.5 / k, e = 0; for (let i = 0; i < k; i++) { const x0 = i / k; y += V / H / k; V -= 1 / k; const x = x0 + 1 / k; if (i < k - 1) e = Math.max(e, Math.abs(y - M.parabolaY(x, 0.1) * 1)); }
    ok('ch4 hanger loads lie on the parabola', e < 0.01, e); }
  near('ch4 H = wL²/(8f) at n = 1/10', M.cable(0.1, 'deck').H, 1.25, 1e-12);
  near('ch4 T = √(H² + (wL/2)²)', M.cable(0.1, 'deck').T, Math.hypot(1.25, 0.5), 1e-12);
  // catenary: H = w·a and slope at the end = sinh(1/(2a))
  { const a = M.catA(0.1), cb = M.cable(0.1, 'self'); near('ch4 catenary V/H = sinh(L/2a)', cb.V / cb.H, Math.sinh(0.5 / a), 1e-12); near('ch4 catenary sag', a * (Math.cosh(0.5 / a) - 1), 0.1, 1e-9); }
  near('ch4 parabolic arch carries no moment', M.archMaxM(0.25, 'parabola'), 0, 1e-12);
  ok('ch4 circular arch bends; flatter rise ⇒ bigger thrust', M.archMaxM(0.25, 'circle') > 0.005 && M.cable(0.05, 'deck').H === 2 * M.cable(0.1, 'deck').H);
  ok('ch4 bindings', B['ch4.H10'] === '1.25' && B['ch4.T10'] === '1.35' && B['ch4.H20'] === '2.5' && B['ch4.gap10'] === '0.3' && B['ch4.mCir'] === '0.0078' && B['ch4.mCirPct'] === '6',
    ['H10', 'T10', 'H20', 'gap10', 'mCir', 'mCirPct'].map(k => B['ch4.' + k]).join());
}

/* ch5: scaling */
{
  near('ch5 beam formula vs integrated self-weight moment', M.beamSelfStressNumeric(150), M.beamSelfStress(150), 1e-3);
  near('ch5 doubling the size doubles the self-weight stress', M.beamSelfStress(200) / M.beamSelfStress(100), 2, 1e-12);
  near('ch5 cable: σ = ρgL√(1/(64n²)+¼)', M.cableSelfStress(1000), 7850 * 9.81 * 1000 * Math.hypot(1.25, 0.5) / 1e6, 1e-9);
  near('ch5 steel breaking length 1770 MPa / ρg', M.breakingLength(), 1770e6 / (7850 * 9.81), 1e-6);
  ok('ch5 1,770 is about five times 355 (the law in the prose)', Math.round(1770 / 355) === 5);
  ok('ch5 bindings', B['ch5.bmax'] === '205' && B['ch5.b100'] === '49' && B['ch5.blSteel'] === '23' && B['ch5.cmax'] === '7.8' && B['ch5.blCf'] === '159',
    ['bmax', 'b100', 'blSteel', 'cmax', 'blCf'].map(k => B['ch5.' + k]).join());
  ok('ch5 inputs: depth L/20, sag 1/10, 1.5 and 2.2', M.SC.k === 20 && M.SC.n === 0.1 && Math.abs(M.MAT.steel.beam - 355 / 1.5) < 1e-12 && Math.abs(M.MAT.steel.wire - 1770 / 2.2) < 1e-12);
}

/* ch6: dynamics */
{
  const P = M.FOOT, w = 2 * Math.PI * P.f, K = P.M * w * w;
  near('ch6 resonant amplification 1/(2ζ)', M.sdofAmp(P.f, 1) * K, 1 / (2 * P.z), 1e-9);
  // the 2-DOF closed form against direct time integration
  { const mu = 0.02, dh = M.denHartog(mu), m2 = mu * P.M, w2 = w * dh.fr, K2 = m2 * w2 * w2, C1 = 2 * P.z * P.M * w, C2 = 2 * dh.z * m2 * w2, F = 1000, fs = 1.95, wf = 2 * Math.PI * fs;
    let x1 = 0, v1 = 0, x2 = 0, v2 = 0, peak = 0; const dt = 1e-4;
    for (let i = 0; i < 2e6; i++) { const tt = i * dt, f = F * Math.sin(wf * tt);
      const a1 = (f - C1 * v1 - K * x1 - C2 * (v1 - v2) - K2 * (x1 - x2)) / P.M, a2 = (C2 * (v1 - v2) + K2 * (x1 - x2)) / m2;
      v1 += a1 * dt; x1 += v1 * dt; v2 += a2 * dt; x2 += v2 * dt; if (tt > 160) peak = Math.max(peak, Math.abs(x1)); }
    near('ch6 TMD amplitude: closed form = time integration', peak, M.tmdAmp(fs, F, { mu }), 0.01 * peak); }
  near('ch6 random phases add as √N', M.walkersAcc(10, false) / M.walkersAcc(1, false), Math.sqrt(10), 1e-12);
  near('ch6 Den Hartog tuning 1/(1+μ)', M.denHartog(0.02).fr, 1 / 1.02, 1e-15);
  // lateral: the RK4 run decays/grows at the rate of the effective damping
  for (const N of [100, 250]) { const r = M.latRun(N, 60), ze = M.latDamping(N); let pk = 0; for (const [s, x] of r.pts) if (s > 58.95) pk = Math.max(pk, Math.abs(x));
    near(`ch6 lateral envelope matches e^(−ζωt) N=${N}`, pk, Math.exp(-ze * 2 * Math.PI * 60), 0.03 * pk); }
  near('ch6 critical number 8πζfM/k', M.latCritical(), 8 * Math.PI * 0.01 * 1 * 200000 / 300, 1e-9);
  near('ch6 damping is zero at the critical number', M.latDamping(M.latCritical()), 0, 1e-15);
  ok('ch6 bindings', B['ch6.a1'] === '0.23' && B['ch6.a10r'] === '0.74' && B['ch6.a10s'] === '2.3' && B['ch6.tune'] === '98' && B['ch6.cut'] === '5.7' && B['ch6.ncrit'] === '168' && B['ch6.z150'] === '0.10' && B['ch6.z250'] === '−0.49' && B['ch6.x250'] === '6.4',
    ['a1', 'a10r', 'a10s', 'tune', 'cut', 'ncrit', 'z150', 'z250', 'x250'].map(k => B['ch6.' + k]).join());
  ok('ch6 inputs as stated', P.M === 60000 && P.f === 2 && P.z === 0.01 && P.F1 === 280 && zh.includes('模态质量 60 吨、频率 2.0 Hz、阻尼比 1%') && M.LAT.M === 200000 && M.LAT.k === 300 && zh.includes('模态质量 200 吨、频率 1.0 Hz、阻尼比 1%'));
}

/* ch7: reliability and fatigue */
{
  // lognormal–lognormal closed form against Monte Carlo-free numerical integration
  const P = { gamma: 2, vR: 0.1, vS: 0.25 }, R = M.lnParams(2, 0.1), S = M.lnParams(1, 0.25);
  let pf = 0; const N = 200000, a = 0.01, b = 8, h = (b - a) / N; for (let i = 0; i < N; i++) { const s = a + (i + 0.5) * h; pf += M.lnPdf(s, S) * M.lnCdf(s, R) * h; }
  near('ch7 closed-form β vs numerical integration', M.pFail(P).pf, pf, 1e-3 * pf);
  near('ch7 Φ(−3.8)', M.Phi(-3.8), 7.2348e-5, 2e-8);
  // Gumbel parameters reproduce the mean and CoV
  { const g = M.gumParams(1, 0.25); near('ch7 Gumbel mean', g.u + 0.5772156649 * g.b, 1, 1e-12); near('ch7 Gumbel sd', g.b * Math.PI / Math.sqrt(6), 0.25, 1e-12); }
  ok('ch7 heavier tail ⇒ more failures at γ = 2.5', M.pFail({ gamma: 2.5, tail: 'gum' }).pf > 2 * M.pFail({ gamma: 2.5 }).pf);
  near('ch7 100-year event within 100 years', M.exceedOnce(100, 100), 1 - Math.pow(0.99, 100), 1e-15);
  near('ch7 slope 3: double the range, an eighth of the cycles', M.snCycles(60, 71) / M.snCycles(120, 71), 8, 1e-9);
  near('ch7 0.737 ≈ (2/5)^(1/3), so both branches meet near 5 million', M.snCycles(0.737 * 71, 71), 5e6, 5e3);
  ok('ch7 bindings', B['ch7.pf2'] === '0.34%' && B['ch7.one2'] === '290' && B['ch7.pf25'] === '0.020%' && B['ch7.pf25g'] === '0.053%' && B['ch7.gumX'] === '2.7' && B['ch7.ex100'] === '63'
    && B['ch7.life'] === '17' && B['ch7.life120'] === '1.7' && B['ch7.life30'] === '553' && B['ch7.n60'].zh === '331 万' && B['ch7.n120'].zh === '41 万',
    ['pf2', 'one2', 'pf25', 'pf25g', 'gumX', 'ex100', 'life', 'life120', 'life30'].map(k => B['ch7.' + k]).join());
  ok('ch7 inputs as stated', M.REL.gamma === 2 && M.REL.vS === 0.25 && M.REL.vR === 0.1 && M.FAT.C === 71 && M.FAT.ds === 60 && M.FAT.perDay === 2000 && zh.includes('β = 3.8，对应约万分之 0.7'));
}

/* copy and markup hygiene */
{
  const kz = Object.keys(Z).sort(), ke = Object.keys(E).sort();
  ok('copy keys zh = en', kz.join() === ke.join());
  const pj = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  ok('page.json status live (registered in w3)', pj.status === 'live');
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
  ok('frontier has an application edge from a teaching concept', (reg.proposedEdges || []).some(e => /^[a-z-]+>structures-frontier:application$/.test(e)));
  const forbid = ['应力应变', '共振', 'resonance', 'stress-strain'];
  ok('no forbidden aliases', reg.concepts.every(c => ![...c.aliases.zh, ...c.aliases.en].some(a => forbid.includes(a.toLowerCase()))));
  ok('nine labs in the page, as the desc says', (raw.match(/<figure class="lab"/g) || []).length === 9 && zh.includes('九个可以动手的模型'));
  ok('at least six diagrams', (raw.match(/<figure class="dia"/g) || []).length >= 6);
}

console.log(`${n - fails}/${n} model checks passed`);
if (fails) process.exit(1);
