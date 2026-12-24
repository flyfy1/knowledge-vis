'use strict';
// Checks the page's models against published values and against calculations that do not use them, pins the prose numbers,
// and verifies copy parity, REGISTRY.json and HTML hygiene. Run: node philosophy/mind/what-the-turing-test-shows/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
/* ch4: the exact binomial by repeated convolution, and the band by adding tails from it */
{ let row = [1]; const rows = { 0: row }; for (let N = 1; N <= 400; N++) { const q = Array(N + 1).fill(0); row.forEach((v, i) => { q[i] += v / 2; q[i + 1] += v / 2; }); row = q; rows[N] = q; }
  for (const N of [10, 30, 37, 107, 150, 400]) { const p = M.pmf(N), R = rows[N], b = M.band(N); ok(`pmf ${N}`, p.every((v, i) => Math.abs(v - R[i]) < 1e-9)); const low = k => R.slice(0, k + 1).reduce((x, y) => x + y, 0); ok(`band ${N}`, low(b.lo - 1) <= 0.025 && low(b.lo) > 0.025 && b.hi === N - b.lo, `${b.lo}-${b.hi}`); }
  const J = k => M.judge(...M.RESULTS[k]); ok('sides', ['goost', 'eliza', 'llama', 'gpt45', 'gpt5', 'turbo', 'man'].map(k => J(k).side).join() === 'in,under,in,over,over,under,in'); ok('2014 passes the 30% reading only just', J('goost').forecast && !M.judge(8, 30).forecast && M.judge(9, 30).forecast);
  ok('no setting is above chance and under 30%', (() => { for (let N = 10; N <= 400; N++) for (let k = 0; k <= N; k++) { const j = M.judge(k, N); if (j.side === 'over' && !j.forecast) return false; } return true; })()); }

/* ch5: the normal curve by numerical integration; the two-choice rule by simulation; the printed rates */
{ const num = z => { let s = 0; const N = 20000, lo = -10, h = (z - lo) / N; for (let i = 0; i < N; i++) { const x = lo + (i + 0.5) * h; s += Math.exp(-x * x / 2) * h; } return s / Math.sqrt(2 * Math.PI); };
  for (const z of [-5, -2.5, -0.7, 0, 0.3, 1.96, 4]) near(`Phi ${z}`, M.Phi(z), num(z), 1e-6); for (const p of [0.05, 0.35, 0.73, 0.98]) near(`inverse ${p}`, M.Phi(M.inv(p)), p, 1e-9);
  const f = M.rng(7), g = () => Math.sqrt(-2 * Math.log(1 - f())) * Math.cos(2 * Math.PI * f()); let hit = 0; const T = 60000; for (let i = 0; i < T; i++) { let a = 0, b = 0; for (let k = 0; k < 8; k++) { a += g() + 0.3; b += g(); } if (a > b) hit++; } near('eight clues of 0.3, simulated', hit / T, M.right(0.3, 8, 0), 0.008);
  near('fit goes through the 5-minute score', M.right(M.hint(53 / 73, 8), 8, 0), 53 / 73, 1e-9); near('all clues alike: length is no help', M.right(0.3, 40, 1), M.right(0.3, 1, 0), 1e-12);
  ok('printed rates', Math.round(100 * (1 - 53 / 73)) === 27 && Math.round(100 * (1 - 49 / 139)) === 65 && Math.round(100 * (1 - 79 / 95)) === 17 && Math.round(100 * (1 - 67 / 151)) === 56); }

/* ch6: every prepared line with every word that can be chosen, in both languages: the rule, the copied words, the reply */
{ const tab = K => Array.from({ length: 12 }, (_, i) => [K['ch6.p.' + (i + 1)], K['ch6.a.' + (i + 1)]]);
  const want = [[Z, [['7:猫', '7:下雨天', '7:香菜'], ['7:我的帽子', '7:我', '7:我和你的合影'], ['4:你的自行车坏了', '4:你的闹钟坏了', '4:你的雨伞坏了'], ['2:'], ['5:地球是圆的', '5:二加二等于四', '5:我说得对'], ['8:饺子', '8:蓝色', '8:星期五'], ['9:'], ['7:香菜', '7:早起', '7:排队'], ['8:的汤是我做的'], ['1:', '1:', '1:'], ['3:'], ['6:'], ['10:'], ['12:'], ['11:']]],
    [E, [['7:cats', '7:rainy days', '7:olives'], ['7:my hat', '7:me', '7:the photo of me and you'], ['4:your bike is broken', '4:your alarm clock is broken', '4:your umbrella is broken'], ['2:'], ['5:the Earth is round', '5:two and two make four', '5:I am right'], ['8:soup is tomato', '8:colour is blue', '8:day is Friday'], ['9:'], ['7:olives', '7:early mornings', '7:queues'], ['8:soup is mine'], ['1:', '1:', '1:'], ['3:'], ['6:'], ['10:'], ['12:'], ['11:']]]];
  for (const [K, W] of want) { const used = new Set(), L = K === E ? 'en' : 'zh'; ok(`${L}: fifteen lines`, Object.keys(K).filter(k => k.startsWith('ch6.try.')).length === 15 && W.length === 15);
    W.forEach((opts, i) => { const src = K['ch6.try.' + (i + 1)], words = M.line(src, 0).words; ok(`${L} line ${i + 1}: words`, Math.max(1, words.length) === opts.length);
      opts.forEach((w, k) => { const s = M.line(src, k).text, r = M.reply(s, tab(K), K['ch6.swap'], K === E); used.add(r.rule); ok(`${L} "${s}"`, !/[[\]|]/.test(s) && `${r.rule}:${r.x}` === w, `${r.rule}:${r.x}`);
        ok(`${L} "${s}": marks`, (!r.key || r.rule === 12 || K[`ch6.p.${r.rule}`].split('|').some(p => p.replace('…', '') === s.slice(...r.key).toLowerCase())) && (!r.cut || (s.slice(...r.cut) === r.raw && r.key[1] <= r.cut[0]))); }); });
    ok(`${L}: every rule is used by some line`, used.size === 12, [...used].join()); }
  const html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'), js = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8') + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8');
  ok('no place to type', !/<textarea|contenteditable|type="(text|search|email)"/i.test(html) && [...html.matchAll(/<input\b[^>]*>/g)].every(m => /type="(range|radio|checkbox)"/.test(m[0])) && !/createElement\(['"](input|textarea)|contentEditable/.test(js));
  ok('nothing is sent', !/fetch\(|XMLHttpRequest|sendBeacon|WebSocket|new Image/.test(js)); }

/* ch7: digits by exact integers, the crossing by counting */
{ for (const V of [10, 100, 1000]) { for (let L = 1; L <= 20; L++) for (let m = 1; m <= 10; m++) if (String(BigInt(V) ** BigInt(L * m)).length !== M.digits(V, L, m) + 1) ok(`digits ${V}/${L}/${m}`, false); const k = M.passes(V); ok(`crossing ${V}`, V ** k > 405e9 && V ** (k - 1) <= 405e9, k); } }

/* ch8: the rules against the meaning of the story, for many piles */
{ for (let s = 1; s <= 300; s++) { const R = M.room(s), th = new Set(R.story.map(l => l[0])), pl = new Set(R.story.map(l => l[1])); if (th.size !== 4 || pl.size !== 4) ok(`pile ${s}`, false);
    for (const { q, a, choices } of R.asks) { const m = new Map(q[1] === 12 ? R.story : R.story.map(l => [l[1], l[0]])), right = m.has(q[0]) ? m.get(q[0]) : 14; if (right !== a || !choices.includes(a) || !choices.includes(14) || new Set(choices).size !== 5 || choices.includes(q[0])) ok(`slip ${s}`, false, JSON.stringify({ q, a, choices })); } }
  ok('300 piles', true); ok('one slip has no answer', M.room(3).asks.filter(x => x.a === 14).length === 1); }

/* diagrams show the published numbers */
{ const F = k => fs.readFileSync(path.join(DIR, `figures/dg-${k}.html`), 'utf8'), has = (k, xs) => ok(`figure ${k}`, xs.every(x => F(k).includes(`>${x}</text>`)));
  has('rates', ['73%', '56%', '38%', '36%', '23%', '21%', '50%']); has('ask', ['61%', '50%', '19%', '13%', '12%']); }

const want = { 'c.a30': '10', 'c.b30': '20', 'c.a100': '40', 'c.b100': '60', 'c.a1000': '469', 'c.b1000': '531', 't.ep': '84.0', 't.eo': '83.2', 't.lp': '26.5', 't.lo': '44.4', 't.la': '35.3', 'b.zeros': '600', 'b.words': '4' };
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);

ok('every binding is pinned', Object.keys(B).every(k => want[k] != null), Object.keys(B).filter(k => want[k] == null).join());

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
  const used = [...app.matchAll(/\bt\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => !k.endsWith('.')), miss = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout', PJ.layout === 'essay');
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  const SLUG = 'what-the-turing-test-shows', sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== SLUG) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'atlas/data.js'), 'utf8'), ctx);
  const own = new Set(REG.concepts.map(c => c.id));
  for (const x of (ctx.window.ATLAS.nodes || [])) if (!own.has(x.id)) for (const l of ['zh', 'en']) for (const a of [...((x.aliases || {})[l] || []), (x.title || {})[l] || '']) if (a) taken.set(sq(a), x.id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).map(a => a + '<-' + taken.get(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === SLUG); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
