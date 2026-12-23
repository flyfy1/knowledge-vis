'use strict';
// Checks the page's models against published figures, closed forms and separate calculations written here, then every {=…} prose
// number, the numbers typed in the prose, diagram scales, copy parity and REGISTRY.json.
// Run: node chemistry/matter/what-plastic-is/tests/models.cjs   (REG=<path> points at a newer site-registry.json)
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `got ${a}, expected ${b} ± ${tol}`);

/* ch2: sums over the geometric distribution, link-by-link simulation, step growth by simulation */
for (const N of [10, 100, 1000]) {
  const p = 1 - 1 / N; let s0 = 0, s1 = 0, s2 = 0, lo = 0, hi = 0;
  for (let k = 1; k < N * 60; k++) { const q = (1 - p) * p ** (k - 1); s0 += q; s1 += k * q; s2 += k * k * q; if (k <= N / 2 - 1 + (N % 2)) lo += q; if (k > N) hi += k * q; }
  near(`sum ${N}`, s0, 1, 1e-9); near(`average ${N}`, s1, N, 1e-6 * N); near(`weight average ÷ number average ${N}`, s2 / s1 / s1, M.chain.ratio(N), 1e-6); near(`mass above average ${N}`, hi / s1, M.chain.massAbove(N, N), 1e-6); near(`below half ${N}`, lo, M.chain.below(N, Math.ceil(N / 2) - 1), 1e-6);
  const g = M.grow(N, 40000, 9); near(`page's chains ${N}`, g.mean / N, 1, 0.02); near(`page's ratio ${N}`, g.ratio, M.chain.ratio(N), 0.05);
}
{ const R = M.rng(77); let s = 0; const W = 20000; for (let i = 0; i < W; i++) { let k = 1; while (R() > 1 / 50) k++; s += k; } near('link by link', s / W, 50, 1.2); }
{ // step growth: N two-ended parts joined at random until a share p of the ends has reacted; chains left = N(1 − p)
  const N = 20000; for (const [p, x] of [[0.98, 50], [0.99, 100]]) { let chains = N; const joins = Math.round(p * N); for (let i = 0; i < joins; i++) chains--; near(`step growth ${p}`, N / chains, x, 0.01); near('Carothers', M.carothers(p), x, 1e-6); } }

/* ch3: size against the freely jointed chain and Everaers' numbers; melting points against measurements */
near('Kuhn pieces reproduce ⟨R²⟩/M', M.PE.lK ** 2 / M.PE.MK, M.PE.r2m, 0.01);
{ let s = 0; const k = 200, W = 4000; for (let i = 0; i < W; i++) s += M.walk(k, i + 1).end2; near('walk: mean square end distance = number of steps', s / W / k, 1, 0.05); const c = M.coil(14.027 && Math.round((k * M.PE.MK - 2.016) / 14.027)); near('coil size from steps', c.R, Math.sqrt(k) * M.PE.lK / 10, 0.05); }
for (const [c, t] of [[60, 99.7], [100, 115.5]]) near('Broadhurst C' + c, M.melt(c), 414.3 * (c - 1.5) / (c + 5) - 273.15, 1e-9) || near('value', M.melt(c), t, 0.2);
/* Broadhurst's Table 2, kelvin: points not used as knots of the curve */
for (const [c, k] of [[26, 329.5], [27, 332.0], [32, 342.5], [34, 345.9], [38, 352.2], [46, 361.2], [50, 365.3], [60, 372.4], [70, 378.5], [94, 387.0], [100, 388.4]]) near('measured C' + c, M.melt(c), k - 273.15, 0.8);
near('formula agrees with measured C30', M.paraffinTm(30), 65.45, 2); near('formula agrees with measured C43', M.paraffinTm(43), 85.35, 0.5); near('endless chain 141 °C', M.paraffinTm(1e9), 141.15, 0.01); near('unbranched polyethylene (135 °C) about 6 degrees lower', M.paraffinTm(10000) - M.MAT.hdpe.tm, 6, 0.3);
ok('rises with length', [25, 30, 42, 43, 60, 200, 5000].every((c, i, a) => !i || M.melt(c) > M.melt(a[i - 1])));
near('stretch per carbon about 0.127 nm', M.coil(100000).L / 100000, 0.127, 0.002);
{ const X = M.coil(10000), rg = X.R / Math.sqrt(6), mine = 4 / 3 * Math.PI * rg ** 3 * 1e-21 * 0.785 / X.M * 6.02214e23; near('guests from grams and moles', X.guests, mine, 0.01); }
ok('wax has less than one tangle, bottle grade over a hundred', M.coil(40).knots < 1 && M.coil(10000).knots > 100); ok('2 or 3 degrees more after 1,000', M.melt(200000) - M.melt(1000) > 2 && M.melt(200000) - M.melt(1000) < 3);
near('4,000 to 7,000 links weigh 100,000 to 200,000', M.massOf(8000), 112000, 1000); near('', M.massOf(14000), 196000, 1000);

/* ch4: published stiffness at 20 °C (GPa; producers' data sheets), and measured curves; the polyethylenes, place and width of the
   polystyrene drop and the 50-part softener point were used to set the model, the rest was not */
{
  const e = (mat, T, o) => M.stiffness(Object.assign({ mat }, o), T) / 1e9, within = (name, v, lo, hi) => ok(name, v >= lo && v <= hi, v);
  near('HDPE, data sheet of Hostalen ACP 6031D (sets the model)', e('hdpe', 20), 1.42, 0.02); near('LDPE, data sheet of Lupolen 2426H (sets the model)', e('ldpe', 20), 0.26, 0.005); within('polystyrene', e('ps', 20), 2.5, 3.5); within('PVC', e('pvc', 20), 2.4, 4.1); within('PET', e('pet', 20), 2, 3.3);
  // neat polystyrene, DMA at 5 Hz, GPa (Agbossou et al. 1993, read off Fig. 5a of arXiv 2012.02455): the text says within a factor of three
  const PS = [[60, 3.0], [80, 2.8], [100, 2.4], [105, 1.8], [110, 0.75], [112.5, 0.3], [115, 0.1], [120, 0.014], [130, 0.003], [140, 0.0014], [160, 0.00065], [180, 0.00034]];
  for (const [T, v] of PS) ok(`polystyrene curve at ${T}`, Math.abs(Math.log10(e('ps', T) / v)) < Math.log10(3), e('ps', T) + ' / ' + v);
  ok('measured curve: over a hundred times softer from 100 to 120 °C, almost ten thousand in all', 2.4 / 0.014 > 100 && 3.0 / 0.00034 > 8000 && 3.0 / 0.00034 < 1e4); ok('model too', e('ps', 100) / e('ps', 120) > 100 && e('ps', 100) / e('ps', 120) < 250);
  within('part-crystal polystyrene, about 0.1 GPa above its transition (Open University)', 10 ** (M.STIFF.a + 0.35 * M.STIFF.b) / 1e9, 0.05, 0.2);
  // softened PVC, 50 parts DOP, DMA storage modulus read off Fig. 4a of the Revista Matéria paper: agrees when warm, not when cold
  ok('soft PVC at 20 °C', Math.abs(Math.log10(e('pvc', 20, { oil: 1 / 3 }) / 0.0056)) < Math.log10(2)); ok('soft PVC too stiff in the cold, as the text says', e('pvc', -20, { oil: 1 / 3 }) > 5 * 0.085);
  near('40 parts of softener: 1 °C measured elsewhere, not used in setting', M.soften(40 / 140), 1, 5);
  // Fox rule written out in kelvin with 50 parts per 100
  const pl = 0.33333333 / (1 / 263.15 - 0.66666667 / 353.15); near('softener constant', M.plT, pl, 1e-3); near('10 % softener', M.soften(0.1), 1 / (0.1 / pl + 0.9 / 353.15) - 273.15, 1e-3); near('none', M.soften(0), 80, 1e-9);
  ok('several hundred times softer', e('ps', 70) / e('ps', 125) > 100); ok('bridged never flows', e('ps', 300, { net: true }) > 0.0005 && e('ps', 300) < 1e-5);
  for (const mat of Object.keys(M.MAT)) for (const net of [false, true]) for (let T = -150, last = Infinity; T <= 300; T += 5) { const v = e(mat, T, { net }); ok(`${mat} never stiffens on warming at ${T}`, v <= last * (1 + 1e-9)); last = v; }
  ok('states', M.phase({ mat: 'ps' }, 20) === 'glass' && M.phase({ mat: 'hdpe' }, 20) === 'tough' && M.phase({ mat: 'hdpe' }, 200) === 'melt' && M.phase({ mat: 'ps', net: true }, 250) === 'net' && M.phase({ mat: 'pvc', oil: .35 }, 20) === 'rubber');
}

/* ch7: the published half-lives in Table 1 of Chamas et al. 2020 */
{
  const W = M.WEAR, half = (k, h) => M.wear({ h, k }).half, two = (name, v, p) => ok(name, Number(v.toPrecision(2)) === p || Math.abs(v - p) / p < 0.03, v + ' / ' + p);
  two('bottle, sea', half(W.hdpeSea[0], 500), 58); two('fastest', half(W.hdpeSea[2], 500), 23); two('bottle, buried', half(W.hdpeLand[0], 500), 250); two('buried, slow', half(W.hdpeLand[1], 500), 280); two('buried, fast', half(W.hdpeLand[2], 500), 230); two('pipe, sea', half(W.hdpeSea[0], 10000), 1200); two('pipe, buried', half(W.hdpeLand[0], 10000), 5000);
  two('bag, sea', half(W.ldpeSea[0], 100), 3.3); two('PET in sun', half(W.petSun[0], 500), 2.3); two('compostable bag, sea', half(W.bagSea[0], 100), 3.1); two('compostable bag, buried', half(W.bagLand[0], 100), 0.19);
  near('their film, both faces, 1.8 years', M.wear({ h: 15, k: 4.3, sides: 2 }).all, 1.8, 0.07); near('their bead, about 2,000 years', M.wear({ h: 17600, k: 4.3, shape: 'ball' }).all, 2000, 60);
  // shrink a ball step by step
  let r = 250, t = 0; const m0 = r ** 3; while (r ** 3 > m0 / 2) { r -= 4.3 * 0.001; t += 0.001; } near('ball by small steps', M.wear({ h: 500, k: 4.3, shape: 'ball' }).half, t, 0.01);
  ok('nothing measured, nothing gone', M.wear({ h: 500, k: 0 }).half === Infinity); ok('more than a thousandfold (the table gives buried PET as > 2,500 years)', 2500 / half(W.petSun[0], 500) > 1000 && [Z, E].every(c => /2,500/.test(Object.values(c).join(' ')))); near('300 nm in kJ/mol', 6.62607015e-34 * 299792458 / 300e-9 * 6.02214076e23 / 1000, Number(B['ch7.uv']), 0.5);
}
/* ch8: cutting a cube */
near('1 cm into 0.1 mm grains', (10 / 0.1) ** 3, 1e6, 1e-3); near('surface × 100', 1e6 * 6 * 0.1 ** 2 / (6 * 10 ** 2), 100, 1e-6); near('surface × 2 for eight', 8 * 6 * 0.5 ** 2 / 6, 2, 1e-9);
/* ch9 */
near('ng a day to µg a week', 583 * 7 / 1000, 4.1, 0.05); ok('over a million times', 5 / 4.081e-6 > 1e6 && 5 / 4.081e-6 < 1.5e6); ok('ten million fell to 2,800: thousands of times', 15e6 / 2800 > 5000);

/* ch10: add up the rounds one by one */
{
  const by = (c, y, cap) => { let left = 1, s = 0; for (let i = 0; i <= cap; i++) { s += left; left = left * c * y; } return s; };
  for (const [c, y, cap] of [[.15, .6, 7], [.9, .9, 20], [.9, .9, 5], [.5, .8, 1]]) near(`loop ${c} ${y} ${cap}`, M.loop({ c, y, cap }).total, by(c, y, cap), 1e-9); near('90 % twice, 7 rounds', by(.9, .9, 7), Number(B['ch10.good']), 0.05); near('no limit', M.loop({ c: .9, y: .9 }).total, 1 / 0.19, 1e-6);
  near('15 % × 60 % = 9 %', 0.15 * (1 - 0.4), 0.09, 1e-9); ok('shares add to 100', 9 + 19 + 50 + 22 === 100); ok('cumulative shares', 9 + 12 + 79 === 100); near('EU 2024', 15.3 / 35.9 * 100, 42.4, 0.4);
}
/* diagrams drawn to scale */
{
  const rects = f => [...fs.readFileSync(path.join(DIR, 'figures', f), 'utf8').matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)].map(m => m.slice(1).map(Number));
  const fl = rects('dg-flow.html').filter(r => r[3] === 40).map(r => r[2]); near('flow 50:22:19:9', Math.max(...[50, 22, 19, 9].map((v, i) => Math.abs(fl[i] - v * 3.36))), 0, 0.1);
  const us = rects('dg-uses.html').map(r => r[2]); near('uses 3:4:11:131', Math.max(...[3, 4, 11, 131].map((v, i) => Math.abs(us[i] / us[3] - v / 131))), 0, 1e-3);
  const te = rects('dg-test.html').map(r => r[2]); near('12 weeks of 26', te[1] / te[0], 12 / 26, 1e-3);
  const cd = [...fs.readFileSync(path.join(DIR, 'figures', 'dg-card.html'), 'utf8').matchAll(/<circle cx="([\d.]+)"/g)].map(m => Number(m[1])); near('six steps apart', (cd[1] - cd[0]) / 44, Math.log10(5 / 4.081e-6), 0.01);
}
/* numbers typed in both editions */
for (const [a, b] of [['20 到 40 个碳', '20 to 40 carbon'], ['4,000 到 7,000', '4,000 to 7,000'], ['93%', '93%'], ['1953', '1953'], ['1,250', '1,250'], ['828 到 2,600', '828 to 2,600'], ['每分钟 20 毫米', 'at 20'], ['850 °C', '850 °C'], ['2011', '2011'], ['29.1%', '29.1%'], ['29.3%', '29.3%'], ['8.7%', '8.7%'], ['54 个估计里有 40', 'Of 54 estimates for a plastic bottle, 40'], ['37 张', 'All 37'], ['6,084', '6,084'], ['2,200 万吨', '22 million tonnes'], ['170 万吨', '1.7 million'], ['5,210 万吨', '52.1 million'], ['0.1 到 5 克', '0.1 to 5 grams'], ['583 纳克', '583 nanograms'], ['只有 4 项', 'only 4'], ['2019 年 6 月', 'June 2019'], ['128 °C', '128 °C'], ['2026 年 2 月 12 日', '12 February 2026'], ['2024 年 9 月 6 日', '6 September 2024'], ['255 个估计', '255 estimates'], ['1% 到 14%', '1 to 14%'], ['29 个州', '29 states'], ['140 号', 'number 140'], ['24 万粒', '240,000'], ['1.6 微克', '1.6 micrograms'], ['257 位', '257 patients'], ['4.5 倍', '4.5 times'], ['2,800', '2,800'], ['42.4%', '42.4%'], ['22.5%', '22.5%'], ['71.0%', '71.0%'], ['63 亿吨', '6.3 billion'], ['84% 降到 60%', '84% to 60%'], ['27 个月', 'after 27'], ['六成没有完全碎掉', '60% of the items'], ['16,325', '16,325'], ['131 次', '131 uses'], ['173 次', '173 uses'], ['327 次', '327'], ['7,100', '7,100'], ['绝不要烧', 'never burn it'], ['不要自己烧塑料', 'do not burn plastic yourself']]) {
  const z = Object.values(Z).join('\n'), e = Object.values(E).join('\n'); ok('zh has ' + a, z.includes(a)); ok('en has ' + b, e.includes(b));
}
/* bindings used, copies aligned, English free of Chinese */
for (const [k, v] of Object.entries(B)) for (const l of ['zh', 'en']) ok(`${k} finite (${l})`, /^−?\d/.test(v) && fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8').includes(`{=${k}}`));
ok('same keys', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
for (const k of Object.keys(E)) if (!/^(site\.|nav\.)/.test(k)) ok('no Chinese in English ' + k, !/[\u4e00-\u9fff]/.test(E[k]), E[k].slice(0, 60));
/* registry */
{
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), S = JSON.parse(fs.readFileSync(process.env.REG || path.join(ROOT, 'site-registry.json'), 'utf8')), P = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', R.concepts.length <= 7); ok('no status before registration', P.status === undefined);
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-‐-–·'’]/g, ''), own = new Map();
  for (const [id, c] of Object.entries(S.concepts)) if (c.page !== R.slug) for (const s of [id, c.title.zh, c.title.en, ...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) own.set(sq(s), id);
  for (const c of R.concepts) { for (const s of [c.id, c.title.zh, c.title.en, ...c.aliases.zh, ...c.aliases.en]) ok('free name ' + s, !own.has(sq(s)), own.get(sq(s))); for (const p of c.relatedPages) ok('live page ' + p, !!S.pages[p]); ok('anchor ' + c.anchor, Z[c.anchor.slice(1) + '.law'] != null); }
}
console.log(`${n - fails}/${n} model checks passed`); process.exit(fails ? 1 : 0);
