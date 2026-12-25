'use strict';
// Checks the page's models against published values and separate calculations written here, then the prose numbers,
// the figures drawn to scale, copy parity and REGISTRY.json.
// Run: node chemistry/solutions/why-salt-melts-ice/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `got ${a}, expected ${b} ± ${tol}`);
const text = l => Object.values(l).join('\n');

/* freezing curves */
{
  for (const [w, a, b] of [[5, -3.05, -2.35], [10, -6.56, -5.86], [12, -8.18, -7.70], [15, -10.89, -11.01], [18, -14.04, -15.11], [20, -16.46, -18.30], [22, -19.18, -21.70]]) { near(`NaCl through ${w} %`, M.curve.nacl(w), a, 1e-9); near(`CaCl2 through ${w} %`, M.curve.cacl2(w), b, 1e-9); }
  // independent: reagent-grade NaCl in Clear Roads CR 22-03, Table 19 (ASTM D1177); the spread between its own runs is about 0.5 °C
  for (const [w, T] of [[5, -3.38], [10, -6.95], [15, -11.65]]) near(`Clear Roads, NaCl ${w} %`, M.curve.nacl(w), T, 0.8);
  // independent: Engineering ToolBox, CaCl2
  near('ToolBox, CaCl2 10 %', M.curve.cacl2(10), -6.7, 1); near('ToolBox, CaCl2 20 %', M.curve.cacl2(20), -20, 2);
  // independent: CRC Handbook, 86th ed. (through Wikipedia), at strengths that are not points of the curve
  for (const [w, T] of [[1, -0.59], [2, -1.19], [3, -1.79], [4, -2.41], [6, -3.70], [8, -5.08], [14, -9.94], [16, -11.89]]) near(`CRC, NaCl ${w} %`, M.curve.nacl(w), T, 0.05);
  // OxyChem Calcium Chloride Handbook (Sept 2026), table 3a, whole °F: the maker's product freezes about 1 to 3 °C lower, also in the joined part above 22 %
  for (const [w, F] of [[5, 26], [10, 20], [15, 10], [20, -4], [22, -12], [24, -20], [26, -31], [28, -46], [29.6, -60]]) near(`OxyChem, CaCl2 ${w} %, less 1.75`, M.curve.cacl2(w) - (F - 32) / 1.8, 1.75, 1.05);
  // whichever table is right: even three whole particles per unit could not bring 5 g of CaCl2 below 5 g of NaCl
  ok('weak CaCl2 cannot pass NaCl', M.law('cacl2', 5) > M.freeze('nacl', 5));
  for (const k of ['nacl', 'cacl2']) { let up = 0; for (let w = 0; w < M.EUT[k].w; w += 0.1) if (M.curve[k](w + 0.1) > M.curve[k](w) + 1e-9) up++; ok(k + ' never rises', up === 0, up); for (const T of [-1, -5, -12, -20]) near(`${k} strength inverts the curve at ${T}`, M.curve[k](M.strength(k, T)), T, 1e-6); }
  // weak brine follows the counting rule (OpenStax: i = 1.9 at 0.05 mol/kg)
  near('weak NaCl, i = 1.9', M.freeze('nacl', 0.05 * 5.844), -0.05 * 1.86 * 1.9, 0.02);
  near('g per 100 g and % by weight', M.per100(M.wt(17)), 17, 1e-9); near('23.3 % is 30.4 g per 100 g', M.per100(23.3), 30.38, 0.01);
}
/* ch3: the rule, the change of sign in its error, and the sentence at every setting */
{
  near('rule, 10 g NaCl', M.law('nacl', 10), -6.37, 0.01); near('rule, 10 g CaCl2', M.law('cacl2', 10), -5.03, 0.01); near('rule, 10 g sugar', M.law('sugar', 10), -0.54, 0.01);
  ok('rule too cold for weak brine, not cold enough for strong', M.law('nacl', 10) < M.freeze('nacl', 10) && M.law('nacl', 30) > M.freeze('nacl', 30));
  let bad = 0; const seen = new Set(); for (let g = 1; g <= 30; g++) { const r = M.compare('nacl', g); seen.add(r.kind); if (r.kind === 'salt' && !(r.all.nacl < r.all.cacl2)) bad++; if (r.kind === 'calcium' && !(r.all.cacl2 < r.all.nacl)) bad++; if (r.kind === 'tie' && Math.abs(r.all.cacl2 - r.all.nacl) >= 0.15) bad++; if (!(r.all.sugar > r.all.nacl && r.all.sugar > r.all.cacl2)) bad++; }
  ok('sentence fits', bad === 0, bad); ok('all three outcomes', seen.size === 3, [...seen].join()); ok('at 5 to 15 g salt leads, from 18 g calcium', [5, 10, 15].every(g => M.compare('nacl', g).kind === 'salt') && [18, 25, 30].every(g => M.compare('nacl', g).kind === 'calcium'));
}
/* ch4: salt and water are conserved; the regions */
{
  let worst = 0, bad = 0; const seen = new Set();
  for (let g = 0; g <= 30; g++) for (let T = -28; T <= 4; T += 0.5) {
    const m = M.mix(g, T); seen.add(m.kind);
    if (m.kind === 'both') { const liquid = 100 - m.ice; worst = Math.max(worst, Math.abs(100 * g / (g + liquid) - m.brine)); if (m.ice < -1e-6 || m.ice > 100) bad++; }
    if (g > 0 && (m.kind === 'solid') !== (T < -21.1)) bad++; if (m.kind === 'liquid' && T < M.freeze('nacl', g)) bad++;
  }
  ok('all the salt is in the brine', worst < 1e-6, worst); ok('regions', bad === 0, bad); ok('every sentence reached', ['pure', 'water', 'zero', 'liquid', 'both', 'solid'].every(k => seen.has(k)), [...seen].join());
  near('CaCl2: heat of dissolving melts 2.2 kg per kg', 81.3 / 0.11098 / 334, 2.19, 0.01); ok('that is well under the most it can melt at −5 °C', M.ceiling('cacl2', -5) > 4 * 2.19, M.ceiling('cacl2', -5));
}
/* ch5: heat in = heat out, brine in balance with ice, and the brief's 44 kJ and 0.13 kg */
{
  near('1 kg of ice, 0 to −21 °C', 2.09 * 21, 44, 0.2); near('melts', 2.09 * 21 / 334, 0.13, 0.002); ok('more than a hundred times', 334 / 2.09 > 100);
  let w1 = 0, w2 = 0, w3 = 0, bad = 0; const seen = new Set();
  for (let s = 0; s <= 300; s += 10) for (let H = 0; H <= 300; H += 10) {
    const a = M.account(s, H); seen.add(a.kind);
    w1 = Math.max(w1, Math.abs(a.melt + a.dissolve - a.fromIce - a.fromBrine - a.H));
    if (a.kind === 'low') w2 = Math.max(w2, Math.abs(M.curve.nacl(100 * a.d / (a.d + a.m)) - a.T));
    if (a.kind === 'floor') w3 = Math.max(w3, Math.abs(100 * a.d / (a.d + a.m) - 23.3));
    if (a.kind === 'low' && !(a.T > -21.1 && a.left < 1e-9 && a.m < 1)) bad++; if (a.kind === 'floor' && !(a.T === -21.1 && a.left >= 0 && a.m <= 1)) bad++; if (a.kind === 'gone' && !(a.m === 1 && a.T >= M.freeze('nacl', s / 10) - 0.01 && a.T <= 0)) bad++;
    if (s && H) { const b = M.account(s, H - 10); if (a.T < b.T - 1e-6 || a.m < b.m - 1e-9) bad++; }
  }
  ok('the two bars are equal', w1 < 1e-6, w1); ok('low: brine on the freezing curve', w2 < 1e-4, w2); ok('floor: brine at 23.3 %', w3 < 1e-6, w3); ok('regimes; more heat never cools or saves ice', bad === 0, bad); ok('all regimes', ['none', 'low', 'floor', 'gone'].every(k => seen.has(k)), [...seen].join());
  // the low regime again, by stepping: melt a gram at a time until the brine is in balance
  for (const [s, H] of [[30, 0], [100, 200]]) { let m = 0, T = 0; const S = s / 1000; for (; m < 1; m += 1e-5) { T = -((334 * m + 3.9 / 0.05844 * S) - H) / (2.09 * (1 - m) + 4.186 * m + 0.86 * S); if (m > 0.02 && T <= M.curve.nacl(Math.min(23.3, 100 * S / (S + m)))) break; } near(`stepping, ${s} g and ${H} kJ`, M.account(s, H).T, T, 0.05); }
}
/* ch7: Goff's own worked example */
{
  const c = M.cream(12, -1); near('starts to freeze', c.start, -2.74, 0.02); for (const [p, T] of [[10, -3.06], [20, -3.45], [30, -4.01], [40, -4.76], [50, -5.87], [60, -7.63], [70, -10.79], [75, -13.16]]) near(`Goff, ${p} % frozen`, c.at(p / 100), T, 0.03);
  let bad = 0; const seen = new Set(); for (let s = 8; s <= 22; s++) for (let T = -15; T <= -1; T += 0.5) { const r = M.cream(s, T); seen.add(r.kind); if (r.syrup > 180.01) bad++; if (s > 8 && r.f > M.cream(s - 1, T).f + 1e-9) bad++; if (T > -15 && r.f > M.cream(s, T - 0.5).f + 1e-9) bad++; if (r.kind === 'most' && r.f < 0.5) bad++; if (r.kind === 'some' && r.f >= 0.5) bad++; if (r.f > r.most - 1e-6) bad++; }
  ok('inside the table; more sugar or warmer means less ice', bad === 0, bad); ok('all outcomes', seen.size === 3);
}
/* ch11: the ceiling against the Minnesota handbook, which was not used to make it */
{
  const gap = M.AGENCY.map(([T, lb]) => 100 * (1 - lb / M.ceiling('nacl', T))); ok('each handbook figure 2 to 14 % under the curve', gap.every(g => g >= 1.5 && g <= 14.4), gap.map(x => x.toFixed(1)).join());
  near('15 °F', M.LIMIT.nacl.low, -9.44, 0.01); near('−20 °F', M.LIMIT.cacl2.low, -28.89, 0.01);
  const seen = new Set(); let bad = 0; for (const k of ['nacl', 'cacl2', 'sand']) for (let T = -30; T <= 2; T += 0.5) { const r = M.road(k, T); seen.add(r.kind); if (r.kind === 'works' && !(T >= r.low && r.max > 0)) bad++; if (r.kind === 'slow' && !(T < r.low && r.max > 0)) bad++; if (r.kind === 'never' && r.max !== 0) bad++; } ok('sentence fits', bad === 0, bad); ok('all outcomes', seen.size === 5, [...seen].join());
}
/* conversions in the prose; figures drawn to scale */
{
  for (const [c, f] of [[-21, -6], [-9, 15], [-1, 30], [-7, 20], [-12, 10], [-23, -10], [-29, -20], [-13, 9], [-4, 25]]) near(`${c} °C = ${f} °F`, (f - 32) / 1.8, c, 0.6);
  const fig = f => fs.readFileSync(path.join(DIR, 'figures', f), 'utf8');
  const g = [...fig('dg-limits.html').matchAll(/<rect x="([\d.]+)"[^>]*class="(ok|slow)"/g)].map(m => (m[1] - 340) / 5); ok('dg-limits bars', JSON.stringify(g.map(x => Math.round(x * 10) / 10)) === JSON.stringify([-9.4, -21.1, -23.3, -33.3, -28.9, -51.1]), JSON.stringify(g));
  const r = [...fig('dg-crystal.html').matchAll(/r="([\d.]+)"[^>]*class="cr"/g)].map(m => 2 * m[1] / 1.2); ok('dg-crystal circles', r.length === 3 && [23.7, 47.7, 84.1].every((d, i) => Math.abs(r[i] - d) < 0.2), r.join());
  for (const [k, v] of Object.entries(B)) ok('binding ' + k, /^−?[\d.,]+$/.test(v), v);
}
/* copy parity, wording, links, REGISTRY */
{
  const kz = Object.keys(Z).sort(), ke = Object.keys(E).sort(); ok('same keys', JSON.stringify(kz) === JSON.stringify(ke), kz.filter(k => !ke.includes(k)).concat(ke.filter(k => !kz.includes(k))).join());
  const vars = s => (s.match(/\{\w+\}/g) || []).sort().join(); for (const k of kz) if (E[k] != null) ok('same placeholders ' + k, vars(Z[k]) === vars(E[k]), k);
  ok('skin warning in both', /causes frostbite/.test(text(E)) && /会冻伤/.test(text(Z)));
  const src = ['zh', 'en'].map(l => fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8')).join('\n'); ok('no link to held pages', !/how-cancer-starts|why-teeth-decay|what-blood-pressure-means|why-food-goes-bad|how-kidneys-clean-blood|how-digestion-works/.test(src));
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), P = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8')), html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  ok('slugs agree', R.slug === P.slug && R.path === P.path); for (const c of R.concepts) ok('anchor exists ' + c.id, html.includes(`id="${c.anchor.slice(1)}"`)); for (const [l, T] of [['zh', Z], ['en', E]]) { ok('REGISTRY desc = front matter, ' + l, R.desc[l] === T['doc.desc'], T['doc.desc']); ok('REGISTRY title is the heading, ' + l, Object.values(T).includes(R.title[l])); }
  ok('English description at most 160 characters', R.desc.en.length <= 160, R.desc.en.length);
}
console.log(`${n - fails}/${n} model checks passed`);
process.exit(fails ? 1 : 0);
