'use strict';
// Pins the page's models by closed forms, brute-force integration and independent recomputation, and the prose
// numbers ({=…} bindings and the literal model inputs quoted in the prose) against them. The physical constants
// themselves are typical values recalled from memory (BRIEF.md); these checks pin the logic, not the constants.
// Also: copy parity, every literal key app.js uses exists, every id app.js binds exists in a partial.
// Run: node tech/medical/how-we-see-inside-the-body/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const binds = (name, map) => { const bad = Object.entries(map).filter(([k, v]) => B[k] !== v); ok(name, bad.length === 0, bad.map(([k, v]) => `${k} = ${JSON.stringify(B[k])}, expected ${v}`).join('; ')); };
const zh = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8'), en = fs.readFileSync(path.join(DIR, 'content.en.md'), 'utf8');

/* ch1: Beer–Lambert */
{
  // table points are returned exactly; interpolation is linear in log–log between them
  M.MU_E.forEach((e, i) => near(`ch1 μ/ρ(bone, ${e}) is the table value`, M.massMu('bone', e), M.MAT.bone.mu[i], 1e-12));
  const e = 45, a = Math.log(40), b = Math.log(50), u = (Math.log(e) - a) / (b - a);
  near('ch1 log–log interpolation at 45 keV', Math.log(M.massMu('soft', e)), Math.log(0.268) + u * (Math.log(0.227) - Math.log(0.268)), 1e-12);
  // layers multiply: transmit(A+B) = transmit(A)·transmit(B), order does not matter
  near('ch1 layers multiply', M.transmit([['soft', 7], ['bone', 1.3]], 70), M.transmit([['soft', 7]], 70) * M.transmit([['bone', 1.3]], 70), 1e-15);
  near('ch1 order of layers does not matter', M.transmit([['bone', 1.3], ['soft', 7]], 70), M.transmit([['soft', 7], ['bone', 1.3]], 70), 1e-15);
  // brute force: slice 20 cm into 20,000 slabs, each removing μ·dx (first order) — converges to e^(−μx)
  { let I = 1; const mu = M.mu('soft', 60), dx = 20 / 20000; for (let i = 0; i < 20000; i++) I *= 1 - mu * dx; near('ch1 slab-by-slab attenuation → exponential', I, M.xray().soft, 2e-5); }
  near('ch1 half-value layer halves the beam', M.transmit([['soft', M.halfValue('soft', 60)]], 60), 0.5, 1e-12);
  // contrast falls as energy rises across the diagnostic range
  ok('ch1 bone contrast decreases with energy 20→150 keV', (() => { let p = 2; for (let E = 20; E <= 150; E += 5) { const c = M.xray({ E }).boneContrast; if (c > p + 1e-12) return false; p = c; } return true; })());
  // the depth profile ends at the path's transmission
  for (const p of ['soft', 'bone', 'lung']) near(`ch1 profile at full depth = ${p} transmission`, M.xray().at(p, M.XRAY.body), M.xray()[p], 1e-12);
  // independent recomputation of the bound numbers
  const muS = 0.206 * 1.05, muB = 0.315 * 1.92;
  near('ch1 soft 20 cm at 60 keV by hand', M.xray().soft, Math.exp(-muS * 20), 1e-12);
  near('ch1 bone contrast at 60 keV by hand', M.xray().boneContrast, 1 - Math.exp(-(muB - muS)), 1e-12);
  ok('ch1 prose inputs: 60 keV, 20 cm, 1 cm bone, 10 cm lung', M.XRAY.E === 60 && M.XRAY.body === 20 && M.XRAY.bone === 1 && M.XRAY.lung === 10);
  binds('ch1 bindings', { 'ch1.soft': '1.3', 'ch1.hvl': '3.2', 'ch1.con': '32', 'ch1.con30': '88', 'ch1.soft30': '0.04', 'ch1.con100': '16', 'ch1.lung': '5.1', 'ch1.mammo': '1.4', 'ch1.fat20': '27', 'ch1.fat60': '3.8' });
}

/* ch2: Radon transform and reconstruction */
{
  // exact projection vs numerical line integral of the phantom (midpoint rule, 20,000 steps)
  for (const [th, s] of [[0, 0], [0.4, 0.3], [1.3, -0.5], [2.6, 0.12]]) {
    const N = 20000, L = 1.5; let a = 0;
    for (let i = 0; i < N; i++) { const u = -L + (i + 0.5) * 2 * L / N; a += M.phantomAt(s * Math.cos(th) - u * Math.sin(th), s * Math.sin(th) + u * Math.cos(th)) * 2 * L / N; }
    near(`ch2 projection(${th}, ${s}) = line integral of the phantom`, M.projection(th, s), a, 2e-3);
  }
  // a disc: the projection is 2√(r² − s²)
  near('ch2 disc projection closed form', M.projection(0.7, 0.3, M.DISC), 2 * Math.sqrt(0.36 - 0.09), 1e-12);
  // ramp kernel: zero response at zero frequency (sum ≈ 0 for a long kernel)
  { const g = M.ctGeometry(), h = M.rampKernel(2001, g.ds); let s = 0; for (const v of h) s += v; ok('ch2 ramp kernel sums to ≈ 0 (no DC)', Math.abs(s * g.ds * g.ds) < 1e-3, s * g.ds * g.ds); }
  const disc = M.ctRecon({ K: 180, filter: true, ells: M.DISC }), nn = M.CT.n;
  near('ch2 FBP recovers a uniform disc at the centre', disc.img[(nn / 2) * nn + nn / 2], 1, 0.02);
  const KS = [1, 2, 3, 4, 6, 8, 12, 16, 24, 32, 45, 60, 90, 180];
  const fbp = KS.map(K => M.ctRecon({ K, filter: true }).rms), bp = KS.map(K => M.ctRecon({ K, filter: false }).rms);
  ok('ch2 plain back-projection plateaus (8 → 180 angles changes < 0.01)', Math.abs(bp[KS.indexOf(8)] - bp[KS.indexOf(180)]) < 0.01, bp.join());
  ok('ch2 FBP error falls as angles are added (from 4 angles on)', fbp.slice(3).every((v, i, a) => i === 0 || v <= a[i - 1] + 1e-3), fbp.join());
  ok('ch2 FBP is worse than plain BP with 1–4 angles, better with 180', fbp[0] > bp[0] && fbp[3] > bp[3] && fbp[13] < bp[13] / 2);
  near('ch2 crossing angle count derived from the runs', Number(B['ch2.cross']), KS[fbp.findIndex((v, i) => v < bp[i])], 0);
  binds('ch2 bindings', { 'ch2.bp': '0.21', 'ch2.bp8': '0.21', 'ch2.fbp1': '0.99', 'ch2.fbp4': '0.41', 'ch2.fbp32': '0.11', 'ch2.fbp180': '0.08', 'ch2.cross': '16', 'ch2.disc': '1.00', 'ch2.n': '96', 'ch2.hu': '1,900' });
}

/* ch3: echoes */
{
  for (const [a, b] of [['fat', 'liver'], ['liver', 'bone'], ['liver', 'air']]) {
    near(`ch3 reflection symmetric ${a}/${b}`, M.reflect(a, b), M.reflect(b, a), 1e-15);
    ok(`ch3 reflection in [0, 1] ${a}/${b}`, M.reflect(a, b) >= 0 && M.reflect(a, b) <= 1);
  }
  near('ch3 identical media do not reflect', M.reflect('liver', 'liver'), 0, 0);
  const r = M.echo(), P = M.ECHO;
  near('ch3 first echo time = 2·d/c of fat (µs)', r.echoes[0].t, 2 * P.fat / 100 / 1450 * 1e6, 1e-9);
  near('ch3 second echo time adds the organ', r.echoes[1].t, (2 * P.fat / 100 / 1450 + 2 * P.d2 / 100 / 1550) * 1e6, 1e-9);
  near('ch3 shown depth uses 1540 m/s', r.echoes[1].shownDepth, 1540 * r.echoes[1].t * 1e-6 / 2 * 100, 1e-12);
  near('ch3 max pulse rate waits for the deepest echo', r.maxPRF, 1540 / (2 * 0.08), 1e-9);
  near('ch3 round-trip attenuation adds in dB', r.echoes[1].dB, 2 * 0.6 * 3.5 * 2 + 2 * 0.5 * 3.5 * 6, 1e-12);
  ok('ch3 prose inputs: 2 cm fat, 6 cm liver, bone, 3.5 MHz, c 1540', P.fat === 2 && P.d2 === 6 && P.organ === 'liver' && P.back === 'bone' && P.f === 3.5 && M.C0 === 1540);
  binds('ch3 bindings', { 'ch3.rAir': '99.9', 'ch3.rFat': '0.77', 'ch3.rBone': '42', 'ch3.rCyst': '0.12', 'ch3.t10': '130', 'ch3.fps': '40', 'ch3.lines': '5,133',
    'ch3.t1': '27.6', 'ch3.t2': '105', 'ch3.err': '0.9', 'ch3.err1': '1.2', 'ch3.lv1': '−30', 'ch3.lv2': '−33', 'ch3.att5': '50', 'ch3.att3': '30', 'ch3.lam': '0.44', 'ch3.lam10': '0.15' });
}

/* ch4: Doppler */
{
  near('ch4 shift formula', M.dopplerShift(5, 0.5, 60), 2 * 5e6 * 0.5 * 0.5 / 1540, 1e-9);
  near('ch4 Nyquist speed gives exactly PRF/2', M.dopplerShift(5, M.nyquistSpeed(5, 8, 60), 60), 1540 / 0.16 / 2, 1e-6);
  for (const s of [100, 5000, 10390, -7000, 30000]) {
    const a = M.aliased(s, 9625);
    ok(`ch4 aliased ${s} lies in [−PRF/2, PRF/2)`, a >= -9625 / 2 && a < 9625 / 2);
    near(`ch4 aliased ${s} ≡ true shift mod PRF`, ((s - a) / 9625) % 1, 0, 1e-9);
  }
  binds('ch4 bindings', { 'ch4.fd': '1,623', 'ch4.vny': '1.5', 'ch4.prf': '9,625', 'ch4.fd4': '10,390', 'ch4.alias': '765', 'ch4.vny2': '1.9', 'ch4.fd90': '0' });
}

/* ch5 & ch7: spins */
{
  near('ch5 Larmor is linear in B', M.larmor(3) / M.larmor(1.5), 2, 1e-12);
  near('ch5 excess ≈ γħB/2kT (small-signal)', M.excess(1.5), 2 * Math.PI * 42.577e6 * 1.054571817e-34 * 1.5 / (2 * 1.380649e-23 * 310), 1e-12);
  for (const k of Object.keys(M.RELAX)) {
    near(`ch5 long TR, zero TE gives PD (${k})`, M.signal(k, 1e7, 0), M.RELAX[k].pd, 1e-9);
    near(`ch5 T1 recovery reaches 1 − 1/e at t = T1 (${k})`, M.mz(k, M.RELAX[k].t1) / M.RELAX[k].pd, 1 - Math.exp(-1), 1e-12);
  }
  const t1w = M.weighting(500, 15), t2w = M.weighting(4000, 100);
  ok('ch5 T1-weighted order: fat > WM > GM > CSF', t1w.order.join() === 'fat,wm,gm,csf', t1w.order.join());
  ok('ch5 T2-weighted: CSF brightest, WM darkest', t2w.brightest === 'csf' && t2w.darkest === 'wm', t2w.order.join());
  near('ch7 scan time T1w = 0.5 s × 256', M.scanTime(500, 256), 128, 1e-12);
  ok('ch5 prose inputs: 42.577 MHz/T; T1w 500/15; T2w 4000/100', M.GBAR === 42.577);
  binds('ch5 bindings', { 'ch5.f15': '63.9', 'ch5.f3': '127.7', 'ch5.f064': '2.7', 'ch5.x15': '4.9', 'ch5.x3': '9.9', 'ch5.pm': '6.7', 'ch5.pe': '22', 'ch5.xm': '3.3', 'ch5.xe': '17',
    'ch5.t1fat': '0.64', 'ch5.t1wm': '0.31', 'ch5.t1gm': '0.28', 'ch5.t1csf': '0.12', 'ch5.t2csf': '0.60', 'ch5.t2gm': '0.28', 'ch5.t2wm': '0.18' });
  binds('ch7 bindings', { 'ch7.t1': '2.1', 'ch7.t2': '17', 'ch7.tse': '64' });
}

/* ch6: k-space */
{
  const x = M.profile(), F = M.dft(x), y = M.idft(F.re, F.im);
  near('ch6 inverse DFT returns the object', Math.max(...x.map((v, i) => Math.abs(v - y[i]))), 0, 1e-9);
  // Parseval: Σ|x|² = Σ|X|²/N
  near('ch6 Parseval', x.reduce((s, v) => s + v * v, 0), [...F.re].reduce((s, v, k) => s + v * v + F.im[k] * F.im[k], 0) / x.length, 1e-9);
  for (const K of [4, 32, 64, 128]) near(`ch6 'centre' keeps exactly ${K} lines`, M.kspace({ K }).kept, K, 0);
  near('ch6 centre + edges = all lines', M.kspace({ K: 16 }).kept + M.kspace({ K: 16, mode: 'edges' }).kept, 128, 0);
  // skipping every other line folds the object onto half the field: y[n] = x[n] + x[n + N/2]
  { const r = M.kspace({ mode: 'skip' }), N = 128; near('ch6 skip = wrap-around fold', Math.max(...r.y.map((v, i) => Math.abs(v - (x[i] + x[(i + N / 2) % N])))), 0, 1e-9); }
  // Gibbs: overshoot tends to the Wilbraham–Gibbs constant ≈ 0.0895 of the jump
  near('ch6 Gibbs overshoot near 9% of the step', M.gibbs(64), 0.0895, 0.01);
  near('ch6 gradient: 10 mT/m over 1 mm', M.gradShift(10, 1), 425.77, 1e-9);
  binds('ch6 bindings', { 'ch6.df': '426', 'ch6.bw': '102', 'ch6.px32': '7.5', 'ch6.px128': '1.9', 'ch6.err32': '0.12', 'ch6.err64': '0.07', 'ch6.gibbs': '9', 'ch6.skip': '0.22', 'ch6.edge': '0.17' });
}

/* ch8: PET */
{
  near('ch8 half-life halves', M.remaining(M.F18), 0.5, 1e-12);
  near('ch8 m_e c² = 511 keV', M.annihilationKeV(), 510.999, 0.01);
  near('ch8 time of flight: 1 ns ↔ 15 cm', M.tofCm(1000), 14.99, 0.01);
  ok('ch8 prose inputs: 109.8 min, 370 MBq, 0.019 mSv/MBq', M.F18 === 109.8 && M.PET.mbq === 370 && M.PET.coef === 0.019);
  binds('ch8 bindings', { 'ch8.r60': '68', 'ch8.r120': '47', 'ch8.kev': '511', 'ch8.tof500': '7.5', 'ch8.tof200': '3.0', 'ch8.dose': '7.0', 'ch8.day': '1.1' });
}

/* ch9: doses */
{
  const y = M.year({ exams: ['chestCT', 'chest'], hours: 13, bg: 2.4 });
  near('ch9 year = background + flight + exams', y.total, 2.4 + 13 * 0.005 + 7 + 0.02, 1e-12);
  near('ch9 days of background', M.bgDays(2.4), 365, 1e-12);
  ok('ch9 prose inputs: background 2.4, flight 0.005/h, chest 0.02, chest CT 7, head CT 2, abdomen CT 10, dental 0.005, risk 5%/Sv',
    M.BG === 2.4 && M.FLIGHT === 0.005 && M.EXAMS.chest === 0.02 && M.EXAMS.chestCT === 7 && M.EXAMS.headCT === 2 && M.EXAMS.abdCT === 10 && M.EXAMS.dental === 0.005 && M.RISK === 0.05 && M.EXAMS.lowCT === 1.5);
  ok('ch9 ultrasound and MRI add nothing', M.EXAMS.us === 0 && M.EXAMS.mri === 0);
  binds('ch9 bindings', { 'ch9.chestDays': '3', 'ch9.ctYears': '2.9', 'ch9.ctFlight': '1,400', 'ch9.ctChest': '350', 'ch9.nyc': '0.065', 'ch9.nycDays': '10', 'ch9.headMonths': '10',
    'ch9.abdYears': '4.2', 'ch9.petYears': '2.9', 'ch9.risk10': '5', 'ch9.dentalH': '1' });
}

/* literal model inputs quoted in the prose appear in both languages */
for (const s of ['1540', '42.58', '109.8', '2.4 mSv', '0.019', '370 MBq', '0.064']) ok(`prose quotes ${s} in zh and en`, zh.includes(s) && en.includes(s));

/* copy and wiring */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('copy: zh and en have the same keys', JSON.stringify(zk) === JSON.stringify(ek));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  const lit = [...app.matchAll(/\bt\('([a-z0-9.]+)'/gi)].map(m => m[1]).filter(k => !k.endsWith('.'));
  const missing = lit.filter(k => Z[k] == null);
  ok('app.js: every literal t() key exists', missing.length === 0, missing.join(', '));
  const quoted = [...app.matchAll(/'(ch\d+\.cv\.[a-z]+)'/g)].map(m => m[1]).filter(k => Z[k] == null);
  ok('app.js: every quoted canvas key exists', quoted.length === 0, quoted.join(', '));
  const html = fs.readdirSync(path.join(DIR, 'figures')).map(f => fs.readFileSync(path.join(DIR, 'figures', f), 'utf8')).join('\n');
  const ids = [...new Set([...app.matchAll(/(?:\$\('#|getElementById\(')([A-Za-z0-9]+)/g)].map(m => m[1]))];
  const absent = ids.filter(id => id !== 'langToggle' && !new RegExp(`id="${id}"`).test(html));
  ok('app.js: every id it binds exists in a partial', absent.length === 0, absent.join(', '));
  const btnIds = [...app.matchAll(/'(c\d[A-Za-z0-9]+)'/g)].map(m => m[1]);
  const absentB = btnIds.filter(id => !new RegExp(`id="${id}"`).test(html));
  ok('app.js: every quoted control id exists', absentB.length === 0, absentB.join(', '));
  ok('models.js and app.js hold no CJK', !/[㐀-鿿]/.test(fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')) && !/[㐀-鿿]/.test(app));
}

console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
