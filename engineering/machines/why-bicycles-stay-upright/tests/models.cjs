'use strict';
// node engineering/machines/why-bicycles-stay-upright/tests/models.cjs
// Independent checks: the printed matrices and eigenvalues of the 2007 paper, a second integrator, closed forms, and every slider stop.
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..'), M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
global.window = {}; require(path.join(DIR, 'copy.zh.js')); require(path.join(DIR, 'copy.en.js'));
const Z = window.ESSAY_COPY.zh, E = window.ESSAY_COPY.en, PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL', name, info == null ? '' : info); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `${a} vs ${b} (±${tol})`);

/* the benchmark bicycle against Meijaard and others 2007, equations 6.1 to 6.4 and table 2, typed from the paper */
const m = M.matrices(), tms = M.matrices(M.TMS), D = M.DEG;
for (const [name, got, want] of [['M', m.M, [[80.81722, 2.31941332208709], [2.31941332208709, 0.29784188199686]]], ['K0', m.K0, [[-80.95, -2.59951685249872], [-2.59951685249872, -0.80329488458618]]], ['K2', m.K2, [[0, 76.59734589573222], [0, 2.65431523794604]]], ['C1', m.C1, [[0, 33.86641391492494], [-0.85035641456978, 1.68540397397560]]]]) got.forEach((r, i) => r.forEach((x, j) => near(`printed ${name}[${i}${j}]`, x, want[i][j], 1e-11)));
{ // weave Re, weave Im, capsize, castering
  const P = { 1: [3.52696170990070, 0.80774027519930, -3.13423125066578, -7.11008014637442], 2: [2.68234517512745, 1.68066296590675], 3: [1.70675605663975, 2.31582447384325], 4: [0.41325331521125, 3.07910818603206, -1.42944427361326, -12.15861426576447], 5: [-0.77534188219585, 4.46486771378823, -0.32286642900409, -14.07838969279822], 6: [-1.52644486584142, 5.87673060598709, -0.00406690076970, -16.08537123098026], 7: [-2.13875644258362, 7.19525913329805, 0.10268170574766, -18.15788466125262], 8: [-2.69348683581097, 8.46037971396931, 0.14327879765713], 9: [-3.21675402252485, 9.69377351531791, 0.15790184030917], 10: [-3.72016840437287, 10.90681139476287, 0.16105338653172, -24.62459635017404] };
  for (const [v, w] of Object.entries(P)) { const z = M.roots4(M.quartic(m, Number(v))), c = z.find(q => q[1] > 1e-6), r = z.filter(q => Math.abs(q[1]) < 1e-6).map(q => q[0]).sort((a, b) => b - a); near(`eigenvalue ${v}: weave Re`, c[0], w[0], 1e-9); near(`eigenvalue ${v}: weave Im`, c[1], w[1], 1e-9); if (w[2]) near(`eigenvalue ${v}: capsize`, r[0], w[2], 1e-9); if (w[3]) near(`eigenvalue ${v}: castering`, r[1], w[3], 1e-9); }
  const z = M.roots4(M.quartic(m, 0)).map(q => q[0]).sort((a, b) => a - b); [-5.53094371765393, -3.13164324790656, 3.13164324790656, 5.53094371765393].forEach((w, i) => near('eigenvalues at rest', z[i], w, 1e-9)); }
{ const r = M.ranges(m); ok('one stable range', r.length === 1); near('printed weave speed', r[0][0], 4.29238253634111, 1e-9); near('printed capsize speed', r[0][1], 6.02426201538837, 1e-9); }
near('printed period at 4.6 m/s', 2 * Math.PI / M.mode(m, 4.6).omega, 1.622, 0.001);

/* the 2011 machine: matrices from its table 8.1 agree with the printed ones to rounding; stable above 2.3 m/s */
for (const k of ['M', 'K0', 'K2', 'C1']) tms[k].forEach((r, i) => r.forEach((x, j) => near(`2011 ${k}[${i}${j}]`, x, M.TMSM[k][i][j], 0.002)));
{ const r = M.ranges(M.TMSM); ok('2011 machine: 2.3 m/s and up', r.length === 1 && r[0][1] == null && r[0][0].toFixed(1) === '2.3', JSON.stringify(r)); }
for (const [name, q] of [['no wheel spin (S6.1)', { spin: 0, c: 0.08, xH: 0.9 }], ['trail -9 mm (S6.2)', { spin: 1, c: -0.009, xH: 0.9 }], ['front mass at 0.7 m (S6.3)', { spin: 1, c: 0.08, xH: 0.7 }]]) ok('2011 supplement: never stable, ' + name, M.ranges(M.altered(q), 20).length === 0);

for (const c of [-1, -2, -3, -4]) ok(`trail ${c} cm: no self-stable speed`, M.ranges(M.altered({ spin: 1, c: c / 100, xH: 0.9 }), 20).length === 0);

/* the simulated motion against a second method: sum of the four eigenmotions (Vandermonde solve on lean) */
{ const v = 5, X = M.roll({ v, dphi0: 0.2, T: 2 }), z = M.roots4(M.quartic(m, v)), cx = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], dv = (a, b) => { const n = b[0] ** 2 + b[1] ** 2; return [(a[0] * b[0] + a[1] * b[1]) / n, (a[1] * b[0] - a[0] * b[1]) / n]; };
  const det = m.M[0][0] * m.M[1][1] - m.M[0][1] ** 2, acc = (s) => { const r = [0, 1].map(i => -v * (m.C1[i][0] * s[2] + m.C1[i][1] * s[3]) - 9.81 * m.K0[i][0] * s[0] - (9.81 * m.K0[i][1] + v * v * m.K2[i][1]) * s[1]); return [s[2], s[3], (m.M[1][1] * r[0] - m.M[0][1] * r[1]) / det, (m.M[0][0] * r[1] - m.M[1][0] * r[0]) / det]; };
  let s = [0, 0, 0.2, 0]; const d = []; for (let i = 0; i < 4; i++) { d.push([s[0], 0]); s = acc(s); }
  const A = d.map((y, i) => [...z.map(q => { let p = [1, 0]; for (let k = 0; k < i; k++) p = cx(p, q); return p; }), y]);
  for (let i = 0; i < 4; i++) { let p = i; for (let r = i; r < 4; r++) if (Math.hypot(...A[r][i]) > Math.hypot(...A[p][i])) p = r; [A[i], A[p]] = [A[p], A[i]]; for (let r = 0; r < 4; r++) if (r !== i) { const f = dv(A[r][i], A[i][i]); for (let c = i; c < 5; c++) { const q = cx(f, A[i][c]); A[r][c] = [A[r][c][0] - q[0], A[r][c][1] - q[1]]; } } }
  const k = A.map((r, i) => dv(r[4], r[i])), at = t => k.reduce((a, q, i) => a + cx(q, [Math.exp(z[i][0] * t) * Math.cos(z[i][1] * t), Math.exp(z[i][0] * t) * Math.sin(z[i][1] * t)])[0], 0);
  for (const p of X.pts.filter((_, i) => i % 20 === 0)) near(`lean at ${p[0].toFixed(1)} s`, p[1], at(p[0]), 1e-6); }

/* lab 1, every stop: the sentence follows from the run */
{ const seen = new Set(), bad = []; for (let k = 2; k <= 36; k++) for (let p = 5; p <= 30; p += 5) for (const dec of [0, 0.1]) { const o = { v: k / 3.6, dphi0: p * D, dec, T: dec ? 40 : 10 }, X = M.roll(o), g = M.mode(m, o.v), w = M.told(o, X, g), st = M.stable(m, o.v); seen.add(w); if (dec) { if (w === 'coaston' && M.roll({ ...o, T: 90 }).fell == null) bad.push(['coast never falls', k, p]); continue; } if (w === 'settle' && !st) bad.push([w, k, p]); if ((w === 'weave' || w === 'topple' || w === 'over' || w === 'growing' || w === 'capsize') && st) bad.push([w, k, p]); if (w === 'growing' && M.roll({ ...o, T: 200 }).fell == null) bad.push(['never falls', k, p]); if (w === 'capsize' && X.swings > 1) bad.push(['swings', k, p]); if (w === 'over' && X.pts[X.pts.length - 1][1] > 0) bad.push(['same side', k, p]); }
  ok('lab 1 sentences', bad.length === 0, JSON.stringify(bad.slice(0, 6))); ok('lab 1 outcomes seen', ['topple', 'over', 'weave', 'settle', 'capsize', 'coastfell', 'coaston'].every(q => seen.has(q)), [...seen].join()); }
{ // lab 2, every stop: at most one range, and Routh agrees with the roots
  let multi = 0, spin0 = 0, off = 0; for (let s = 0; s <= 200; s += 10) for (let c = -4; c <= 12; c++) for (let x = 70; x <= 120; x += 5) { const q = M.altered({ spin: s / 100, c: c / 100, xH: x / 100 }), r = M.ranges(q); if (r.length > 1) multi++; if (!s && r.length) spin0++; if ((s + c + x) % 7 === 0) for (const v of [2.1, 4.7, 7.3]) { const g = M.mode(q, v).rate; if (Math.abs(g) > 1e-6 && M.stable(q, v) !== (g < 0)) off++; } }
  ok('lab 2: one range at most', multi === 0, multi); ok('lab 2: no spin, no range at any setting', spin0 === 0, spin0); ok('Routh agrees with the roots', off === 0, off); }

/* ch4: the planned path must make the lean it was planned for (integrate the pendulum with the path's own curvature) */
for (const o of [{}, { v: 10, R: 30, T: 1.5 }, { v: 3, R: 8, T: 3 }]) { const X = M.turn(o), { v, h, b, L } = X.o; let p = 0, w = 0, e = 0; const dt = 0.01; for (let i = 1; i < 150; i++) { const K0 = Math.tan(X.pts[i - 1][2]) / L, K1 = Math.tan(X.pts[i][2]) / L, a = q => (9.81 * Math.sin(q) - Math.cos(q) * (v * v * (K0 + K1) / 2 + b * v * (K1 - K0) / dt)) / h, pm = p + w * dt / 2; w += a(pm) * dt; p = pm + w * dt / 2; e = Math.max(e, Math.abs(p - X.pts[i][1])); } ok('path gives the planned lean', e < 0.01, e); near('steady turn: tan lean = v2/gR', Math.tan(X.end.phi), v * v / 9.81 / X.o.R, 1e-9); near('and the curve is R', 1 / X.end.K, X.o.R, 1e-6 * X.o.R); }
{ const bad = [], seen = new Set(); for (let k = 8; k <= 36; k += 2) for (let R = 5; R <= 60; R += 5) for (let T = 1; T <= 3; T += 0.5) for (const way of ['plan', 'straight']) { const X = M.turn({ v: k / 3.6, R, T, way }), w = M.turnTold(X); seen.add(w); if (way === 'plan') { const i = X.pts.findIndex(p => p[6] > 0.2), top = Math.max(...X.pts.slice(0, i < 0 ? undefined : i).map(p => -p[6])); if (Math.abs(top - X.wrong) > 1e-3) bad.push(['first swing', k, R, T]); } if (way === 'plan' && !(X.wrong > 0)) bad.push(['no left', k, R, T]); if (way === 'straight' && !(X.end.phi < 0)) bad.push(['falls right', k, R]); if (way === 'straight' && X.wrong > 1e-9) bad.push(['left', k, R]); }
  ok('lab 4 sentences', bad.length === 0, JSON.stringify(bad.slice(0, 5))); ok('lab 4 outcomes', ['plan', 'tiny', 'slip', 'far', 'fall'].every(q => seen.has(q)), [...seen].join()); }
{ const X = M.turn({ v: 7, R: 25, T: 2 }); near('Fajans’s example is of the same size: under 6 cm there', X.wrong, 0.06, 0.01); }

/* ch7: work at the pedal = work at the road / efficiency; changing gear leaves the power alone */
for (const o of [{}, { ring: 22, cog: 36, slope: 0.12, v: 2 }, { ring: 52, cog: 11, v: 11 }]) { const X = M.gear(o); near('work in = work out', X.pedal * 2 * Math.PI * M.CRANK * M.DRIVE, X.F * X.dev, 1e-9); near('distance per turn', X.dev, X.o.ring / X.o.cog * 2.1, 1e-12); near('power is force times foot speed', X.pedal * 2 * Math.PI * M.CRANK * X.rpm / 60, X.power, 1e-9); }
near('gear does not change power', M.gear({ ring: 22 }).power, M.gear({ ring: 52 }).power, 1e-9);

/* ch8 */
near('air power: twice the speed, eight times', M.resist(8, 0, 0, M.CITY).air * 8 / (M.resist(4, 0, 0, M.CITY).air * 4), 8, 1e-9);
{ let bad = 0; for (let P = 50; P <= 400; P += 50) for (let q = 0; q <= 10; q += 2.5) for (let w = 0; w <= 8; w += 2) for (const who of [M.CITY, M.SPORT]) { const X = M.speedFor({ P, slope: q / 100, wind: w, who }); if (Math.abs(X.air + X.tyre + X.hill + X.drive - P) > 1e-6 || X.hill < 0 || X.air < 0) bad++; } ok('the parts add up to the power', bad === 0, bad); }
{ const w = A => 0.5 * 1.226 * A * 12.5 ** 3 + 82 * 9.81 * 0.004 * 12.5; near('triathlon example, 0.21 m2: 292 W printed', w(0.21), 292, 0.5); near('and 0.224 m2: 308 W printed', w(0.224), 308, 0.5); near('prose: the first of them', Number(B['ch8.kona0']), w(0.21), 0.5); near('prose: with the chain loss', Number(B['ch8.kona']), w(0.21) / 0.98, 0.5); }

/* ch9: NBSIR 75-786 */
near('typical bicycle: 0.706 g', M.TYPICAL.l / M.TYPICAL.H, 0.706, 0.0005);
{ const w = 2 / 86.1; near('equation 24 with the wheels turning: 0.700 g', 0.60 / (0.85 + 0.5 * w * 0.66), 0.700, 0.001); }
{ const bad = [], seen = new Set(); for (let f = 0; f <= 100; f += 4) for (let r = 0; r <= 100; r += 4) for (let g = 6; g <= 20; g++) { const mu = g / 20, X = M.brake({ front: f / 100, rear: r / 100, mu }); seen.add(M.brakeTold(X)); const Fr = Math.min(r / 100, mu * X.Nr), Ff = Math.min(f / 100, mu * X.Nf); if (!X.flips && Math.abs(Ff + Fr - X.a) > 1e-6) bad.push(['force', f, r, g]); if (Math.abs(X.Nr + X.Nf - 1) > 1e-9 || X.a > X.over + 1e-9 || X.a > mu + 1e-9) bad.push(['load', f, r, g]); if (X.flips && mu < X.over) bad.push(['flip on low grip', f, r, g]); }
  ok('lab 9 balance at every stop', bad.length === 0, JSON.stringify(bad.slice(0, 5))); ok('lab 9 outcomes', ['none', 'grip', 'rear', 'front', 'both', 'flip'].every(q => seen.has(q)), [...seen].join()); }
near('rear brake alone', M.brake({ front: 0, rear: 1, mu: 0.8 }).a, M.rearOnly({ mu: 0.8 }), 1e-9);

/* prose numbers, typed by hand */
const want = { 'ch1.vw': '15', 'ch1.vc': '22', 'ch1.mw': '4.3', 'ch1.mc': '6.0', 'ch1.head': '9', 'ch2.tms': '8', 'ch3.r8': '15.5–21.7', 'ch3.r12': '16.9–25.6', 'ch4.lean': '11', 'ch4.wrong': '6', 'ch4.steer': '0.3', 'ch5.d2': '0.3', 'ch5.d8': '5', 'ch6.s2': '3.0', 'ch6.s6': '0.3', 'ch7.ratio': '2.1', 'ch7.dev': '4.4', 'ch7.low': '1.7', 'ch7.hr': '34', 'ch7.hf': '257', 'ch7.lr': '91', 'ch7.lf': '96', 'ch7.p': '155', 'ch8.v100': '20', 'ch8.air': '60', 'ch8.v200': '27', 'ch8.hill': '7', 'ch8.wind': '12', 'ch8.race': '30', 'ch8.kona0': '292', 'ch8.kona': '298', 'ch9.over': '0.71', 'ch9.rear': '0.29', 'ch9.times': '2.5' };
for (const k of Object.keys(B)) ok(`prose ${k}`, B[k] === want[k], `${B[k]} vs ${want[k]}`);

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'), app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.')), miss = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout, draft or live', PJ.layout === 'essay' && (PJ.status === undefined || PJ.status === 'live'));
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== REG.slug) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).join());
  // HELD: never link. NOT_YET_LIVE: delete a slug here when its page is live and its link is added (BRIEF.md has the sentences).
  const HELD = ['how-cancer-starts', 'why-teeth-decay', 'what-blood-pressure-means', 'why-food-goes-bad', 'how-kidneys-clean-blood', 'how-digestion-works'];
  const NOT_YET_LIVE = ['why-things-keep-spinning', 'how-trains-stay-on-track'];
  ok('no link to held or unregistered pages', !new RegExp([...HELD, ...NOT_YET_LIVE].join('|')).test(['content.zh.md', 'content.en.md', 'REGISTRY.json', 'index.html'].map(f => fs.readFileSync(path.join(DIR, f), 'utf8')).join('')));
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === REG.slug); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live'), c.relatedPages.join()); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
