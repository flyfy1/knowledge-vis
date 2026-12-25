'use strict';
// Model and copy tests for "Is Play Really Learning? What Children Find Out When Nobody Teaches Them".
// Run: node childhood/learning/why-play-is-learning/tests/models.cjs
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
/* ch2: write out every sequence of pushes */
for (const n of [1, 3, 5, 8]) { let done = 0; const all = 3 ** n; for (let i = 0; i < all; i++) { let l = 0, r = 0; for (let k = 0, x = i; k < n; k++, x = Math.floor(x / 3)) { if (x % 3 === 0) l = 1; if (x % 3 === 1) r = 1; } done += l && r; } near(`ch2 settled after ${n}`, M.settled(n), done / all, 1e-12); }
for (const r of M.RULES) { const log = ['lr', 'l', 'r'].map(press => ({ press, lit: M.lights(r, press) })); ok(`ch2 ${r}: two single pushes settle it`, M.rulesLeft(log).join() === r); ok(`ch2 ${r}: both together never tells`, M.rulesLeft(Array(50).fill({ press: 'lr', lit: true })).length === 4); }
near('ch2 bits, one alone', M.bits(M.RULES, 'l'), 1, 1e-12); near('ch2 bits, both', M.bits(M.RULES, 'lr'), 0, 1e-12); ok('ch2 two rules always remain after one single push', ['l', 'r'].every(p => [0, 1].every(v => M.RULES.filter(r => +M.lights(r, p) === v).length === 2)));

/* ch3: list every way of hiding the functions, let the player judge by counting, and average over the true hiding places */
{
  const subsets = (n, k) => { const o = []; (function go(i, c) { if (c.length === k) { o.push(c); return; } for (let j = i; j < n; j++) go(j + 1, c.concat(j)); })(0, []); return o; };
  const slow = (s, teacher, q, T) => {
    const N = 12 - s, worlds = []; for (let K = Math.max(1, s); K <= 4; K++) { const S = subsets(N, K - s), w = (!s || !teacher || K === s ? 1 : q) / S.length; S.forEach(x => worlds.push([x, w])); }
    const truth = subsets(N, 4 - s), memo = new Map(); let found = 0, tries = 0;
    const next = (seen, t) => { const id = seen.join('') + '.' + t; if (memo.has(id)) return memo.get(id); let a = 0, b = 0; for (const [x, w] of worlds) { let fits = true; for (let i = 0; i < t && fits; i++) fits = x.includes(i) === (seen[i] === 1); if (fits) { b += w; if (x.includes(t)) a += w; } } const v = b ? a / b : 0; memo.set(id, v); return v; };
    for (const x of truth) { const seen = []; for (let t = 0; t < Math.min(T, N); t++) { if (next(seen, t) < 0.04 - 1e-12) break; seen.push(x.includes(t) ? 1 : 0); } tries += seen.length / truth.length; found += seen.filter(Boolean).length / truth.length; }
    return { found, tries };
  };
  for (const [s0, w, q, T] of [[0, true, 0.1, 6], [1, true, 0.1, 6], [1, false, 0.1, 6], [1, true, 0.2, 6], [2, true, 0.25, 6], [2, false, 0, 4], [3, true, 0.5, 5], [1, true, 0.1, 9]]) { const e = M.explore(s0, w, q, T), v = slow(s0, w, q, T); near(`ch3 found ${s0} ${w} ${q} ${T}`, e.found, v.found, 1e-9); near(`ch3 tries ${s0} ${w} ${q} ${T}`, e.tries, v.tries, 1e-9); }
  let best = true; for (let s0 = 0; s0 < 4; s0++) for (const w of [true, false]) for (let q = 0; q <= 50; q += 5) for (let T = 2; T <= 10; T++) if (M.explore(s0, w, q / 100, T).known > 4 + 1e-9) best = false; ok('ch3 nobody beats being shown all four', best && M.explore(4, true, 0.1, 6).known === 4);
}

/* ch4: draw machines and blocks, keep the runs that look like the evidence, and count */
for (const [p, e, kind] of [[0.05, 0.1, 'pair'], [0.5, 0.1, 'pair'], [0.2, 0.3, 'pair'], [0.5, 0.1, 'one']]) {
  const R = M.rng(9), want = kind === 'pair' ? '001' : '101'; let hit = 0, pair = 0;
  for (let i = 0; i < 1500000; i++) { const two = R() < p, x = R() < 0.5, y = R() < 0.5, truth = two ? [0, 0, 1] : [x, y, x || y]; let s = ''; for (const v of truth) s += (R() < e ? !v : !!v) ? 1 : 0; if (s === want) { hit++; pair += two; } }
  near(`ch4 one round ${p} ${e} ${kind}`, M.odd(p, e, kind, 1), pair / hit, 0.012);
}
near('ch4 rounds multiply', M.odd(0.05, 0.1, 'pair', 2), M.odd(M.odd(0.05, 0.1, 'pair', 1), 0.1, 'pair', 1), 1e-12); ok('ch4 rounds needed', M.roundsTo(0.05, 0.1, 'pair') === 2 && M.roundsTo(0.5, 0.1, 'pair') === 1);

/* ch5: play it out block by block with separate code */
for (const [e, c, n] of [[0, 2, 60], [0.3, 2, 60], [1, 4, 30], [0.1, 3, 100]]) {
  const R = M.rng(21), T = 30000; let sum = 0, knew = 0, drawn = 0;
  for (let i = 0; i < T; i++) { let stung = false, plain = false; for (let k = 0; k < n; k++) { const black = R() < 0.5, striped = R() < 0.5; const take = !black || !stung || (plain && !striped) || (!plain && R() < e); if (!take) continue; if (black && striped) { sum -= c; stung = true; } else { sum++; if (black && stung) plain = true; } } knew += plain; }
  for (let i = 0; i < 4000; i++) drawn += M.life(e, c, n, 100 + i)[n];
  const v = M.trap(e, c, n); near(`ch5 stars ${e} ${c} ${n}`, v.total, sum / T, 0.25); near(`ch5 knows ${e} ${c} ${n}`, v.know[n], knew / T, 0.012); near(`ch5 drawn runs ${e} ${c} ${n}`, v.total, drawn / 4000, 0.5);
}
{ const A = M.trap(0, 2, 200).by, B = M.trap(0.3, 2, 200).by, x = M.crossing(0.3, 2, 200); ok('ch5 behind before, ahead after', B[x - 1] <= A[x - 1] && B.slice(x).every((v, i) => v > A[x + i])); ok('ch5 prose: 10 blocks are too few', B[10] < A[10]); let all = true, late = true; for (let e = 5; e <= 100; e += 5) { let last = 0; for (let c = 1; c <= 4; c += 0.5) { const k = M.crossing(e / 100, c, 600); if (!k) all = false; if (k < last) late = false; last = k; } } ok('ch5 prose: with enough time it always pays', all); ok('ch5 prose: harsher means later', late); }

/* ch7: likelihoods written out, and counted studies */
{
  const g = (x, m, sd) => Math.exp(-((x - m) ** 2) / (2 * sd * sd)) / sd, r = [['none', 0.31, 40], ['other', 0.12, 60]], want = [[0.5, 0.5], [0.5, 0], [0, 0]].map(m => r.reduce((a, [, v, n], i) => a * g(v, m[i], Math.sqrt(2 / n)), 1)), sum = want.reduce((x, y) => x + y, 0), got = M.weigh(r.map(([kind, v, n]) => ({ kind, v, n })));
  got.forEach((v, i) => near(`ch7 weight ${i}`, v, want[i] / sum, 1e-9));
  ok('ch7 watching never separates', M.weigh(Array.from({ length: 200 }, (_, i) => M.study('along', 'watch', 10000, i))).every(v => Math.abs(v - 1 / 3) < 1e-9));
  let out3 = 0, tie = true; for (let i = 0; i < 400; i++) { const w = M.weigh([1, 2, 3].map(k => M.study('along', 'none', 200, i * 10 + k))); if (w[2] > 0.95) out3++; if (Math.abs(w[0] - w[1]) > 1e-9) tie = false; } ok('ch7 lots against usual rule out or keep the third account', out3 / 400 > 0.95); ok('ch7 but never separate the first two', tie);
  let cover = 0; for (let i = 0; i < 4000; i++) { const x = M.study('many', 'none', 40, 9000 + i); if (x.lo < 0.5 && x.hi > 0.5) cover++; } near('ch7 intervals cover', cover / 4000, 0.95, 0.012); ok('ch7 no studies, no opinion', M.weigh([]).every(v => Math.abs(v - 1 / 3) < 1e-12));
}

/* published figures behind the charts and the claims next to them */
{
  const F = M.FIG; ok('toy', F.toy.found.map(r => r[1]).join() === '0.72,1.3,1.2,1.15' && F.toy.n.reduce((x, y) => x + y) === 85); near('about half a function', (1.3 + 1.2 + 1.15) / 3 - 0.72, 0.5, 0.05); near('two minutes', F.toy.time[0] / 60, 2, 0.1); near('almost three and a half', F.toy.time[3] / 60, 3.43, 0.01);
  ok('guided: only the first three rows clear of zero', F.guided.map(r => r[2] > 0 || r[3] < 0).join() === 'true,true,true' + ',false'.repeat(7)); ok('guided: each estimate inside its interval', F.guided.every(r => r[1] > r[2] && r[1] < r[3])); ok('candy', F.candy.adults === 86.3 && F.candy.children === 42.9); near('share: sixfold', F.share[1] / F.share[0], 6.4, 0.1); ok('small and large studies', F.size[0][2] > 0 && F.size[1][2] < 0);
}

/* prose numbers */
const want = { 'ch2.r3': '44', 'ch2.r5': '74', 'ch3.t': '0.55', 'ch3.a': '1.64', 'ch3.n': '2.0', 'ch4.p1': '38', 'ch4.p2': '88', 'ch4.o1': '92', 'ch5.x': '11', 'ch5.g': '9.7' };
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
  const SLUG = 'why-play-is-learning', sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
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
