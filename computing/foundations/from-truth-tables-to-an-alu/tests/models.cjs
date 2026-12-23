'use strict';
// Model and copy tests for "How an ALU Works". Everything is checked by exhaustion or by a second implementation written
// here (string-based logic, integer arithmetic), not by calling the function under test again.
// Run: node computing/foundations/from-truth-tables-to-an-alu/tests/models.cjs
const fs = require('fs'), path = require('path'), DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
let n = 0, fails = 0; const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (info ? ': ' + info : '')); } };
const eq = (name, a, b) => ok(name, String(a) === String(b), `${a} ≠ ${b}`), pinned = new Set(), pin = (k, v) => { pinned.add(k); eq('binding ' + k, B[k], v); };
const commas = x => String(x).replace(/\B(?=(\d{3})+$)/g, ',');

/* ───────── two-level logic ───────── */
// second evaluator: read the printed formula, e.g. "AB′ + C"
const evalText = (s, N, r) => { if (s === '0' || s === '1') return +s; return s.split(' + ').some(q => [...q.matchAll(/([A-D])(′?)/g)].every(([, l, inv]) => (r >> (N - 1 - 'ABCD'.indexOf(l)) & 1) === (inv ? 0 : 1))) ? 1 : 0; };
const gatesText = s => { if (s === '0' || s === '1') return 0; const q = s.split(' + '), lits = (s.match(/[A-D]/g) || []).length, inv = new Set((s.match(/[A-D]′/g) || [])).size; return lits - q.length + q.length - 1 + inv; };
const tableOf = (s, N) => { let f = 0; for (let r = 0; r < 1 << N; r++) if (evalText(s, N, r)) f |= 1 << r; return f >>> 0; };
{ // De Morgan and the listed identities
  let good = true; for (const a of [0, 1]) for (const b of [0, 1]) { const N = x => 1 - x; if (N(a & b) !== (N(a) | N(b)) || N(a | b) !== (N(a) & N(b)) || (a | a & b) !== a || (a & b | a & N(b)) !== a) good = false; } ok('identities of ch1', good);
}
{ // all 256 functions: equality, and optimality against an independent dynamic programme over every product term
  const terms = []; for (let m = 0; m < 8; m++) for (let v = 0; v < 8; v++) if (!(v & ~m)) { let c = 0; for (let r = 0; r < 8; r++) if ((r & m) === v) c |= 1 << r; terms.push({ c, l: M.pop(m), i: m & ~v }); }
  const best = Array(256).fill(Infinity); let fr = new Map([[0, 0]]); // key: covered | inverted inputs << 8 → fewest literals
  for (let changed = true; changed;) { changed = false; for (const [k, l] of [...fr]) for (const t of terms) { if (!t.l) continue; const k2 = k | t.c | t.i << 8, l2 = l + t.l; if (!(fr.get(k2) <= l2)) { fr.set(k2, l2); changed = true; } } }
  for (const [k, l] of fr) { const f = k & 255, g = l - 1 + M.pop(k >> 8); if (f && g < best[f]) best[f] = g; } best[0] = best[255] = 0;
  let bad = 0, sum = 0, sumS = 0, same = 0, max = 0; const at = [];
  for (let f = 0; f < 256; f++) { const s = M.exprText(3, M.sop(3, f)), m = M.exprText(3, M.minimise(3, f)), g = gatesText(m), gs = f ? gatesText(s) : 0; if (tableOf(s, 3) !== f || tableOf(m, 3) !== f || g !== best[f] || g !== M.cost(M.minimise(3, f)).gates || gs !== M.cost(M.sop(3, f)).gates) bad++; sum += g; sumS += gs; same += g === gs; if (g > max) { max = g; at.length = 0; } if (g === max) at.push(f); }
  eq('256 functions: recipe and minimised equal the table, minimised is optimal', bad, 0); eq('stubborn pair is parity and its complement', at.join(), '105,150');
  pin('c3.avgS', (sumS / 256).toFixed(1)); pin('c3.avgM', (sum / 256).toFixed(1)); pin('c3.same', same); pin('c3.worst', max);
}
{ let bad = 0; for (let f = 0; f < 65536; f++) if (tableOf(M.exprText(4, M.minimise(4, f)), 4) !== f) bad++; eq('65,536 four-input functions: minimised equals the table', bad, 0); }
pin('c2.f3', 2 ** 8); pin('c2.f4', commas(2 ** 16)); pin('c2.rows', (Number(2n ** 64n / 10n ** 17n) / 100).toFixed(1) + ' × 10¹⁹');
{ const tab = p => { let f = 0; for (let r = 0; r < 8; r++) if (p(r >> 2 & 1, r >> 1 & 1, r & 1)) f |= 1 << r; return f; };
  eq('preset majority', M.PRESETS.maj.on, tab((a, b, c) => a + b + c >= 2)); eq('preset parity', M.PRESETS.xor.on, tab((a, b, c) => (a + b + c) % 2)); eq('preset rule', M.PRESETS.rule.on, tab((a, b, c) => (a && !c) || (!a && b && !c))); eq('preset all but 111', M.PRESETS.but.on, tab((a, b, c) => !(a && b && c)));
  eq('preset hex digits with a top bar', M.PRESETS.seg.on, [0, 2, 3, 5, 6, 7, 8, 9, 10, 12, 14, 15].reduce((s, r) => s | 1 << r, 0));
  pin('c2.majS', gatesText('A′BC + AB′C + ABC′ + ABC')); pin('c2.majM', gatesText('AB + AC + BC')); { const k = M.cost(M.sop(3, M.PRESETS.maj.on)); eq('majority recipe: 8 AND, 3 OR, 3 NOT as the prose says', [k.and, k.or, k.not].join(), '8,3,3'); } eq('majority formula', tableOf('AB + AC + BC', 3), M.PRESETS.maj.on); pin('c2.xor', gatesText('A′B′C + A′BC′ + AB′C′ + ABC'));
  eq('rule in words', tableOf(B['c10.rule'], 3), tab((a, b, c) => (a || b) && !c)); pin('c10.rule', 'AC′ + BC′'); eq('rule has three 1s', M.pop(M.PRESETS.rule.on), 3); }
{ // Karnaugh map
  const f = M.KMAPS, t = 'ABC′ + A′BC + ACD + A′C′D'; eq('trap covered by the four pairs', tableOf(t, 4), f.trap.on); pin('c3.trap', gatesText(t)); pin('c3.trapBig', gatesText(t + ' + BD'));
  ok('trap: the big group is legal', (tableOf('BD', 4) & ~f.trap.on) === 0); const digits = r => evalText('A + BC + BD', 4, r); ok('digits from 5 up', [...Array(10).keys()].every(r => digits(r) === (r >= 5 ? 1 : 0))); pin('c3.five', gatesText('A + BC + BD')); pin('c3.fiveNo', gatesText(M.exprText(4, M.minimise(4, f.five.on)))); eq('five without don’t-cares', tableOf(M.exprText(4, M.minimise(4, f.five.on)), 4), f.five.on);
  let legal = 0, bad = 0; const rects = new Set(); for (const h of [1, 2, 4]) for (const w of [1, 2, 4]) for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) s |= 1 << M.cellRow((i + y) % 4, (j + x) % 4); rects.add(s); }
  for (let s = 1; s < 65536; s++) { const g = M.groupTerm(4, s); if (!!g !== rects.has(s)) bad++; if (g) { legal++; if (tableOf(M.termText(4, g), 4) !== s) bad++; } } eq('legal groups are exactly the wrapped rectangles', bad, 0); eq('81 legal groups', legal, 81);
  let adj = true; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if (M.pop(M.cellRow(i, j) ^ M.cellRow(i, (j + 1) % 4)) !== 1 || M.pop(M.cellRow(i, j) ^ M.cellRow((i + 1) % 4, j)) !== 1) adj = false; ok('neighbours, wrap included, differ in one input', adj); }

/* ───────── adders ───────── */
pin('c4.lut6', 2 ** 6); pin('c4.tab', commas(2 ** 17 * 9)); pin('c4.add', 8 * 5);
const word = (vals, i) => { let w = 0; for (let k = 0; k < vals.length; k++) if (vals[k] >> i & 1) w |= 1 << k; return w; };
const lanes = (ids, s, k) => ids.reduce((q, id, i) => q + (s[id] >>> k & 1) * 2 ** i, 0);
for (const kind of ['ripple', 'fast']) {
  const A = M.adder(8, kind); let bad = 0, worst = 0;
  for (let cin = 0; cin < 2; cin++) for (let a = 0; a < 256; a++) for (let b0 = 0; b0 < 256; b0 += 32) {
    const bs = Array.from({ length: 32 }, (_, k) => b0 + k), as = bs.map(() => a), inp = []; for (let i = 0; i < 8; i++) inp.push(word(as, i)); for (let i = 0; i < 8; i++) inp.push(word(bs, i)); inp.push(cin ? -1 : 0);
    const r = A.N.settle(Array(17).fill(0), inp); for (let k = 0; k < 32; k++) if (lanes(A.out, r.state, k) !== a + bs[k] + cin) bad++; for (const id of A.out) worst = Math.max(worst, r.last[id]);
  }
  eq(kind + ': all 131,072 eight-bit sums', bad, 0); ok(kind + ': no sum settles later than the depth', worst <= A.depth); if (kind === 'ripple') eq('ripple: the worst case is reached', worst, A.depth);
  let rnd = 12345; const next = () => (rnd = (Math.imul(rnd, 1103515245) + 12345) >>> 0) >>> 16 & 1;
  for (const m of [4, 16, 32, 64]) { let bd = 0; for (let k = 0; k < 40; k++) { const a = Array.from({ length: m }, next), b = Array.from({ length: m }, next), c = k & 1, big = v => v.reduce((s, x, i) => s + (BigInt(x) << BigInt(i)), 0n), r = M.race(kind, a, b, c); if (big(r.bits) !== big(a) + big(b) + BigInt(c) || r.settle > r.depth) bd++; } eq(`${kind}: random ${m}-bit sums`, bd, 0); }
}
// closed forms: ripple 2n + 1 and 5n gates; Kogge–Stone 2·log2 n + 2, and 5n + 3·(n·log2 n − n + 1) gates
for (const m of [4, 8, 16, 32, 64]) { const k = Math.log2(m), r = M.adder(m, 'ripple'), f = M.adder(m, 'fast'); eq('ripple depth ' + m, r.depth, 2 * m + 1); eq('tree depth ' + m, f.depth, 2 * k + 2); eq('ripple gates ' + m, r.gates, 5 * m); eq('tree gates ' + m, f.gates, 5 * m + 3 * (m * k - m + 1)); const w = M.raceBits(m, 0, m); eq('all-propagate is the ripple worst case ' + m, M.race('ripple', w.a, w.b, w.cin).settle, 2 * m + 1); }
for (const m of [8, 32, 64]) { pin('c5.r' + m, 2 * m + 1); pin('c5.f' + m, 2 * Math.log2(m) + 2); } pin('c5.gr64', 5 * 64); pin('c5.gf64', commas(5 * 64 + 3 * (64 * 6 - 64 + 1))); ok('tree is about four times the gates', Math.abs(1283 / 320 - 4) < 0.05);

/* ───────── multiplication ───────── */
{ let bad = 0; for (let a = 0; a < 256; a++) for (let b = 0; b < 256; b++) { const r = M.shiftAdd(a, b); if (r.product !== a * b || r.adds !== r.steps.filter(s => s.bit).length) bad++; } eq('shift-and-add: all 65,536 products', bad, 0);
  const A = M.arrayMultiplier(8); bad = 0; for (let a = 0; a < 256; a++) for (let b0 = 0; b0 < 256; b0 += 32) { const bs = Array.from({ length: 32 }, (_, k) => b0 + k), as = bs.map(() => a), inp = []; for (let i = 0; i < 8; i++) inp.push(word(as, i)); for (let i = 0; i < 8; i++) inp.push(word(bs, i)); const s = A.N.run(inp); for (let k = 0; k < 32; k++) if (lanes(A.out, s, k) !== a * bs[k]) bad++; } eq('array multiplier: all 65,536 products', bad, 0);
  // 64 ANDs; first row 2 half + 6 full adders, six more rows 1 half + 7 full; half = 2 gates, full = 5
  const mg = 64 + (2 * 2 + 6 * 5) + 6 * (2 + 7 * 5); pin('c6.mg', mg); eq('as many gates as eight adders', mg, 8 * 40); eq('array depth counted node by node', A.depth, B['c6.md']); pinned.add('c6.md');
  const memo = {}, walk = i => (memo[i] != null ? memo[i] : (memo[i] = A.N.t[i] < 0 ? 0 : 1 + Math.max(walk(A.N.a[i]), walk(A.N.b[i])))); eq('array depth, second walk', Math.max(...A.out.map(walk)), B['c6.md']);
  pin('c6.a', 13); pin('c6.b', 11); pin('c6.p', 13 + 26 + 104); let rows = 32, k = 0; while (rows > 2) { rows -= Math.floor(rows / 3); k++; } pin('c8.w32', k); }

/* ───────── the ALU: definition, both netlists, TINY.md ───────── */
const div = (x, y) => Math.floor(x / y), digit = (x, i) => div(x, 2 ** i) % 2, bitwise = (a, b, f) => { let r = 0; for (let i = 0; i < 8; i++) r += f(digit(a, i), digit(b, i)) * 2 ** i; return r; };
const spec = { ADD: (a, b) => [(a + b) % 256, a + b >= 256], SUB: (a, b) => [(a - b + 256) % 256, a >= b], AND: (a, b) => [bitwise(a, b, (x, y) => x * y), 0], OR: (a, b) => [bitwise(a, b, (x, y) => Math.max(x, y)), 0], XOR: (a, b) => [bitwise(a, b, (x, y) => (x + y) % 2), 0], SHL: a => [2 * a % 256, a >= 128], SHR: a => [div(a, 2), a % 2], PASS: (a, b) => [b, 0] };
eq('operation order', M.OPS.join(), 'ADD,SUB,AND,OR,XOR,SHL,SHR,PASS'); let cases = 0;
M.OPS.forEach((name, op) => {
  let bd = 0, br = 0, bf = 0; const R = M.aluNet('ripple'), F = M.aluNet('fast');
  for (let a = 0; a < 256; a++) for (let b0 = 0; b0 < 256; b0 += 32) {
    const bs = Array.from({ length: 32 }, (_, k) => b0 + k), inp = []; for (let i = 0; i < 8; i++) inp.push(a >> i & 1 ? -1 : 0); for (let i = 0; i < 8; i++) inp.push(word(bs, i)); for (let i = 0; i < 3; i++) inp.push(op >> i & 1 ? -1 : 0);
    const sr = R.N.run(inp), sf = F.N.run(inp);
    for (let k = 0; k < 32; k++) { const [r, c] = spec[name](a, bs[k]), want = [r, +(r === 0), +(r >= 128), +c].join(), d = M.alu(op, a, bs[k]), got = (X, s) => [lanes(X.r, s, k), s[X.z] >>> k & 1, s[X.n] >>> k & 1, s[X.c] >>> k & 1].join(); if ([d.r, d.z, d.n, d.c].join() !== want) bd++; if (got(R, sr) !== want) br++; if (got(F, sf) !== want) bf++; cases++; }
  }
  eq(`${name}: definition, 65,536 pairs`, bd, 0); eq(`${name}: ripple netlist, 65,536 pairs`, br, 0); eq(`${name}: lookahead netlist, 65,536 pairs`, bf, 0);
});
pin('c7.all', commas(cases));
{ const s = x => (x >= 128 ? x - 256 : x); let bad = 0; for (let a = 0; a < 256; a++) for (let b = 0; b < 256; b++) if (((a - b + 256) % 256 >= 128) !== (s(a) < s(b))) bad++; pin('c7.trap', commas(bad)); eq('exactly a quarter', bad * 4, 65536);
  { let e = 0; for (let a = 0; a < 256; a++) for (let b = 0; b < 256; b++) if (((a + 128) % 256 < (b + 128) % 256) !== (s(a) < s(b)) || (M.alu(1, a ^ 128, b ^ 128).c === 0) !== (s(a) < s(b))) e++; pin('c7.bias', e); eq('signed compare with the top bits flipped is exact', e, 0); e = 0; for (let b = 0; b < 256; b++) if ((M.alu(7, 0, b).n === 1) !== (s(b) < 0)) e++; eq('N after PASS is the sign', e, 0); }
  // NAND bill by hand: flip 8 XOR; adder per bit 2 XOR 2 AND 1 OR; 8 OR; decoder 3 NOT 10 AND; mux per bit 7 AND 6 OR less 2 pairs; flags 7 OR 1 NOT 3 AND 2 OR
  { const a8 = 8 * (2 * 4 + 2 * 2 + 3); pin('c7.addNand', a8); pin('c7.nand', 8 * 4 + a8 + 8 * 3 + (3 + 10 * 2) + (8 * (7 * 2 + 6 * 3) - 2 * 5) + (7 * 3 + 1 + 3 * 2 + 2 * 3));
    const S = require(path.join(ROOT, 'computing', 'systems', 'switches-that-compute', 'models.js')), adders = S.buildALU(8); pin('c7.stc', adders.c.nGates); }
  // gates by hand: 8 flip + adder + 8 OR + decoder 3 + 4 + 6; per bit 7 ANDs and 6 ORs, less one pair at each end; flags 7 OR + NOT, 3 AND + 2 OR
  const mux = 8 * 13 - 4, rest = 8 + 8 + 13 + mux + 13; pin('c7.mux', mux); pin('c7.add', 8 + 40); pin('c7.gr', rest + 40); pin('c7.gf', rest + M.adder(8, 'fast').gates);
  for (const [k, kind] of [['c7.dr', 'ripple'], ['c7.df', 'fast']]) { const X = M.aluNet(kind), d = []; X.N.t.forEach((t, i) => { d[i] = t < 0 ? 0 : 1 + Math.max(d[X.N.a[i]], d[X.N.b[i]]); }); pin(k, Math.max(...X.r.map(i => d[i]), d[X.z], d[X.c])); } }
{ const T = fs.readFileSync(path.join(DIR, '..', 'TINY.md'), 'utf8'), rows = T.split('<!-- vectors:start -->')[1].split('<!-- vectors:end -->')[0].trim().split('\n').slice(2).map(l => l.split('|').slice(1, -1).map(s => s.trim())); ok('TINY.md has vectors for all eight operations', new Set(rows.map(r => r[0])).size === 8 && rows.length >= 24);
  for (const [name, a, b, ...w] of rows) { const d = M.alu(M.OPS.indexOf(name), +a, +b); eq(`TINY.md ${name} ${a} ${b}`, [d.r, d.z, d.n, d.c].join(), w.join()); }
  M.OPS.forEach((o, i) => ok('TINY.md code of ' + o, new RegExp(`^\\| ${i.toString(2).padStart(3, '0')} \\| ${o} \\|`, 'm').test(T))); const g = T.match(/ripple carry (\d+) gates,\s+depth (\d+); Kogge–Stone carry (\d+) gates, depth (\d+)/); eq('TINY.md gate counts', g && g.slice(1).join(), [B['c7.gr'], B['c7.dr'], B['c7.gf'], B['c7.df']].join());
  for (const l of ['zh', 'en']) { const s = fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8'); M.OPS.forEach((o, i) => ok(`${l} prose lists code ${i}`, s.includes('- `' + i.toString(2).padStart(3, '0') + '` '))); } }
eq('every binding is derived here', Object.keys(B).filter(k => !pinned.has(k)).join(), '');

/* ───────── copy and registry ───────── */
{
  const w = {}; new Function('window', fs.readFileSync(path.join(DIR, 'copy.zh.js'), 'utf8') + ';' + fs.readFileSync(path.join(DIR, 'copy.en.js'), 'utf8'))(w); const Z = w.ESSAY_COPY.zh, E = w.ESSAY_COPY.en;
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'), miss = [...app.matchAll(/'((?:ch\d+|u|na)(?:\.[a-z][\w.]*)?)'/g)].map(m => m[1]).filter(k => !(k in Z) || !(k in E)); eq('keys used by app.js exist', miss.join(), '');
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), at = fs.readFileSync(path.join(ROOT, 'atlas', 'data.js'), 'utf8');
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·'’]/g, ''), owned = new Map(); for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== REG.slug) for (const l of ['zh', 'en']) { (c.aliases && c.aliases[l] || []).concat(c.title ? c.title[l] : []).forEach(a => owned.set(sq(a), id)); }
  ok('at most 6 concepts + frontier', REG.concepts.length === 7);
  for (const c of REG.concepts) { ok('id free: ' + c.id, !(SR.concepts[c.id] && SR.concepts[c.id].page !== REG.slug) && (!at.includes(`"${c.id}"`) || !!SR.concepts[c.id])); ok('anchor: ' + c.id, (c.anchor.slice(1) + '.title') in Z); for (const l of ['zh', 'en']) for (const a of c.aliases[l].concat(c.title[l])) ok(`alias free: ${a}`, !owned.has(sq(a)), owned.get(sq(a))); }
  const seen = new Set(), dup = []; for (const c of REG.concepts) for (const l of ['zh', 'en']) for (const a of new Set(c.aliases[l].map(sq))) { if (seen.has(c.id + a)) continue; if (seen.has(a)) dup.push(a); seen.add(a); seen.add(c.id + a); } eq('no alias used by two of our concepts', dup.join(), '');
}
console.log(`${n - fails}/${n} checks passed`); if (fails) process.exit(1);
