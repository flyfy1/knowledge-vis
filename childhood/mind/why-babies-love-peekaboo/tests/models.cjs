'use strict';
// Pins the page's models against published figures, simulation or a second calculation; the prose numbers ({=…} bindings)
// against recomputation from the literals in BRIEF.md; and the result sentences over the whole range of every control.
// Also: diagrams to scale, copy parity, no CJK in English, registry anchors, aliases and links.
// Run: node childhood/mind/why-babies-love-peekaboo/tests/models.cjs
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
const normal = r => () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());

/* ch1: the counter */
{
  const L = M.learner(), r = M.rng(4); near('ch1 first beat: 3 bits plus the face', M.play(L, 'any', r).bits, 3 - Math.log2(0.9), 1e-9);
  for (const type of ['fixed', 'mostly', 'any']) { const G = M.learner(), q = M.rng(9); let good = true; for (let i = 0; i < 60; i++) { M.play(G, type, q, i % 17 === 5); if (Math.abs(M.expects(G).reduce((a, b) => a + b, 0) - 1) > 1e-9 || M.expectsOther(G) <= 0 || M.expectsOther(G) >= 1) good = false; } ok(`ch1 expectations add to one (${type})`, good); }
  const G = M.learner(), q = M.rng(2); let s = 0; for (let i = 0; i < 40000; i++) { const b = M.play(G, 'mostly', q); if (i >= 2000) s += b.bits; } near('ch1 long-run surprise is the entropy of the game', s / 38000, M.entropy('mostly'), 0.03); near('ch1 entropy by hand', M.entropy('mostly'), -(0.7 * Math.log2(0.7) + 0.3 * Math.log2(0.15)), 1e-9);
  let up = true; for (let k = 1; k <= 60; k++) { const H = M.learner(), u = M.rng(k); for (let i = 0; i < k; i++) M.play(H, 'mostly', u); if (M.bits(M.expectsOther(H)) <= M.bits(1 - M.expectsOther(H))) up = false; } ok('ch1 a changed face is always the bigger surprise', up);
  eq('ch1.reg', '0.13'); near('ch1.reg by hand', -Math.log2((10 + 1 / 8) / 11) - Math.log2(1 - 0.1 / 11), 0.13, 0.005); eq('ch1.any', '3');
}

/* ch3: memory against habit */
{
  eq('ch3.def', '82'); eq('ch3.zero', '6'); eq('ch3.bright', '29'); near('ch3 default lands near the reported 80%', M.oldPlace(1, 3, 6), 0.8, 0.04);
  let wait = true, cue = true, cross = true, none = true;
  for (let N = 0; N <= 8; N++) for (let S = 0.5; S <= 2.001; S += 0.1) for (let t = 0; t <= 10; t += 0.5) { const p = M.oldPlace(S, t, N); if (t && p < M.oldPlace(S, t - 0.5, N)) wait = false; if (S > 0.55 && p > M.oldPlace(S - 0.1, t, N)) cue = false; const x = M.crossing(S, N); if (Math.abs(t - x) > 1e-6 && (p > 0.5) !== (t > x)) cross = false; if (N === 0 && p >= 0.5) none = false; }
  ok('ch3 longer waits never bring fewer errors', wait); ok('ch3 brighter cues never bring more', cue); ok('ch3 above one half exactly after the crossing', cross); ok('ch3 without a habit never above one half', none);
  const g = normal(M.rng(5)); let k = 0; for (let i = 0; i < 60000; i++) if (M.habit(6) + 0.25 * g() > M.memory(1, 3)) k++; near('ch3 by simulation', k / 60000, M.oldPlace(1, 3, 6), 0.006);
}

/* ch6: the two explanations */
{
  near('ch6 both agree at 3 viewings with the box', M.look('knows', 3, true).diff, M.look('familiar', 3, true).diff, 1e-9); eq('ch6.b', '6.9'); eq('ch6.f7', '1.2'); eq('ch6.q', '5');
  near('ch6 without the box "knows" sees no difference', M.look('knows', 3, false).diff, 0, 1e-9); near('ch6 the box changes nothing for "familiar"', M.look('familiar', 5, false).diff, M.look('familiar', 5, true).diff, 1e-9);
  let sum = true; for (const w of ['knows', 'familiar']) for (let v = 3; v <= 7; v++) for (const b of [true, false]) { const o = M.look(w, v, b); if (Math.abs(o.full - o.short - o.diff) > 1e-9 || o.full < 5 || o.full > 20 || o.short < 5 || o.short > 20) sum = false; } ok('ch6 bars match the stated difference and stay on the chart', sum);
  // Bogartz et al. 2000, table 1, after the full turn: 180+box 13.89, 120+box 18.71, 180 11.04, 120 14.21
  const cs = ((18.71 - 13.89) + (14.21 - 11.04)) / 4, p = ((13.89 - 18.71) - (11.04 - 14.21)) / 4; ok('ch6 table 1: the screen effect outweighs the "impossible" effect', cs > 1.9 && Math.abs(p) < 0.5, `${cs} ${p}`);
  ok('ch6 1987 with the box 11.5 s apart, without it 1.1 the other way', Math.abs(M.B87.box.full - M.B87.box.short - 11.5) < 1e-9 && Math.abs(M.B87.none.full - M.B87.none.short + 1.1) < 1e-9);
  // the end at 7 viewings: t = √0.22 on 48 df, far from 2.01; the smallest visible difference follows from the same standard error
  { const se = 0.61 / Math.sqrt(0.22); near('ch6 smallest visible difference', M.blur, 2 * 2.011 * se, 1e-9); ok('ch6 7 viewings: zero lies inside the margin', M.blur > Math.abs(M.look('familiar', 7, true).diff)); ok('ch6 3 viewings: zero lies outside it', M.blur < M.look('familiar', 3, true).diff); }
  let v7 = true; for (const b of [true, false]) for (let v = 3; v <= 7; v++) { const d = Math.abs(M.look('knows', v, b).diff - M.look('familiar', v, b).diff), w = M.verdict(v, b); if (w === 'part' && (v === 7 || d < M.blur)) v7 = false; if (w === 'small' && d >= M.blur) v7 = false; } ok('ch6 no verdict rests on the end at 7 viewings', v7);
  ok('ch6 verdicts at the ends', [M.verdict(3, true), M.verdict(3, false), M.verdict(7, true), M.verdict(7, false)].join() === 'same,part,end,small');
  for (const T of [Z, E]) ok('ch6 canvas and readout say the end at 7 is not told from zero', /分不开|told from zero/.test(T['ch6.cv.end']) && /分不开|told from zero/.test(T['ch6.unsure']) && /分不开|told from zero/.test(T['ch6.say.end']));
  for (const v of ['29.2', '17.7', '15.1', '16.2']) both(`text has ${v}`, v);
}

/* ch7 */
{
  eq('ch7.e', '91'); eq('ch7.h', '25'); let order = true; for (let s = 0; s <= 1.001; s += 0.05) for (let d = 0; d <= 0.501; d += 0.05) if (M.hand(s, d) > M.eye(s) + 1e-12) order = false; ok('ch7 reaching never beats looking', order); near('ch7 no hurdle, one curve', M.hand(0.4, 0), M.eye(0.4), 1e-12);
}

/* ch8: worked back from the printed t values */
{
  near('ch8 ordinary group', M.plain, -1.128 / Math.sqrt(20), 1e-9); near('ch8 rule-broken group', M.odd, 2.395 / Math.sqrt(20), 1e-9); eq('ch8.a', '−0.25'); eq('ch8.b', '0.54');
  near('ch8 gap against the printed F of 5.933', M.gap, Math.sqrt(5.933 * 2 / 20), 0.03); eq('ch8.k1', '71'); eq('ch8.k5', '89'); eq('ch8.k20', '99');
  for (const [k, f] of [[1, 1], [5, 1], [10, 0.5]]) { let hit = 0; const N = 12000; for (let i = 0; i < N; i++) { const d = M.draw(k, f, i + 1); if (d.mb > d.ma) hit++; } near(`ch8 order right by drawing, ${k} a side at ${f}`, hit / N, M.higher(k, f), 0.015); }
  let some = true; for (let k = 1; k <= 20; k++) for (let f = 25; f <= 100; f += 5) if (Math.round((1 - M.higher(k, f / 100)) * 100) < 1) some = false; ok('ch8 "about x in a hundred" is never zero on the sliders', some);
}

/* diagrams to scale */
{
  const g = read('figures/dg-game.html'), hs = c => [...g.matchAll(new RegExp(`class="${c}"[^>]*? height="([0-9.]+)"`, 'g'))].map(m => Number(m[1]) / 1.5);
  ok('dg-game bars', hs('b4').every((v, i) => Math.abs(v - [37, 15, 5, 48][i]) < 0.1) && hs('b6').every((v, i) => Math.abs(v - [46, 23, 9, 55][i]) < 0.1) && hs('b4').length === 4 && hs('b6').length === 4);
  const v = x => (x - 24) / 312 * 0.45, c = [...read('figures/dg-meta.html').matchAll(/class="ci" d="M([0-9.]+) \d+ H([0-9.]+)"/g)].map(m => [v(Number(m[1])), v(Number(m[2]))]);
  ok('dg-meta intervals', c.length === 2 && [[0.208, 0.372], [0.109, 0.369]].every((w, i) => Math.abs(w[0] - c[i][0]) < 0.001 && Math.abs(w[1] - c[i][1]) < 0.001), JSON.stringify(c));
}

/* published numbers in the text, and what must stay out */
both('Nomikou rounds', '925'); both('1989, ages and numbers', '29 个六到八个月大', '29 babies of six to eight months'); both('pooled studies', '1,899'); both('ManyBabies 3', '839'); both('ManyBabies 3, kept', '650'); both('Topál, three settings', '48%'); both('Charlesworth', '1966'); both('Fernald and O\'Neill', '十七种文化', 'seventeen cultures'); both('Clearfield', '108 个九个月大', '108 nine-month-olds'); both('Stahl and Feigenson', '110');
both('health line', '不是医疗建议', 'not medical advice'); both('no doctor', '没有医生审过', 'No doctor has checked it'); both('no standard', '不是宝宝到时候该会什么的标准', 'not a standard for what a baby should do by when');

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
    ok(`links the neighbours (${l})`, ['entropy#step1', 'bayes-updating#step1', 'why-rhythm-moves-us#ch8', 'how-science-decides#ch3', 'why-children-draw-that-way#ch5', 'how-attachment-works#ch5', 'why-children-melt-down#ch4', 'how-habits-form#ch2', 'how-we-know-what-causes-what#ch6', 'concept:dual-representation-symbols', 'why-we-cannot-remember-being-babies#ch2', 'what-newborns-can-see#ch1'].every(x => T.includes('[[' + x)));
  }
  ok('related pages are live', reg.concepts.flatMap(c => c.relatedPages).every(live), reg.concepts.flatMap(c => c.relatedPages).filter(s => !live(s)).join());
  ok('English description about 150 characters', reg.desc.en.length >= 130 && reg.desc.en.length <= 165, reg.desc.en.length);
}
console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
