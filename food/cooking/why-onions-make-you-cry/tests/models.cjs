'use strict';
// Checks the page's models against published values and separate calculations written here, then the prose numbers,
// the figures drawn to scale, copy parity and REGISTRY.json.
// Run: node food/cooking/why-onions-make-you-cry/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `got ${a}, expected ${b} ± ${tol}`);
let seed = 20261224; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

/* ch2: throw random points into a piece and count those within w of a cut face */
{
  for (const [ways, size, layers] of [[1, 5, 1], [2, 5, 1], [3, 5, 1], [3, 5, 4], [3, 1, 1], [2, 2, 3]]) {
    let hit = 0; const N = 200000, w = layers * 0.1; for (let i = 0; i < N; i++) { let h = false; for (let k = 0; k < ways; k++) if (rnd() * size < w) h = true; if (h) hit++; }
    near(`random points, ${ways} ways ${size} mm ${layers} layers`, M.opened({ ways, size, layers }).share, hit / N, 0.004);
  }
  const wrong = []; for (const ways of [1, 2, 3]) for (let size = 1; size <= 20; size++) for (let layers = 1; layers <= 10; layers++) {
    const r = M.opened({ ways, size, layers }); if (!(r.share > 0 && r.share <= 1)) wrong.push([ways, size, layers]);
    if (r.kind !== (r.share > 0.999 ? 'all' : r.share < 0.1 ? 'few' : r.share < 0.5 ? 'some' : 'most')) wrong.push([ways, size, layers, r.kind]);
    if (size > 1 && r.share > M.opened({ ways, size: size - 1, layers }).share + 1e-12) wrong.push(['smaller opens more', ways, size, layers]);
  }
  ok('ch2 sentence and order at every setting', !wrong.length, JSON.stringify(wrong.slice(0, 4))); ok('crushed is all', M.opened({ crush: true }).share === 1);
}
/* ch4: against Stokes, a published raindrop speed, energy without air, and a separate integration in tiny steps */
{
  const d = 10e-6; near('10 µm sinks at the Stokes speed', M.sink(d), (1000 - 1.204) * 9.81 * d * d / (18 * 1.81e-5), 3e-5);
  near('0.5 mm drop: Gunn and Kinzer 1949 measured 2.06 m/s', M.sink(5e-4), 2.06, 0.12);
  near('0.2 mm drop: Gunn and Kinzer 1949 measured 0.72 m/s', M.sink(2e-4), 0.72, 0.05);
  for (const [um, v0] of [[20, 10], [100, 10], [200, 40], [500, 5]]) {
    const D = um * 1e-6, m = 1000 * Math.PI * D ** 3 / 6; let v = v0, z = 0; const dt = 2e-7;
    while (v > 0) { const Re = 1.204 * v * D / 1.81e-5, Cd = 24 / Re * (1 + 0.15 * Re ** 0.687) + 0.42 / (1 + 42500 * Re ** -1.16), F = 0.5 * 1.204 * Cd * Math.PI * D * D / 4 * v * v; v -= (9.81 + F / m) * dt; z += v * dt; }
    near(`height of ${um} µm at ${v0} m/s`, M.toss({ um, speed: v0 }).top, z, z * 0.01);
  }
  for (const [um, v0] of [[20, 10], [200, 10], [200, 40]]) { // equation 1 of Wu et al. 2025, with their own drag factor
    const D = um * 1e-6, m = 1000 * Math.PI * D ** 3 / 6, mu = 1.8e-5; let v = v0, z = 0; const dt = 2e-7;
    while (v > 0) { const Re = 1.204 * v * D / mu, a = 1 + 0.15 * Re ** 0.69 + 0.018 * Re / (1 + 4.3e4 * Re ** -1.2); v -= (9.81 + 3 * a * Math.PI * mu * D * v / m) * dt; z += v * dt; }
    near(`the paper's own flight equation, ${um} µm at ${v0} m/s`, M.toss({ um, speed: v0 }).top, z, z * 0.02);
  }
  ok('the example chosen for the text, 200 µm at 40 m/s, is near the news story’s two-thirds of a metre', Math.abs(M.toss({ um: 200, speed: 40 }).top - 0.667) < 0.1);
  const wrong = []; for (const um of M.SIZES) for (let v = 1; v <= 40; v++) { const r = M.toss({ um, speed: v }); if (r.top > v * v / 19.62) wrong.push(['above the no-air height', um, v]); if ((r.kind === 'eye') !== (r.top >= 0.45) || (r.kind === 'float' && r.sink >= 0.05)) wrong.push([um, v, r.kind]); }
  ok('ch4 sentence at every setting', !wrong.length, JSON.stringify(wrong.slice(0, 4))); near('diffusion alone over 30 cm, minutes', M.spread(0.3) / 60, 75, 0.1);
}
/* ch6: the formula must satisfy U·∇c = K∇²c away from the source, and lose nothing: what crosses a sphere is the same at any radius */
{
  const U = 0.1, K = 0.005, c = (x, y, z) => { const r = Math.hypot(x, y, z); return M.cut(U, r, x / r, K) / (4 * Math.PI * K * r); }, h = 1e-3; let worst = 0;
  for (const [x, y, z] of [[0.3, 0.05, 0], [0.1, 0.1, 0.05], [-0.05, 0.05, 0.02], [0.4, 0, 0.1]]) { const c0 = c(x, y, z), lap = (c(x + h, y, z) + c(x - h, y, z) + c(x, y + h, z) + c(x, y - h, z) + c(x, y, z + h) + c(x, y, z - h) - 6 * c0) / (h * h), adv = U * (c(x + h, y, z) - c(x - h, y, z)) / (2 * h); worst = Math.max(worst, Math.abs(adv - K * lap) / Math.abs(adv)); }
  ok('ch6 solves the transport equation', worst < 0.01, worst);
  const flux = r => { let s = 0; const N = 4000; for (let i = 0; i < N; i++) { const mu = -1 + (i + 0.5) * 2 / N, q = Math.sqrt(1 - mu * mu), at = R => c(R * mu, R * q, 0); s += (U * mu * at(r) - K * (at(r + 1e-5) - at(r - 1e-5)) / 2e-5) * 2 * Math.PI * r * r * 2 / N; } return s; };
  near('nothing lost by 10 cm', flux(0.1), 1, 0.005); near('nothing lost by 50 cm', flux(0.5), 1, 0.005);
  const wrong = []; for (const mix of Object.keys(M.MIX)) for (let u = 0; u <= 30; u++) for (let a = 0; a <= 180; a += 15) for (let d = 20; d <= 100; d += 20) { const wind = u / 100, r = M.plume({ wind, angle: a, dist: d, mix }), k = r.kind; if (r.ratio > 1 || (k === 'still') !== (u === 0) || (u && k !== (r.ratio > 0.9 ? 'at' : r.ratio > 0.1 ? 'part' : 'off'))) wrong.push([mix, u, a, d, k]); if (a === 0 && r.ratio !== 1) wrong.push(['towards you', u]); }
  ok('ch6 sentence at every setting', !wrong.length, JSON.stringify(wrong.slice(0, 4))); ok('ch6 sentences claim no direction, so they hold at every angle', [Z, E].every(T => ['at', 'part'].every(k => !/转|送到|turn|carr/.test(T['ch6.say.' + k]))));
  ok('stirring inside the measured range', Object.values(M.MIX).every(k => k >= 0.001 && k <= 0.013));
}
/* ch7: relax the same problem on a grid (oxygen in, used wherever there is any) and compare */
{
  const grid = ({ use = 2, oxygen = 20.9, film = 0 }) => { // depth from total uptake: flux at the surface divided by the rate of use
    const D = 1.97e-9, c0 = 9.09e-3 * oxygen / 20.9, k = use * 1e-3 / 60, dx = 2e-5, nf = Math.round(film * 1e-3 / dx), N = nf + 150, c = new Float64Array(N + 1); c[0] = c0;
    for (let it = 0; it < 60000; it++) { let ch = 0; for (let i = 1; i < N; i++) { const s = i > nf ? k : i === nf ? k / 2 : 0, v = Math.max(0, (c[i - 1] + c[i + 1] - s * dx * dx / D) / 2), q = Math.max(0, c[i] + 1.9 * (v - c[i])); ch = Math.max(ch, Math.abs(q - c[i])); c[i] = q; } c[N] = c[N - 1]; if (ch < 1e-12) break; }
    let i = nf; while (c[i] > 1e-9 && i < N) i++; return (i - nf) * dx * 1e3; };
  for (const p of [{}, { use: 8 }, { oxygen: 60 }, { film: 1 }, { film: 2, use: 1 }]) near('grid agrees ' + JSON.stringify(p), M.brown(p).depth, grid(p), 0.07);
  const b = M.brown(); near('four times the use, half the depth', M.brown({ use: 8 }).depth / b.depth, 0.5, 1e-9); near('four times the oxygen, twice the depth', M.brown({ oxygen: 83.6 }).depth / b.depth, 2, 1e-9);
  near('depth 0 at the front', M.brown({ film: 3 }).at(M.brown({ film: 3 }).depth / 1e3), 0, 1e-9); near('film and mash meet', M.brown({ film: 3 }).at(-1e-12), M.brown({ film: 3 }).at(0), 1e-6);
  near('oxygen in water at 20 °C, Benson and Krause 1984', M.O2.sat, Math.exp(-139.34411 + 1.575701e5 / 293.15 - 6.642308e7 / 293.15 ** 2 + 1.2438e10 / 293.15 ** 3 - 8.621949e11 / 293.15 ** 4), 0.01);
  const wrong = []; for (let use = 0.5; use <= 20; use += 0.5) for (let o = 1; o <= 100; o += 3) for (const film of [0, 0.5, 5, 10]) { const r = M.brown({ use, oxygen: o, film }); if (!(r.depth > 0 && r.depth < 5) || (film > 0) !== (r.kind === 'film')) wrong.push([use, o, film]); } ok('ch7 fits the chart, sentence right', !wrong.length, JSON.stringify(wrong.slice(0, 3)));
}
/* ch8: step the reactions in small time steps: enzyme makes quinone, vitamin C turns it back while it lasts */
{
  for (const p of [{}, { vitc: 3 }, { vitc: 3, enzyme: 0.3 }, { vitc: 1, enzyme: 0.5 }]) {
    let P = 2, A = p.vitc || 0, brown = 0; const e = p.enzyme || 1, dt = 0.002, r = M.lag(p); let start = null;
    for (let i = 0; i < 120 / dt; i++) { const q = 0.05 * e * P * dt, back = Math.min(q, A); A -= back; P -= q - back; brown += q - back; if (start == null && brown > 1e-6) start = i * dt; }
    near('brown at 120 min ' + JSON.stringify(p), r.col(120), brown / 2, 0.002); if (start != null) near('delay ' + JSON.stringify(p), r.wait, start, 0.02);
  }
  near('twice the vitamin C, twice the wait', M.lag({ vitc: 4 }).wait, 2 * M.lag({ vitc: 2 }).wait, 1e-9); near('half the enzyme, twice the wait', M.lag({ vitc: 2, enzyme: 0.5 }).wait, 2 * M.lag({ vitc: 2 }).wait, 1e-9);
}
/* prose numbers and drawings to scale */
{
  const want = { 'ch2.dice': '5.9', 'ch2.mince': '27', 'ch2.blunt': '22', 'ch4.small': '8', 'ch4.mid': '31', 'ch4.big': '73', 'ch4.diff': '75', 'ch6.side': '2', 'ch7.base': '1.0', 'ch7.fast': '0.52', 'ch7.film': '10', 'ch8.w1': '30', 'ch8.w3': '100' }; for (const k in want) ok('prose ' + k, B[k] === want[k], B[k]);
  const bars = f => [...fs.readFileSync(path.join(DIR, 'figures', f), 'utf8').matchAll(/<rect x="[\d.]+" y="[\d.]+" width="([\d.]+)" height="1[46]" rx="2"/g)].map(m => Number(m[1]));
  const T = bars('dg-times.html'); [46, 62, 80, 86, 106].forEach((v, i) => near('Fig. 6 bar ' + v, T[i] / T[4], v / 106, 0.003)); const Cn = bars('dg-counts.html'); near('Fig. 5 ×40', Cn[1] / Cn[0], 40, 0.5); near('Fig. 5 ×4', Cn[3] / Cn[2], 4, 0.05);
  const Lm = bars('dg-lemon.html'); near('Fig. 8 acid to 1% solution', Lm[0] / Lm[2], 4.9, 0.05); near('Fig. 8 vitamin C, 38.7 mg per 100 g and 30.5 g per US fluid ounce (USDA)', Lm[1] / Lm[2], 38.7 * 30.5 / 29.574 / 1000, 0.002);
}
/* copy parity, required wording, links, REGISTRY */
{
  const kz = Object.keys(Z).sort(), ke = Object.keys(E).sort(); ok('same keys', JSON.stringify(kz) === JSON.stringify(ke), kz.filter(k => !ke.includes(k)).concat(ke.filter(k => !kz.includes(k))).join());
  const vars = s => (s.match(/\{\w+\}/g) || []).sort().join(); for (const k of kz) if (E[k] != null) ok('same placeholders ' + k, vars(Z[k]) === vars(E[k]), k);
  const src = ['zh', 'en'].map(l => fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8'));
  ok('droplets, not tears, said in both', /不是眼泪/.test(src[0]) && /counted droplets, though, not tears/.test(src[1])); ok('wet cutting is not recommended, in both', /不值得为这个冒险/.test(src[0]) && /isn't worth the risk/.test(src[1])); ok('part-frozen is not recommended, in both', /这一条我不推荐/.test(src[0]) && /I don't recommend it/.test(src[1]));
  ok('no link to held pages', !/how-cancer-starts|why-teeth-decay|what-blood-pressure-means|why-food-goes-bad|how-kidneys-clean-blood|how-digestion-works/.test(src.join()));
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), P = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8')), html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  ok('slugs agree', R.slug === P.slug && R.path.endsWith(R.slug + '/')); for (const c of R.concepts) ok('anchor exists ' + c.id, html.includes(`id="${c.anchor.slice(1)}"`)); for (const [l, T] of [['zh', Z], ['en', E]]) { ok('REGISTRY desc = front matter, ' + l, R.desc[l] === T['doc.desc'], T['doc.desc']); }
  ok('English description at most 160 characters', R.desc.en.length <= 160, R.desc.en.length);
}
console.log(`${n - fails}/${n} model checks passed`);
process.exit(fails ? 1 : 0);
