'use strict';
// Checks the page's models against closed forms, separate calculations and published figures, derives the prose numbers,
// and verifies copy parity and REGISTRY.json. Run: node biology/ecology/what-killed-the-dinosaurs/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M), Y = M.YR;
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);

const avg = (k, f) => { let s = 0; for (let i = 1; i <= k; i++) s += f(i) / k; return s; };

/* ch2: random finds against closed forms, and against finds placed another way */
{
  const one = (r, seed) => M.cliff({ rate: r, seed });
  // the middle kinds have nearly the typical rate; over many cliffs their mean gap must follow the closed form
  for (const r of [0.3, 0.5, 1.5]) { const K = 6000; let s = 0, m = 0, miss = 0, want = 0; for (let i = 1; i <= K; i++) { const q = one(r, i).list[10]; want = q.rate; if (q.last == null) miss++; else { s += q.last; m++; } } near(`mean gap at ${r} per metre`, s / m / M.meanGap(want), 1, 0.05); near(`never found at ${r}`, miss / K, Math.exp(-want * 10), 0.012); }
  { const R = M.rng(99); let hit = 0; const K = 40000; for (let i = 0; i < K; i++) { let n0 = 0; for (let j = 0; j < 300; j++) if (R() < 0.005) n0++; if (!n0) hit++; } near('3 metres empty at one per 2 metres: 300 slices of 1 cm', hit / K, M.missChance(0.5, 3), 0.008); }
  ok('sudden: gap shrinks with more fossils, gradual: it does not', avg(60, i => M.cliff({ rate: 5, seed: i }).mean) < 0.35 && avg(60, i => M.cliff({ rate: 5, seed: i, mode: 'gradual' }).mean) > 3.8);
  ok('gradual ends spread evenly from 0 to 8 m', (() => { const e = M.cliff({ mode: 'gradual' }).list.map(s => s.end).sort((a, b) => a - b); return e.every((v, i) => Math.abs(v - 0.4 * (i + 0.5)) < 1e-9); })()); ok('no find above the true end', [1, 2, 3].every(i => M.cliff({ mode: 'gradual', seed: i }).list.every(s => s.finds.every(z => z >= s.end))));
}
/* ch3 and ch4: Alvarez 1980 and the worked example of Collins 2005 */
{
  near('meteorite dust worldwide, g (Alvarez 1980: 7.4e16)', M.IR.perArea * M.EARTH / M.IR.share * 1000 / 7.4e16, 1, 0.12); near('mass, g (3.4e17)', M.massFromIridium() * 1000 / 3.4e17, 1, 0.1); near('diameter (6.6 km)', M.sphereD(M.massFromIridium(), 2200) / 1000, 6.6, 0.3);
  const A = M.impact({ d: 18, v: 20, rho: 2700, angle: 45 }), S2 = M.impact({ d: 1.75, v: 20, rho: 2700, angle: 45 }); near('Collins 2005: 18 km, energy 1.65e24 J', A.E / 1.65e24, 1, 0.005); near('3.9e8 megatons', A.mt / 3.9e8, 1, 0.015); near('crater 186 km', A.crater, 186, 1); near('1.75 km: 1.5e21 J', S2.E / 1.5e21, 1, 0.03); near('crater 23.7 km', S2.crater, 23.7, 0.5);
  near('twice the speed, four times the energy', M.impact({ v: 40 }).E / M.impact().E, 4, 1e-9); near('twice the size, eight times', M.impact({ d: 24 }).E / M.impact().E, 8, 1e-9); near('iridium button gives 8 ng', M.impact({ d: 6.4 }).ir, 8, 0.1); near('12 km rock at 22% leaves the 52-site mean (Goderis 2021: 55)', 2700 * Math.PI / 6 * 12e3 ** 3 * 0.5e-6 * 0.22 / 5.1e14 * 1e8, 55, 3.5); near('Danish diameter (Alvarez 1980: 14 km)', M.sphereD(M.massFromIridium(M.IR.perArea * 10), 2200) / 1000, 14, 1); near('sizeFor inverts', M.impact({ d: M.sizeFor(190) }).crater, 190, 0.01); near('slow published rock, 17 km at 12 km/s', M.impact({ d: 17, v: 12, rho: 2630 }).crater, 146, 1);
}
/* ch6 */
{
  const s = M.winter(), P = M.SKY; near('soot, land (Bardeen 2017: 28)', s.minL, -28, 2); near('soot, sea (11)', s.minO, -11, 1); near('soot, world (16)', s.minG, -16, 2.5); near('dark for the first year and a half (18 months)', s.dark1, 1.5, 0.05); near('sulphur, world (Brugger 2017: at least 26)', M.winter({ kind: 'sulphur' }).minG, -26, 1); near('dust, world (Senel 2023: up to 15)', M.winter({ kind: 'dust' }).minG, -15, 1); near('dust, dark for almost 2 years', M.winter({ kind: 'dust' }).dark1, 1.7, 0.1);
  near('5% weaker Sun (Chiarenza 2020, table 2: 18.96 to 11.42)', M.steady(0.05), 11.42 - 18.96, 3); near('10% (to 0.13)', M.steady(0.1), 0.13 - 18.96, 3);
  const w = fs.readFileSync(path.join(ROOT, 'earth/climate/why-the-planet-warms/models.js'), 'utf8'); ok('same feedback as why-the-planet-warms', w.includes('1.16'));
  near('half the step, same answer', M.winter({ dt: 0.005 }).minL, s.minL, 0.02);
  // separate Euler integration in small steps, and the heat ledger: heat not received + heat lost less = heat missing from both boxes
  { let L = 0, O = 0, led = 0; const dt = 5e-4, c = P.rho * P.cp / M.YR, V = M.VEIL.soot; let mL = 0; for (let i = 0; i < 20 / dt; i++) { const q = -P.S * (1 - Math.exp(-V.tau * Math.exp(-i * dt / V.T))) * V.e, x = P.K * (L - O); led += dt * (q - P.B * (0.7 * O + 0.3 * L)); const dL = (q - P.B * L - x) / (c * P.landDepth), dO = (q - P.B * O + x * 0.3 / 0.7) / (c * P.depth); L += dt * dL; O += dt * dO; mL = Math.min(mL, L); } near('Euler steps: land', mL, s.minL, 0.05); near('heat ledger closes', c * (0.3 * P.landDepth * L + 0.7 * P.depth * O) / led, 1, 1e-6); }
  ok('a fifth of the sulphur: under 10 degrees', M.winter({ kind: 'sulphur', much: 0.2 }).minG > -10); ok('sulphur never makes it fully dark', M.winter({ kind: 'sulphur' }).dark1 === 0);
}
/* ch7 */
{
  const rest = M.web({ on: false, months: 200 }); ok('normal light: nothing moves', rest.end.every(v => Math.abs(v - 1) < 1e-6)); const W = M.web({ dark: 18, store: 24 }), P = M.web({ dark: 18, store: 6 }), S3 = M.web({ dark: 3, store: 24 });
  ok('default: green chain gone, brown alive', W.gone[1] && W.gone[2] && W.gone[3] == null && W.gone[4] == null); ok('small store: small hunters gone too', P.gone[4] != null); ok('3 months: all live', S3.gone.every(v => v == null)); ok('a larger store never makes it worse', [2, 6, 12, 24, 40].map(k => M.web({ dark: 18, store: k }).gone[4] || 999).every((v, i, a) => !i || v >= a[i - 1]));
  // the page's rates are its own: vary every one by up to 30%, 1,000 times; the order holds, the survival of the brown chain does not always
  { const W0 = JSON.parse(JSON.stringify(M.WEB)), R = M.rng(2024), v = x => x * (0.7 + 0.6 * R()), all = (o, cap = 9) => Object.fromEntries(Object.entries(o).map(([k, x]) => [k, Math.min(cap, v(x))])); let first = 0, brown = 0; for (let i = 0; i < 1000; i++) { Object.assign(M.WEB, { F: all(W0.F), plantStock: v(W0.plantStock), eff: all(W0.eff, 0.9), body: all(W0.body) }); const g = M.web({ dark: 18, store: 24 }).gone.map(q => q == null ? 1e9 : q); if (Math.min(g[1], g[2]) < Math.min(g[3], g[4])) first++; if (g[3] === 1e9 && g[4] === 1e9) brown++; } Object.assign(M.WEB, W0); ok('rates varied 30%: the green chain always breaks first', first === 1000, first); near('rates varied 30%: brown chain survives in about two thirds', brown / 1000, 0.667, 0.05); }
  near('half the step, same month', M.web({ dark: 18, store: 24, dt: 0.01 }).gone[2], W.gone[2], 0.1);
  // plants in the dark with nobody eating: p = exp(-0.7 t / 3)
  { const f = M.web({ dark: 1, store: 24, months: 0.1 }).f; let p = 1; for (let i = 0; i < 1000; i++) p += 0.005 * f(0, [p, 0, 0, 0, 0, 1])[0]; near('plants fade as the closed form', p, Math.exp(-0.7 * 5 / 3), 1e-3); }
  // carbon ledger, written out again from the flows: change in all pools = growth - what is burnt
  { const { f, stock } = M.web({ months: 0.1 }), k = ['p', 'h', 'k', 'b', 'w', 's'], F = M.WEB.F, e = M.WEB.eff, x = [0.6, 0.8, 0.5, 1.2, 0.7, 0.9], d = f(99, x), sum = d.reduce((a, v, i) => a + v * stock[k[i]], 0), c = (r, y) => r * y * (1 - 0.15 + 0.15 * y);
    const grow = x[0] * (2 - x[0]), micro = F.sb * x[5] * x[3], burn = c(e.h * F.ph - F.hk, x[1]) + c(e.k * F.hk, x[2]) + c(e.b * F.sb - F.bw, x[3]) + c(e.w * F.bw, x[4]) + (1 - e.b) * micro, rot = ((1 - F.ph) + (1 - e.h) * F.ph + (1 - e.k) * F.hk + (1 - e.w) * F.bw - F.sb) * x[5]; near('carbon ledger closes', sum, grow - burn - rot, 1e-9); }
}
/* ch9: the curve against dice, against Stanley 2016 fig. 5, Barnosky 2011 table 1 and Edie 2025 */
{
  near('mean size of the log-series', M.meanSize(0.9), 3.9, 0.02); near('and back', M.xForMean(M.meanSize(0.9)), 0.9, 1e-6);
  { const R = M.rng(5), x = 0.9; let G = 0, g = 0, sp = 0, ds = 0; const cdf = []; let a = 0; for (let k = 1; k < 400; k++) { a += -Math.pow(x, k) / k / Math.log(1 - x); cdf.push(a); } for (let i = 0; i < 60000; i++) { const r = R(); let k = cdf.findIndex(c => c >= r) + 1; if (k < 1) k = 400; let dead = 0; for (let j = 0; j < k; j++) if (R() < 0.7) dead++; G++; sp += k; ds += dead; if (dead === k) g++; } near('dice: genera lost when 70% of species die', g / G, M.genusLoss(0.7, x), 0.01); near('dice: species', ds / sp, 0.7, 0.005); near('inverse', M.speciesLoss(M.genusLoss(0.7, x), x), 0.7, 1e-9); }
  for (const [p, q] of [[85, 62], [72, 45], [67, 39], [61, 34], [40, 18], [32, 13.5]]) near(`Stanley 2016, fig. 5, ${p}% of species`, M.genusLoss(p / 100, 0.9) * 100, q, 1.6);
  const x8 = M.xForMean(7.7); for (const k of ['ord', 'dev', 'tri', 'kpg']) near(`Barnosky 2011, ${k}`, M.genusLoss(M.BIG[k].s / 100, x8) * 100, M.BIG[k].g, 5); ok('the Permian does not fit', M.genusLoss(0.96, x8) * 100 > 65);
  near('families per 82 (Edie 2025)', M.FAM, 5.34, 0.01); ok('the family curve overshoots the 22% that were lost', M.familyLoss(266 / 438) > 0.28);
}
/* ch10: Ceballos 2015, table 1 (rounded there), and the linear rule of Barnosky 2011 */
{
  for (const [g, c, e, r] of [['mam', 'ex', 1.26, 28], ['mam', 'cons', 1.26, 55], ['bird', 'ex', 2.38, 24], ['bird', 'cons', 2.38, 34], ['amph', 'ex', 1.46, 22], ['amph', 'cons', 1.46, 100], ['vert', 'ex', 8.94, 22], ['vert', 'cons', 8.94, 53]]) { const q = M.rates({ group: g, count: c }); near(`${g} ${c}: expected`, q.expect, e, 0.01); near(`${g} ${c}: ratio`, q.ratio, r, 1); }
  near('Barnosky 2011: amphibians 241.7 years', M.toBig(0.3103, 100), 241.7, 1); near('birds 536.6 years', M.toBig(0.1398, 100), 536.6, 2); near('75% of mammals, year by year', (() => { let n = 5513, y = 0; while (n > 5513 * 0.25) { n -= 35 / 114; y++; } return y; })(), M.rates().t75, 2);
}
/* ch11 */
{ const N = M.nudge(); near('mass of Dimorphos (4.3e9 kg)', N.M / 4.3e9, 1, 0.02); near('with the mass of 2026 (Makadia: 2.1 ± 0.3)', M.nudge(M.DART.weighed).beta, 2.1, 0.3); ok('the push is several times the bare one', N.beta > 2.2 && N.beta < 4.9, N.beta); near('one Earth radius in ten years, cm/s', 6371e5 / (10 * M.YR), 2.0, 0.05); }
/* figures use the table */
near('Figure 8, end-Cretaceous', (M.BIG.kpg.g2[0] + M.BIG.kpg.g2[1]) / 2, 39, 0);

const want = {"ch2.miss":"22","ch2.gap":"1.9","ch3.mass":{"zh":"3,700 亿","en":"370 billion"},"ch3.d":"6.9","ch4.d180":"16","ch4.d200":"18","ch4.ir55":"12","ch4.irall":"7","ch4.slow1":"21","ch4.slow2":"24","ch4.fast1":"13","ch4.fast2":"14","ch4.c17":"146","ch4.sun":"47","ch5.quake":"10","ch6.land":"27","ch6.sea":"11","ch6.d5":"10.3","ch6.d10":"20.5","ch7.k":"15","ch7.h":"17","ch7.w":"17","ch9.g":"39","ch9.s4":"66","ch9.s8":"75","ch9.fam":"31","ch10.exp":"9","ch10.ratio":"22","ch10.ratio2":"53","ch10.t":{"zh":"1.3 万","en":"13,000"},"ch11.bare":"0.8","ch11.bare2":"1.3","ch11.need":"2"};
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, JSON.stringify(B[k]) === JSON.stringify(v), `${JSON.stringify(B[k])} vs ${JSON.stringify(v)}`);
ok('every bound number is pinned', Object.keys(B).every(k => want[k] != null));

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs')), raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const left = (unprefill(raw, Z).replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed CJK in index.html', left.length === 0, left.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'); ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.')), miss = [...new Set(used)].filter(k => Z[k] == null); ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout, no status while a draft (flip at registration)', PJ.layout === 'essay' && PJ.status == null);
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), me = 'what-killed-the-dinosaurs';
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map(); for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== me) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq)); ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join()); ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === me); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
