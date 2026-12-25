'use strict';
// Pins the page's models against published figures, simulation or a second calculation; the prose numbers ({=…} bindings)
// against literals; and the result sentences over the whole range of every control.
// Also: copy parity, no CJK in English, diagrams to scale, registry anchors, aliases and links.
// Run: node childhood/mind/does-birth-order-shape-personality/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const read = f => fs.readFileSync(path.join(DIR, f), 'utf8');
const load = l => { const ctx = { window: {} }; vm.runInNewContext(read(`copy.${l}.js`), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(read('page.json')), ZMD = read('content.zh.md'), EMD = read('content.en.md');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eq = (key, want) => ok(key, B[key] === want, `${B[key]}, expected ${want}`);
const gauss = r => () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());

/* ch2: every outcome counted one by one */
for (const rule of ['all', 'half', 'one']) for (let k = 1; k <= 6; k++) {
  let hit = 0; for (let b = 0; b < 1 << k; b++) { let c = 0; for (let i = 0; i < k; i++) c += b >> i & 1; if (rule === 'all' ? c === k : rule === 'one' ? c >= 1 : c * 2 >= k) hit++; }
  near(`ch2 ${rule} of ${k}`, M.fitChance(k, rule), hit / (1 << k), 1e-12);
  const seen = M.fitting(k, rule).filter(Boolean).length; ok(`ch2 the hundred families are not far from the chance: ${rule} of ${k}`, Math.abs(seen - 100 * M.fitChance(k, rule)) <= 10, seen);
}
eq('ch2.half', '69'); eq('ch2.one', '94'); eq('ch2.all', '6');

/* ch3 */
{
  let zero = true, pos = true; for (let a = 9; a <= 60; a++) for (let g = 1; g <= 8; g++) { if (M.siblings(a, g, true).lead !== 0) zero = false; const d = M.siblings(a, g); if (d.young < 1 || d.lead <= 0) pos = false; }
  ok('ch3 at one age the lead is zero at every setting', zero); ok('ch3 on one day the eldest leads at every setting', pos);
  const g = gauss(M.rng(4)), s = M.siblings(12, 3); let up = 0; for (let i = 0; i < 100000; i++) if (s.elder + 12 * g() > s.younger + 12 * g()) up++; near('ch3 chance by simulation', s.chance, up / 1e5, 0.006);
  eq('ch3.kid', '73'); eq('ch3.old', '52'); ok('ch3 the default says "day"', s.chance >= 0.55); ok('ch3 42 and 39 says "flat"', M.siblings(42, 3).chance < 0.55);
}

/* ch4 */
{
  let same = true, gap = true, base = true;
  for (let p = -4; p <= 8; p++) for (let o = 0; o <= 4; o++) {
    const V = M.village(p, o); if (Math.abs(V.within - o) > 1e-9) same = false;
    const first = [], later = []; for (const h of V.homes) { first.push(h.first); for (let i = 1; i < h.k; i++) later.push(h.later); }
    const av = a => a.reduce((x, y) => x + y, 0) / a.length; if (Math.abs(av(first) - av(later) - V.pooled) > 1e-9) gap = false;
    if (p === 0 && Math.abs(V.pooled - o) > 1e-9) base = false;
    ok(`ch4 dots stay on the chart ${p},${o}`, V.homes.every(h => Math.min(h.first, h.later) > 74 && Math.max(h.first, h.later) < 116));
  }
  ok('ch4 inside families the gap is what was put in, at every setting', same); ok('ch4 pooled gap by listing every child', gap); ok('ch4 no link with family size: both answers agree', base);
  eq('ch4.pool', '2.2'); eq('ch4.raw', '1.9'); eq('ch4.same', '1.3'); eq('ch4.f2', '102.6'); eq('ch4.f3', '101.2'); eq('ch4.f4', '98.4');
}

/* ch5 */
{
  near('Phi(1.96)', M.Phi(1.959964), 0.975, 1e-6);
  const g = gauss(M.rng(6)); for (const d of [0.1, 0.36]) { let up = 0; for (let i = 0; i < 400000; i++) if (d + g() > g()) up++; near(`ch5 pair chance by simulation ${d}`, M.pairChance(d), up / 4e5, 0.003); }
  for (const d of [0, 0.1, 0.36]) { const next = M.deck(d, 9); let k = 0; for (let i = 0; i < 200000; i++) { const p = next(); if (M.rule(p) === p.later) k++; } near(`ch5 the best rule by simulation ${d}`, M.best(d), k / 2e5, 0.004); }
  near('ch5 r = 0.02 as a gap', 2 * 0.02 / Math.sqrt(1 - 0.02 ** 2), M.D.usa, 1e-4);
  eq('ch5.r02', '51'); eq('ch5.same', '53'); eq('ch5.only', '54'); eq('ch5.swe', '56'); eq('ch5.six', '60'); eq('ch5.b10', '52'); eq('ch5.b36', '57');
}

/* ch6 */
{
  let right = true; for (let g = 0; g <= 50; g++) for (let s = 0; s <= 8; s++) { const u = M.pairs(g / 10, s / 10).filter(([e, y]) => e > y).length; if (Math.abs(u - 100 * M.elderHigher(g / 10, s / 10)) > 1.01 || (g === 0 && u !== 50) || u < 50 || u >= 100) right = false; }
  ok('ch6 pairs drawn agree with the exact chance at every setting', right);
  const P = M.pairs(1.5, 0.5), av = i => P.reduce((a, p) => a + p[i], 0) / 100; near('ch6 average gap of the pairs', av(0) - av(1), 1.5, 1e-6);
  const sd = i => Math.sqrt(P.reduce((a, p) => a + (p[i] - av(i)) ** 2, 0) / 100); near('ch6 spread, elder', sd(0), 15, 1.6); near('ch6 spread, younger', sd(1), 15, 1.6);
  eq('ch6.sib', '54'); eq('ch6.str', '52'); eq('ch6.ov', '97'); eq('ch6.gap', '1.1'); eq('ch6.pgap', '2.6'); eq('ch6.pair', '58');
  eq('ch6.pair', String(Math.round(100 * M.Phi(Math.sqrt(17.84 / 448))))); ok('ch6 the lab at 2.6 points and 60% is close to the 448 pairs', Math.abs(M.pairs(2.6, 0.6).filter(([e, y]) => e > y).length - 58) <= 1);
  ok('two-child families: the counts add up to the printed total', M.IQ.fam[2][0][0] + M.IQ.fam[2][1][0] === 6492);
  near('paired F gives back 17.84', M.PAIRS.n * (M.PAIRS.gap / M.PAIRS.sd) ** 2, 17.84, 1e-9);
}

/* diagrams to scale */
{
  const pts = f => [...read(`figures/dg-${f}.html`).matchAll(/class="pt" cx="([0-9.]+)"/g)].map(m => Number(m[1]));
  const back = (f, x0, w, a, span, want) => { const p = pts(f); ok(`dg-${f} number of points`, p.length === want.length, p.length); p.forEach((x, i) => near(`dg-${f} point ${i}`, a + (x - x0) / w * span, want[i], 0.03)); };
  back('size', 116, 230, 96, 8, [102.58, 101.19, 98.39]); back('rank', 24, 312, 98, 7, [103.2, 100.4, 103]);
  back('trait', 126, 216, 48, 4, [49.92, 50.23, 50.34, 49.95, 49.97, 49.93, 49.99, 50.02, 50.14, 50.12, 51.01, 50.01]);
  const hb = [...read('figures/dg-hits.html').matchAll(/class="bar"[^>]*? width="([0-9.]+)"/g)].map(m => Number(m[1]) / 3.32); ok('dg-hits bars', hb.length === 4 && [1.13, 2.82, 5.62, 10.05].every((v, i) => Math.abs(v - hb[i]) < 0.04), hb.join());
  const curves = [...read('figures/dg-bell.html').matchAll(/<path d="(M[^"Z]*)" fill="none" stroke="#(?:63c7e6|e9b949)"/g)].map(m => [...m[1].matchAll(/([0-9.]+) ([0-9.]+)/g)].map(q => [57 + (q[1] - 20) / 320 * 90, (150 - q[2]) / 118]));
  const centre = c => { const t = c.reduce((a, [, y]) => a + y, 0); return c.reduce((a, [x, y]) => a + x * y, 0) / t; }; ok('dg-bell two curves', curves.length === 2); near('dg-bell gap between the curves', centre(curves[1]) - centre(curves[0]), 1.13, 0.06);
  ok('dg-ages dots at nine and twelve', JSON.stringify([...read('figures/dg-ages.html').matchAll(/<circle cx="([0-9.]+)"/g)].map(m => Math.round(6 + (m[1] - 24) / 312 * 8))) === '[12,9,9,9]');
  const w = [...read('figures/dg-cn.html').matchAll(/class="bar"[^>]*? width="([0-9.]+)"/g)].map(m => Number(m[1]) / 240); ok('dg-cn bars', w.length === 4 && [0.27, 0.61, 0.82, 0.91].every((v, i) => Math.abs(v - w[i]) < 0.002), w.join());
}

/* copy, keys, registry, aliases, links */
{
  const ke = Object.keys(E).sort(), cjk = /[㐀-鿿＀-￯]/;
  ok('copy keys zh = en', Object.keys(Z).sort().join() === ke.join()); ok('no CJK in English copy', !ke.some(k => cjk.test(E[k])), ke.filter(k => cjk.test(E[k])).slice(0, 5).join());
  const app = read('app.js'); ok('no Chinese in app.js or models.js', !cjk.test(app) && !cjk.test(read('models.js')));
  const missing = [...new Set([...app.matchAll(/'((?:ch\d+|u)\.[a-z0-9.]+)'/gi)].map(m => m[1]))].filter(k => !k.endsWith('.') && Z[k] == null); ok('every literal key app.js uses exists', !missing.length, missing.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  const reg = JSON.parse(read('REGISTRY.json')), idx = read('index.html'), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('every registry anchor is a chapter', reg.concepts.every(c => idx.includes(`id="${c.anchor.slice(1)}"`))); ok('at most six concepts plus the frontier', reg.concepts.length <= 7 && reg.concepts.some(c => c.anchor === '#ch10'));
  const all = reg.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase())); ok('no duplicate alias', new Set(all).size === all.length);
  const clash = []; for (const [id, c] of Object.entries(SR.concepts)) if (!reg.concepts.some(x => x.id === id)) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) if (all.includes(a.toLowerCase())) clash.push(a + '←' + id); ok('no alias collides with a live concept', !clash.length, clash.join());
  const live = s => SR.pages[s] || Object.values(SR.pages).some(p => p.slug === s);
  for (const [l, T] of [['zh', ZMD], ['en', EMD]]) {
    const s = [...new Set([...T.matchAll(/\[\[([a-z0-9-]+)(?:#[^|\]]*)?\|/g)].map(m => m[1]))]; ok(`every page link is live (${l})`, s.every(live), s.filter(x => !live(x)).join());
    const held = ['how-cancer-starts', 'why-teeth-decay', 'what-blood-pressure-means', 'why-food-goes-bad', 'how-kidneys-clean-blood', 'how-digestion-works']; ok(`no link to a held page (${l})`, !held.some(h => T.includes(h)));
  }
  for (const [l, T] of [['zh', ZMD], ['en', EMD]]) for (const x of ['how-we-know-what-causes-what#ch1', 'how-we-know-what-causes-what#ch6', 'what-tests-measure#ch2', 'what-tests-measure#ch7', 'what-tests-measure#ch8', 'discipline-that-works#ch5', 'numbers-lie#c5', 'why-we-believe-wrong-things#ch1', 'why-fewer-babies#ch6', 'how-science-decides#ch1', 'how-genes-become-traits#ch7', 'concept:confirmation-bias']) ok(`links the neighbour ${x} (${l})`, T.includes('[[' + x + '|'));
  ok('same links in both languages', [ZMD, EMD].map(T => [...T.matchAll(/\[\[([^|\]]+)\|/g)].map(m => m[1]).sort().join()).reduce((a, b) => a === b));
  ok('related pages are live', reg.concepts.flatMap(c => c.relatedPages).every(live), reg.concepts.flatMap(c => c.relatedPages).filter(s => !live(s)).join());
  ok('English description about 150 characters', reg.desc.en.length >= 130 && reg.desc.en.length <= 165, reg.desc.en.length);
}
console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
