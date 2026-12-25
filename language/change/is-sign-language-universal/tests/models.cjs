'use strict';
// Checks the page's models against published values and against calculations that do not use them, pins the prose numbers,
// checks the photographs and their credits, and verifies copy parity, REGISTRY.json and HTML hygiene.
// Run: node language/change/is-sign-language-universal/tests/models.cjs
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

/* photographs: every one exists, is small, is used, and sits in a figure or lab that names its source and licence */
{ const files = fs.readdirSync(path.join(DIR, 'img')), figs = fs.readdirSync(path.join(DIR, 'figures')).map(f => [f, fs.readFileSync(path.join(DIR, 'figures', f), 'utf8')]);
  ok('12 photographs', files.length === 12, files.length); for (const f of files) ok(`${f} under 40 kB`, fs.statSync(path.join(DIR, 'img', f)).size < 40000);
  const shown = new Set([...figs.flatMap(([, s]) => [...s.matchAll(/img\/([a-z0-9-]+\.jpg)/g)].map(m => m[1])), ...M.CARDS.map(c => `long-${c.id}.jpg`)]); ok('all used, none missing', files.every(f => shown.has(f)) && [...shown].every(f => files.includes(f)));
  for (const T of [Z, E]) { ok('credit Lin', /doi\.org/.test(T['ph.shanghai.cap']) && /creativecommons\.org.*CC BY/.test(T['ph.shanghai.cap'])); for (const k of ['ch3.credit', 'ph.pairs.cap']) ok(`credit Long ${k}`, /archive\.org/.test(T[k]) && /1918/.test(T[k]) && /public domain|公有领域/.test(T[k])); const alts = M.CARDS.map(c => T['ch3.alt.' + c.id]); ok('each guessing photograph has its own description, dated 1918', new Set(alts).size === 8 && alts.every(a => /1918/.test(a))); ok('no description gives the answer away', M.CARDS.every(c => !T['ch3.alt.' + c.id].toLowerCase().includes(T['ch3.o.' + c.id].toLowerCase()))); }
  ok('no drawing in a photo figure', figs.filter(([f]) => f.startsWith('ph-')).every(([, s]) => !/<svg|<canvas/.test(s))); }

/* words */
{ const all = JSON.stringify(E), z = JSON.stringify(Z); ok('"deaf-mute" only as a word to avoid', (all.match(/deaf-mute/gi) || []).length === 1); ok('the Chinese counterpart likewise', (z.match(/聋哑/g) || []).length === 1); ok('no talk of silence or suffering', !/suffer|silent world|afflict/i.test(all) && !/无声|寂静|不幸/.test(z)); }

/* ch3 */
ok('eight cards, the plate gloss once, in varied places', M.CARDS.length === 8 && M.CARDS.every(c => c.opts.length === 4 && c.opts[0] === c.id && [...c.order].sort().join() === '0,1,2,3') && [0, 1, 2, 3].every(p => M.CARDS.filter(c => c.order.indexOf(0) === p).length === 2));

/* ch4: against counts made here from the raw string */
{ const D = require(path.join(DIR, 'data.js')).ngt, rows = D.match(/.{6}/g).map(s => [+s.slice(0, 2) / 10, +s.slice(2, 4) / 10, parseInt(s[4], 36), parseInt(s[5], 36)]);
  ok('1,268 signs', rows.length === 1268 && D.length === 6 * 1268); ok('ranges', rows.every(r => r[0] >= 1 && r[0] <= 7 && r[1] >= 1 && r[1] <= 7 && r[2] <= r[3] && r[3] >= 6 && r[3] <= 10));
  for (const [k, who] of [[0, 'non'], [1, 'sig']]) for (let r = 1; r <= 6.5; r += 0.5) { const g = rows.filter(x => x[k] > r - 1e-6), a = M.atLeast(who, r); ok(`${who} ${r}`, a.n === g.length && a.half === g.filter(x => x[2] / x[3] >= 0.5).length && a.none === g.filter(x => !x[2]).length && a.n > 0); }
  near('near the published 117 of 1,412', M.atLeast('non', 1).half, 117, 3); const mean = k => rows.reduce((a, r) => a + r[k], 0) / rows.length; near('published mean 3.9', mean(0), 3.9, 0.12); ok('signers rate higher', mean(1) > mean(0) + 0.5);
  ok('high ratings do not mean guessed, guessed means high ratings', rows.filter(r => r[2] / r[3] >= 0.5).every(r => r[0] >= 3.5)); for (const [id, q] of Object.entries(M.NAMED)) ok(`named ${id}`, rows.some(r => Math.abs(r[0] - q.non) < 1e-6 && Math.abs(r[1] - q.sig) < 1e-6 && r[2] === q.c && r[3] === q.n));
  let first = null; for (let r = 1; r <= 6.5; r += 0.5) { const a = M.atLeast('non', r); if (first === null && 2 * a.half >= a.n) first = r; } ok('"only at this level": 6.5 for non-signers, never for signers', first === 6.5 && M.atLeast('sig', 6.5).half * 2 < M.atLeast('sig', 6.5).n); }

/* ch6: the mixture the other way round; order kept at every setting */
{ for (const s of [23, 32, 61, 87]) for (const a of [0, 10, 23, 45]) { const k = M.beyond(s, a) / 100; near(`mixture ${s}/${a}`, 100 * k + (1 - k) * a, Math.max(s, a), 1e-9); }
  for (let a = 0; a <= 45; a++) ok(`order at ${a}`, M.beyond(61, a) > M.beyond(32, a)); ok('above 33 Mexico and Spain are gone', M.beyond(33, 34) === 0 && M.beyond(33, 32) > 0 && M.beyond(32, 32) === 0); }

/* ch7: normal probabilities by numerical integration, and by simulation of pointing */
{ const P = x => { let s = 0; const h = 0.001; for (let u = -8; u < x; u += h) s += Math.exp(-0.5 * (u + h / 2) * (u + h / 2)) * h; return s / Math.sqrt(2 * Math.PI); }; for (const x of [-2, -0.5, 0, 0.7, 1.9]) near(`Phi ${x}`, M.Phi(x), P(x), 1e-4);
  const f = M.rng(5); for (const [k, sd] of [[3, 12], [6, 12], [8, 20]]) { let hit = 0, tot = 0; for (let i = 0; i < 40000; i++) { const a = Math.floor(f() * k); let b = Math.floor(f() * (k - 1)); if (b >= a) b++; const go = q => M.nearest(M.angle(q, k) + sd * M.gauss(f), k) === q; if (go(a) && go(b)) hit++; tot++; } near(`pairs read right ${k}/${sd}`, M.space(k, sd).right, hit / tot, 0.012); }
  for (let sd = 4; sd <= 20; sd++) for (let k = 2; k <= 8; k++) { const S = M.space(k, sd); ok(`places ${k}/${sd}`, S.k === k * (k - 1) && S.right > 0 && S.right <= 1 && (k === 2 || S.right <= M.space(k - 1, sd).right + 1e-9)); } }

/* ch8 */
{ const at = (p, t, N) => { let k = 0; for (let s = 1; s <= N; s++) k += M.census(M.naming(p, s)[t]).kinds; return k / N; };
  for (let s = 1; s <= 60; s++) { const r = M.naming(0, s); ok('at home: twelve signs', M.census(r[60]).kinds === 12 && r.length === 61 && r[0].every(x => x === -1)); for (let g = 0; g < 12; g++) ok('one per group', new Set(r[60].slice(g * 5, g * 5 + 5)).size === 1); }
  ok('mixing brings it down', at(0.9, 60, 60) < 1.5 && at(0.5, 60, 60) < 2.2 && at(0.1, 60, 60) > 7); let few = 0; for (let s = 1; s <= 200; s++) if (M.census(M.naming(0.5, s)[60]).kinds <= 2) few++; ok('"usually only one or two"', few >= 160, few);
  { let k = 0; const f = M.rng(77); for (let i = 0; i < 4000; i++) { const P = Array.from({ length: 60 }, () => []); let nx = 0; for (let s = 0; s < 600; s++) { const a = Math.floor(f() * 60), out = f() < 0.5; let b; do b = Math.floor(f() * 60); while (b === a || (Math.floor(b / 5) !== Math.floor(a / 5)) !== out); if (!P[a].length) P[a].push(nx++); const w = P[a][Math.floor(f() * P[a].length)]; if (P[b].includes(w)) { P[a] = [w]; P[b] = [w]; } else P[b].push(w); } k += new Set(P.filter(v => v.length).map(v => v[v.length - 1])).size / 4000; } near('prose after 20 conversations, by a second program', k, Number(B['n.half20']), 0.5); }
  const c = M.census(M.naming(0.5, 3)[20]); ok('census', c.order.length === c.kinds && c.top > 0 && c.top <= 1); }

/* diagrams show the numbers in the sources */
{ const F = k => fs.readFileSync(path.join(DIR, `figures/dg-${k}.html`), 'utf8'), has = (k, xs) => ok(`figure ${k}`, xs.every(x => F(k).includes(`>${x}</text>`)));
  has('count', ['144', '193', '225', '228']); has('ties', ['26–32%', '79–87%', '61%']); has('moves', ['1784', '1816', '1857', '1867', '1823', '1825', '1860']); has('nic', ['1.5', '1.3', '0.7']); has('milan', ['160', '4', '150', '16', '1880', '1960', '2010']); has('bleu', ['20–23', '10–12']); }

const want = { 'd.n': '1,268', 'd.half': '115', 'd.n5': '440', 'd.p5': '26', 'd.z5': '32', 'k.lsf': '49', 'k.lsf33': '42', 'k.bsl': '4–12', 's.k3': '6', 's.k8': '56', 's.p8': '45', 'n.half20': '11' };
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
  const SLUG = 'is-sign-language-universal', sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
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
