'use strict';
// Checks the page's models against published values and against calculations that do not use them, pins the prose numbers,
// and verifies copy parity, REGISTRY.json and HTML hygiene. Run: node language/origins/do-animals-have-language/tests/models.cjs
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
/* ch2: closed-form inverses of the published formulas, von Frisch's two figures, the means measured in 2021, and plane geometry instead of the model's modulo */
{ const inv = { vf: t => (t <= 1.7131 ? -Math.log(1 - (t - 0.1096) * 0.6272 / 1.7208) / 0.6272 : (t - 0.7198069) / 0.70947), sch: t => (t - 0.17) / 1.38, new: t => (t <= 1.7667 ? (t - 0.2917) / 1.4282 : (t - 1.0767) / 0.6683) };
  for (const k of ['vf', 'sch', 'new']) for (let t = 0.5; t < 4.05; t += 0.1) near(`${k} ${t.toFixed(1)} s`, M.reach(k, t), inv[k](t), 1e-3);
  near('about 0.5 s at 200 m', M.CAL.vf(0.2), 0.5, 0.1); near('about 4 s at 4,500 m', M.CAL.vf(4.5), 4, 0.1); near('2021: 0.41 s at 100 m', M.CAL.new(0.1), 0.41, 0.1); near('2021: 2.20 s at 1.7 km', M.CAL.new(1.7), 2.2, 0.19);
  ok('the 2019 line falls short far out', M.reach('sch', 4) < 0.7 * Math.min(M.reach('vf', 4), M.reach('new', 4))); ok('never negative', ['vf', 'sch', 'new'].every(k => M.reach(k, 0) === 0));
  for (let sun = 0; sun < 360; sun += 45) for (let a = -180; a <= 180; a += 10) { const r = Math.PI / 180, h = M.heading(sun, a) * r, sx = Math.sin(sun * r), sy = Math.cos(sun * r), x = Math.sin(h), y = Math.cos(h); const signed = Math.atan2(sy * x - sx * y, sx * x + sy * y) / r; ok(`angle from the Sun ${sun}/${a}`, Math.abs(signed - a) < 1e-6 || Math.abs(Math.abs(signed) - 180) < 1e-6 && Math.abs(a) === 180, signed); }
  ok('compass', M.compass(0) === 0 && M.compass(90) === 2 && M.compass(140) === 3 && M.compass(359) === 0); }

/* ch3: published bits, closed form of a normal error, and a numerical integral for the direction */
{ near('direction, κ = 24.9 (2.90)', M.bitsKappa(24.9), 2.90, 0.01); near('distance, 14 km (4.53)', M.distBits(147.246, 14000), 4.53, 0.02); near('distance, 7 km (3.56)', M.distBits(147.246, 7000), 3.56, 0.05); near('normal by hand', M.distBits(147.246, 14000), Math.log2(14000 / (147.246 * Math.sqrt(2 * Math.PI * Math.E))), 0.001);
  for (const sd of [4, 12, 30, 60]) { const k = M.kappa(sd), N = 20000; let s = 0, c = 0; const p = []; for (let i = 0; i < N; i++) { const q = -Math.PI + (i + 0.5) * 2 * Math.PI / N, v = Math.exp(k * (Math.cos(q) - 1)); p.push(v); s += v; c += v * Math.cos(q); } const H = -p.reduce((a, v) => a + (v / s > 0 ? v / s * Math.log2(v / s) : 0), 0); near(`direction ±${sd}°`, M.dirBits(sd), Math.log2(N) - H, 1e-3); near(`spread ±${sd}°`, Math.sqrt(-2 * Math.log(c / s)) * 180 / Math.PI, sd, 0.01); }
  let up = true; for (let r = 2; r <= 14; r++) for (let d = 50; d <= 1000; d += 50) { const b = M.distBits(d, r * 1000); up = up && Number.isFinite(b) && b >= 0; } ok('finite and never negative on every setting', up); }

/* ch4: trust after a run equals (hits + 1)/(calls + 2) worked out from a replay of the same luck; telling callers apart pays on average */
{ for (const s of [1, 4, 9]) { const f = M.rng(s), h = [0, 0], n = [0, 0]; for (let i = 0; i < 60; i++) { const w = f() < 0.5 ? 0 : 1, r = f() < (w ? 0.15 : 0.9); n[w]++; if (r) h[w]++; } const a = M.trust(0.9, 0.15, 0.4, true, s), p = M.trust(0.9, 0.15, 0.4, false, s); near(`trust A, luck ${s}`, a.end[0], (h[0] + 1) / (n[0] + 2), 1e-12); near(`trust B, luck ${s}`, a.end[1], (h[1] + 1) / (n[1] + 2), 1e-12); near(`trust in all, luck ${s}`, p.end[0], (h[0] + h[1] + 1) / 62, 1e-12); }
  let w = 0, l = 0; for (let s = 1; s <= 1000; s++) { w += M.trust(0.9, 0.15, 0.4, true, s).loss; l += M.trust(0.9, 0.15, 0.4, false, s).loss; } ok('knowing the caller pays', w < 0.7 * l, `${w} vs ${l}`); }

/* ch5: who matches the birds; messages by listing them */
{ const fit = k => M.judged(k).filter(x => x.ok).length; ok('list 5, any 4, rule 6', [fit('list'), fit('any'), fit('rule')].join() === '5,4,6', [fit('list'), fit('any'), fit('rule')].join()); for (let k = 1; k <= 10; k++) { const S = new Set(); for (let i = 0; i < k; i++) { S.add('x' + i); S.add('d' + i); for (let j = 0; j < k; j++) S.add('x' + i + 'd' + j); } ok(`messages ${k}`, S.size === M.messages(k) && M.learned('list', k) === S.size && M.learned('rule', k) === 2 * k); } }

/* ch6 */
{ ok('boxes', M.boxes(1) === 18 && M.boxes(4) === 540); for (const r of Object.keys(M.RHYTHM)) for (const o of [false, true]) { const t = M.clicks(r, 1.6, o); ok(`clicks ${r}`, t.length === M.RHYTHM[r].length + 1 + (o ? 1 : 0) && t.every((x, i) => !i || x > t[i - 1]) && Math.abs(t[M.RHYTHM[r].length] - 1.6) < 1e-9 && t[t.length - 1] <= 2.0001); } }

/* ch9: against a regular expression and a recount */
{ for (let n = 2; n <= 6; n++) { const P = M.PROBES(n); ok(`truth ${n}`, P.every(([s, y]) => { const a = s.match(/^(A+)(B+)$/); return y === !!(a && a[1].length === a[2].length); })); ok(`free ${n}`, M.score('free', 1, n) === 4); ok(`order ${n}`, P.map(([s]) => M.hear('order', 1, s).yes).join() === 'true,false,true,true');
    for (let k = 1; k <= 6; k++) { const v = P.map(([s]) => M.hear('count', k, s).yes).join(), w = n < k ? 'true,false,false,false' : n === k ? 'true,false,true,false' : 'false,false,false,false'; ok(`count ${k} at ${n}`, v === w, v); } } }

/* diagrams show the published numbers */
{ const F = k => fs.readFileSync(path.join(DIR, `figures/dg-${k}.html`), 'utf8'), has = (k, xs) => ok(`figure ${k}`, xs.every(x => F(k).includes(`>${x}</text>`)));
  has('vervet', ['98.7%', '71.4%']); has('names', ['27.5%', '8%']); has('kanzi', ['14', '5', '10', '1']); ok('34 playbacks drawn', (F('names').match(/<circle/g) || []).length === 34); near('luck: 20 pairs', 20 / 4, 5, 0); }

const want = { 'd.vf': '1.1', 'd.sch': '1.0', 'd.new': '0.8', 'e.vf': '4.6', 'e.sch': '2.8', 'e.new': '4.4', 'b.dir': '2.9', 'b.dist': '4.5', 'l.list': '120', 'l.rule': '20', 'c.box': '540', 'c.bits': '9.1', 'c.old': '4.4', 'k.right': '33' };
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
  const SLUG = 'do-animals-have-language', sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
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
