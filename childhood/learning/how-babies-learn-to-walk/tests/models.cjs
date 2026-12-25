'use strict';
// Pins the page's models against published figures, simulation or a second calculation; the prose numbers ({=…} bindings)
// against recomputation from the literals in BRIEF.md; and the result sentences over the whole range of every control.
// Also: diagrams to scale, copy parity, no CJK in English, registry anchors, aliases and links.
// Run: node childhood/learning/how-babies-learn-to-walk/tests/models.cjs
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
/* ch1: the drawn hour keeps the published averages */
{
  eq('ch1.per', '136'); eq('ch1.len', '30'); eq('ch1.day', '14'); near('ch1 per fall by hand', 2367.6 / 17.4, 136.07, 0.01); near('ch1 step length', 701.2 / 2367.6, M.stepLength, 1e-12); near('ch1 share of time in motion', M.stepTime * 2367.6 / 3600, 0.323, 1e-9);
  const r = M.rng(3), N = 200000; let s = 0, one = 0, three = 0; for (let i = 0; i < N; i++) { const k = M.boutLength(r); s += k; if (k === 1) one++; if (k <= 3) three++; } near('ch1 mean burst', s / N, 8, 0.1); near('ch1 single steps', one / N, 0.23, 0.005); near('ch1 one to three steps', three / N, 0.46, 0.005);
  { const q = M.rng(8), c = {}; for (let i = 0; i < N; i++) { const k = M.boutLength(q); c[k] = (c[k] || 0) + 1; } const left = k => Object.entries(c).reduce((a, [x, n]) => a + (Number(x) >= k ? n : 0), 0); near('ch1 after the fourth step the chance of one more is constant', left(6) / left(5), left(16) / left(15), 0.015); }
  let fits = true, falls = 0, order = true; for (let seed = 1; seed <= 300; seed++) { const p = M.play(60, 2368, 17.4, seed); falls += p.falls.length; if (p.bouts.reduce((a, b) => a + b.k, 0) !== 2368) fits = false; p.bouts.forEach((b, i) => { if (i && b.t < p.bouts[i - 1].t + p.bouts[i - 1].d - 1e-6) order = false; }); }
  ok('ch1 every hour has the steps asked for', fits); ok('ch1 bursts never overlap', order); near('ch1 falls on average', falls / 300, 17.4, 0.8);
  let room = true; for (const m of [5, 60]) for (const s of [500, 5000]) for (let seed = 1; seed < 20; seed++) { const p = M.play(m, s, 60, seed), l = p.bouts[p.bouts.length - 1]; if (l.t + l.d > m * 60 + 1e-6 || p.bouts.some((b, i) => i && b.t < p.bouts[i - 1].t + p.bouts[i - 1].d - 1e-6)) room = false; } ok('ch1 the ends of the sliders fit in the time', room);
}

/* ch3: crawl or walk */
{
  eq('ch3.vc', '14'); eq('ch3.vw', '25'); near('ch3 crawling speed by hand', 100.4 / (0.203 * 3600), M.vc, 1e-12); near('ch3 walking speed by hand', 296.9 / (0.331 * 3600), M.vw, 1e-12); eq('ch3.x3', '0.9'); eq('ch3.e', '2.1');
  let right = true; for (const by of ['time', 'effort']) for (let u = 0; u <= 10; u += 0.5) for (let q = 4; q <= 14; q++) { const r = q / 10, x = M.crossover(by, u, r); for (let d = 0.05; d <= 6; d += 0.05) { const w = M.walkCost(d, by, u, r) < M.crawlCost(d) - 1e-9; if (Math.abs(d - x) > 1e-6 && w !== d > x) right = false; } } ok('ch3 walking is cheaper exactly beyond the crossing, at every setting', right);
}

/* ch4: a new slope */
{
  eq('ch4.c', '12'); eq('ch4.w0', '16'); eq('ch4.w9', '2'); near('ch4 crawling by hand', 6 * 16 / 36 * (1 - Math.pow(0.8, 10)) / 0.2, M.fallsCrawling(0.2), 1e-9);
  let c = 0, w = 0; const N = 3000; for (let s = 1; s <= N; s++) for (const o of M.slopes(0.2, 0.3, s)) if (o.res === 'fell') { if (o.side) w++; else c++; } near('ch4 falls crawling, by drawing', c / N, M.fallsCrawling(0.2), 0.2); near('ch4 falls walking, by drawing', w / N, M.fallsWalking(0.2, 0.3), 0.2);
  let label = true, full = true, down = true; for (let k = 1; k <= 8; k++) for (let v = 0; v <= 10; v++) { for (const o of M.slopes(k / 20, v / 10, k * 11 + v)) { const want = o.s > o.b ? 'no' : o.s > o.limit ? 'fell' : 'ok'; if (o.res !== want) label = false; if (v === 10 && o.side && o.res === 'fell') full = false; } if (v && M.fallsWalking(k / 20, v / 10) >= M.fallsWalking(k / 20, (v - 1) / 10)) down = false; } ok('ch4 each dot has the right colour', label); ok('ch4 full carry-over, no falls', full); ok('ch4 more carried over, fewer falls', down);
}

/* ch5: a longer leg */
{
  eq('ch5.t35', '0.97'); eq('ch5.t85', '1.51'); eq('ch5.n10', '11'); eq('ch5.n3', '34'); eq('ch5.p10', '4.9');
  { const L = 0.35, dt = 1e-4; let a = 0.05, v = 0, t = 0; while (a > 0) { v -= 1.5 * 9.81 / L * Math.sin(a) * dt; a += v * dt; t += dt; } near('ch5 the swing by stepping the motion', 4 * t, M.swing(35), 0.003); }
  let opp = true, same = true; for (let g = 1; g <= 30; g++) { const n = M.outOfStep(g / 100), T = M.swing(50), U = M.swing(50 * (1 + g / 100)); if (Math.abs(n * T / U - (n - 0.5)) > 1e-9) opp = false; if (Math.abs(M.swing(30 * (1 + g / 100)) / M.swing(30) - M.swing(90 * (1 + g / 100)) / M.swing(90)) > 1e-12) same = false; } ok('ch5 half a swing behind at the marked moment', opp); ok('ch5 the starting length cancels', same);
}

/* diagrams to scale */
{
  const w = (f, c) => [...read('figures/' + f).matchAll(new RegExp('class="' + c + '"[^>]*? width="([0-9.]+)"', 'g'))].map(m => Number(m[1])), nearAll = (a, b) => a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) < 0.3);
  const s = w('dg-step.html', 'bar'); ok('dg-step bars', nearAll(s, [14.17, 9.58, 10.41, 20.27].map(v => v * s[3] / 20.27)), s.join());
  const c = w('dg-mode.html', 'bc'), g = w('dg-mode.html', 'bw'); ok('dg-mode bars', c.length === 4 && [[635.9, 1456.1], [100.4, 296.9], [17.4, 31.5], [8.6, 12.5]].every(([x, y], i) => Math.abs(c[i] / g[i] - x / y) < 0.003));
  const f = (read('figures/dg-falls.html').match(/r="6" fill="#3a4254"/g) || []).length; ok('dg-falls 91 of 100, plus the key', f === 92, f);
  { const runs = [...read('figures/dg-rules.html').matchAll(/class="run" x="([0-9.]+)" y="([0-9.]+)" width="20" height="([0-9.]+)"/g)].map(m => [Number(m[2]), Number(m[3])]), at = c => Number(read('figures/dg-rules.html').match(new RegExp(`class="${c}" d="M14 ([0-9.]+) `))[1]), base = runs[0][0] + runs[0][1], per = runs[10][1] / M.RULES.runs[10], need = M.RULES.metres / (296.9 / 1456.1);
    ok('dg-rules bars', runs.length === 12 && runs.every(([y, h], i) => Math.abs(h - per * M.RULES.runs[i]) < 0.01 && Math.abs(y + h - base) < 0.01)); near('dg-rules five-step line', (base - at('five')) / per, M.RULES.steps, 0.01); near('dg-rules three-metre line', (base - at('three')) / per, need, 0.02);
    ok('dg-rules first days are 3 and 11', M.RULES.runs.findIndex(r => r >= M.RULES.steps) === 2 && M.RULES.runs.findIndex(r => r >= need) === 10); }
  const ang = [...read('figures/dg-load.html').matchAll(/class="slope" d="M([0-9.]+) ([0-9.]+) V([0-9.]+) L([0-9.]+) /g)].map(m => Math.atan2(m[2] - m[3], m[4] - m[1]) * 180 / Math.PI); ok('dg-load angles', ang.length === 2 && Math.abs(ang[0] - 20) < 0.1 && Math.abs(ang[1] - 16) < 0.1, ang.join());
}

/* published numbers in the text, and what must stay out */
both('steps an hour', '2,368'); both('metres', '701'); both('falls studied', '563'); both('WHO children', '816'); { const bare = s => s.replace(/href="[^"]*"/g, ''); ok('no edge of the WHO window anywhere', ![ZMD, EMD].some(s => /17\.6|8\.2\b/.test(bare(s)))); } both('one study, bouts', '60 个宝宝', '60 babies'); { const bare = s => s.replace(/href="[^"]*"/g, ''); ok('delay only in the Academy quotation', (bare(EMD).match(/delay/gi) || []).length === 1 && (bare(ZMD).match(/推迟|滞后/g) || []).length === 1); } both('six countries', '72 个', '72 five-month-olds'); both('no hands-and-knees crawling', '35 个', '35 of the 816'); both('Kenya', '64 个宝宝', '64 babies'); both('transitions', '642');
both('health line', '不是医疗建议', 'not medical advice'); both('no doctor', '没有医生审过', 'No doctor has checked it'); both('no standard', '不是宝宝到时候该会什么的标准', 'not a standard for what a baby should do by when');
{ const plain = t => t.replace(/href="[^"]*"/g, ''); ok('no verdict words (en)', !/\blate\b|\bmilestone|\blag(s|ged)?\b|\bbehind schedule|tiptoe|\bshoes?\b/i.test(plain(EMD)), (plain(EMD).match(/.{20}(\blate\b|\bmilestone|tiptoe|\bshoes?\b).{10}/i) || [''])[0]); ok('no verdict words (zh)', !/落后|迟缓|里程碑|踮脚|买鞋|太晚|走得晚|较晚|晚走/.test(plain(ZMD))); }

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
    ok(`links the neighbours (${l})`, ['how-children-learn-to-talk#ch1', 'how-children-learn-to-talk#ch4', 'mechanical-energy#step0', 'bandit-arms#step1', 'inverted-pendulum#step1', 'why-bicycles-stay-upright#ch6', 'how-attachment-works#ch1', 'concept:hand-and-planning-drawing', 'why-babies-love-peekaboo#ch7', 'how-children-learn-to-count#ch1', 'what-newborns-can-see#ch9'].every(x => T.includes('[[' + x)));
  }
  ok('related pages are live', reg.concepts.flatMap(c => c.relatedPages).every(live), reg.concepts.flatMap(c => c.relatedPages).filter(s => !live(s)).join());
  ok('English description about 150 characters', reg.desc.en.length >= 130 && reg.desc.en.length <= 165, reg.desc.en.length);
}
console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
