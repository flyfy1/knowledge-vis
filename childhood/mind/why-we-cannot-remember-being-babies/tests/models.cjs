'use strict';
// Pins the page's models against published figures, simulation or a second calculation; the prose numbers ({=…} bindings)
// against recomputation from the literals in BRIEF.md; and the result sentences over the whole range of every control.
// Also: copy parity, no CJK in English, bars to scale, registry anchors, aliases and links.
// Run: node childhood/mind/why-we-cannot-remember-being-babies/tests/models.cjs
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
const both = (name, zh, en) => { ok(`${name} (zh)`, ZMD.includes(zh), zh); ok(`${name} (en)`, EMD.includes(en == null ? zh : en), en); };

/* ch1: published averages, Wang and Peterson 2015 */
{
  ok('ch1 averages as printed', M.DATED.join() === '35.81,39.96,52.54'); eq('ch1.a', '36'); eq('ch1.b', '40'); eq('ch1.c', '52.5');
  near('ch1 slip in two years', M.SLIP.two, 4.15, 1e-9); near('ch1 slip in eight years', M.SLIP.eight, 16.73, 1e-9);
  near('ch1 a year off three and a half gives the 2.5 of the later adult study', M.undated(12) / 12, 2.5, 1e-9);
}

/* ch2: spread worked back from the published intervals, and simulated groups */
{
  for (const k of ['all', 'old', 'young']) { const g = M.SCAN[k], s = M.scan(k, g.n); const h = 1.959964 * s.sd / Math.sqrt(g.n); near(`ch2 ${k} low end, recalculated`, g.m - h, g.lo, 0.01); near(`ch2 ${k} high end, recalculated`, g.m + h, g.hi, 0.01); ok(`ch2 ${k} shows the published interval at the published size`, s.lo === g.lo && s.hi === g.hi); near(`ch2 ${k} dots average to the published mean`, s.babies.reduce((a, b) => a + b, 0) / g.n, g.m, 1e-6); }
  near('ch2 the halves average to the whole', (M.SCAN.old.m + M.SCAN.young.m) / 2, M.SCAN.all.m, 0.002);
  const r = M.rng(3), g = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()), S = M.scan('all', 26); let up = 0; const means = [];
  for (let i = 0; i < 20000; i++) { let s = 0; for (let j = 0; j < 26; j++) { const v = S.m + S.sd * g(); s += v; if (v > 0) up++; } means.push(s / 26); }
  near('ch2 share above zero by simulation', S.up, up / 520000, 0.003); means.sort((a, b) => a - b); near('ch2 interval by simulation', means[500], S.lo, 0.01);
  eq('ch2.up', '70');
  ok('ch2 younger group never clears zero on the slider', Array.from({ length: 96 }, (_, i) => i + 5).every(k => !M.scan('young', k).clear));
}

/* ch4: the exact calculation against people simulated event by event */
{
  const C = M.CROWD, r = M.rng(8);
  const sim = (cause, ask) => { const out = []; for (let i = 0; i < 6000; i++) { let first = Infinity; for (let t = -Math.log(1 - r()) / C.rate; t < ask; t += -Math.log(1 - r()) / C.rate) {
    let p = 1; if (cause === 'never') { if (r() > Math.exp(-C.extra * C.tau * (Math.exp(-t / C.tau) - Math.exp(-C.ref / C.tau)))) continue; p = Math.exp(-C.slow * (ask - t)); } else { let L = 0; const k = 200, h = (ask - t) / k; for (let j = 0; j < k; j++) L += h * (C.slow + C.extra * Math.exp(-(t + (j + 0.5) * h) / C.tau)); p = Math.exp(-L); }
    if (r() < p) { first = t; break; } } out.push(first); } return out.sort((a, b) => a - b)[3000]; };
  for (const [cause, ask] of [['fast', 30], ['fast', 5], ['never', 5], ['never', 12]]) near(`ch4 middle person by simulation, ${cause} at ${ask}`, M.earliest({ cause, ask }).median, sim(cause, ask), 0.09);
  near('ch4 the two causes are one at 30', M.earliest({ cause: 'never' }).median, M.earliest({}).median, 1e-9); { const x = M.earliest({}).ages, y = M.earliest({ cause: 'never' }).ages; ok('ch4 and person by person', x.every((a, i) => a === y[i] || Math.abs(a - y[i]) < 1e-9)); }
  eq('ch4.m30', '3.2'); eq('ch4.f5', '2.3'); eq('ch4.n5', '3.0');
  near('ch4 middle of the crowd shown', M.earliest({}).sample, M.earliest({}).median, 0.12);
  let sooner = true, less = true, end = true; for (let extra = 0.5; extra <= 4; extra += 0.5) for (let ask = 5; ask < 30; ask++) { const f = M.earliest({ extra, ask }).median, v = M.earliest({ extra, ask, cause: 'never' }).median, q = M.earliest({ extra }).median; if (f > q || v > q) sooner = false; if (q - f < q - v - 1e-9) less = false; if (!isFinite(f) || !isFinite(v)) end = false; }
  ok('ch4 result sentences at every setting: asking sooner never finds later', sooner); ok('ch4 at every setting "fades fast" moves at least as far as "never stored"', less); ok('ch4 a middle person exists at every setting', end);
  ok('ch4 no early loss: the earliest memories sit at birth', M.earliest({ extra: 0 }).median < 0.2);
}

/* ch5 and ch9: binomial tails against counting and simulation */
{
  const choose = (a, b) => { let v = 1; for (let i = 1; i <= b; i++) v = v * (a - b + i) / i; return v; };
  const slow = (N, p, m) => { let s = 0; for (let k = m; k <= N; k++) s += choose(N, k) * p ** k * (1 - p) ** (N - k); return s; };
  for (const [N, p, m] of [[20, 0.23, 10], [20, 0.48, 10], [10, 0.5, 7], [10, 0.9, 7], [20, 0.1, 4]]) near(`tail ${N} ${p} ${m}`, M.tail(N, p, m), slow(N, p, m), 1e-12);
  const r = M.rng(5); let hit = 0; for (let i = 0; i < 60000; i++) { let k = 0; for (let j = 0; j < 20; j++) { let alive = true; for (let d = 0; d < 7; d++) if (r() < 0.1) { alive = false; break; } if (alive) k++; } if (k >= 10) hit++; } near('ch5 day 7 by replacing links day by day', M.cueWorks(7, 0.1, 10), hit / 60000, 0.008);
  M.MICE.day.forEach((d, i) => near(`ch5 default near the mouse point on day ${d}`, M.cueWorks(d, M.LINK.r, M.LINK.need), M.MOUSE[i], 0.06));
  eq('ch5.l14', '23'); ok('ch5 chance on day 14 below 1%, as the text says', M.cueWorks(14, 0.1, 10) < 0.01);
  let cap = true; for (let s = 0; s <= 100; s += 5) for (let q = 0.1; q < 1.001; q += 0.05) { const R = M.recall(s, q); if (R.now > s || R.strong > s || R.strong < R.now) cap = false; } ok('ch9 recall never passes the store at any setting', cap);
  let said = true; const seen = {}; for (let s = 0; s <= 100; s += 5) for (let q = 10; q <= 100; q += 5) { const R = M.recall(s, q / 100), v = M.verdict(s, q / 100); seen[v] = 1; if ((v === 'full') !== (R.now === s) || (v === 'apart' && R.strong <= R.now) || (v === 'near' && (s - R.now > 2 || q < 80))) said = false; } ok('ch9 the result sentence is true at every slider setting', said && Object.keys(seen).length === 3); ok('ch9 80 stored at a 90% match is "near"', M.verdict(80, 0.9) === 'near');
  ok('ch9 the grid holds each memory once', new Set(M.ORDER).size === 100);
}

/* published numbers in the text */
for (const v of ['256', '344', '51%', '56%', '21.6', '125']) both(`text has ${v}`, v);
both('the slider default is a measured slip', '约 12 个月', 'about 12 months'); both('rats that ran and did not forget', '1.5 到 2.1 倍', '1.5 to 2.1 times');
for (const s of ['6,641', 'Akhtar', 'Herald', '先驱报']) ok(`dropped source stays out: ${s}`, !ZMD.includes(s) && !EMD.includes(s));
both('37 children', '37 个', '37 children'); both('newborn to one year, 1,618 to 293 per mm²', '八成左右', '80% fewer'); near('Sorrells: fall by the age of one', 1 - 292.9 / 1618, 0.82, 0.005);
both('mice are named as mice', '（小鼠）', '(mice)');

/* bars and ruler to scale */
{
  const w = [...read('figures/dg-recall.html').matchAll(/class="bar"[^>]*? width="([0-9.]+)"/g)].map(m => Number(m[1])); ok('dg-recall bars 60 to 40', w.length === 2 && Math.abs(w[1] / w[0] - 40 / 60) < 0.01, w.join());
  const x = [...read('figures/dg-shift.html').matchAll(/<circle cx="([0-9.]+)"/g)].map(m => Number(m[1])); near('dg-shift 40 months', (x[0] - 20) / 320 * 72, 40, 0.1); near('dg-shift 52 months', (x[1] - 20) / 320 * 72, 52, 0.1);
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
    ok(`links the neighbours (${l})`, ['why-we-forget#ch1', 'how-children-learn-to-talk#ch3', 'what-sleep-does#ch5', 'how-attachment-works#ch8', 'how-the-brain-divides-its-work#ch1', 'concept:forgetting-curve', 'concept:testing-effect', 'concept:language-input-quantity-quality'].every(x => T.includes('[[' + x)));
  }
  ok('related pages are live', reg.concepts.flatMap(c => c.relatedPages).every(live), reg.concepts.flatMap(c => c.relatedPages).filter(s => !live(s)).join());
  ok('English description about 150 characters', reg.desc.en.length >= 130 && reg.desc.en.length <= 165, reg.desc.en.length);
}
console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
