'use strict';
// Checks the page's models against published values and independent calculations, pins the prose numbers, and verifies copy parity,
// REGISTRY.json and HTML hygiene. Run: node earth/astronomy/how-the-solar-system-formed/tests/models.cjs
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

/* ch1: clues, from NASA's fact sheets. Independent: Armitage's notes give 3e48 and 2e50 g cm2/s for the Sun's spin and Jupiter's orbit */
near('spin of the Sun is about 3e48 g cm2/s... within a factor of 3 of the notes', Math.log10(M.LSUN * 1e7 / 3e48), 0, 0.5);
near('Jupiter orbit 2e50 g cm2/s', M.lorb(M.PLANETS[4]) * 1e7 / 2e50, 1, 0.05);
ok('about one in 10^17', M.clues.chance > 5e-18 && M.clues.chance < 2e-17, M.clues.chance);
ok('all inner tilts as in the text', M.PLANETS.every(p => p.i <= 7) && M.PLANETS.filter(p => p.id !== 'mercury').every(p => p.i <= 3.4) && M.PLANETS[5].rho < 1000);

/* ch2: free fall of a sphere, energy, angular momentum, pull of a spheroid by direct summation */
{
  const S = M.cloud({ beta: 0 }); near('no spin: falls to a point in the textbook free-fall time', S.last.t, 1, 0.001); ok('no spin: point, not disc', S.end === 'point' && Math.abs(S.last.a - S.last.c) < 1e-9);
  near('free-fall time from density, 1 Sun in 10,000 au', S.tff, Math.sqrt(3 * Math.PI / (32 * M.G * M.SUN.M / (4 / 3 * Math.PI * Math.pow(1e4 * M.AU, 3)))) / M.YR, 60);
  // exact time of a free-falling shell at x = 0.5: (2/pi)(acos sqrt x + sqrt(x(1-x)))
  const i = S.track.findIndex(q => q.a <= 0.5); near('free fall at half the radius', S.track[i].t, 2 / Math.PI * (Math.acos(Math.sqrt(0.5)) + 0.5), 0.003);
  // total energy of the spinning, squashed cloud (uniform spheroid): kinetic (1/10)(2 va2 + vc2) + spin (1/5) 3 beta / a2 - (3/5) asin(e)/(a e)
  const E = q => { const e = Math.sqrt(Math.max(1e-12, 1 - (q.c / q.a) ** 2)); return 0.1 * (2 * q.va ** 2 + q.vc ** 2) + 0.2 * 3 * 0.04 / q.a ** 2 - 0.6 * Math.asin(e) / (q.a * e); };
  const T = M.cloud(), e0 = -0.6 + 0.6 * 0.04; ok('energy conserved while it flattens', T.track.filter((q, k) => k > 50).every(q => Math.abs(E(q) / e0 - 1) < 2e-3), Math.max(...T.track.filter((q, k) => k > 50).map(q => Math.abs(E(q) / e0 - 1))));
  // pull by brute force: potential gradient of a uniform spheroid (a = 1, c = 0.5) at a small offset
  const U = M.rng(4), a = 1, c = 0.5; let gx = 0, gz = 0, N = 0; const px = 0.45, pz = 0.2;
  for (let k = 0; k < 1500000; k++) { const x = 2 * U() - 1, y = 2 * U() - 1, z = (2 * U() - 1) * c; if (x * x + y * y + (z / c) ** 2 > 1) continue; N++; const dx = x - px, dy = y, dz = z - pz, d2 = dx * dx + dy * dy + dz * dz + 1e-4, d = d2 * Math.sqrt(d2); gx += dx / d; gz += dz / d; }
  const [A1, A3] = M.pull(a, c); near('pull across, summed over random mass points', gx / N, -1.5 * A1 / (a * a * c) * px, 0.02); near('pull along', gz / N, -1.5 * A3 / (a * a * c) * pz, 0.02);
  near('edge stops where a circular orbit has its angular momentum', T.edge * M.AU, Math.pow(2 * Math.PI / (T.period * M.YR) * Math.pow(1e4 * M.AU, 2), 2) / (M.G * M.SUN.M), 1e-3 * T.edge * M.AU);
  near('starting spin energy is beta of gravity', 0.2 * Math.pow(2 * Math.PI / (T.period * M.YR) * 1e4 * M.AU, 2) / (0.6 * M.G * M.SUN.M / (1e4 * M.AU)), 0.04, 1e-4);
}
/* ch3: energy balance by hand; power budget of the disc; published snow lines */
{
  near('black stone at 1 au', M.sunlit(1), Math.pow(1361 / 4 / 5.670374e-8, 0.25), 0.5); near('same balance with 30% reflected is 255 K, as on why-the-planet-warms', M.sunlit(1, 0.7), 255, 1.5);
  for (const md of [1e-9, 1e-8, 1e-7]) for (const r of [0.3, 1, 5]) { // independent: put T back into the vertical structure
    const T = M.discT(r, { mdot: md }), om = 2 * Math.PI / (Math.pow(r, 1.5) * M.YR), Te4 = 3 * md * M.SUN.M / M.YR * om * om / (8 * Math.PI * M.SB), nu = 0.01 * M.KB * T / (2.34 * M.MH) / om, tau = 0.3 * md * M.SUN.M / M.YR / (3 * Math.PI * nu); near(`balance at ${r} au, ${md}`, (Math.pow(M.sunlit(r), 4) + 3 / 8 * tau * Te4) / Math.pow(T, 4), 1, 2e-3); }
  near('quiet snow line at the 2.7 au inferred from the asteroid belt (Martin & Livio)', M.lineAt(170, { mdot: 1e-9 }), 2.7, 0.1);
  ok('snow line moves out with inflow', M.lineAt(170, { mdot: 1e-7 }) > M.lineAt(170, { mdot: 1e-8 }) && M.lineAt(170, { mdot: 1e-8 }) > M.lineAt(170, { mdot: 1e-9 }));
  near('V883 Ori: a factor of about two short of the measured 80 au, as the text admits', 80 / M.lineAt(170, { L: 200, mdot: 1e-9 }), 2.1, 0.2);
}
/* reviewer: how far the two snow lines in the text depend on the settings; the light needed for 80 au by the inverse-square law */
{
  near('snow line at 182 K is the bare black-stone distance', M.lineAt(182, { mdot: 1e-10 }), (M.sunlit(1) / 182) ** 2, 0.02); near('and at 145 K', M.lineAt(145, { mdot: 1e-10 }), (M.sunlit(1) / 145) ** 2, 0.02);
  const all = [0.001, 0.01, 0.1].flatMap(alpha => [0.1, 0.3, 1].map(kappa => M.lineAt(170, { mdot: 1e-7, alpha, kappa }))); near('early snow line, lowest', Math.min(...all), 3.2, 0.1); near('early snow line, highest', Math.max(...all), 11.3, 0.2);
  near('starlight that puts 170 K at 80 au', M.sunlit(80, 891), 170, 0.5);
}
/* ch4: integrate the motion of one body with drag, and compare with Armitage's notes: peak about 60 m/s at 1 au, below 100-200 yr */
{
  const g = M.gas(1), top = Math.max(...Array.from({ length: 400 }, (_, i) => M.drift(Math.pow(10, -3 + i / 100), 1).v)); near('fastest fall equals the headwind', top, g.wind, 0.05); near('about 60 m/s', top, 60, 10); near('disc thickness h/r about 0.03', g.H / M.AU, 0.033, 0.003);
  for (const s of [0.1, 0.4, 2]) { // full equations of motion, small time steps, units of 1 au and 1/Omega; linear drag with the model's stopping time
    const St = M.drift(s, 1).St, wind = g.wind / g.vk; let x = 1, y = 0, u = 0, v = 1; const dt = 0.002, f = q => { const r = Math.hypot(q[0], q[1]), vg = (1 - wind) / Math.sqrt(r); return [q[2], q[3], -q[0] / r ** 3 - (q[2] + vg * q[1] / r) / St, -q[1] / r ** 3 - (q[3] - vg * q[0] / r) / St]; };
    let q = [x, y, u, v], r1 = 0, t1 = 0, t = 0; const add = (a, k, m) => a.map((w, i) => w + m * k[i]), n1 = Math.round((12 + 12 * St) / dt), n2 = n1 + Math.round(4 * Math.PI / dt);
    for (let i = 0; i < n2; i++) { const a = f(q), b = f(add(q, a, dt / 2)), c = f(add(q, b, dt / 2)), d = f(add(q, c, dt)); q = q.map((w, j) => w + dt / 6 * (a[j] + 2 * b[j] + 2 * c[j] + d[j])); t += dt; if (i === n1) { r1 = Math.hypot(q[0], q[1]); t1 = t; } }
    near(`integrated fall of a ${s} m rock`, (r1 - Math.hypot(q[0], q[1])) / (t - t1) * g.vk / M.drift(s, 1).v, 1, 0.12);
  }
  near('crowding slows the fastest fall 11 times', top / Math.max(...Array.from({ length: 400 }, (_, i) => M.drift(Math.pow(10, -2 + i / 100), 1, 10).v)), 11, 0.1);
  ok('valley moves to smaller sizes farther out', M.stokes(0.2, M.gas(10)) > M.stokes(0.2, M.gas(1)));
  ok('10 km mountain outlasts the disc', M.fall(1e4, 1) > 100 * M.LIFE); ok('40 cm falls in 100 to 200 years', M.fall(0.4, 1) > 100 && M.fall(0.4, 1) < 200);
}
/* ch5: conservation laws, and Kokubo & Genda 2010 (n = 3 to 4, M1 = 1.2, M2 = 0.7, two planets above half an Earth) */
{
  const R = M.many({ seed: 1 }, 300), S = R.runs[0].start; ok('about 16 embryos, 2.3 Earths', S.length >= 16 && S.length <= 17 && Math.abs(R.runs[0].M0 - 2.3) < 0.15, [S.length, R.runs[0].M0]);
  ok('mass and angular momentum conserved in every run', R.runs.every(r => Math.abs(r.M / r.M0 - 1) < 1e-12 && Math.abs(r.L / r.L0 - 1) < 1e-10)); ok('disturbance never grows', R.runs.every(r => r.C <= r.C0 * (1 + 1e-9))); ok('at least 99% of runs end quiet (the rest hit the step limit)', R.runs.filter(r => r.quiet).length >= 297, R.runs.filter(r => r.quiet).length);
  ok('3 to 4 planets', R.n > 3 && R.n < 4, R.n); near('biggest, published 1.18 +- 0.23', R.m1, 1.18, 0.25); near('second, published 0.72 +- 0.20', R.m2, 0.72, 0.1); ok('planets above half an Earth, 2 to 3', R.big > 1.8 && R.big < 3, R.big);
  near('isolation mass at 1 au about a tenth of the Earth', M.embryos(10, 0.99, 1.3)[0].m, 0.12, 0.06); ok('same seed, same system', JSON.stringify(M.merge({ seed: 9 })) === JSON.stringify(M.merge({ seed: 9 })));
  // Quiet systems really cannot touch: brute-force search over all ways to share out the deficit between neighbours
  const r = R.runs[3], C = r.C; let touch = false; for (let i = 1; i < r.planets.length; i++) { const p = r.planets[i - 1], q = r.planets[i]; for (let k = 0; k <= 200; k++) { const e = (a, d) => { const h = Math.max(0, 1 - d / (a.m * Math.sqrt(a.a))); return Math.sqrt(1 - h * h); }; if (p.a * (1 + e(p, C * k / 200)) > q.a * (1 - e(q, C * (1 - k / 200)))) touch = true; } } ok('quiet means neighbours cannot meet', !touch);
}
/* ch5, out of sample: Kokubo, Kominami & Ida 2006 (ApJ 642, 1131), Tables 2 and 3 and eq. 4. The disturbance was fitted to n at the standard surface density only */
{
  const at = sig => M.many({ sig, seed: 3 }, 200), A = at(3), B1 = at(30); // published means +- 1 sigma
  near('0.3 x material: n 3.9 +- 0.6', A.n, 3.9, 0.6); near('0.3 x: M1 0.30 +- 0.05', A.m1, 0.30, 0.055); near('0.3 x: M2 0.22 +- 0.05', A.m2, 0.22, 0.05); ok('0.3 x: no planet above half an Earth', A.big === 0, A.big);
  near('3 x material: n 3.0 +- 0.4', B1.n, 3.0, 0.4); near('3 x: M1 3.80 +- 0.55, one sigma low at worst', B1.m1, 3.80, 0.75); ok('3 x: M2 is too big (published 1.83 +- 0.47), as the text admits', B1.m2 > 1.83 + 0.3, B1.m2);
  near('n falls as material^-0.15', Math.log(B1.n / A.n) / Math.log(10), -0.15, 0.05);
  const e1 = R => R.runs.reduce((s, r) => s + r.planets.slice().sort((x, y) => y.m - x.m)[0].e, 0) / R.runs.length; near('orbits too round: 0.04 against 0.11 published', e1(at(10)), 0.04, 0.01);
}
/* ch6: Malhotra 1995 (0.25 needs Neptune from about 25 au, Pluto from about 33 au) and a direct integration with a slowly moving Neptune */
{
  near('Neptune from 25 au', M.startFor(0.25), 25, 0.3); near('Pluto from 33 au', M.RES * M.startFor(M.PLUTO.e), 33, 0.3); near('3:2 distance', M.RES * M.NEP, M.PLUTO.a, 0.15);
  const mu = 102e24 / M.SUN.M, a0 = 27, a1 = 30, yrs = 3e6, GM = 4 * Math.PI ** 2, es = [];
  for (const ph of [0.7, 2.1, 3.9, 5.3]) { let ap = M.RES * a0 * 1.012, th = 0; const v0 = Math.sqrt(GM / ap); let x = ap * Math.cos(ph), y = ap * Math.sin(ph), u = -v0 * Math.sin(ph), v = v0 * Math.cos(ph); const dt = 1.5; let a = a0, e = 0, A = 0, sum = 0, n = 0;
    const acc = () => { const X = a * Math.cos(th), Y = a * Math.sin(th), r3 = Math.pow(x * x + y * y, 1.5), dx = X - x, dy = Y - y, d3 = Math.pow(dx * dx + dy * dy, 1.5), a3 = a ** 3; return [-GM * x / r3 + GM * mu * (dx / d3 - X / a3), -GM * y / r3 + GM * mu * (dy / d3 - Y / a3)]; };
    let k = acc(); const N = Math.round(yrs / dt); for (let i = 0; i < N; i++) { u += k[0] * dt / 2; v += k[1] * dt / 2; x += u * dt; y += v * dt; a = a0 + (a1 - a0) * i / N; th += Math.sqrt(GM * (1 + mu) / a ** 3) * dt; k = acc(); u += k[0] * dt / 2; v += k[1] * dt / 2;
      if (i > N * 0.97 && i % 50 === 0) { const r = Math.hypot(x, y), E = (u * u + v * v) / 2 - GM / r, h = x * v - y * u; A = -GM / (2 * E); e = Math.sqrt(Math.max(0, 1 + 2 * E * h * h / GM ** 2)); sum += e; n++; } }
    es.push([Math.abs(A / (M.RES * a1) - 1) < 0.02, sum / n]); }
  const caught = es.filter(q => q[0]).map(q => q[1]), mean = caught.reduce((s, q) => s + q, 0) / caught.length; ok('direct integration: Pluto is caught', caught.length >= 2, JSON.stringify(es)); near('direct integration: eccentricity after 27 to 30 au', mean, M.capture(a0, a1).e, 0.025);
}
/* ch8: half-lives of the live page, Patterson's own numbers, closed form */
{
  const LIVE = require(path.join(ROOT, 'physics/modern/how-a-reactor-stays-critical/models.js')); ok('same half-lives as the live page', LIVE.HALF.u238 === M.HALF.u238 && LIVE.HALF.u235 === M.HALF.u235, JSON.stringify(LIVE.HALF));
  const T = 4.5e9, l5 = Math.LN2 / 7.04e8, l8 = Math.LN2 / 4.468e9; near('slope by decay constants', M.slope(T), (Math.exp(l5 * T) - 1) / (Math.exp(l8 * T) - 1) / 137.8, 1e-9);
  near('Patterson 4.55 +- 0.07 with his constants', M.ageOf(M.fit.b, M.HALF56) / 1e9, 4.55, 0.07); near('pencil sum: 4.51', M.ageOf((34.86 - 10.34) / (50.28 - 9.46)) / 1e9, 4.51, 0.006);
  let best = [9]; for (let a = 3e9; a < 6e9; a += 1e7) { const q = M.line(a).miss; if (q < best[0]) best = [q, a]; } near('sliding to the smallest miss finds the fitted age', best[1], M.ageOf(M.fit.b), 1.5e7);
  // simulate five rocks: grow lead year by year from one starting mixture and read the age back
  const mu = [1, 5, 10, 20, 40], N = 45000, dt = 1e5, rocks = mu.map(m => { let u8 = m * Math.exp(l8 * T), u5 = m / 137.8 * Math.exp(l5 * T), x = 9.3, y = 10.3; for (let i = 0; i < N; i++) { const d8 = u8 * l8 * dt, d5 = u5 * l5 * dt; u8 -= d8; u5 -= d5; x += d8; y += d5; } return [x, y]; }); near('rocks grown step by step give the age back', M.ageOf((rocks[4][1] - rocks[0][1]) / (rocks[4][0] - rocks[0][0])) / 1e9, 4.5, 0.005);
}
/* figures: bars and tilts are drawn from the fact sheet */
{
  const svg = k => fs.readFileSync(path.join(DIR, `figures/dg-${k}.html`), 'utf8'), bars = [...svg('density').matchAll(/<rect[^>]* width="([\d.]+)"/g)].map(q => Number(q[1])); M.PLANETS.forEach((p, i) => near(`Fig. 2 bar ${p.id}`, bars[i] / 38, p.rho / 1000, 0.01));
  ok('Fig. 4 has 5 rock, 6 water, 4 other', [['#e9b949', 5], ['#63c7e6', 6], ['#b39dfb', 4]].every(([c, k]) => (svg('share').match(new RegExp(`r="3.4" fill="${c}"`, 'g')) || []).length === k)); near('Fig. 4 rock', M.MASS.rock * 10, 5, 0.5); near('Fig. 4 water', M.MASS.water * 10, 6, 0.5);
}
/* prose numbers */
const want = {"ch1.mass":"99.9","ch1.spin":"0.6","ch1.jup":"61","ch2.tff":{"zh":"18","en":"180,000"},"ch2.a":"17","ch2.w":"33","ch2.edge":"1,200","ch2.sec":"20","ch2.brk":"2.8","ch3.gain":"2.2","ch3.t1":"278","ch3.t5":"122","ch3.snow":"2.7","ch3.early":"5.5","ch3.v883":"38","ch3.need":"900","ch3.warm":"2.3","ch3.cold":"3.7","ch3.lo":"3","ch3.hi":"11","ch4.wind":"54","ch4.t40":"150","ch5.n0":"17","ch5.n":"3.4","ch5.m1":"1.0","ch5.m2":"0.8","ch5.nlo":"4.2","ch5.nhi":"3.0","ch5.mlo":"0.8","ch5.mhi":"1.1","ch5.n3":"2.9","ch5.m3":"3.3","ch5.s3":"2.4","ch6.start":"25","ch6.pluto":"33","ch8.slope":"0.601","ch8.g5":"83","ch8.g8":"1.01","ch8.s45":"0.596","ch8.fit":{"zh":"45.2","en":"4.52"},"ch8.fit56":{"zh":"45.8","en":"4.58"},"ch8.h8":{"zh":"45.1","en":"4.51"},"ch8.h5":{"zh":"7.13","en":"0.713"},"ch10.count":"6,488"};
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, JSON.stringify(B[k]) === JSON.stringify(v), `${JSON.stringify(B[k])} vs ${JSON.stringify(v)}`);
ok('every bound number is pinned', Object.keys(B).every(k => k in want));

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
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== 'how-the-solar-system-formed') for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === 'how-the-solar-system-formed'); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
