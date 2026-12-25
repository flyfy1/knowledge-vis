'use strict';
// Model and copy tests for "Does Praise Help Children? The Growth Mindset After the Big Trials".
// Run: node childhood/parenting/does-praise-help-children/tests/models.cjs
// Each model is compared with published figures or with a calculation done another way, never with itself.
const fs = require('fs'), path = require('path'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, extra) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (extra ? ': ' + extra : '')); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `${a} vs ${b}`);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
/* a second source of normal numbers: sums of twelve uniforms */
const gauss = R => () => { let q = -6; for (let i = 0; i < 12; i++) q += R(); return q; };
const mean = a => a.reduce((s, x) => s + x, 0) / a.length;

near('Phi(1.96)', M.Phi(1.96), 0.9750021, 1e-6); near('Phi(-1)', M.Phi(-1), 0.1586553, 1e-6);

/* ch2: draw every child and compare the two means */
for (const [d, k] of [[0, 95], [0.2, 95], [0.5, 40], [1, 95]]) {
  const g = gauss(M.rng(31)), T = 6000, a = M.again(d, k); let sig = 0, wrong = 0;
  for (let i = 0; i < T; i++) { let x = 0; for (let j = 0; j < k; j++) x += d + g() - g(); x /= k; if (Math.abs(x) / Math.sqrt(2 / k) > 1.96) sig++; if (x < 0) wrong++; }
  near(`ch2 significant ${d} ${k}`, a.one, sig / T, 0.02); near(`ch2 wrong way ${d} ${k}`, a.wrong, wrong / T, 0.02);
  const p = a.one; near(`ch2 one of three ${d}`, a.oneOfThree, 1 - Math.pow(1 - p, 3) - 3 * p * p * (1 - p) - p * p * p, 1e-9);
}
{ const r = M.repeats(0.2, 95, 20000, 5); near('ch2 drawn repeats: share significant', r.filter(x => x.sig).length / r.length, M.again(0.2, 95).one, 0.012); ok('ch2 significant means clear of zero', r.every(x => x.sig === (x.lo > 0 || x.hi < 0))); near('ch2 intervals cover the truth', r.filter(x => x.lo < 0.2 && x.hi > 0.2).length / r.length, 0.95, 0.006); }
near('ch2 nine checks', M.anyOf(9), 1 - 0.95 ** 9, 1e-12);
/* the chart: test statistics recalculated from the open data were t = 1.98 (p = .049) for the first study; Beijing means are the paper's */
near('ch2 first study t', M.FIG.redo[0][1] / Math.sqrt(2 / 95), 1.982, 0.01);
/* 1998, study 1: the paper prints t(75) = 5.93, t(83) = 3.12 and t(82) = 3.08 for the three comparisons; rebuild them from its means and SDs */
{ const F = M.FIG.first, t = (p, q) => (p[0] - q[0]) / Math.sqrt(((p[2] - 1) * p[1] ** 2 + (q[2] - 1) * q[1] ** 2) / (p[2] + q[2] - 2) * (1 / p[2] + 1 / q[2])); near('1998 effort against clever', t(F.effort, F.ability), 5.93, 0.02); near('1998 plain praise against clever', t(F.praised, F.ability), 3.12, 0.02); near('1998 effort against plain praise', t(F.effort, F.praised), 3.08, 0.02); }
{ const F = M.FIG.beijing; ok('Beijing gains', F.none[0] === 1.13 && F.effort[0] === 1.03 && F.ability[0] === 0.11 && Math.abs(F.finals[1][0] - F.finals[0][0] - 0.22) < 1e-9); near('Beijing d by hand', M.dOf(F.effort, F.ability), 0.92 / 1.21, 0.01); }
{ const F = M.FIG, P = M.between(F.first.effort, F.first.ability); ok('no repeat by Li and Bates reaches the 1998 interval', F.redo.every(([, d, a, b]) => M.ci(d, a, b).hi < P.lo)); near('1998 d from its printed t', P.d, 5.93 * Math.sqrt(1 / 38 + 1 / 39), 0.01); ok('1998 and Beijing clear of zero', P.lo > 0 && M.between(F.beijing.effort, F.beijing.ability).lo > 0); }

/* ch3: compare expected pay-offs directly instead of using the threshold */
{
  const pays = (ph, b, c) => { const v = p => p - (1 - p) * c; return v(ph) + 0.2 * b >= v(0.9) - 1e-9; };
  for (let b = 0; b <= 10; b++) for (let a = 0; a <= 6; a++) for (const c of [0, 0.5, 1, 1.5, 2]) {
    let x = b, ph = 0.4, h = 0; for (let r = 0; r < 20; r++) if (pays(ph, x, c)) { h++; x = x * 0.8 + a * 0.2; ph = Math.min(0.95, ph + a / 100); }
    const s = M.choose(b, c, a); if (s.hard !== h) ok(`ch3 ${b} ${a} ${c}`, false, `${s.hard} vs ${h}`);
    if (h === 20 && a === 0) ok('ch3 never kept up without real gains', false); const stop = s.log.findIndex(e => !e.go); if (stop >= 0 && s.log.slice(stop).some(e => e.go)) ok('ch3 once out, stays out', false);
    if (h > 0 && h < 20 && s.log[19].b >= b) ok(`ch3 fading means belief fell ${b} ${a} ${c}`, false);
  }
  ok('ch3 all settings agree', true); ok('ch3 prose: 6 and 4 keeps on, 4 and 4 never starts', M.choose(6, 1, 4).hard === 20 && M.choose(4, 1, 4).hard === 0);
}

/* ch5: draw the pupils of two years */
for (const [d, k] of [[0, 100], [0.11, 100], [0.3, 60]]) { const g = gauss(M.rng(77)), T = 6000; let up = 0; for (let i = 0; i < T; i++) { let x = 0; for (let j = 0; j < k; j++) x += d + g() - g(); if (x > 0) up++; } near(`ch5 rise ${d} ${k}`, M.rise(d, k), up / T, 0.02); }
for (const d of [0.05, 0.11, 0.4]) near(`ch5 per group gives 80% ${d}`, M.detect(d, Math.sqrt(2 / M.perGroup(d))), 0.8, 0.001);

/* ch6: published trial, and counted trials */
near('ch6 standard error near the published interaction (B = .09, p = .034)', M.seGap(12490, 0.5), 0.09 / 2.12, 0.008);
{ const T = 20000; let hit = 0, gap = 0; for (let i = 0; i < T; i++) { const [a, b] = M.trial(0.10, 0.01, 0.5, 12490, 1000 + i * 7), D = a.v - b.v; if (Math.abs(D) > 1.96 * M.seGap(12490, 0.5)) hit++; const [u, v] = M.trial(0.05, 0.05, 0.3, 1000, 9 + i * 13); gap += Math.abs(u.v - v.v); } near('ch6 power counted', M.gapPower(0.10, 0.01, 0.5, 12490), hit / T, 0.012); near('ch6 luck counted', M.luck(1000, 0.3), gap / T, 0.002); }
near('ch6 needs gives 80%', M.gapPower(0.1, 0.01, 0.3, M.gapNeeds(0.1, 0.01, 0.3)), 0.8, 0.001);
near('ch6 mix with the trial\'s own group sizes', (0.10 * 6320 + 0.01 * 6170) / 12490, M.mix(0.10, 0.01, 0.5), 0.001);
near('whole sample: the chart uses the table, close to the two halves together', M.FIG.who[0][1], M.mix(0.10, 0.01, 0.5), 0.006);
ok('ch6 the halves add up', M.FIG.nation.lowN + M.FIG.nation.highN === 12490);

/* ch8: published intervals, and counted studies */
{
  const s = k => M.spread(M.REVIEWS[k].mu, M.REVIEWS[k].tau, 500);
  near('ch8 mb low', s('mb').lo, -0.09, 0.006); near('ch8 mb high', s('mb').hi, 0.19, 0.006); near('ch8 mb share real vs published 39.14', s('mb').real, 0.3914, 0.03); near('ch8 mb half-width vs published .035', s('mb').half, 0.035, 0.008);
  near('ch8 bu low', s('bu').lo, -0.08, 0.006); near('ch8 bu high', s('bu').hi, 0.35, 0.006); near('ch8 ti low', s('ti').lo, -0.22, 0.006); near('ch8 ti high', s('ti').hi, 0.40, 0.006);
  let pos = 0, all = 0, hw = [], cover = 0; for (let i = 0; i < 3000; i++) { const p = M.pile(0.05, 0.0707, 500, 50 + i * 3); p.est.forEach(e => { all++; if (e.t > 0) pos++; }); hw.push((p.hi - p.lo) / 2); if (p.lo < 0.05 && p.hi > 0.05) cover++; }
  near('ch8 positive counted', s('mb').pos, pos / all, 0.004); near('ch8 half-width counted', s('mb').half, mean(hw), 0.001); near('ch8 intervals cover', cover / 3000, 0.945, 0.015); ok('ch8 no spread, no effect: none positive', M.spread(0, 0, 500).pos === 0);
}

/* published figures behind the charts */
{
  const F = M.FIG; ok('talk adds to 100', F.talk.person + F.talk.process + F.talk.other === 100);
  ok('trials rows', JSON.stringify(F.trials.map(r => r.slice(1))) === JSON.stringify([[0.1, 0.04, 0.16], [0.01, -0.03, 0.06], [-0.01, -0.04, 0.01], [0, -0.02, 0.02], [0, -0.03, 0.03]]));
  ok('caption: one of the three repeats clear of zero', F.redo.map(([, d, a, b]) => d - M.Z95 * M.seD(d, a, b) > 0).join() === 'true,false,false');
}

/* prose numbers and the hand-written claims next to them */
const want = { 'ch2.any': '37', 'ch2.first': '1.35', 'ch2.flo': '0.85', 'ch2.top': '0.57', 'ch2.p2': '28', 'ch2.t2': '44', 'ch2.t0': '14', 'ch3.h2': '2', 'ch5.p': '78', 'ch5.n': '1,300', 'ch6.avg': '0.055', 'ch6.pow': '71', 'ch6.pow1': '11', 'ch6.luck': '0.10', 'ch8.real': '38', 'ch8.pos': '76' };
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);
ok('every binding is pinned', Object.keys(B).every(k => want[k] != null), Object.keys(B).filter(k => want[k] == null).join());

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]), zk.filter(k => E[k] == null).concat(ek.filter(k => Z[k] == null)).join());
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
  ok('page.json: essay layout', PJ.layout === 'essay');
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  for (const [l, C] of [['zh', Z], ['en', E]]) { ok(`${l} title matches the page`, Object.values(C).includes(REG.title[l])); ok(`${l} desc matches the page`, C['doc.desc'] === REG.desc[l]); }
  const SLUG = 'does-praise-help-children', sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== SLUG) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'atlas/data.js'), 'utf8'), ctx);
  const own = new Set(REG.concepts.map(c => c.id));
  for (const x of (ctx.window.ATLAS.nodes || [])) if (!own.has(x.id)) for (const l of ['zh', 'en']) for (const a of [...((x.aliases || {})[l] || []), (x.title || {})[l] || '']) if (a) taken.set(sq(a), x.id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).map(a => a + '<-' + taken.get(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === SLUG); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live'), c.relatedPages.join()); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
