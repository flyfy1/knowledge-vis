'use strict';
// Checks the page's models against published values and against calculations that do not use them, pins the prose numbers,
// and verifies copy parity, REGISTRY.json and HTML hygiene. Run: node math/calculus/what-is-eulers-number/tests/models.cjs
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
/* Independent e: 60 digits from whole-number arithmetic, never Math.E */
const S = 10n ** 60n, big = (() => { let t = S, s = S; for (let i = 1n; i < 60n; i++) { t /= i; s += t; } return s; })(), e = Number(big / 10n ** 40n) / 1e20;
ok('e to 23 decimals, as Euler printed it (1748)', String(big).slice(0, 24) === '271828182845904523536028');
near('page e', M.E, e, 1e-15);
/* (1 + 1/n)ⁿ with exact fractions: repeated squaring on 60 digits */
const exact = n => { let r = S, x = S + S / BigInt(n), k = BigInt(n); while (k) { if (k & 1n) r = r * x / S; x = x * x / S; k >>= 1n; } return Number(r / 10n ** 44n) / 1e16; };
for (const n of [1, 2, 4, 12, 52, 365, 1e4, 31536000, 1e8, 1e12, 1e15, 1e16]) near(`compound ${n}`, M.compound(n), exact(n), 1e-13);
near('gap is about e/2n', (e - exact(1000)) / (e / 2000), 1, 0.001);
ok('typed in: 1e12 off, 1e15 far off, 1e16 gives 1', Math.abs(M.compoundOn(1e12) - e) > 1e-4 && M.compoundOn(1e15) > 3 && M.compoundOn(1e16) === 1);
ok('ten digits: right at 100, 1 at 1e10', Math.abs(M.compoundOn(100, 10) - exact(100)) < 1e-6 && M.compoundOn(1e10, 10) === 1);
{ let a = 0, b = 0, f = 1; for (let k = 2; k < 40; k++) { f *= k; a += 1 / f; b += 2 ** (1 - k); ok(`Bernoulli bound at ${k}`, 1 / f <= 2 ** (1 - k)); } near('halving layers fill to 3', 2 + b, 3, 1e-10); near('real layers reach e', 2 + a, e, 1e-14); }
near('monthly to every moment at 5%: about 1 in 10,000', (Math.exp(0.05) - (1 + 0.05 / 12) ** 12) * 1e4, 1.1, 0.05);
near('monthly to daily adds about 0.10', exact(365) - exact(12), 0.10, 0.005);

/* ch3, ch4: slope ÷ height is constant; ln as an area by adding strips */
for (const b of [1.5, 2, e, 3.5]) for (const x of [-1, 0, 1.2]) near(`slope/height ${b} at ${x}`, M.slope(b, x, 1e-5) / b ** x, M.slope(b, 0, 1e-5), 1e-8);
const area = (a, b, N = 200000) => { let s = 0; for (let i = 0; i < N; i++) s += 1 / (a + (b - a) * (i + 0.5) / N); return s * (b - a) / N; };
near('area 1 to 2', area(1, 2), 0.693147, 1e-6); near('area 2 to 4', area(2, 4), area(1, 2), 1e-9); near('area 1 to e', area(1, e), 1, 1e-9); near('ln 3', area(1, 3), 1.098612, 1e-6);

/* ch5: digit counts on the diagram and in the text */
{ const T = String(big), dig = v => { const q = String(v); let i = 1; while (q[i] === T[i]) i++; return i - 1; }, sum = k => { let t = S, s = S; for (let i = 1n; i <= BigInt(k); i++) { t /= i; s += t; } return s; };
  ok('correct decimals by terms', [3, 6, 9, 10, 12, 15, 20].map(k => dig(sum(k))).join() === '0,3,6,7,9,11,19', [3, 6, 9, 10, 12, 15, 20].map(k => dig(sum(k))).join());
  const pw = n => { let r = S, x = S + S / n, k = n; while (k) { if (k & 1n) r = r * x / S; x = x * x / S; k >>= 1n; } return r; };
  ok('correct decimals by payments', [10n, 1000n, 10n ** 6n, 10n ** 9n].map(n => dig(pw(n))).join() === '0,2,5,8', [10n, 1000n, 10n ** 6n, 10n ** 9n].map(n => dig(pw(n))).join());
  const F = fs.readFileSync(path.join(DIR, 'figures/dg-digits.html'), 'utf8'), cnt = [...F.matchAll(/class="g">(\d+)<\/text>/g)].map(m => m[1]).join(); ok('diagram 5 counts', cnt === '0,3,6,9,11,0,2,5,8', cnt); }

/* ch6: count every arrangement; exact best choice by listing; seeded trials */
{ const perms = n => { const out = []; (function go(a, r) { if (!r.length) out.push(a); r.forEach((v, i) => go([...a, v], r.filter((_, j) => j !== i))); })([], Array.from({ length: n }, (_, i) => i)); return out; };
  for (const n of [2, 3, 4, 5, 6, 7]) { const P = perms(n), h = Array(n + 1).fill(0); P.forEach(p => { h[p.filter((v, i) => v === i).length]++; }); h.forEach((c, m) => near(`${n} letters, ${m} right`, M.matchChance(n, m), c / P.length, 1e-12)); if (n === 4) ok('9 of 24', h[0] === 9 && P.length === 24); near(`mean right ${n}`, h.reduce((s, c, m) => s + c * m, 0) / P.length, 1, 1e-12); }
  for (const n of [3, 5, 7]) for (let r = 0; r < n; r++) { let w = 0; const P = perms(n); P.forEach(p => { let top = -1; for (let i = 0; i < r; i++) top = Math.max(top, p[i]); for (let i = r; i < n; i++) if (p[i] > top) { if (p[i] === n - 1) w++; break; } }); near(`best choice n=${n} r=${r}`, M.pick(n, r), w / P.length, 1e-12); }
  ok('published best r', M.bestLook(100) === 37 && M.bestLook(1000) === 368); near('1000 people', M.pick(1000, 368), 1 / e, 5e-4);
  const R = M.rng(7); let k = 0, z = 0; for (let i = 0; i < 40000; i++) { if (M.tryPick(20, 7, R)) k++; if (M.fixed(M.shuffle(6, R)) === 0) z++; } near('trials: best choice', k / 40000, M.pick(20, 7), 0.01); near('trials: letters', z / 40000, 265 / 720, 0.01); }

/* ch7: closed forms against stepping the equation */
for (const p of [1, 1.25, 0]) { const q = 0.7, k = p === 1 ? Math.log(1 / q) : (1 - q ** (1 - p)) / (1 - p); let y = 1; const N = 200000, T = 6; for (let i = 0; i < N && y > 0; i++) { const d = k * T / N, m = y - d / 2 * y ** p; y -= d * Math.max(m, 0) ** p; } near(`process p=${p}`, M.left(p, q, T), Math.max(y, 0), 1e-4); near(`second reading p=${p}`, M.left(p, q, 1), q, 1e-12); }
near('tea by thirds', 20 + 70 * (45 / 70) ** 3, 38.6, 0.05); near('caffeine 8 h, half gone every 4 h', 100 * Math.exp(-Number(B['ch7.cafk']) * 8), Number(B['ch7.caf']), 0.1); near('caffeine slow and fast', (0.5 ** (8 / 8)) / (0.5 ** (8 / 2)), 8, 1e-12); near('stored 1 + 1e-15 is about 11% too far above 1', (1 + 1e-15 - 1) / 1e-15, 1.11, 0.001); near('so 1e15 gives e^1.11', M.compoundOn(1e15), Math.exp((1 + 1e-15 - 1) * 1e15), 1e-6); near('iodine 30 d', 0.5 ** (30 / 8.02), 0.075, 0.0005);

/* ch8: steps against cos and sin, and the length of one step */
for (const n of [10, 100, 1000]) { const z = M.steps(0, Math.PI, n)[n], l = (1 + (Math.PI / n) ** 2) ** (n / 2), a = n * Math.atan(Math.PI / n); near(`steps ${n} across`, z[0], l * Math.cos(a), 1e-9); near(`steps ${n} up`, z[1], l * Math.sin(a), 1e-9); }
{ const z = M.steps(-1, 4 * Math.PI, 500)[500], x = M.euler(-1, 4 * Math.PI); near('spiral exact end', x[0], 1 / e, 1e-12); ok('500 steps come near it', Math.hypot(z[0] - x[0], z[1] - x[1]) < 0.08, Math.hypot(z[0] - x[0], z[1] - x[1])); }

/* ch9: whole-number binomials */
{ const C = (n, k) => { let r = 1n; for (let i = 1n; i <= BigInt(k); i++) r = r * (BigInt(n) - i + 1n) / i; return r; }, rat = (a, b) => Number(a * 10n ** 18n / b) / 1e18; near('60 against 50', M.heads(100, 60) / M.heads(100, 50), rat(C(100, 60), C(100, 50)), 1e-10); near('50 heads', M.heads(100, 50), rat(C(100, 50), 2n ** 100n), 1e-12); let p = 1, o = 0; for (let j = 1; j <= 10; j++) { p *= (51 - j) / (50 + j); o += 2 * j - 1; } near('ten discounts', p, 0.1362, 5e-5); ok('odd numbers add to 100', o === 100); }
/* ch10: the tail in the proof */
for (let q = 1; q <= 12; q++) { let t = 0, d = 1; for (let i = 1; i < 30; i++) { d *= q + i; t += 1 / d; } ok(`tail q=${q}`, t > 0 && t < 1 / q); }

/* prose numbers */
const want = {"e3": "2.718", "e5": "2.71828", "inv": "0.368", "inv4": "0.3679", "ln2": "0.693", "ch1.yeast": "3.32", "ch1.yeast100": "332", "ch1.simple": "220", "ch2.n1": "2", "ch2.n2": "2.25", "ch2.n4": "2.4414", "ch2.n12": "2.6130", "ch2.n365": "2.7146", "ch2.gap365": "0.0037", "ch2.half365": "0.0037", "ch2.nsec": "2.7182818", "ch2.d12": "2.7185", "ch2.d15": "3.035", "ch2.d16": "1", "ch2.r5": "1.0513", "ch2.m5": "1.0512", "ch3.s2": "0.6934", "ch3.s3": "1.0992", "ch3.s27": "0.9937", "ch3.s28": "1.0301", "ch3.se": "1.0004", "ch3.q2": "1.0006934", "ch4.ln3": "1.099", "ch4.lnhalf": "−0.693", "ch4.chk": "1.9997", "ch4.dbl5": "13.9", "ch5.p5": "2.7167", "ch5.p10": "2.7182818", "ch5.inv5": "0.3667", "ch5.inv5d": "0.36788", "ch5.dig20": "19", "ch5.need": "27", "ch6.m10": "0.3487", "ch6.m100": "0.3660", "ch6.m1000": "0.3677", "ch6.d4": "0.375", "ch6.d5": "0.3667", "ch6.d10": "0.367879", "ch6.e6": "0.367879", "ch6.w2": "0.135", "ch6.b100": "37", "ch6.p100": "37.1", "ch6.p100x": "34.9", "ch6.p100y": "32.6", "ch6.x3": "0.361", "ch6.xe": "0.368", "ch6.x45": "0.359", "ch7.k": "0.0442", "ch7.tea": "38.6", "ch7.caf": "25", "ch7.cafLo": "6", "ch7.cafHi": "50", "ch7.cafk": "0.173", "ch7.iod": "7.5", "ch7.iodk": "0.0864", "ch7.life": "1.44", "ch7.e2": "14", "ch7.e3": "5", "ch7.still": "16.9", "ch7.pred": "11.8", "ch7.zero": "3.3", "ch8.a10": "−1.593", "ch8.b10": "0.156", "ch8.a100": "−1.051", "ch8.b100": "0.001", "ch8.a1000": "−1.005", "ch8.len10": "1.60", "ch8.re4": "0.124", "ch8.re2": "−3.935", "ch8.re6": "−1.211", "ch8.re8": "−0.976", "ch8.re10": "−1.002", "ch8.re12": "−0.9999", "ch9.r": "0.1362", "ch9.e2": "0.1353", "ch9.f1": "0.9804", "ch9.f10": "0.6833", "ch9.top": "7.96", "ch9.topn": "7.98", "ch10.sum": "5.8599", "ch10.prod": "8.5397"};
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
  const SLUG = 'what-is-eulers-number', sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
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
