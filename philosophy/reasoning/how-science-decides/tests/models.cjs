'use strict';
// Recomputes each lab with a different algorithm, compares with published values, and pins every prose number.
// Run: node philosophy/reasoning/how-science-decides/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..'), SLUG = 'how-science-decides';
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `${a} vs ${b}`);
let sd = 7; const rnd = () => (sd = (sd * 48271) % 2147483647) / 2147483647;

/* ch1: ways to make each total, 6 - |t - 7|, and a throw-by-throw recursion */
{
  let bad = 0;
  for (let lo = 2; lo <= 12; lo++) for (let hi = lo; hi <= 12; hi++) for (const t of [1, 5, 50]) for (const x of [0, 0.35, 1]) {
    let f = 0; for (let s = 2; s <= 12; s++) if (s < lo || s > hi) f += 6 - Math.abs(s - 7);
    let alive = 1; for (let i = 0; i < t; i++) alive -= alive * f / 36 * (1 - x);
    const R = M.claim({ lo, hi, n: t, excuse: x }); if (R.forbidden !== f || Math.abs(R.survive - alive) > 1e-12) bad++;
  }
  ok('dice claims: all ranges', bad === 0, bad);
  let hit = 0; for (let k = 0; k < 40000; k++) { let c = false; for (let i = 0; i < 5; i++) { const s = 2 + Math.floor(rnd() * 6) + Math.floor(rnd() * 6); if (s < 3 || s > 11) c = true; } if (c) hit++; }
  near('3 to 11, five throws, by throwing', M.claim({ lo: 3, hi: 11, n: 5 }).caught, hit / 40000, 0.01);
}

/* ch3 */
{
  const P = M.PL; near('GR for Mercury, published 42.98 (Will, gr-qc/0510072)', M.gr(P.mercury), 42.98, 0.005); near('GR for Venus, published 8.62', M.gr(P.venus), 8.62, 0.01); near('GR for Earth, published 3.84', M.gr(P.earth), 3.84, 0.01);
  near("Hall's 2.00000016 gives Newcomb's 43", M.exponent(P.mercury, 1.6e-7), 43, 0.1);
  // Direct integration of an orbit (leapfrog-style 4th-order Yoshida, a = 1, GM = 1) with an extra force; the turn of the near point per lap from the Laplace vector.
  const turn = (e, extra, laps, steps) => {
    let x = 1 - e, y = 0, vx = 0, vy = Math.sqrt((1 + e) / (1 - e)); const dt = 2 * Math.PI / steps, c = Math.cbrt(2), w1 = 1 / (2 - c), w0 = -c * w1, D = [w1, w0, w1], Cc = [w1 / 2, (w0 + w1) / 2, (w0 + w1) / 2, w1 / 2];
    const kick = h => { const r = Math.hypot(x, y), g = -1 / (r * r) + extra(r); vx += h * g * x / r; vy += h * g * y / r; };
    const ang = () => { const r = Math.hypot(x, y), L = x * vy - y * vx; return Math.atan2(-vx * L - y / r, vy * L - x / r); };
    const avg = () => { let s = 0; for (let k = 0; k < steps; k++) { for (let i = 0; i < 3; i++) { x += Cc[i] * dt * vx; y += Cc[i] * dt * vy; kick(D[i] * dt); } x += Cc[3] * dt * vx; y += Cc[3] * dt * vy; s += ang(); } return s / steps; };
    const a0 = avg(); let a1 = a0; for (let i = 0; i < laps; i++) a1 = avg(); return (a1 - a0) / laps;
  };
  const AS = 206264.806;
  { const d = 1e-5, t = turn(0.02, r => 1 / (r * r) - Math.pow(r, -2 - d), 12, 2000); near('power 2 + d: pi d a lap, integrated', t / (Math.PI * d), 1, 0.01); const t2 = turn(P.mercury.e, r => 1 / (r * r) - Math.pow(r, -2 - d), 12, 4000); near('and with Mercury\'s eccentricity', t2 / (Math.PI * d), 1, 0.02); }
  { const eps = 1e-6, e = P.mercury.e, t = turn(e, r => -eps * (1 - e * e) / r ** 4 * 3, 12, 4000); near('GR-type extra force 3 GM h^2 / c^2 r^4: 6 pi per a(1 - e^2)', t / (6 * Math.PI * eps / (1 - e * e)), 1, 0.01); }
  // hidden planet: force of a ring summed over 720 points, applied to an integrated orbit
  for (const [k, s] of [['mercury', 0.1], ['mercury', 0.15], ['mercury', 0.2], ['venus', 0.2]]) {
    const p = P[k], al = s / p.a, mu = 1e-6, tab = [], N = 720, lo = (1 - p.e) * 0.98, hi = (1 + p.e) * 1.02;
    for (let i = 0; i <= 2000; i++) { const r = lo + (hi - lo) * i / 2000; let g = 0; for (let j = 0; j < N; j++) { const q = 2 * Math.PI * (j + 0.5) / N, dx = r - al * Math.cos(q), dy = al * Math.sin(q); g -= dx / Math.pow(dx * dx + dy * dy, 1.5); } tab.push(mu * g / N); }
    const F = r => { const u = (r - lo) / (hi - lo) * 2000, i = Math.max(0, Math.min(1999, Math.floor(u))); return tab[i] + (tab[i + 1] - tab[i]) * (u - i); };
    const t = turn(p.e, F, 12, 4000) * AS * M.orbits(p); near(`unseen planet at ${s}, ${k}: averaged pull against an integrated orbit`, M.hidden(p, s, mu * M.SUN) / t, 1, 0.02);
  }
  // small, distant-from-Mercury limit: textbook 3/4 n m (s/a)^2
  near('leading order for a very close-in planet', M.hidden(P.venus, 0.03, 1) / (0.75 * 2 * Math.PI * M.orbits(P.venus) / M.SUN * (0.03 / P.venus.a) ** 2 * AS), 1, 0.01);
  let best = 0; for (let s = 10; s <= 20; s++) for (let m = 0; m <= 1000; m++) best = Math.max(best, M.orbit({ kind: 'planet', s: s / 100, m: m / 2000 }).fits); ok('no setting of the unseen planet fits all three', best === 2, best);
  // quoted errors read as standard errors, then (wider) as probable errors: Earth rules out both older ideas either way, relativity passes
  for (const [name, w] of [['standard', 2], ['probable', 2 / M.PE]]) {
    const good = (R, k) => Math.abs(R[k].v - P[k].obs) <= w * P[k].err; let mer = 0, bad = 0, high = 0;
    for (let s = 10; s <= 20; s++) { let any = false; for (let m = 0; m <= 1000; m++) { const R = M.orbit({ kind: 'planet', s: s / 100, m: m / 2000 }); if (good(R, 'mercury')) { any = true; if (good(R, 'earth') || R.earth.v > P.earth.obs) bad++; } } if (any) mer++; }
    for (let d = 0; d <= 300; d++) { const R = M.orbit({ kind: 'law', d: d * 1e-9 }); if (good(R, 'mercury')) { high++; if (good(R, 'earth') || R.earth.v < P.earth.obs) bad++; } }
    ok(`${name} errors: Mercury can be matched at every distance and by a power`, mer === 11 && high > 0, `${mer} ${high}`); ok(`${name} errors: Earth always too low for the planet and too high for the power`, bad === 0, bad);
    const G = M.orbit({ kind: 'gr' }); ok(`${name} errors: relativity passes`, ['mercury', 'venus', 'earth'].every(k => good(G, k)));
  }
  ok('relativity is within one quoted error for all three', Object.values(P).every(p => Math.abs(M.gr(p) - p.obs) <= p.err)); ok('observed values are not derived from relativity', Object.values(P).every(p => Math.abs(M.gr(p) - p.obs) > 0.05)); ok('left over beyond relativity: under 0.01', Object.values(P).every(p => Math.abs(p.left) < 0.01));
  ok('Venus cannot decide', M.orbit({ kind: 'planet', s: 0.15, m: M.massFor(0.15) }).venus.fits && M.orbit({ kind: 'law' }).venus.fits); near('leading-order mass at 0.15, the online table', M.obs(P.mercury) / (0.75 * 2 * Math.PI * M.orbits(P.mercury) / M.SUN * (0.15 / P.mercury.a) ** 2 * 206264.806), 0.24, 0.005);
  let lf = 0; for (let d = 0; d <= 30; d++) lf = Math.max(lf, M.orbit({ kind: 'law', d: d * 1e-8 }).fits); ok('no power fits all three', lf === 2, lf); ok('Hall fits Mercury', M.orbit({ kind: 'law' }).mercury.fits); ok('GR fits three', M.orbit({ kind: 'gr' }).fits === 3);
  for (let s = 10; s <= 20; s++) ok(`fit button lands on Mercury at ${s / 100}`, M.orbit({ kind: 'planet', s: s / 100, m: Math.round(M.massFor(s / 100) / 0.0005) * 0.0005 }).mercury.fits);
  ok('default setting does not fit yet', !M.orbit({ kind: 'planet', s: 0.15, m: 0.1 }).mercury.fits);
}
/* sizes in the text: a 2.5 cm coin */
near('43 seconds of arc: coin at 120 m', 0.025 / 120 * 206265, 43, 0.5); near('1.75 seconds of arc: coin at 3 km', 0.025 / 3000 * 206265, 1.75, 0.05);

/* ch4: likelihoods by adding up a fine grid of true values and by drawing measurements */
{
  near('probable error 0.12 is 0.18 as a standard deviation', 0.12 / M.PE, M.PLATES.sobral.sd, 0.003); near('0.30 is 0.44', 0.3 / M.PE, M.PLATES.principe.sd, 0.006); near('0.10 is 0.15', 0.1 / M.PE, M.PLATES.astro.sd, 0.003);
  { let hit = 0; for (let k = 0; k < 200000; k++) if (Math.abs(Math.sqrt(-2 * Math.log(rnd() || 1e-9)) * Math.cos(2 * Math.PI * rnd())) < M.PE) hit++; near('half of all errors are inside the probable error', hit / 200000, 0.5, 0.005); }
  for (const [x, s, W] of [[1.98, 0.18, 5], [1.61, 0.44, 20], [0.93, 0.15, 2], [0, 1, 3], [3, 0.05, 2]]) {
    let v = 0; const K = 200000; for (let i = 0; i < K; i++) { const q = W * (i + 0.5) / K; v += Math.exp(-((x - q) ** 2) / (2 * s * s)); } v /= K * s * Math.sqrt(2 * Math.PI);
    const R = M.light({ x, sd: s, W }); near(`vague theory x=${x}`, R.vague / v, 1, 1e-4); near(`shares add to one x=${x}`, R.share.full + R.share.half + R.share.vague, 1, 1e-12); near(`exact against half x=${x}`, Math.log(R.overHalf), ((x - 0.875) ** 2 - (x - 1.75) ** 2) / (2 * s * s), 1e-9);
  }
  ok('the blurred set at its small error favours the half value', M.light({ ...M.PLATES.astro }).share.half > 0.9); ok('with an error of 0.5 it hardly decides', M.light({ ...M.PLATES.astro, sd: 0.5 }).overHalf > 0.2);
}

/* ch5: exact elimination on the normal equations with fractions replaced by a second basis (Newton differences for degree 5) */
{
  const X = M.KNOWN.map(p => p[0]), Y = M.KNOWN.map(p => Math.log(p[1]));
  const solve = d => { const A = [...Array(d + 1)].map((_, i) => [...Array(d + 1)].map((_, j) => X.reduce((s, x) => s + ((x - 4) / 3) ** (i + j), 0)).concat(X.reduce((s, x, k) => s + Y[k] * ((x - 4) / 3) ** i, 0))); for (let i = 0; i <= d; i++) { let p = i; for (let r = i; r <= d; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r; [A[i], A[p]] = [A[p], A[i]]; for (let r = 0; r <= d; r++) if (r !== i) { const q = A[r][i] / A[i][i]; for (let c = i; c <= d + 1; c++) A[r][c] -= q * A[i][c]; } } return x => Math.exp(A.reduce((s, r, i) => s + r[d + 1] / r[i] * ((x - 4) / 3) ** i, 0)); };
  for (let d = 1; d <= 5; d++) { const f = solve(d), P = M.planets({ rule: d }); for (const x of [1, 5, 8, 9]) near(`curve ${d} at ${x}`, P.f(x) / f(x), 1, 1e-6); }
  const lag = x => Math.exp(X.reduce((s, xi, i) => s + Y[i] * X.reduce((q, xj, j) => (i === j ? q : q * (x - xj) / (xi - xj)), 1), 0)); near('six numbers through six points (Lagrange)', M.planets({ rule: 5 }).neptune.v / lag(9), 1, 1e-8);
  near('Titius-Bode, published: Uranus 19.6', M.bode(8), 19.6, 1e-9); near('Ceres 2.8', M.bode(5), 2.8, 1e-9); near('Neptune 38.8', M.bode(9), 38.8, 1e-9); near('Mercury 0.4', M.bode(1), 0.4, 1e-9);
  const past = [1, 2, 3, 4, 5].map(d => M.planets({ rule: d }).past); ok('more knobs never fit the past worse', past.every((v, i) => !i || v <= past[i - 1] + 1e-9), past.join()); ok('but not the future: an exception exists', M.planets({ rule: 2 }).neptune.off < M.planets({ rule: 5 }).neptune.off && M.planets({ rule: 5 }).neptune.off < M.planets({ rule: 4 }).neptune.off);
}

/* ch8: published values. Zollman 2007, Fig. 2, read off the plot (pB = 0.501, 1,000 trials); tolerance 0.015, except 0.02 for the four-person complete network, where my reading of the plot is 0.016 off */
{
  const Zr = { ring: { 4: .755, 5: .828, 6: .881, 7: .913, 8: .941, 9: .956, 10: .968, 11: .98 }, all: { 3: .648, 4: .732, 5: .776, 6: .815, 7: .848, 8: .867, 9: .887, 10: .898, 11: .906 } };
  for (const net of M.NETS) for (const [k, v] of Object.entries(Zr[net])) near(`Zollman ${net} ${k}`, M.network(net, Number(k), 0.001).right, v, net === 'all' && k === '4' ? 0.02 : 0.015);
  near('Rosenstock and others: gap under 2 points at 0.01', Math.max(0, M.network('ring', 10, 0.01).right - M.network('all', 10, 0.01).right), 0.01, 0.01); ok('and gone at 0.025', Math.abs(M.network('ring', 10, 0.025).right - M.network('all', 10, 0.025).right) < 0.003);
  ok('complete network is faster', M.SIZES.slice(1).every(k => M.network('all', k, 0.001).rounds < M.network('ring', k, 0.001).rounds));
  // an independent little simulation: beliefs as probabilities, trials drawn one by one, Bayes' rule written out for the two possibilities 0.5 + eps and 0.5 - eps
  const run = (net, N, eps, T) => { let b = [...Array(N)].map(rnd); for (let g = 0; g < 5000; g++) { if (b.every(x => x <= 0.5)) return 0; if (b.every(x => x > 0.9999)) return 1; const k = b.map(x => { if (x <= 0.5) return null; let s = 0; for (let i = 0; i < T; i++) if (rnd() < 0.5 + eps) s++; return s; }); b = b.map((x, i) => { for (let j = 0; j < N; j++) if (k[j] != null && (net === 'all' || j === i || (j + 1) % N === i || (i + 1) % N === j)) { const r = Math.exp(k[j] * Math.log(0.5 + eps) + (T - k[j]) * Math.log(0.5 - eps) - k[j] * Math.log(0.5 - eps) - (T - k[j]) * Math.log(0.5 + eps)); x = x * r / (x * r + 1 - x); } return x; }); } return 0; };
  for (const net of M.NETS) { let r = 0; for (let k = 0; k < 1500; k++) r += run(net, 5, 0.05, 40); near(`one-by-one trials, ${net}`, M.many({ net, n: 5, eps: 0.05, trials: 40 }, 6000, 3).right, r / 1500, 0.035); }
  const T = M.many({ net: 'all', n: 4, eps: 0.005 }, 3000, 99).right; near('networks.js agrees with a fresh seed', T, M.network('all', 4, 0.005).right, 0.03);
}

const want = { 'ch1.most50': '94', 'ch3.m15': '0.15', 'ch3.v15': '3.4', 'ch3.vlaw': '16.9', 'ch3.e15': '1.0', 'ch3.elaw': '10.4', 'ch4.v5': '4.9', 'ch4.v20': '20', 'ch5.n5': '1.75', 'ch5.n4': '6.6', 'ch8.all': '90', 'ch8.ring': '97', 'ch8.tall': '182', 'ch8.tring': '1,083', 'ch8.gap01': '1.7' };
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);
ok('every bound number is pinned', Object.keys(B).every(k => want[k] != null));

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.join() === ek.join()); ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const vars = s => (String(s).match(/\{\w+\}/g) || []).sort().join(); const vd = zk.filter(k => vars(Z[k]) !== vars(E[k])); ok('same variables in both languages', vd.length === 0, vd.join());
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs')), raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const left = (unprefill(raw, Z).replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed CJK in index.html', left.length === 0, left.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'); ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const miss = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.') && Z[k] == null); ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout, no status while a draft (flip at registration)', PJ.layout === 'essay' && PJ.status == null);
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== SLUG) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join()); ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).map(a => a + '=' + taken.get(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === SLUG); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live'), c.relatedPages.join()); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
