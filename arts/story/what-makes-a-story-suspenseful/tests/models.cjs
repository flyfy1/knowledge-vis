'use strict';
// Pins the page's models against the values printed in the 2015 paper, a second calculation or simulation; the prose numbers
// ({=...} bindings) against recomputation by hand; and the models' claims over the range of the controls.
// Also: diagrams to scale, copy parity, no CJK in English, registry anchors, aliases and links.
// Run: node arts/story/what-makes-a-story-suspenseful/tests/models.cjs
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
const KINDS = ['first', 'last', 'clues', 'even', 'jolts'];

/* ch2: one scene */
{
  let mean = true, form = true, zero = true;
  for (let p = 0; p <= 100; p += 5) for (let u = 0; u <= 100; u += 10) for (let d = 0; d <= 100; d += 10) {
    const o = M.fork(p / 100, u / 100, d / 100), outs = [{ q: o.q, p: o.h }, { q: 1 - o.q, p: o.l }];
    if (o.a + o.b > 0 && Math.abs(o.q * o.h + (1 - o.q) * o.l - p / 100) > 1e-9) mean = false;
    if (Math.abs(o.suspense - M.sdOf(outs)) > 1e-7 || Math.abs(o.jump - M.jumpOf(outs, p / 100)) > 1e-7) form = false;
    if ((o.a === 0 || o.b === 0) !== (o.suspense === 0)) zero = false;
  }
  ok('ch2 tomorrow averages to today', mean); ok('ch2 suspense is the standard deviation, surprise the mean distance', form); ok('ch2 no suspense when one side is shut', zero);
  eq('ch2.u', '40'); eq('ch2.d', '10'); eq('ch2.s', '20');
}
/* ch4 */
eq('ch4.half', '50'); eq('ch4.ten', '30');

/* ch5: the paper's printed results */
{
  let used = true, min = true, max = true, jmax = true, sure = true, flat = true;
  for (let T = 2; T <= 10; T++) for (const p of [0.05, 0.2, 0.5, 0.75, 0.95]) {
    const R = {}; for (const k of KINDS) { R[k] = M.totals(k, T, p); if (Math.abs(R[k].used - p * (1 - p)) > 1e-6) used = false; for (const [e, w] of R[k].end) if (w > 1e-12 && e > 1e-9 && e < 1 - 1e-9) sure = false; }
    for (const k of KINDS) { if ((p > 0.11 && p < 0.89 && R[k].suspense < R.first.suspense - 1e-9) || R[k].surprise < R.first.surprise - 1e-9) min = false; if (R[k].suspense > R.even.suspense + 1e-9) max = false; if (R[k].surprise > R.jolts.surprise + 0.004) jmax = false; }
    if (R.even.by.some(b => Math.abs(b.s - Math.sqrt(p * (1 - p) / T)) > 1e-6)) flat = false;
    if (Math.abs(R.first.suspense - R.last.suspense) > 1e-9 || Math.abs(R.first.surprise - R.last.surprise) > 1e-9) min = false;
  }
  ok('ch5 every plan spends the same budget (Lemma 2)', used); ok('ch5 telling all at once is the least, early or late (openings from 11.5 to 88.5%)', min); ok('ch5 "most suspense" is the most of the five', max); ok('ch5 "most surprise" is the most of the five', jmax); ok('ch5 every plan ends with the answer', sure); ok('ch5 suspense is constant over scenes (Prop. 1)', flat);
  { // the least suspense of any plan that ends with the answer, by dynamic programming on the half-point grid
    const G = 200, one = i => Math.sqrt(i * (G - i)) / G; let V = Array.from({ length: G + 1 }, (_, i) => one(i));
    for (let k = 2; k <= 10; k++) { const N = V.slice(); for (let i = 1; i < G; i++) for (let l = 0; l < i; l++) for (let h = i + 1; h <= G; h++) { const v = Math.sqrt((i - l) * (h - i)) / G + ((h - i) * V[l] + (i - l) * V[h]) / (h - l); if (v < N[i]) N[i] = v; } V = N; }
    const less = V.map((v, i) => v < one(i) - 1e-9 ? i / 2 : null).filter(x => x != null && x < 50); ok('ch5 telling at once is the least suspense from 11.5% up', Math.max(...less) === 11, Math.max(...less));
    near('ch5 the exception in the footer', Math.sqrt(0.05 * 0.45) + 0.1 * 0.5, 0.2, 1e-9); near('ch5 against telling at once', one(10), 0.218, 0.0005); ok('ch5 the exception shows in the lab: three scenes from 5%, most surprise', M.totals('jolts', 3, 0.05).suspense < M.totals('first', 3, 0.05).suspense);
  }
  const j2 = M.totals('jolts', 2, 0.5); near('ch5 surprise plan, two scenes: 1/4 first', j2.by[0].j, 0.25, 1e-9); near('ch5 surprise plan, two scenes: then 3/8', j2.by[1].j, 0.375, 1e-9);
  for (const k of ['clues', 'even', 'jolts']) { let s = 0, j = 0; const N = 20000; for (let i = 0; i < N; i++) for (const o of M.tell(k, 7, 0.5, i + 1).slice(1)) { s += o.suspense; j += o.surprise; } const R = M.totals(k, 7, 0.5); near(`ch5 suspense by retelling (${k})`, s / N, R.suspense, 0.02); near(`ch5 surprise by retelling (${k})`, j / N, R.surprise, 0.02); }
  eq('ch5.one', '50'); eq('ch5.clues', '115'); eq('ch5.even', '132'); near('ch5.even by hand', Math.sqrt(7 * 0.25), 1.32, 0.005);
  const H = t => 0.5 + 0.5 * Math.sqrt(t / 7); near('ch5.t2 by hand', (H(2) - H(1)) / (2 * H(2) - 1) * 100, Number(B['ch5.t2']), 0.5); near('ch5.j6 by hand', (H(5) + H(6) - 1) * 100, Number(B['ch5.j6']), 0.5); eq('ch5.j2', '46'); eq('ch5.t6', '4');
  let rare = true; for (let t = 3; t <= 7; t++) { const q = t => (H(t) - H(t - 1)) / (2 * H(t) - 1), J = t => H(t - 1) + H(t) - 1; if (q(t) >= q(t - 1) || J(t) <= J(t - 1)) rare = false; } ok('ch5 twists get rarer and bigger', rare);
}

/* ch10: with two equally likely outcomes the mean move is the standard deviation; with unequal ones it is smaller */
{ const d = q => { const o = [{ q, p: 0.8 }, { q: 1 - q, p: 0.2 }], m = 0.8 * q + 0.2 * (1 - q); return [M.jumpOf(o, m), M.sdOf(o)]; }; near('ch10 even outcomes: mean move = standard deviation', d(0.5)[0], d(0.5)[1], 1e-12); ok('ch10 uneven outcomes: they part', d(0.1)[0] < d(0.1)[1] - 0.05); }

/* ch6 */
{
  let law = true, bayes = true;
  for (let r = 50; r <= 100; r++) for (let p = 5; p <= 95; p += 5) { const o = M.leak(p / 100, r / 100); if (Math.abs(o.keep - 2 * Math.sqrt(r / 100 * (1 - r / 100))) > 1e-9) law = false; if (Math.abs(o.yes - p * r / (p * r + (100 - p) * (100 - r))) > 1e-9) bayes = false; }
  ok('ch6 suspense left is 2√(r(1−r)), whatever the prior', law); ok('ch6 the listener follows Bayes', bayes);
  eq('ch6.k90', '60'); eq('ch6.k70', '92'); near('ch6 "nearly two thirds"', 1 - M.leak(0.5, 0.9).share, 0.64, 1e-9); near('ch6 a coin tells nothing', M.leak(0.3, 0.5).share, 1, 1e-9);
}

/* ch7 */
{
  const o = M.cat(0.08, 0); near('ch7 belief at the start', o.belief[0], Math.pow(0.92, 15), 1e-12);
  let mart = true, doom = true; for (let k = 0; k <= 30; k++) for (let m = 0; m < 15; m++) { const c = M.cat(k / 100, m); for (let t = m; t < 15; t++) if (Math.abs((1 - k / 100) * c.belief[t + 1] - c.belief[t]) > 1e-9) mart = false; if (k === 0 && (c.suspense !== 0 || c.belief[m] !== 1)) doom = false; }
  ok('ch7 the reader\'s estimate averages to itself', mart); ok('ch7 no way out, no suspense', doom);
  let later = true; for (let m = 1; m < 15; m++) if (M.cat(0.08, m).suspense >= M.cat(0.08, m - 1).suspense) later = false; ok('ch7 the later the reader is told, the less suspense', later);
  const avg = n => { let s = 0; for (let t = 0; t < 15; t++) s += Math.pow(1 - n, t) * M.cat(n, 0).per[t]; return s; }; let top = 0; for (let k = 1; k < 300; k++) if (avg(k / 1000) > avg(top)) top = k / 1000; near('ch7 footer: average over all paths', avg(0.08) * 100, 127, 0.5); near('ch7 footer: best chance on average', top, 0.033, 1e-9);
  eq('ch7.told', '242'); eq('ch7.toldj', '8'); eq('ch7.un', '14'); eq('ch7.unj', '98'); eq('ch7.best', '8'); ok('ch7 best chance lies inside', M.bestNotice(0) > 0.03 && M.bestNotice(0) < 0.15);
}

/* ch8 */
{
  let open = true, order = true, better = true, a = 0, b = 0;
  for (let s = 1; s <= 200; s++) { const S = M.serial(s); if (!S || S.p.length !== 25 || S.p.slice(0, 24).some(x => x * (1 - x) < 0.07) || (S.p[24] !== 0 && S.p[24] !== 1)) open = false;
    for (let k = 2; k <= 6; k++) for (let w = 0; w <= 3; w++) { const c = M.cuts(S, k, w); if (c.moved.length !== k - 1 || c.moved.some((x, i) => (i && x <= c.moved[i - 1]) || Math.abs(x - c.even[i]) > w || x < 1 || x > 23)) order = false; if (c.atMoved < c.atEven - 1e-12) better = false; }
    const c = M.cuts(S, 4, 2); a += c.atEven; b += c.atMoved; }
  ok('ch8 every story stays open until the last scene', open); ok('ch8 cuts stay in order and in range', order); ok('ch8 moving never lowers the swing', better); ok('ch8 the default is typical', b / a > 1.7, b / a);
  eq('ch8.a', '7'); eq('ch8.b', '19'); eq('ch8.all', '10');
}

/* diagrams to scale */
{
  const g = read('figures/dg-lc.html'), w = c => [...g.matchAll(new RegExp(`class="${c}"[^>]*? width="([0-9.]+)"`, 'g'))].map(m => Number(m[1]) / 27);
  ok('dg-lc bars', [['sp', [6.2, 7.29, 5.5]], ['un', [5.79, 6.6, 5.03]]].every(([c, v]) => w(c).length === 3 && w(c).every((x, i) => Math.abs(x - v[i]) < 0.01)));
  const p = [...read('figures/dg-half.html').matchAll(/class="pt" cx="([0-9.]+)" cy="([0-9.]+)"/g)].map(m => [(m[1] - 44) / 290, (196 - m[2]) / 300]); ok('dg-half points', p.length === 2 && p.every(([x, y]) => Math.abs(y - Math.sqrt(x * (1 - x))) < 0.002), JSON.stringify(p));
}

/* published numbers in the text, and what must stay in */
both('Leavitt and Christenfeld', '819'); both('Johnson and Rosenbaum', '412'); both('Levine and Raines', '326'); both('card experiment', '263'); both('correlation', '0.80'); both('Delatorre', '4.1 对 4.8', '4.1 against 4.8'); both('second reading higher', '4.9 对 4.5', '4.9 against 4.5');
both('no promise', '也不能保证写出好故事', "can't promise a good story"); both('not replicated', '还没有被别的团队独立重复出来', 'has not been independently replicated'); both('no betting', '不是下注', 'not about betting'); both('written by an AI', '由 AI 写成', 'written by an AI');

/* copy, keys, registry, aliases, links */
{
  const ke = Object.keys(E).sort(), cjk = /[㐀-鿿＀-￯]/;
  ok('copy keys zh = en', Object.keys(Z).sort().join() === ke.join()); ok('no CJK in English copy', !ke.some(k => cjk.test(E[k])), ke.filter(k => cjk.test(E[k])).slice(0, 5).join());
  const app = read('app.js'); ok('no Chinese in app.js or models.js', !cjk.test(app) && !cjk.test(read('models.js')));
  const missing = [...new Set([...app.matchAll(/'((?:ch\d+|u)\.[a-z0-9.]+)'/gi)].map(m => m[1]))].filter(k => !k.endsWith('.') && Z[k] == null); ok('every literal key app.js uses exists', !missing.length, missing.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  const reg = JSON.parse(read('REGISTRY.json')), idx = read('index.html'), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('every registry anchor is a chapter', reg.concepts.every(c => idx.includes(`id="${c.anchor.slice(1)}"`))); ok('five concepts and the frontier', reg.concepts.length === 6 && reg.concepts.some(c => c.anchor === '#ch10'));
  const all = reg.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase())); ok('no duplicate alias', new Set(all).size === all.length);
  const clash = []; for (const [id, c] of Object.entries(SR.concepts)) if (!reg.concepts.some(x => x.id === id)) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) if (all.includes(a.toLowerCase())) clash.push(a + '←' + id); ok('no alias collides with a live concept', !clash.length, clash.join());
  const live = s => SR.pages[s] || Object.values(SR.pages).some(p => p.slug === s);
  for (const [l, T] of [['zh', ZMD], ['en', EMD]]) {
    const s = [...new Set([...T.matchAll(/\[\[([a-z0-9-]+)(?:#[^|\]]*)?\|/g)].map(m => m[1]))]; ok(`every page link is live (${l})`, s.every(live), s.filter(x => !live(x)).join());
    ok(`links the neighbours (${l})`, ['bayes-updating#step1', 'what-standard-deviation-means#ch4', 'entropy#step1', 'random-walks#ch2', 'how-film-editing-works#ch8', 'how-film-editing-works#ch9', 'how-poems-keep-time#ch7', 'why-babies-love-peekaboo#ch1', 'how-we-know-what-causes-what#ch6'].every(x => T.includes('[[' + x)));
  }
  ok('related pages are live', reg.concepts.flatMap(c => c.relatedPages).every(live), reg.concepts.flatMap(c => c.relatedPages).filter(s => !live(s)).join());
  ok('English description about 150 characters', reg.desc.en.length >= 130 && reg.desc.en.length <= 165, reg.desc.en.length);
}
console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
