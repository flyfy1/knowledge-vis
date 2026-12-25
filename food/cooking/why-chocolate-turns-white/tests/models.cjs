'use strict';
// Checks the page's models against published values and separate calculations written here, then the prose numbers,
// the figures drawn to scale, copy parity and REGISTRY.json.
// Run: node food/cooking/why-chocolate-turns-white/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `got ${a}, expected ${b} ± ${tol}`);

/* ch3: the two published sets, and the 2025 ranges */
{
  const W = [17.3, 23.3, 25.5, 27.5, 33.9, 36.3], L = [13, 20, 23, 25, 30, 33.5], R = [[13, 18], [17.1, 24], [22.4, 28], [21, 33], [30, 34.5], [33.5, 38.5]];
  W.forEach((m, i) => { near('Wille and Lutton ' + M.NAMES[i], M.MELT.wille[i], m, 0); near('Lovegren ' + M.NAMES[i], M.MELT.lovegren[i], L[i], 0); ok('both inside the 2025 range, ' + M.NAMES[i], [m, L[i]].every(x => x >= R[i][0] && x <= R[i][1])); });
  for (const set of ['wille', 'lovegren']) for (let T = 10; T <= 40; T += 0.5) M.NAMES.forEach((k, i) => { if (M.solid(set, T).includes(k) !== (M.MELT[set][i] > T)) ok(`${set} ${k} at ${T}`, false); });
  ok('the sets disagree about form V at 31 °C', M.solid('wille', 31).includes('V') && !M.solid('lovegren', 31).includes('V'));
}
/* ch4: conservation, the published melting ranges, the working temperatures and the outcome sentence at every setting */
{
  ok('ranges inside the published ones (Stobbs 2025: IV 21–33, V 30–34.5)', M.RANGE4[0] >= 21 && M.RANGE4[1] <= 33 && M.RANGE5[0] >= 30 && M.RANGE5[1] <= 34.5);
  let worst = 0, neg = 0, wrong = [], seen = new Set();
  for (let hot = 30; hot <= 60; hot += 2) for (let cool = 20; cool <= 33; cool++) for (let work = 24; work <= 37; work++) {
    const r = M.temper({ hot, cool, work }); seen.add(r.kind);
    for (const q of r.pts) { worst = Math.max(worst, Math.abs(q.iv + q.v + q.liquid - 1)); if (q.iv < 0 || q.v < 0 || q.liquid < -1e-9) neg++; }
    const V = r.last.v, I = r.last.iv, k = r.kind;
    if (k === 'good' && !(V >= 0.02 && V <= 0.05 && I <= 0.0005)) wrong.push([hot, cool, work, k]);
    if (k === 'few' && !(V < 0.02 && I <= 0.0005)) wrong.push([hot, cool, work, k]);
    if (k === 'many' && !(V > 0.05 && I <= 0.0005)) wrong.push([hot, cool, work, k]);
    if (k === 'mixed' && !(I > 0.0005 && work < 31)) wrong.push([hot, cool, work, k]);
    if (work > cool && work >= M.RANGE4[1] && I > 1e-6) wrong.push([hot, cool, work, 'IV above its melting range', I]);
    if (work > cool && work >= M.RANGE5[1] && V > 1e-6) wrong.push([hot, cool, work, 'V above its melting range', V]);
    if (hot >= 40 && r.hotEnd.v + r.hotEnd.iv > 1e-3) wrong.push([hot, cool, work, 'not melted']);
  }
  ok('IV + V + liquid = 1 everywhere', worst < 1e-9, worst); ok('no negative share', neg === 0, neg); ok('the sentence fits the numbers at every setting', wrong.length === 0, JSON.stringify(wrong.slice(0, 5)));
  ok('every outcome can be reached', ['good', 'few', 'many', 'mixed', 'thick', 'lost', 'old'].every(k => seen.has(k)), [...seen].join());
  // the text and the lab must agree: cool to 27–29 °C, then only 31–32 °C is right for dark chocolate
  for (const c of [27, 28, 29]) {
    for (const w of [31, 31.5, 32]) { const r = M.temper({ hot: 50, cool: c, work: w }); ok(`2025 routine 50/${c}/${w} is accepted`, r.kind === 'good', r.kind + ' ' + r.last.v); }
    for (const w of [28, 28.5, 29, 29.5, 30, 30.5]) ok(`rewarming ${c} to ${w} is refused`, ['mixed', 'thick'].includes(M.temper({ hot: 50, cool: c, work: w }).kind));
    for (const w of [33.5, 34, 35]) ok(`rewarming ${c} to ${w} is refused`, ['few', 'lost'].includes(M.temper({ hot: 50, cool: c, work: w }).kind));
  }
  ok('no rewarming leaves form IV or a paste', ['mixed', 'thick'].includes(M.temper({ hot: 50, cool: 25, work: 25 }).kind));
}
/* ch5: the closed form against random spheres; the scaling when seeds double or halve */
{
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;       // fixed seed
  const cover = (share, size, t) => { const q = M.seeding({ share, size }), box = 420, m = Math.round(q.N * box ** 3), R = size / 2 + M.GROW * t, P = Array.from({ length: m }, () => [rnd() * box, rnd() * box, rnd() * box]); let hit = 0; const K = 20000; for (let i = 0; i < K; i++) { const p = [rnd() * box, rnd() * box, rnd() * box]; if (P.some(o => { let d = 0; for (let j = 0; j < 3; j++) { let e = Math.abs(o[j] - p[j]); if (e > box / 2) e = box - e; d += e * e; } return d < R * R; })) hit++; } return hit / K; };
  for (const [a, z, t] of [[1, 25, 20], [1, 25, 39], [3, 25, 20], [2, 50, 45]]) near(`random spheres, ${a} % of ${z} µm after ${t} min`, cover(a, z, t), M.seeding({ share: a, size: z }).set(t), 0.05);
  near('no seeds: set to the measured 202 min', M.seeding({ share: 0 }).reach(), 202.3, 0.5);
  const r = (a, z) => M.seeding({ share: a, size: z }).reach() + z / 2;             // radius at half-way
  near('twice the seeds: distance to cover × 2^(−1/3)', r(2, 25) / r(1, 25), 2 ** (-1 / 3), 0.005); near('seeds half as wide: distance × 1/2', r(1, 25) / r(1, 50), 0.5, 0.03);
  near('half the width, same weight: eight times the number', M.seeding({ share: 1, size: 25 }).N / M.seeding({ share: 1, size: 50 }).N, 8, 1e-9); near('seeds fill their own share at the start', M.seeding({ share: 1, size: 25 }).set(0), 0.01, 1e-4);
  ok('halving the size beats doubling the amount', r(1, 25) - 12.5 < r(2, 50) - 25);
  for (const a of [0.5, 1, 5]) for (const z of [10, 60]) { const f = M.seeding({ share: a, size: z }).fromSeeds(); ok('share from seeds is a share', f > 0.7 && f <= 1.0001, f); } near('no seeds, nothing from seeds', M.seeding({ share: 0 }).fromSeeds(), 0, 1e-12);
}
/* ch6, ch7: the solid-fat curve */
{
  const s = M.solidFat; ok('25 °C inside 55.8–58.9, to reading error (Hou 2025, text)', s(25) >= 55.8 && s(25) <= 59.5); ok('35 °C inside 0.9–1.4', s(35) >= 0.9 && s(35) <= 1.4); ok('mouth, 37 °C: under 1 %', s(37) < 1);
  for (const [T, y] of [[10, 87], [20, 78], [30, 20], [40, 0]]) near(`through the point read at ${T} °C`, s(T), y, 1e-9);
  let up = 0; for (let T = 0; T < 45; T += 0.05) if (s(T + 0.05) > s(T) + 1e-9) up++; ok('never rises with temperature', up === 0, up);
  // straight lines between the same points, written here, against the smooth curve
  const P = [[20, 78], [25, 59], [30, 20], [35, 1]], lin = T => { const k = P.findIndex((q, n) => T >= q[0] && T <= P[n + 1][0]), [x0, y0] = P[k], [x1, y1] = P[k + 1]; return y0 + (y1 - y0) * (T - x0) / (x1 - x0); };
  for (let T = 20; T < 35; T++) near(`smooth curve near straight lines at ${T} °C`, s(T), lin(T), 4);
  const m = (a, b) => M.swing({ low: a, high: b }).melted; near('20 to 29 °C, by straight lines', m(20, 29), 78 - lin(29), 2); near('20 to 32 °C, by straight lines', m(20, 32), 78 - lin(32), 4);
  ok('steady 20 < 20–29 < 20–32 (order of Zhao and James 2019)', m(20, 20) === 0 && m(20, 29) > 0 && m(20, 32) > m(20, 29)); ok('warmest below coolest gives no negative', m(25, 15) === 0);
  let bad = 0; for (let a = 8; a <= 28; a++) for (let b = a; b <= 38; b++) { const q = M.swing({ low: a, high: b }); if ((q.kind === 'gone') !== (q.b < 5)) bad++; if (q.kind === 'still' && q.melted >= 0.5) bad++; if (q.kind === 'big' && q.melted < 15) bad++; } ok('sentence fits at every setting', bad === 0, bad);
}
/* ch11: dew point */
{
  ok('coefficients are AEKR, Alduchov and Eskridge 1996, Table II', /17\.625/.test(M.dew.toString() + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')) && /243\.04/.test(fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  near('25 °C, 60 %: 16.7 °C', M.dew(25, 60), 16.7, 0.05); near('100 % humidity: the air itself', M.dew(25, 100), 25, 1e-9);
  // vapour pressure route with other published constants (17.62, 243.12; 6.112 hPa), solved by bisection
  const es = T => 6.112 * Math.exp(17.62 * T / (243.12 + T)), solve = e => { let a = -40, b = 60; for (let i = 0; i < 80; i++) { const c = (a + b) / 2; if (es(c) < e) a = c; else b = c; } return a; };
  for (const [T, h] of [[10, 30], [25, 60], [30, 80], [35, 95]]) near(`other constants, ${T} °C ${h} %`, M.dew(T, h), solve(es(T) * h / 100), 0.05);
  for (const h of [60, 70, 80, 90]) near(`rule of thumb, 1 °C per 5 % (Lawrence 2005), ${h} %`, M.dew(25, h), 25 - (100 - h) / 5, 1); near('rhFor inverts dew', M.dew(25, M.rhFor(25, 5)), 5, 1e-9);
  let bad = 0; for (let a = 10; a <= 35; a++) for (let h = 20; h <= 95; h += 5) for (let b = 0; b <= a; b++) { const w = M.wet({ air: a, rh: h, bar: b }); if ((w.kind === 'wet') !== (b <= M.dew(a, h) - 1) && Math.abs(w.gap) !== 1) bad++; } ok('wet exactly when the surface is a degree or more below the dew point', bad === 0, bad);
}
/* prose numbers, conversions, the figure drawn to scale */
{
  near('427 / 97.6: more than four times', 427 / 97.6, 4.4, 0.05); for (const [c, f] of [[50, 122], [27, 81], [29, 84], [31, 88], [32, 90], [45, 113], [34, 93], [28, 82], [23, 73], [25, 77], [35, 95], [37, 99], [40, 104], [20, 68], [18, 64], [30, 86], [4, 39], [16.7, 62], [33.31, 92], [36, 97], [12, 54]]) near(`${c} °C = ${f} °F`, c * 1.8 + 32, f, 0.6);
  const svg = fs.readFileSync(path.join(DIR, 'figures', 'dg-kinds.html'), 'utf8'), w = [...svg.matchAll(/width="([\d.]+)" height="26"/g)].map(q => +q[1] / 3.36); near('bars to scale', JSON.stringify(w.map(x => Math.round(x))) === JSON.stringify([100, 18, 17, 100, 25, 12, 100, 20, 14]) ? 0 : 1, 0, 0);
  { const c = fs.readFileSync(path.join(DIR, 'figures', 'dg-cracks.html'), 'utf8'), q = [...c.matchAll(/class="bar" x="14" y="\d+" width="([\d.]+)"/g)].map(m => +m[1]); near('crack bars to scale, 4.1 : 7.9', q[0] / q[1], 4.1 / 7.9, 0.001); near('crack axis: 8 % ends at 302', 14 + q[1] / 7.9 * 8, 302, 0.2); }
  { const c = fs.readFileSync(path.join(DIR, 'figures', 'dg-melt.html'), 'utf8'), q = [...c.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)"/g)].map(m => [(+m[1] - 6.25) / 8.344, (250 - m[2]) / 2.1]); ok('dg-melt dots', q.length === 7 && q.every(([T, y]) => Math.abs(y - M.solidFat(T)) < 0.2), JSON.stringify(q)); }
  ok('no curve marker left in dg-melt', !fs.readFileSync(path.join(DIR, 'figures', 'dg-melt.html'), 'utf8').includes('@@')); for (const [k, v] of Object.entries(B)) ok('binding ' + k, /^[\d.,]+$/.test(v), v);
}
/* copy parity, safety wording, links, REGISTRY */
{
  const kz = Object.keys(Z).sort(), ke = Object.keys(E).sort(); ok('same keys', JSON.stringify(kz) === JSON.stringify(ke), kz.filter(k => !ke.includes(k)).concat(ke.filter(k => !kz.includes(k))).join());
  const vars = s => (s.match(/\{\w+\}/g) || []).sort().join(); for (const k of kz) if (E[k] != null) ok('same placeholders ' + k, vars(Z[k]) === vars(E[k]), k);
  const all = l => Object.values(l).join('\n'); ok('CFIA words quoted', all(E).includes('harmless and safe to eat')); ok('mould: the words of the Centre for Food Safety, in both, twice', (all(E).match(/Centre for Food Safety says/g) || []).length > 1 && /you should discard food when you see mould on it/.test(all(E)) && (all(Z).match(/香港食物安全中心的说法是/g) || []).length > 1 && /如发现食物有霉菌，便应丢弃/.test(all(Z))); ok('no advice of our own on eating it', !/don't eat it|throw the whole piece/.test(all(E)) && !/就别吃|整块扔掉/.test(all(Z))); ok('tests do not rule out mould, said in both', /does not rule out mould/.test(all(E)) && /不能排除发霉/.test(all(Z)));
  const src = ['zh', 'en'].map(l => fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8')).join('\n'); ok('no link to held pages', !/how-cancer-starts|why-teeth-decay|what-blood-pressure-means|why-food-goes-bad/.test(src));
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), P = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8')), html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  ok('slugs agree', R.slug === P.slug && R.path.endsWith(R.slug + '/')); for (const c of R.concepts) ok('anchor exists ' + c.id, html.includes(`id="${c.anchor.slice(1)}"`)); for (const [l, T] of [['zh', Z], ['en', E]]) ok('REGISTRY desc = front matter, ' + l, R.desc[l] === T['doc.desc'], T['doc.desc']);
  ok('English description at most 160 characters', R.desc.en.length <= 160, R.desc.en.length);
}
console.log(`${n - fails}/${n} model checks passed`);
process.exit(fails ? 1 : 0);
