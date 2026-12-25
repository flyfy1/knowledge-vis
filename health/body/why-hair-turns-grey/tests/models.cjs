'use strict';
// Pins the page's models against a second calculation, the prose numbers against literals, and the result sentences over
// the whole range of every control. Also: copy parity, no CJK in English, bars to scale, registry, aliases and links.
// Run: node health/body/why-hair-turns-grey/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const read = f => fs.readFileSync(path.join(DIR, f), 'utf8');
const load = l => { const ctx = { window: {} }; vm.runInNewContext(read(`copy.${l}.js`), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(read('page.json')), ZMD = read('content.zh.md'), EMD = read('content.en.md');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const both = (name, zh, en) => { ok(`${name} (zh)`, ZMD.includes(zh), zh); ok(`${name} (en)`, EMD.includes(en == null ? zh : en), en); };

/* prose numbers */
for (const [k, v] of Object.entries({ 'ch1.m': '3', 'ch2.year': '45', 'ch2.w': '211', 'ch2.f': '32', 'ch3.net': '3', 'ch3.n': '10', 'ch3.free': '14', 'ch5.b': '10', 'ch5.n': '5', 'ch6.b': '68', 'ch6.l': '44' })) ok(k, B[k] === v, B[k]);

/* ch2: the drawn head against the exact share, and against a numerical integral */
{
  for (let y = 15; y <= 95; y += 10) { let s = 0; const a = (y - 55) / 12; for (let i = 0; i < 40000; i++) { const x = -8 + (a + 8) * (i + 0.5) / 40000; s += Math.exp(-x * x / 2) * (a + 8) / 40000; } near(`ch2 exact share, year ${y}`, M.head(y, 12).exact, s / Math.sqrt(2 * Math.PI), 1e-5); near(`ch2 drawn head, year ${y}`, M.head(y, 12).white / 1000, M.head(y, 12).exact, 0.04); }
  ok('ch2 no spread: all in one year', M.head(54, 0).white === 0 && M.head(55, 0).white === 1000 && M.head(55, 0).fresh === 1000);
}

/* ch3, ch5: the account against a plain formula, and the sentences at every setting */
{
  let f = true, keep = true; for (let use = 1; use <= 10; use++) for (let back = 0; back <= 10; back++) for (let stuck = 0; stuck <= 5; stuck++) {
    const S = M.store({ use, back, stuck }), net = use - back + Math.min(stuck, back); if (S.forever !== (net <= 0)) keep = false;
    if (net > 0 && S.coloured !== Math.floor((32 - use) / net) + 1) f = false; if (net > 0 && S.stuck !== S.coloured * Math.min(stuck, back)) f = false; }
  ok('ch3 number of coloured hairs by formula, all settings', f); ok('ch3 "never runs dry" exactly when as many come back', keep);
  let own = true, more = true; const seen = new Set(); for (let at = 1; at <= 9; at++) for (let burst = 0; burst <= 100; burst += 5) { const S = M.store({ burst, at }); if (S.rows.slice(0, at).some(r => !r.dark)) own = false; if (S.coloured > 10 || S.coloured < at) more = false; seen.add(burst === 0 ? 'zero' : S.coloured === at ? 'next' : 'sooner'); if (burst > 0 && S.coloured >= 10) more = false; }
  ok('ch5 the hair growing at the time keeps its colour at every setting', own); ok('ch5 every shock costs coloured hairs', more); ok('ch5 all three sentences occur', seen.size === 3, [...seen].join());
}

/* ch6 */
{
  let t = true; for (let w = 0; w <= 60; w += 5) for (let d = 0; d <= 100; d += 5) { const R = M.shed(w, d), dark = 1000 * (1 - w / 100) * (1 - d / 100), white = 10 * w; if (Math.abs(R.left * 1000 - dark - white) > 1e-6 || (w > 0 && R.after < w / 100 - 1e-9)) t = false; } ok('ch6 counting a thousand hairs, all settings', t);
}

/* sizes that must stay beside the claims */
both('Rosenberg: 14 people', '14 个人', '14 people'); both('Rosenberg: stress from two people', '**两个人**', '**two people**'); both('2.5 years of looking', '两年半', 'two and a half years');
both('Panhard', '6% 到 23%', '6% to 23%'); both('Panhard: people', '4,192'); both('IRF4 share', '0.9%'); both('reversal: ten people, 34 hairs', '34 根', '34 such hairs'); both('heritabilities', '27%'); both('Nahm', '44'); both('mice named', '（小鼠）', '(mice)');
both('no guidance', '不是医疗建议，也没有医生审阅过', 'not medical advice, and no doctor has checked it');
{ const w = [...read('figures/dg-fifty.html').matchAll(/class="bar"[^>]*?/g)].length, r = [...read('figures/dg-fifty.html').matchAll(/<rect x="([0-9.]+)" y="[0-9.]+" width="([0-9.]+)"/g)].map(m => [+m[1], +m[2]]); ok('dg-fifty has three bars', w === 3); near('dg-fifty 50%', r[0][1] / 5, 50, 0.1); near('dg-fifty 6%', r[1][1] / 5, 6, 0.1); near('dg-fifty 23%', (r[1][1] + r[2][1]) / 5, 23, 0.1); }

/* copy, registry, links */
{
  const ke = Object.keys(E).sort(), cjk = /[㐀-鿿＀-￯]/;
  ok('copy keys zh = en', Object.keys(Z).sort().join() === ke.join()); ok('no CJK in English copy', !ke.some(k => cjk.test(E[k])), ke.filter(k => cjk.test(E[k])).slice(0, 5).join());
  const app = read('app.js'); ok('no Chinese in scripts', !cjk.test(app) && !cjk.test(read('models.js')));
  const missing = [...new Set([...app.matchAll(/'((?:ch\d+|u)\.[a-z0-9.]+)'/gi)].map(m => m[1]))].filter(k => !k.endsWith('.') && Z[k] == null); ok('every literal key app.js uses exists', !missing.length, missing.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  const reg = JSON.parse(read('REGISTRY.json')), idx = read('index.html'), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('every registry anchor is a chapter', reg.concepts.every(c => idx.includes(`id="${c.anchor.slice(1)}"`))); ok('six concepts, one of them the frontier', reg.concepts.length <= 7 && reg.concepts.some(c => c.anchor === '#ch10'));
  const all = reg.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase())); ok('no duplicate alias', new Set(all).size === all.length);
  const clash = []; for (const [id, c] of Object.entries(SR.concepts)) if (!reg.concepts.some(x => x.id === id)) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) if (all.includes(a.toLowerCase())) clash.push(a + '←' + id); ok('no alias collides with a live concept', !clash.length, clash.join());
  const live = s => SR.pages[s] || Object.values(SR.pages).some(p => p.slug === s);
  for (const [l, T] of [['zh', ZMD], ['en', EMD]]) { const s = [...new Set([...T.matchAll(/\[\[([a-z0-9-]+)(?:#[^|\]]*)?\|/g)].map(m => m[1]))]; ok(`every page link is live (${l})`, s.every(live), s.filter(x => !live(x)).join()); }
  for (const s of ['what-colour-is#ch7', 'why-we-age#ch6', 'what-stress-does#ch1', 'how-cells-divide#ch10', 'how-genes-become-traits#ch5', 'how-genes-become-traits#ch7', 'how-to-read-a-medical-study#ch11']) ok(`links ${s}`, ZMD.includes('[[' + s) && EMD.includes('[[' + s));
  ok('related pages are live', reg.concepts.flatMap(c => c.relatedPages).every(live));
  ok('English description about 150 characters', reg.desc.en.length >= 130 && reg.desc.en.length <= 165, reg.desc.en.length);
}
console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
