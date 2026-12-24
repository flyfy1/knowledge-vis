'use strict';
// Checks the page's models against published values and against calculations that do not use them, pins the prose numbers,
// and verifies copy parity, REGISTRY.json and HTML hygiene. Run: node language/statistics/how-machine-translation-works/tests/models.cjs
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

/* ch3: EM again by listing every whole alignment of every sentence (all ways of giving each English word a German one), not the model's shortcut */
{ const slow = (pairs, rounds) => { const E1 = [...new Set(pairs.flatMap(p => p.e))]; let t = (g, e) => 1 / E1.length;
    for (let r = 0; r < rounds; r++) { const c = {}, s = {};
      for (const p of pairs) { const ways = p.e.reduce((a, e) => a.flatMap(w => p.g.map(g => [...w, [g, e]])), [[]]), pr = ways.map(w => w.reduce((a, [g, e]) => a * t(g, e), 1)), z = pr.reduce((a, b) => a + b, 0);
        ways.forEach((w, i) => w.forEach(([g, e]) => { const k = g + '|' + e; c[k] = (c[k] || 0) + pr[i] / z; s[g] = (s[g] || 0) + pr[i] / z; })); }
      t = (g, e) => (c[g + '|' + e] || 0) / s[g]; }
    return t; };
  for (let m = 1; m < 32; m++) { const P = M.PAIRS.filter((p, i) => m >> i & 1);
    for (const r of [0, 1, 3, 10, 20]) { const a = M.align(P, r), t = slow(P, r); let d = 0; for (const g of a.G) for (const e of a.E) d = Math.max(d, Math.abs(a.t[g][e] - t(g, e))); near(`pairs ${m}, ${r} rounds`, d, 0, 1e-9); }
    const late = M.align(P, 60), S = late.G.filter(g => M.best(late.t, g).tie);
    ok(`pairs ${m}: a word is a tie for good or ends up right and sure`, late.G.every(g => { const b = M.best(late.t, g); return b.tie || (b.e === M.TRUE[g] && b.p > 0.9); }), S.join());
    for (let r = 1; r <= 20; r++) { const a = M.align(P, r); ok(`pairs ${m}, ${r}: over 90% means right`, a.G.every(g => { const b = M.best(a.t, g); return b.p < 0.9 || b.e === M.TRUE[g]; })); } }
  const d = M.align(M.PAIRS.slice(0, 3), 1).t; near('first pass by hand: der', d.der.the, 0.5, 1e-12); near('first pass by hand: Hund', d.Hund.dog, 0.5, 1e-12); }

/* ch4: neighbours counted again from the text; every order listed by a different method */
{ for (const k of Object.keys(M.JOBS)) for (const m of [0, 2, 4, 6, 8, 10, 12]) { const R = M.rank(k, m), T = M.TEXT.slice(0, m).map(s => `^ ${s} $`.split(' ')), voc = new Set([...M.TEXT, ...Object.values(M.JOBS).map(j => j.w)].join(' ').split(' ')).size + 1;
    const f = (a, b) => (T.reduce((x, w) => x + w.filter((y, i) => y === b && w[i - 1] === a).length, 0) + 0.05) / (T.reduce((x, w) => x + w.slice(0, -1).filter(y => y === a).length, 0) + 0.05 * voc);
    const score = s => `^ ${s} $`.split(' ').reduce((p, w, i, w0) => (i ? p * f(w0[i - 1], w) : 1), 1), sum = R.list.reduce((a, x) => a + score(x.s), 0);
    near(`${k} after ${m}: shares`, Math.max(...R.list.map(x => Math.abs(x.p - score(x.s) / sum))), 0, 1e-9);
    ok(`${k} after ${m}: sorted, no repeats, the right one is there`, R.list.every((x, i) => !i || R.list[i - 1].p >= x.p) && new Set(R.list.map(x => x.s)).size === R.n && R.list.some(x => x.s === M.JOBS[k].right));
    ok(`${k} after ${m}: never two level at the top unless nothing is known`, R.level === 1 || R.level === R.n, R.level); }
  ok('sizes', M.rank('eat', 0).n === 120 && M.rank('buy', 0).n === 24 && M.rank('bite', 0).n === 60);
  ok('the first two are right from two sentences on', ['eat', 'buy'].every(k => [2, 4, 6, 8, 10, 12].every(m => M.rank(k, m).place === 1)));
  ok('the third is wrong from four on, and always the same way', [4, 6, 8, 10, 12].every(m => M.rank('bite', m).list[0].s === 'the man bites the dog')); }

/* ch6: BLEU worked out by hand for one reference and two words */
{ const by = (two, m) => Object.fromEntries(M.scores(two, m).map(x => [x.id, x.score])), a = by(false, 2);
  near('swap', a.swap, Math.sqrt(1 * 5 / 6), 1e-12); near('mix', a.mix, Math.sqrt(1 * 5 / 6), 1e-12); near('lost', a.lost, Math.exp(1 - 7 / 6) * Math.sqrt(1 * 4 / 5), 1e-12); near('pass', a.pass, Math.sqrt(5 / 8 * 2 / 7), 1e-12); ok('free', a.free === 0);
  const b = by(false, 4); near('swap to four words', b.swap, Math.pow(1 * 5 / 6 * 2 / 5 * 1 / 4, 1 / 4), 1e-12); ok('zeros at four words', b.lost === 0 && b.pass === 0 && b.free === 0); near('a sentence equal to a reference scores one', by(true, 4).pass, 1, 1e-12);
  { const r = M.bleu('the the the the the the the', ['the man did not bite the dog'], 1), w = 'the man did not bite the dog'.split(' ').filter(x => x === 'the').length; ok('a repeated word is clipped at its count in the reference', r.P[0].hit === w && r.P[0].all === 7, r.P[0].hit); near('clipped score', r.score, w / 7, 1e-12); }
  ok('two references never lower a match count', M.scores(false, 4).every((x, i) => x.P.every((p, j) => p.hit <= M.scores(true, 4)[i].P[j].hit))); }

/* ch7: a crowd of sentences instead of the formula */
{ const f = M.rng(7), N = 60000; for (const how of ['major', 'draw', 'both']) for (const [p, c] of [[0.55, 0], [0.7, 0.2], [0.95, 0.5], [0.8, 1]]) { let right = 0, ask = 0, he = 0; for (let i = 0; i < N; i++) { const truth = f() < p, clue = f() < c; let out = clue ? truth : how === 'major' ? true : how === 'draw' ? f() < p : null; if (out === null) { ask++; continue; } if (out === truth) right++; if (out) he++; }
      const r = M.back(p, c, how); near(`${how} ${p}/${c} right`, right / N, r.right, 0.01); near(`${how} ${p}/${c} left open`, ask / N, r.ask, 0.01); near(`${how} ${p}/${c} he`, he / N, r.he, 0.01); near(`${how} ${p}/${c} adds up`, r.right + r.wrong + r.ask, 1, 1e-12); near(`${how} ${p}/${c} he and she`, r.he + r.she + r.ask, 1, 1e-12); } }

/* ch8: words met follow the closed form; clean data is no worse on average; a thousand pairs survive 40% bad ones */
{ for (const m of M.SIZES) { const S = 60; let seen = 0, want = 0; for (let s = 1; s <= S; s++) seen += new Set(M.pairsOf(m, 0.4, s).flatMap(q => q[0])).size / S; for (let r = 0; r < M.WORDS; r++) want += 1 - Math.pow(1 - M.share(r), 5 * m); near(`words met in ${m} pairs`, seen, want, 0.8); }
  const mean = (m, b) => { let a = 0; for (let s = 1; s <= 12; s++) a += M.learn(m, b, s).right / 12; return a; };
  for (const m of [20, 50, 100, 200]) ok(`bad pairs cost most when there are few (${m})`, mean(m, 0) > mean(m, 0.4) + 1, `${mean(m, 0)} vs ${mean(m, 0.4)}`);
  ok('1000 pairs, 40% bad: all 40', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].every(s => M.learn(1000, 0.4, s).right === 40)); const r = M.learn(200, 0.2, 3); ok('states add up', r.right + r.wrong + r.never === 40); }

/* published numbers and the figures that show them */
{ near('GNMT: 0.569 of 0.942', M.closed(M.PUB.gnmt), 0.569 / 0.942, 1e-9); ok('parity bars add to 100', Object.values(M.PUB.parity).every(v => v.reduce((a, b) => a + b, 0) === 100));
  const F = k => fs.readFileSync(path.join(DIR, `figures/dg-${k}.html`), 'utf8'), has = (k, xs) => ok(`figure ${k}`, xs.every(x => F(k).includes(`>${x}</text>`)));
  has('wmt', ['73.0', '79.1', '86.0', '90.6', '79.6', '78.1', '87.5', '84.9', '84.7', '66.0']); has('parity', ['50', '9', '41', '37', '11', '52']); has('time', ['1954', '1966', '1993', '2006', '2014', '2016', '2025']); }

const want = { 'w.1': '0.500', 'w.2': '0.636', 'w.3': '0.748', 'w.10': '0.993', 'o.top': '99.2', 'o.right': '0.2', 'o.eat': '120', 'o.ten': '3,628,800', 'b.swap': '0.913', 'b.lost': '0.757', 'b.pass': '0.423', 'r.p': '70', 'r.he': '94', 'r.right': '76', 'r.draw': '66.4', 'd.now': '23', 'd.clean': '36', 'g.closed': '60' };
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
  const SLUG = 'how-machine-translation-works', sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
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
