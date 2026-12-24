'use strict';
// node physics/mechanics/why-things-keep-spinning/tests/models.cjs
// What the labs claim to conserve is conserved, directions are right, results match published figures, and the prose says what the models say.
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '..'), M = require(path.join(D, 'models.js'));
const fails = []; let checks = 0;
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const near = (a, b, tol, m) => ok(Math.abs(a - b) <= tol, `${m}: ${a} against ${b} ± ${tol}`);
const text = { zh: fs.readFileSync(D + '/content.zh.md', 'utf8'), en: fs.readFileSync(D + '/content.en.md', 'utf8') };
const says = (zh, en, m) => { ok(text.zh.includes(zh), `zh prose lacks “${zh}” (${m})`); ok(text.en.includes(en), `en prose lacks “${en}” (${m})`); };
const { TAU, DEG, cross, dot } = M;

/* ch2, ch4: beads against closed forms; the error shrinks as layers are added */
for (const [shape, f] of [['ring', 1], ['disc', .5], ['rod', 1 / 3]]) {
  let last = Infinity;
  for (let k = 1; k <= 12; k++) { const e = M.sumBeads(M.beads(shape, k), 2, .3) / (f * 2 * .09) - 1; ok(shape === 'ring' ? Math.abs(e) < 1e-12 : e > 0 && e < last, `${shape} ${k} layers: error ${e}`); last = e; }
  ok(last < .1, `${shape}: 12 layers within 10%: ${last}`);
}
{ // solid and hollow balls by summing thin rings, independent of ROLL
  let hollow = 0, ball = 0, area = 0, vol = 0; const n = 20000; for (let i = 0; i < n; i++) { const a = Math.PI * (i + .5) / n, s = Math.sin(a); area += s; hollow += s * s * s; const z = -1 + 2 * (i + .5) / n, q = 1 - z * z; vol += q; ball += q * q / 2; }
  near(hollow / area, M.ROLL.hollow, 1e-6, 'hollow ball factor'); near(ball / vol, M.ROLL.ball, 1e-6, 'solid ball factor');
}
{ // the wheel: energy balance at every moment, and the string pulls with less than the weight
  for (const m of [.2, .5, 1]) for (const h of [.04, .1]) { const W = M.wheel({ I: .09, m, h }); for (const t of [.3, W.time]) { const q = W.at(t); near(q.wheel + q.weight, q.lost, 1e-12, 'wheel energy'); } near(W.at(W.time).fall, 1, 1e-12, 'falls one metre'); ok(W.torque < m * M.G * h, 'string torque below weight × hub'); near(W.torque, .09 * W.alpha, 1e-12, 'torque = I α'); }
  const a = M.wheel({ I: .18, m: .5, h: .06 }).alpha, b = M.wheel({ I: .09, m: .5, h: .06 }).alpha; ok(b / a > 1.9 && b / a < 2, `disc speeds up nearly twice as fast: ${b / a}`);
  ok(M.wheel({ I: 0.06, m: 1, h: .1 }).at(M.wheel({ I: 0.06, m: 1, h: .1 }).time).w / TAU < 3, 'wheel marker stays below 3 turns a second');
}

/* ch3: spin rate and arm work are integrated apart; the totals must still agree */
let worst = 0;
for (const rev of [.4, 1, 1.2]) for (const dt of [1 / 500, 1 / 60]) {
  const s = M.person(rev), L0 = s.L0, E0 = s.E0; let i = 0;
  for (const r of [M.ARMS.in, M.ARMS.out, .2, .12, .36]) for (let k = 0; k < 2 / dt; k++, i++) { M.pullArms(s, r, dt); const q = M.armsState(s); worst = Math.max(worst, Math.abs(q.L / L0 - 1), Math.abs(q.E - E0 - s.W) / E0); }
}
ok(worst < 1e-3, `skater: angular momentum or energy account drifts by ${worst}`); console.log('skater, largest drift', worst.toExponential(1));
{ const s = M.person(1); for (let i = 0; i < 2000; i++) M.pullArms(s, M.ARMS.in, 1 / 500); const q = M.armsState(s); near(q.rev, 1.49 / .70, .02, 'skater ends at the measured ratio'); near(q.E / s.E0, q.rev, .01, 'energy grows by the same factor'); ok(s.W > 0, 'arms do positive work');
  // letting go: person and weights share L and E with nobody gaining
  const p = M.person(1), w = p.w, r = p.r, L = M.ARMS.I0 * w + 2 * M.ARMS.m * r * r * w; near(L, p.L0, 1e-12, 'drop: shares add up'); p.held = false; const w0 = p.w; for (let i = 0; i < 100; i++) M.pullArms(p, .12, .01); ok(p.w === w0, 'drop: the person keeps the same rate'); }
near(M.armI(M.ARMS.out), M.mean(M.TOE.contact), .005, 'arms out'); near(M.armI(M.ARMS.in), M.mean(M.TOE.flight), .005, 'arms in');

/* ch5: race. Energy split by integration, and mass and radius cancel */
for (const k of [0, .4, 2 / 3, 1]) for (const deg of [2, 10]) { const q = M.roll({ k, deg }), v = q.v, e = v * v / 2 * (1 + k); near(e, M.G * 2 * Math.sin(deg * DEG), 1e-9, 'race energy'); near(M.roll({ k, deg, M: 10, R: .2 }).time, q.time, 1e-12, 'mass and size cancel'); }
ok(M.roll({ k: .4, deg: 5 }).time < M.roll({ k: .5, deg: 5 }).time && M.roll({ k: 2 / 3, deg: 5 }).time < M.roll({ k: 1, deg: 5 }).time, 'order of arrival');
says('转动分到 k ÷ (1 + k)', 'k ÷ (1 + k)', 'split');

/* ch6: the top. Conserved: energy, vertical angular momentum, spin about its own axle, length of the axis */
worst = 0;
for (const rev of [0, 3, 8, 12, 20, 22, -20]) for (const deg of [10, 30, 60]) for (const push of [false, true]) {
  const s = M.topStart({ rev, deg, push }), a = M.topKeep(s.y); M.topRun(s, 20); const b = M.topKeep(s.y);
  worst = Math.max(worst, Math.abs(b.E - a.E) / M.TOP.tip, Math.abs(b.Lz - a.Lz) / (Math.abs(a.Ln) || 1), Math.abs(b.len - 1));
  if (rev && !s.fallen) ok(Math.sign(s.phi) === Math.sign(rev), `top ${rev} from ${deg}°: circles the same way as it spins`);
  if (Math.abs(rev) === 20 && !s.fallen) near(M.support(s), 1, .002, 'stand carries the weight on average');
  if (push && s.steady && rev > 11) ok(s.max - s.min < .01, `pushed top ${rev}/${deg} does not nod: ${s.max - s.min}`);
}
ok(worst < 1e-9, `top: drift over 20 s is ${worst}`); says('不到十亿分之一', 'one part in a billion', 'top drift'); console.log('top, largest drift over 20 s', worst.toExponential(1));
{ const s = M.topStart({ rev: 20, deg: 30, push: false }), z = [s.y[2]]; M.topRun(s, .01); ok(s.y[2] < z[0], 'from rest it first dips'); ok(M.topRun(M.topStart({ rev: 0, deg: 30 }), 6).fallen, 'no spin: falls'); ok(M.topRun(M.topStart({ rev: 3, deg: 30 }), 6).fallen, 'slow spin: falls'); }
{ // the arrow rule, worked by hand: dL = arm × weight, for either spin and for a top hung below its support
  for (const spin of [1, -1]) for (const up of [1, -1]) { const n = [Math.sin(.5), 0, up * Math.cos(.5)], tau = cross(n, [0, 0, -1]), L = n.map(v => v * spin * 50), W = [0, 0, spin / 50], got = cross(W, L); for (let i = 0; i < 3; i++) near(got[i], tau[i], 1e-9, `Ω × L = torque, spin ${spin}, up ${up}`); } }
near(M.fast(20), 3.12, .01, 'OpenStax example 11.10'); near(TAU / M.fast(20), 2.0, .02, 'OpenStax period');
{ // stability limit of an upright top, found by trying
  const wob = rev => { const s = M.topStart({ rev, deg: .05 }); M.topRun(s, 8); return s.max; }; ok(wob(M.sleepRev * .95) > 5, 'just below the limit a touch grows'); ok(wob(M.sleepRev * 1.05) < 1, 'just above it stays small'); }

/* ch8: the cat never has angular momentum */
{ const s = M.cat(); let big = 0; for (let a = 2; a <= 6; a += .5) { const c = M.cat(); for (const [f, b, d] of [[true, false, 90], [false, true, -180], [true, false, 90]]) { c.fin = f; c.bin = b; for (let i = 0; i < 90; i++) { M.twist(c, d / 90, a); big = Math.max(big, Math.abs(c.L)); } } near(c.f, M.cycleGain(a), 1e-9, `cat gain at ${a}`); near(c.f, c.b, 1e-9, 'cat straight again'); }
  ok(big < 1e-10, `cat: angular momentum reaches ${big}`); M.twist(s, 90, 3); near(s.f, 67.5, .01, 'cat first twist'); says('两个循环正好翻过来', 'two', 'two cycles'); near(2 * M.cycleGain(3), 180, 1e-9, 'two cycles'); }

/* ch7, ch10: the Earth. Torque of Sun and Moon on the bulge from textbook masses and distances, averaged round the orbit */
{ const H = .0032738, w = 7.292115e-5, e = 23.44 * DEG, n = [Math.sin(e), 0, Math.cos(e)]; let rate = 0;
  for (const [GM, r, f] of [[1.32712e20, 1.495979e11, (1 - .0167 ** 2) ** -1.5], [4.9028e12, 3.84399e8, (1 - .0549 ** 2) ** -1.5 * (1 - 1.5 * Math.sin(5.145 * DEG) ** 2)]]) { const t = [0, 0, 0], N = 720; for (let i = 0; i < N; i++) { const a = i / N * TAU, u = [Math.cos(a), Math.sin(a), 0], q = cross(u, n.map(v => v * dot(u, n))); for (let j = 0; j < 3; j++) t[j] += 3 * GM / r ** 3 * H * q[j] / N; } rate += f * t[1] / (w * Math.sin(e)); }
  ok(rate < 0, 'Earth circles against its spin'); near(TAU / -rate / (365.25 * 86400), M.PRECESS, 150, 'Earth precession period'); says('25,800', '25,800', 'Earth precession'); }
near(86400e3 * M.inertiaPart(1), 1, 1e-12, 'day longer by 1 ms'); ok(M.LOD.length === 65, 'one mean a year, 1962 to 2026');
{ const y = v => M.LOD[v - 1962]; ok([2020, 2021, 2022, 2023, 2024, 2025].every(v => y(v) < 0) && y(2026) > 0 && y(2019) > 0, 'signs of recent years'); ok(Math.min(...M.LOD) === y(2022), 'lowest in 2022'); ok(Math.max(...M.LOD) === y(1972), 'highest in 1972'); near(y(1972) - y(2022), 3.4, .2, 'fifty-year swing'); near(y(2003), .27, .01, '2003'); near(1000 / 2, 500, 0, 'two ms a day'); }

/* ch11 */
ok(M.VELA.length === 26 && M.VELA.filter(v => v[1] > 1000).length === 19, 'Vela glitches'); near(M.velaShare(), .0166, .0005, 'Vela share'); ok(M.velaShare() > .014, 'above the published lower bound');
{ const s = M.star({ share: M.velaShare(), lag: 1.4 }); near(s.slope / M.NUDOT, M.velaShare(), 1e-9, 'model slope is share × slowing'); near(M.velaSteps().pop()[1] / (M.NUDOT * M.YR * (M.velaSteps().pop()[0] - M.velaSteps()[0][0])), .0176, .0006, 'all jumps against all slowing'); ok(M.velaSteps().pop()[1] / (M.NUDOT * M.YR * 55) < .02, 'less than one fiftieth'); ok(Math.max(...M.VELA.map(v => v[1])) === 3100 && Math.min(...M.VELA.map(v => v[1])) === .2, 'range of glitches'); }

{ const s = M.topRun(M.topStart({ rev: 20, deg: 30 }), 6), x = s.phi / s.t / M.fast(20); ok(x > 1.045 && x < 1.075, `lab 4 against the formula: ${x}`); }
{ // the page's own share: how far it moves with the way the ends are counted, and the slope of a least-squares line; Andersson and others 2012 give 1.6%
  const s = M.velaSteps(), T = v => v[0] * M.YR, span = T(s[s.length - 1]) - T(s[0]), all = s[s.length - 1][1] / span / M.NUDOT, mx = s.reduce((a, v) => a + T(v), 0) / s.length, my = s.reduce((a, v) => a + v[1], 0) / s.length, line = s.reduce((a, v) => a + (T(v) - mx) * (v[1] - my), 0) / s.reduce((a, v) => a + (T(v) - mx) ** 2, 0) / M.NUDOT;
  for (const [v, m] of [[all, 'every jump counted'], [line, 'least squares'], [.016, 'published 2012']]) near(v, M.velaShare(), .0012, `Vela share, ${m}`); says('相差约 0.1', 'by about 0.1', 'spread of the fit'); }
{ // the top once more, independently: Euler angles with energy and momenta eliminated, small leapfrog steps, against topRun
  const { M: m, l, I1: A, I3 } = M.TOP; for (const [rev, deg] of [[20, 30], [12, 30], [-20, 60]]) { const a = I3 * rev * TAU, b = a * Math.cos(deg * DEG), p = q => (b - a * Math.cos(q)) / (A * Math.sin(q) ** 2), acc = q => p(q) ** 2 * Math.sin(q) * Math.cos(q) - a * p(q) * Math.sin(q) / A + m * M.G * l * Math.sin(q) / A, dt = 2e-5; let q = deg * DEG, w = 0, phi = 0, max = q; for (let i = 0; i < 1e5; i++) { w += acc(q) * dt / 2; q += w * dt; w += acc(q) * dt / 2; phi += p(q) * dt; max = Math.max(max, q); } const s = M.topRun(M.topStart({ rev, deg, push: false }), 2); near(s.max, max / DEG, .01, `nutation ${rev}/${deg}`); near(s.phi, phi, .001, `precession ${rev}/${deg}`); } }
/* leftovers of the worked examples */
near(20 * .8 ** 2 / 3, 4.27, .01, 'door'); near(20 * .8 / 4.27, 3.75, .01, 'door alpha'); near(2.3 * 3.6, 8.28, .01, 'bicycle km/h');
if (fails.length) { console.error(fails.map(f => 'FAIL ' + f).join('\n')); console.log(`${checks - fails.length}/${checks} model checks passed`); process.exit(1); }
console.log(`${checks}/${checks} model checks passed`);
