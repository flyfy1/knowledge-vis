'use strict';
// Model, prose and copy checks. Run: node earth/astronomy/what-dark-matter-is/tests/models.cjs
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
const load = l => { const w = {}; new Function('window', fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'))(w); return w.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, c, got) => { n++; if (!c) { fails++; console.error('FAIL', name, got === undefined ? '' : got); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `${a} vs ${b}`);

/* data: spot values from the published tables */
{
  const P = M.D.GAL; ok('SPARC point counts', P.ngc3198.pts.length === 43 && P.ngc6503.pts.length === 31 && P.ddo154.pts.length === 12); ok('last point of NGC 3198', JSON.stringify(P.ngc3198.pts[42]) === '[44.08,149,3,47.84,61.63]', P.ngc3198.pts[42]);
  // Planck 2018, 1807.06205 Table 5: peaks 220.6 / 5733, 538.1 / 2586, 809.8 / 2518; the CAMB run must hit them
  const C = M.D.CAMB, top = (a, lo, hi) => { let b = [0, 0]; a.forEach((d, i) => { const l = C.l0 + i * C.dl; if (l >= lo && l <= hi && d > b[1]) b = [l, d]; }); return b; };
  for (const [l, d, lo, hi, e] of [[220.6, 5733, 150, 300, 40], [538.1, 2586, 480, 600, 25], [809.8, 2518, 750, 880, 35]]) { const q = top(C.real, lo, hi); near(`CAMB peak at ${l}`, q[0], l, 12); near(`height of the peak at ${l}`, q[1], d, e); }
  ok('without dark matter: first peak over twice as high, third about half the second', top(C.none, 150, 450)[1] > 2 * 5733 && top(C.none, 1100, 1300)[1] / top(C.none, 700, 850)[1] < 0.6);
  let chi = 0, k = 0; for (const [l, d, a, b] of M.D.SKY) if (l >= 52 && l <= 1400) { const x = (l - C.l0) / C.dl, i = Math.floor(x), m = C.real[i] + (C.real[i + 1] - C.real[i]) * (x - i); chi += ((d - m) / Math.max((a + b) / 2, 25)) ** 2; k++; } ok('gold line runs through the Planck points', chi / k < 2.5, chi / k);
}
/* ch1 */
near('the Sun from the Earth\'s speed', M.weigh(29.78, 1.496e11), M.SUN, 0.01e30);
for (const [r, v] of [[57.9, 47.4], [108.2, 35.0], [149.6, 29.8], [228, 24.1], [778.5, 13.1], [1432, 9.7], [2867, 6.8], [4515, 5.4]]) near(`NASA speed at ${r}`, M.orbitV(r), v, 0.6);
/* ch2: halo fits by scipy least_squares on the same tables */
for (const [id, v, c, x] of [['ngc3198', 141.80, 2.521, 44.01], ['ngc6503', 113.65, 1.701, 41.63], ['ddo154', 56.03, 1.502, 3.996]]) { const f = M.fitHalo(id, 0.5); near(`${id} halo speed`, f.vinf, v, 1.6); near(`${id} core`, f.rc, c, 0.16); near(`${id} chi2`, f.chi, x, 1.4); }
near('halo speed squared equals G times its mass inside, by adding up shells', (() => { const v = 140, c = 3, R = 40; let m = 0; for (let i = 0; i < 40000; i++) { const r = R * (i + 0.5) / 40000; m += 4 * Math.PI * r * r * v * v / (4 * Math.PI * M.G * c * c * (1 + (r / c) ** 2)) * R / 40000; } return M.G * m / R / M.halo2(R, v, c); })(), 1, 1e-4);
near('mass by hand in SI units', M.curve('ngc3198', 0.5, 0, 5).inside * M.SUN, 149e3 ** 2 * 44.08 * M.KPC / M.G_SI, 3e38);
ok('stars alone never do it', ['ngc3198', 'ngc6503', 'ddo154'].every(g => { for (let u = 0; u <= 1; u += 0.05) if (M.curve(g, u, 0, 5).miss < 0.15 * M.D.GAL[g].vflat) return false; return true; }));
ok('a halo can be found for light and for heavy stars', [0.3, 0.5, 0.7].every(u => { const f = M.fitHalo('ngc3198', u); return M.curve('ngc3198', u, f.vinf, f.rc).miss < 0.07 * 150; }));
/* ch3 */
near('Zwicky 1933 got 80 km/s', M.zwicky(8e11, 1e24), 80, 1); near('mass inside 2.9 Mpc is Lokas & Mamon\'s 1.4e15', M.CL.M * Math.pow(2.9 ** 2 / (2.9 ** 2 + M.CL.a ** 2), 1.5), 1.4e15, 1e10);
near('starting speeds: Plummer sphere, sigma^2 = pi G M / 32 a', M.cluster(1, 0.2).sigma, Math.sqrt(Math.PI * 4.30091e-9 * M.CL.M / (32 * M.CL.a)), 45);
{ const g = f => { let s = 0; for (const k of [3, 4, 5]) s += M.cluster(f, 10, k).grow / 3; return s; }; near('full mass holds for 10 billion years', g(1), 1, 0.1); ok('half the mass is the edge: 0.7 settles, 0.4 keeps growing', g(0.7) < 2.6 && g(0.4) > 5, [g(0.7), g(0.4)]); ok('visible 15% is gone', g(0.15) > 8);
  const c = M.cluster(0.15).frames, h = i => c[i].half; ok('without mass the size grows steadily', (h(50) - h(40)) / (h(30) - h(20)) > 0.8); }
{ const F = M.cluster(0.55).frames, half = t => F[Math.round(t / 0.2)].half / F[0].half; ok('just over half the mass: still swelling after 10 billion years, so it has its own verdict', half(10) > half(8) && half(8) > half(6) && half(10) > 3); }
{ const F = M.cluster(0.65).frames, top = Math.max(...F.map(q => q.half)); ok('from 65% on it has stopped swelling before 10 billion years', F[F.length - 1].half < top); }
/* ch4: Euclid paper 1.53e11; example 2 on the live lensing page 5.5e11 */
{ const d = M.lensDist(0.042, 0.406); near('distance to lens (scipy)', d.l, 177.49, 0.05); near('to source', d.s, 1156.46, 0.05); near('between', d.ls, 1024.92, 0.05); near('NGC 6505 ring', M.ringMass(2.5, d.l, d.s, d.ls) / 1.53e11, 1, 0.02); near('live page, example 2', M.ringMass(1.5, 1000, 2000, 1000) / 5.5e11, 1, 0.02); near('ring radius 2.1 kpc', 2.5 * Math.PI / 648000 * d.l * 1e3, 2.1, 0.07); }
/* ch5 */
{
  const B = M.lensDist(0.296, 1), K = M.crit(B.l, B.s, B.ls) * Math.PI * 0.01; near('gas strength in the lab from 6.6e12 Suns', 6.6e12 / K, M.STR.gas[0], 0.002); near('stars', 0.54e12 / K, M.STR.stars[0], 2e-4);
  let e = 0; for (const [x, y] of [[0.1, 0.05], [0.3, -0.2], [0.7, 0.1]]) { const L = [[0, 0, 0.5]], s = M.shear(L, x, y), r = Math.hypot(x, y); let m = 0; for (let i = 0; i < 4000; i++) { const q = r * (i + 0.5) / 4000; m += M.shear(L, q, 0)[2] * 2 * q * r / 4000 / (r * r); } e = Math.max(e, Math.abs(Math.hypot(s[0], s[1]) - (m - s[2]))); } ok('shear = mean strength inside minus strength there', e < 1e-3, e);
  for (const w of ['gal', 'gas', 'none']) { let a = 0, b = 0, sa = 0, ea = 0; const N = 60, want = w === 'gal' ? [0.28, 0.0725] : w === 'gas' ? [0.0066, 0.28] : [0.0066, 0.0725]; for (let s = 1; s <= N; s++) { const q = M.weighSky(M.sky(w, 3000, s)); a += q.gal / N; b += q.gas / N; sa += (q.gal - want[0]) ** 2 / N; ea += q.eGal / N; } near(`${w}: mass at galaxies recovered`, a, want[0], 0.02); near(`${w}: mass at gas recovered`, b, want[1], 0.02); near(`${w}: scatter matches the stated error`, Math.sqrt(sa) / ea, 1, 0.3); }
  ok('map peaks at the galaxies', (S => M.massAt(S, -0.36, 0) > 2 * M.massAt(S, 0, -0.35))(M.sky('gal', 6000, 5)));
}
/* ch7: scipy solve_ivp on the same equations; CAMB (k = 0.7/Mpc); closed form in matter and radiation */
{
  const g = M.grow(1, 1), at = z => g.rows.reduce((a, q) => (Math.abs(q.z - z) < Math.abs(a.z - z) ? q : a)); near('today (scipy)', g.today, 1.96386, 0.004); near('no dark matter: growth (scipy)', M.grow(0, 1).times, 155.91, 0.5);
  for (const [z, c, b] of [[100, 0.0255, 0.0181], [50, 0.049, 0.041], [20, 0.116, 0.108], [10, 0.22, 0.211], [5, 0.401, 0.392]]) { near(`CAMB dark, z ${z}`, at(z).c / c, 1, 0.06); near(`CAMB ordinary, z ${z}`, at(z).d / b, 1, 0.08); }
  near('age of the universe', g.age, 13.8, 0.1); ok('without dark matter even the strongest lump fails', M.grow(0, 5).hit === null && M.grow(0, 5).today < 0.1); ok('default lump starts before 1 billion years', M.grow(1, 3).hit.t < 1);
}
ok('even a black hole of 1e20 kg is smaller than a bacterium', 2 * M.G_SI * 1e20 / M.C_SI ** 2 < 5e-7);
/* ch9: Monte Carlo over 4 million halo velocities (numpy); LZ 2024 */
for (const [m, s, e, x] of [[40, 2.2e-48, 4.2, 2.0583], [10, 1e-46, 1, 0.3319], [1000, 1e-46, 1, 1.9875], [100, 1e-46, 1, 16.302]]) near(`hits, ${m} GeV`, M.events(m, s, e) / x, 1, 0.012);
near('LZ 2024 limit at 40 GeV within 30%', M.reach(40, 4.2) / 2.2e-48, 1, 0.3); near('chance of none at the line is 10%', Math.exp(-M.events(40, M.reach(40, 4.2), 4.2)), 0.1, 1e-3);
/* ch10 */
near('MOND flat speed of NGC 3198 against SPARC', M.mond('ngc3198', 0.5, M.A0).flat, 150.1, 3.9); near('NGC 6503', M.mond('ngc6503', 0.5, M.A0).flat, 116.3, 8); near('DDO 154', M.mond('ddo154', 0.5, M.A0).flat, 47, 3.5);
{ // how far NGC 3198 would have to give way: speed goes as the square root of the distance, because the pull of a given amount of light does not change with it
  const edge = u => { const q = M.mond('ngc3198', u, M.A0).end; return q.all / q.v; }; near('NGC 3198 edge fits if it is about a fifth closer', 1 - 1 / edge(0.5) ** 2, 0.2, 0.03); let a = 0, b = 0.5; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (edge(m) > 1) b = m; else a = m; } near('or if its stars are about a fifth as heavy', a / 0.5, 0.2, 0.03); }
near('strong gravity is Newton', M.mondG(1e-7, M.A0) / 1e-7, 1, 1e-9); near('weak gravity is the geometric mean', M.mondG(1e-16, M.A0) / Math.sqrt(1e-16 * M.A0), 1, 1e-3); ok('zero threshold is Newton', M.mond('ngc3198', 0.5, 0).rows.every(q => Math.abs(q.all - q.bar) < 1e-9)); ok('Newton misses by far more', ['ngc3198', 'ngc6503', 'ddo154'].every(g => M.mond(g, 0.5, 0).miss > 4 * M.mond(g, 0.5, M.A0).miss));
/* ch11 */
near('matter share at half size', M.mix(0.5).m, 0.315 * 8 / (0.315 * 8 + 0.685), 1e-12);
/* figures drawn to scale */
{
  const svg = k => fs.readFileSync(path.join(DIR, `figures/dg-${k}.html`), 'utf8'), dots = [...svg('sigma').matchAll(/<circle cx="([\d.]+)"/g)].map(q => (q[1] - 20) / 60); [3.1, 3.2, 3.0, 2.6].forEach((v, i) => near(`Fig. 8 dot ${v}`, dots[i], v, 0.01)); const bar = svg('sigma').match(/x1="([\d.]+)" y1="(\d+)" x2="([\d.]+)" y2="\2" stroke="#63c7e6"/); near('Fig. 8 range low', (bar[1] - 20) / 60, 2.8, 0.01); near('Fig. 8 range high', (bar[3] - 20) / 60, 4.2, 0.01);
  const w = [...svg('budget').matchAll(/<rect [^>]*width="([\d.]+)"/g)].map(q => q[1] / 3.3); [4.9, 26.5, 68.6, 78.6, 21.4].forEach((v, i) => near(`Fig. 7 bar ${i}`, w[i], v, 0.1));
}
/* prose numbers */
const want = {"ch1.sun":"1.99","ch2.kly":{"zh":"14.4 万","en":"144,000"},"ch2.kpc":"44.08","ch2.inside":{"zh":"2,275 亿个","en":"227.5 billion"},"ch2.vis":{"zh":"336 亿","en":"33.6 billion"},"ch2.ratio":"6.8","ch3.zw":"80","ch3.vr":"12.5","ch3.sq":"157","ch3.sq3":"471","ch3.dist":{"zh":"3.5","en":"350"},"ch3.far":"8","ch3.now":"6.7","ch4.coin":{"zh":"1,030","en":"1,000"},"ch4.rad":"1.21","ch4.d":"200","ch4.dm":"6.2","ch4.m":{"zh":"1,540","en":"154"},"ch5.s":"43","ch5.r":"5","ch6.obs":"97%","ch6.none":"53%","ch6.share":"84","ch6.bbn":"0.02205","ch6.cmb":"0.02237","ch6.diff":"1.5","ch7.dens":{"zh":"20","en":"200,000"},"ch7.none":"156","ch8.rs":"1.5","ch8.nax":"91","ch8.nwimp":"7.5","ch8.au":"7.5","ch9.reach":"2.5","ch10.year":"370","ch10.mb":{"zh":"336","en":"33.6"},"ch10.flat":"152","ch10.cl":"17","ch10.over":"19","ch11.prot":"3.5","ch11.denser":{"zh":"9","en":"90,000"}};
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
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== 'what-dark-matter-is') for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === 'what-dark-matter-is'); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
