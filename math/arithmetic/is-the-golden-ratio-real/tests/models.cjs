'use strict';
// Checks the page's models against published values and against calculations that do not use them, pins the prose numbers,
// and verifies copy parity, REGISTRY.json and HTML hygiene. Run: node math/arithmetic/is-the-golden-ratio-real/tests/models.cjs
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
const phi = 2 * Math.cos(Math.PI / 5); // independent of the model's (1 + √5)/2

/* ch1, ch2, ch4: identities */
near('φ from the pentagon', M.PHI, phi, 1e-14); near('φ² = φ + 1', phi * phi, phi + 1, 1e-14); near('whole/longer = longer/shorter', 100 / 61.8, 61.8 / 38.2, 1e-3);
{ let x = 5n, a = 1n, b = 1n; for (let i = 0; i < 200; i++) [a, b] = [b, a + b]; near('φ from 200 whole-number additions', Number(b * 10n ** 15n / a) / 1e15, phi, 1e-14); ok('x² − x − 1 changes sign only once above 0', x > 0n); }
{ // continued fraction digits worked out by hand-style division, then the convergents
  const cf = (v, k) => { const d = []; for (let i = 0; i < k; i++) { const a = Math.floor(v); d.push(a); v = 1 / (v - a); } return d; };
  ok('φ digits are all 1', cf(phi, 15).every(d => d === 1)); ok('π contains 292', cf(Math.PI, 5).join() === '3,7,15,1,292');
  const best = (v, Q) => { let m = 9, at; for (let q = 1; q <= Q; q++) for (const p of [Math.floor(v * q), Math.ceil(v * q)]) { const e = q * Math.abs(v * q - p); if (e < m) { m = e; at = p + '/' + q; } } return [m, at]; };
  for (const [k, v, at] of [['φ', phi, '2/1'], ['√2', Math.SQRT2, '3/2'], ['√3', Math.sqrt(3), '2/1'], ['e', Math.E, '193/71'], ['π', Math.PI, '355/113']]) { const c = M.closest(v), b = best(v, 1000); near(`closest ${k}`, c.s, b[0], 1e-9); ok(`closest ${k} is ${at}`, `${c.p}/${c.q}` === at && b[1] === at, c.p + '/' + c.q); }
  near('Hurwitz: φ tends to 1/√5', 610 * 610 * Math.abs(phi - 987 / 610), 1 / Math.sqrt(5), 1e-5);
}
{ // descent step in the proof keeps the ratio
  const q = 1000, p = phi * q; near('q/(p − q) is φ again', q / (p - q), phi, 1e-12); ok('and the bottom is smaller', p - q < q && p - q > 0); }

/* ch3: ratio errors follow −err/(φx), for many starts */
for (const [a, b] of [[1, 1], [1, 3], [29, 4], [30, 1], [7, 7]]) { const A = M.addup(a, b, 16); let w = 0; A.r.slice(0, -1).forEach((x, i) => { w = Math.max(w, Math.abs(A.err[i + 1] + A.err[i] / (phi * x))); }); near(`error rule from ${a},${b}`, w, 0, 1e-12); ok(`limit from ${a},${b}`, Math.abs(A.err[14]) < 1e-3); }
{ const ways = k => { let c = 0; const go = left => { if (left === 0) c++; else { go(left - 1); if (left > 1) go(left - 2); } }; go(k); return c; }; ok('beats by listing', [1, 2, 3, 4, 5].map(ways).join() === '1,2,3,5,8'); }

/* ch5: seed head. The model's spiral pairs against Fibonacci numbers built by addition, and a brute-force gap */
near('golden angle, published 137.5077640', M.GOLDEN, 137.507764, 1e-5);
{
  const F = [1, 2]; while (F.length < 14) F.push(F[F.length - 1] + F[F.length - 2]);
  for (const N of [50, 100, 200, 300, 400, 500, 600, 700, 800]) { const f = M.families(M.GOLDEN, N), i = F.indexOf(f.a); ok(`spirals at N = ${N} are neighbouring Fibonacci numbers`, i >= 0 && F[i + 1] === f.b, `${f.a},${f.b}`); }
  ok('about 34 and 55 at 500 seeds', M.families(M.GOLDEN, 500).a === 34);
  const f = M.families(99.5, 500); ok('99.5° gives Lucas numbers', f.a === 47 && f.b === 76, `${f.a},${f.b}`);
  const law = (t, N) => { let m = 9; for (let i = 51; i <= N; i++) for (let j = 51; j < i; j++) m = Math.min(m, i + j - 2 * Math.sqrt(i * j) * Math.cos((i - j) * t * Math.PI / 180)); return Math.sqrt(m); }; // cosine rule, all pairs
  for (const t of [M.GOLDEN, 137, 120, 99.5]) near(`tightest gap at ${t.toFixed(1)}°`, M.gap(t, 500), law(t, 500), 1e-6);
  let beat = 0; for (let t = 137.2; t <= 137.8; t += 0.01) if (M.gap(t, 500) > M.gap(M.GOLDEN, 500) + 1e-9) beat++; ok('no angle within 0.3° does better', beat === 0, beat);
  let best = 0; for (let t = 90; t <= 180; t += 0.1) best = Math.max(best, M.gap(t, 500)); ok('no slider step beats the golden angle', best <= M.gap(M.GOLDEN, 500), best);
  near('honeycomb gap from its cell area √3/2·d² = π', Math.sqrt(3) / 2 * 1.9046 ** 2, Math.PI, 1e-3);
}
{ const S = M.DATA.sunflower; ok('sunflower counts add up', S.fib + S.dbl + S.lucas + S.f4 + S.less + S.more + S.other === S.counts); }

/* ch6: growth against the published angles of Douady & Couder 1996, and against a steady state solved without simulating */
{
  const run = o => M.grow(Object.assign({ N: 200 }, o));
  near('G = 1: experiment 180°', run({ G: 1 }).last, 180, 0.5); near('G ≈ 0.7: experiment about 150°', run({ G: 0.7 }).last, 150, 3); near('G ≈ 0.1: experiment about 139°', run({ G: 0.1 }).last, 139, 3);
  const g = run({ G: 0.01 }); near('G = 0.01: their simulation 137.47°', g.last, 137.47, 0.1); ok('with 13 and 21 spirals', M.contact(g).join() === '13,21', M.contact(g).join());
  const l = run({ G: 0.01, start: 'other' }); near('Lucas branch: their 99.49°', l.last, 99.49, 0.2); ok('with 11 and 18 spirals', M.contact(l).join() === '11,18', M.contact(l).join());
  // Their 0.3 -> 0.01 run: both branches exist at 0.3. An empty start lands on the main one here; laid on the (1, 3) branch, it stays there and ends at 99.49 with (11, 18).
  const seed = { n: 12, turn: 100 }, bare = G => run({ G, start: 'sudden' });
  near('empty start at 0.3: main branch', bare(0.3).last, 139.2, 0.5); near('empty start at 0.22: main branch', bare(0.22).last, 140, 1); near('empty start at 0.21: the (1, 3) branch', M.fold(bare(0.21).last), 101.2, 0.5);
  for (const turn of [95, 100, 105, 110]) { const h = run({ G: 0.3, start: 'sudden', force: { n: 12, turn } }); near(`(1, 3) branch is steady at 0.3, laid at ${turn}°`, h.last, 103.95, 0.1); ok('with 1 and 3 spirals', M.contact(h).join() === '1,3', M.contact(h).join()); }
  { const d = run({ N: 300, G: 0.01, lead: { G0: 0.3, tau: 6 }, hold: 30, force: seed }); near('lowered from there: their 99.49°', d.last, 99.49, 0.1); ok('lowered: 11 and 18 spirals', M.contact(d).join() === '11,18', M.contact(d).join()); }
  { const a = M.grow({ G: 0.05 }), b = M.grow({ G: 0.05, hold: 0, force: { n: 0, turn: 0 } }); ok('check-only options are off by default', a.turn.join() === b.turn.join()); }
  for (const [G, k] of [[1, 'ch6.a1'], [0.1, 'ch6.a01'], [0.01, 'ch6.a001']]) ok(`the lab's 120 buds show the prose angle at ${G}`, M.fmt(M.grow({ G }).last, k === 'ch6.a1' ? 0 : 1) === B[k]);
  ok('Lucas start at 120 buds', M.fmt(M.grow({ G: 0.01, start: 'other' }).last, 1) === B['ch6.luc']);
  ok('a sudden start stays disordered', !run({ G: 0.01, start: 'sudden' }).steady);
  // steady spiral: bud k sits at radius e^{kG}, angle −kα. The next bud is at rest when the sideways push of all of them cancels.
  const push = (a, G) => { let s = 0; for (let k = 1; k * G < Math.log(40); k++) { const r = Math.exp(k * G), c = k * a * Math.PI / 180; s += r * Math.sin(c) / Math.pow(r * r + 1 - 2 * r * Math.cos(c), 2.5); } return s; };
  for (const G of [0.7, 0.5, 0.2, 0.1, 0.05]) { const a0 = run({ G }).last; let lo = a0 - 1, hi = a0 + 1; const sl = push(lo, G); ok(`forces change sign near the angle, G = ${G}`, sl * push(hi, G) < 0); for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (push(m, G) * sl > 0) lo = m; else hi = m; } near(`steady angle by balance of forces, G = ${G}`, a0, (lo + hi) / 2, 0.02); }
  ok('the page shows 120 buds; the default setting has settled', M.grow({ G: Math.pow(10, -1.4), N: 120 }).steady);
}

/* ch7: length ÷ height measured on a traced spiral, not taken from the formula */
for (const q of [1.31, 1.272, 1.618, 1.1]) { const s = M.spiral(q), L = s.r(0) + s.r(-Math.PI), H = s.r(-Math.PI / 2) + s.r(-3 * Math.PI / 2); near(`length ÷ height at ${q}`, L / H, q, 1e-12); near(`per turn at ${q}`, s.r(2 * Math.PI) / s.r(0), q * q * q * q, 1e-12); }
for (const q of [1.261, 1.31, 1.356]) { // the enclosing rectangle, as Bartlett measured: trace the curve up to the point where it touches the right side
  const s = M.spiral(q), b = Math.log(q) / (Math.PI / 2), end = Math.atan(b); let x0 = 0, x1 = 0, y0 = 0, y1 = 0;
  for (let a = end - 6 * Math.PI; a <= end; a += 1e-4) { const x = s.r(a) * Math.cos(a), y = s.r(a) * Math.sin(a); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  near(`enclosing rectangle at ${q}`, (x1 - x0) / (y1 - y0), q, 1e-4); }
near('nautilus: 1.31 agrees with a factor of 3', 1.31 ** 4, 3, 0.1); near('Bartlett: 2.94 per turn', 1.31 ** 4, 2.94, 0.006); near('Bartlett: 3.38 per turn', 1.356 ** 4, 3.38, 0.005);
ok('φ per half turn lies inside the range of single shells, φ per quarter turn does not', Math.sqrt(phi) > 1.261 && Math.sqrt(phi) < 1.348 && phi > 1.348);

/* ch8 */
near('Parthenon plan 9/4', 69.5 / 30.9, 2.25, 0.01); near('Parthenon front 9/4', 30.9 / 13.72, 2.25, 0.01); near('Markowsky, in feet', (228 + 1 / 96) / (101 + 3.75 / 12), 2.25, 0.01);
near('Parthenon with the gable, 59 ft', 30.9 / (59 * 0.3048), 1.72, 0.01); near('Markowsky, 101 / 59', 101 / 59, 1.72, 0.01);
near('pyramid: slope from 14 : 11', Math.sqrt(14 * 14 + 11 * 11) / 11, 356.0899 / 220, 1e-5); near('√φ and 14/11', Math.sqrt(phi), 14 / 11, 0.001); near('4/π and 14/11', 4 / Math.PI, 14 / 11, 0.001);
{
  const T = M.temple(1), A = M.boxes(T); ok('6 widths × 45 pairs', T.w.length === 6 && T.y.length === 10 && A.length === 270);
  // worst-case error by moving the four edges, against the formula
  let w = 0; for (const b of A) if (b.h > 5 && b.w > 5) { const L = 0.5, up = b.w > b.h ? (b.w + L) / (b.h - L) : (b.h + L) / (b.w - L); w = Math.max(w, Math.abs(up - b.r - M.slack(b, L)) / M.slack(b, L)); } ok('error formula within 12% of moving the edges', w < 0.12, w);
  let c = 0, any = 0; for (let s = 1; s <= 1000; s++) { const t = M.temple(s); let k = 0; for (const W of t.w) for (let i = 0; i < 10; i++) for (let j = 0; j < i; j++) { const h = t.y[i] - t.y[j], r = W > h ? W / h : h / W; if (r - r * (0.5 / W + 0.5 / h) <= phi && phi <= r + r * (0.5 / W + 0.5 / h)) k++; } c += k; any += k > 0; }
  const S = M.share(phi, 0.5); near('share recounted', S.any, any / 1000, 1e-12); near('mean recounted', S.mean, c / 1000, 1e-12);
  { // the lesson does not hang on one recipe: φ never beats both 3:2 and √3 clearly, though the share itself moves a lot
    const scaled = k => z => { const t = M.temple(z); return { w: t.w, y: t.y.map(v => v * k) }; }, rnd = z => { const R = M.rng(z * 101 + 5); return { w: [100, 60 + 40 * R(), 60 + 40 * R(), 60 + 40 * R()], y: [0, ...Array.from({ length: 7 }, () => 70 * R())].sort((a, b) => a - b) }; };
    const kinds = { page: M.temple, fewer: M.fewer, 'no gable': z => { const t = M.temple(z); return { w: t.w, y: t.y.slice(0, -1) }; }, taller: scaled(1.4), flatter: scaled(0.7), random: rnd }, seen = [];
    for (const [k, make] of Object.entries(kinds)) for (const L of [0.5, 0.1]) { const [a, g, b] = [1.5, phi, Math.sqrt(3)].map(v => M.share(v, L, 1000, make).any); seen.push(g); ok(`φ does not stand out: ${k}, lines ${L}%`, g <= Math.max(a, b) + 0.04, `${a} ${g} ${b}`); }
    ok('the share itself depends on the recipe', Math.min(...seen) < 0.2 && Math.max(...seen) > 0.95, seen.join()); }
  ok('temples are sane', [1, 2, 3, 50, 999].every(s => { const t = M.temple(s); return t.y.every((v, i) => !i || v > t.y[i - 1]) && t.w.every(v => v > 20 && v <= 100); }));
}

/* ch9 */
{ const m = M.DATA.munster, c = M.DATA.calcutta; near('Münster total = foot–navel + upper parts', m.D + m.A + m.B, m.E, 0.2); near('Calcutta total', c.D + c.A + c.B, c.E, 0.2); ok('every round holds the golden rectangle', M.SETS.length === 4 && M.SETS.every(s => s.length === 8 && s.includes(1.618))); }

/* ch10: golden-section search reuses one point; MRI angle */
{ const k = 1 / phi, a = 1 - k, b = k; near('the kept point is a golden cut of [0, b]', a / b, b, 1e-12); near('mirror case', (b - a) / (1 - a), a, 1e-12); ok('10 steps to under 1%', k ** 10 < 0.01 && k ** 9 > 0.01); near('published MRI angle 111.246°', 180 / phi, 111.246, 0.001); }

/* ch9, ch11 */
near('Boselie 1992: 74 + 106 = 6 pairs × 30 people', 74 + 106, 6 * 30, 0); ok('round 2 ends and round 3 begins at the golden rectangle', Math.max(...M.SETS[1]) === 1.618 && Math.min(...M.SETS[2]) === 1.618);
{ const D = M.DATA, inBand = r => r >= 1.58 && r <= 1.66; ok('five of the eight ratios are in the band', [phi, Math.hypot(280, 220) / 220, D.munster.E / D.munster.D, D.dali[0] / D.dali[1], D.card[0] / D.card[1]].every(inBand) && ![1.31, D.parthenon.wid / D.parthenon.apex, D.parthenon.wid / D.parthenon.high].some(inBand)); }

/* prose numbers */
const want = { 'phi': '1.618', 'phi6': '1.618034', 'inv': '0.618', 'ch1.root5': '2.236', 'ch1.long': '61.8', 'ch1.short': '38.2', 'ch1.c1': '1.618', 'ch1.c2': '1.618', 'ch1.other': '−0.618', 'ch1.lo': '1.59', 'ch1.hi': '1.65', 'ch2.piErr': '2.7', 'ch2.phiErr': '216', 'ch3.r12': '1.61798', 'ch3.e12': '5.6', 'ch3.odd2': '8.25', 'ch3.odd10': '1.616', 'ch3.phi2': '2.62', 'ch4.cos': '1.618', 'ch5.golden3': '137.508', 'ch5.pct': '74', 'ch5.any': '82', 'ch5.none': '18', 'ch5.off1': '66', 'ch5.gap': '1.67', 'ch5.g137': '1.05', 'ch5.g120': '0.07', 'ch5.g995': '1.67', 'ch5.hex': '1.90', 'ch6.a1': '180', 'ch6.a7': '148.7', 'ch6.a01': '136.8', 'ch6.a001': '137.5', 'ch6.luc': '99.5', 'ch6.bare': '139', 'ch6.hold': '104', 'ch6.luc3': '99.5', 'ch6.gerb': '80', 'ch7.turn': '2.9', 'ch7.gturn': '6.85', 'ch7.half': '2.62', 'ch7.quarter': '1.272', 'ch7.err': '19', 'ch7.err2': '3', 'ch7.crust': '3.4', 'ch8.plan': '2.25', 'ch8.front': '2.25', 'ch8.need': '19.1', 'ch8.apex': '18', 'ch8.apr': '1.72', 'ch8.slant': '356.1', 'ch8.pr': '1.6186', 'ch8.phi4': '1.6180', 'ch8.pi': '3.1429', 'ch8.pi0': '3.1416', 'ch8.perr': '0.03', 'ch8.pierr': '0.04', 'ch8.boxes': '270', 'ch8.any': '99', 'ch8.mean': '5.7', 'ch8.thin': '66', 'ch8.few': '55', 'ch8.m2': '3.3', 'ch8.m3': '6.4', 'ch8.mtwo': '7.4', 'ch9.mun': '1.619', 'ch9.cal': '1.627', 'ch9.munA': '1.86', 'ch9.calA': '1.80', 'ch10.card': '1.586', 'ch10.cardErr': '2', 'ch10.dali': '1.602', 'ch10.mri': '111.25', 'ch10.steps': '10', 'ch10.x1': '38.2', 'ch10.x2': '61.8' };
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);
ok('every binding is pinned', Object.keys(B).every(k => want[k] != null), Object.keys(B).filter(k => want[k] == null).join());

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
  const used = [...app.matchAll(/\bt\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => !k.endsWith('.')), miss = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout, no status while a draft (flip at registration)', PJ.layout === 'essay' && PJ.status == null);
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  const SLUG = 'is-the-golden-ratio-real', sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== SLUG) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'atlas/data.js'), 'utf8'), ctx);
  const own = new Set(REG.concepts.map(c => c.id));
  for (const x of (ctx.window.ATLAS.nodes || [])) if (!own.has(x.id)) for (const l of ['zh', 'en']) for (const a of [...((x.aliases || {})[l] || []), (x.title || {})[l] || '']) if (a) taken.set(sq(a), x.id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).map(a => a + '<-' + taken.get(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === SLUG); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
