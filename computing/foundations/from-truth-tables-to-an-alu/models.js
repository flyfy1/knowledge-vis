/* From a truth table to an ALU: the models. Pure functions, no DOM; used by app.js, bindings.cjs, tools/diagrams.cjs and
   tests/. Everything is exact: circuits are real netlists of NOT / AND / OR / XOR gates (two inputs at most, one unit of
   delay each), and every gate count, depth and settling time is read off the netlist, never typed in. */
(function (root, factory) { const m = factory(); if (typeof module === 'object' && module.exports) module.exports = m; else root.AluModels = m; })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const fmt = (x, d) => Number(x).toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
const pop = x => { let n = 0; x >>>= 0; while (x) { x &= x - 1; n++; } return n; };
const NAMES = ['A', 'B', 'C', 'D'];

/* ───────── two-level logic: terms, costs, exact minimisation ─────────
   A term {v, m}: m marks the inputs that appear, v their required values. Row r of an n-input table has A as its highest bit. */
const covers = (t, r) => (r & t.m) === t.v;
const evalTerms = (terms, r) => (terms.some(t => covers(t, r)) ? 1 : 0);
const rowsOf = (n, mask) => { const o = []; for (let r = 0; r < 1 << n; r++) if (mask >>> r & 1) o.push(r); return o; };
const sop = (n, on) => rowsOf(n, on).map(r => ({ v: r, m: (1 << n) - 1 }));
// Cost in 2-input AND / OR gates plus one NOT per input that is needed inverted (shared by all terms).
function cost(terms) {
  if (!terms.length || terms.some(t => t.m === 0)) return { terms: terms.length, lits: 0, and: 0, or: 0, not: 0, gates: 0 };
  let lits = 0, inv = 0; for (const t of terms) { lits += pop(t.m); inv |= t.m & ~t.v; }
  const and = lits - terms.length, or = terms.length - 1, not = pop(inv);
  return { terms: terms.length, lits, and, or, not, gates: and + or + not };
}
function primes(n, on, dc) {
  const care = on | (dc || 0), full = (1 << n) - 1, out = [];
  const ok = t => { for (let r = 0; r <= full; r++) if (covers(t, r) && !(care >>> r & 1)) return false; return true; };
  for (let m = 0; m <= full; m++) for (let v = 0; v <= full; v++) {
    if (v & ~m) continue; const t = { v, m }; if (!ok(t)) continue;
    let prime = true; for (let b = 1; b <= full; b <<= 1) if (m & b && ok({ v: v & ~b, m: m & ~b })) { prime = false; break; }
    if (prime) out.push(t);
  }
  return out;
}
// Quine–McCluskey with an exact branch-and-bound cover: the fewest gates of any sum of products (ties: fewer terms).
function minimise(n, on, dc) {
  const need = on & ~(dc || 0), P = primes(n, on, dc).map(t => { let c = 0; for (let r = 0; r < 1 << n; r++) if (covers(t, r)) c |= 1 << r; return { t, c, l: pop(t.m), i: t.m & ~t.v }; });
  if (!need) return [];
  const taut = P.find(p => p.l === 0); if (taut) return [taut.t];
  let best = Infinity, sol = null; const cur = [];
  (function go(left, lits, inv) {
    const k = (lits + pop(inv)) * 64 + cur.length; if (k >= best) return;
    if (!left) { best = k; sol = cur.slice(); return; }
    let pick = -1, pn = 99; for (let r = 0; r < 1 << n; r++) if (left >>> r & 1) { const c = P.filter(p => p.c >>> r & 1).length; if (c < pn) { pn = c; pick = r; } }
    for (const p of P) if (p.c >>> pick & 1) { cur.push(p.t); go(left & ~p.c, lits + p.l, inv | p.i); cur.pop(); }
  })(need >>> 0, 0, 0);
  return sol.sort((a, b) => pop(a.m) - pop(b.m) || b.m - a.m || b.v - a.v);
}
const termText = (n, t) => { if (!t.m) return '1'; let s = ''; for (let i = 0; i < n; i++) { const b = 1 << (n - 1 - i); if (t.m & b) s += NAMES[i] + (t.v & b ? '' : '′'); } return s; };
const exprText = (n, terms) => (terms.length ? terms.map(t => termText(n, t)).join(' + ') : '0');
const PRESETS = { maj: { n: 3, on: 0xE8 }, xor: { n: 3, on: 0x96 }, rule: { n: 3, on: 0x54 }, but: { n: 3, on: 0x7F }, seg: { n: 4, on: 0xD7ED } };
// All 256 three-input functions: recipe against minimised.
function census3() {
  let s = 0, m = 0, same = 0, worst = 0; const at = [];
  for (let f = 0; f < 256; f++) { const a = cost(sop(3, f)).gates, b = cost(minimise(3, f)).gates; s += a; m += b; if (a === b) same++; if (b > worst) { worst = b; at.length = 0; } if (b === worst) at.push(f); }
  return { sop: s / 256, min: m / 256, same, worst, at };
}

/* ───────── Karnaugh map: 4 inputs, rows AB and columns CD in Gray order ───────── */
const GRAY = [0, 1, 3, 2];
const cellRow = (i, j) => GRAY[i] << 2 | GRAY[j];
// The set of table rows as a term if it is a legal group (a full subcube), else null.
function groupTerm(n, set) {
  if (!set) return null; const full = (1 << n) - 1; let and = full, or = 0, k = 0;
  for (const r of rowsOf(n, set)) { and &= r; or |= r; k++; }
  const free = or & ~and; return k === 1 << pop(free) ? { v: and, m: full & ~free } : null;
}
const termSet = (n, t) => { let s = 0; for (let r = 0; r < 1 << n; r++) if (covers(t, r)) s |= 1 << r; return s; };
const bitsOf = a => a.reduce((s, r) => s | 1 << r, 0);
const KMAPS = {
  corners: { on: bitsOf([0, 2, 8, 10, 5, 7, 13]), dc: 0 },
  trap: { on: bitsOf([1, 5, 6, 7, 11, 12, 13, 15]), dc: 0 },
  five: { on: bitsOf([5, 6, 7, 8, 9]), dc: bitsOf([10, 11, 12, 13, 14, 15]) },
  check: { on: bitsOf([0, 3, 5, 6, 9, 10, 12, 15]), dc: 0 }
};

/* ───────── netlists ───────── */
const NOT = 0, AND = 1, OR = 2, XOR = 3;
function Net() { this.ni = 0; this.t = []; this.a = []; this.b = []; }
Net.prototype = {
  input() { const id = this.t.length; this.t.push(-1); this.a.push(0); this.b.push(0); this.ni++; return id; },
  bus(n) { return Array.from({ length: n }, () => this.input()); },
  g(t, a, b) { this.t.push(t); this.a.push(a); this.b.push(b == null ? a : b); return this.t.length - 1; },
  not(a) { return this.g(NOT, a); }, and(a, b) { return this.g(AND, a, b); }, or(a, b) { return this.g(OR, a, b); }, xor(a, b) { return this.g(XOR, a, b); },
  tree(t, xs) { xs = xs.slice(); while (xs.length > 1) { const o = []; for (let i = 0; i + 1 < xs.length; i += 2) o.push(this.g(t, xs[i], xs[i + 1])); if (xs.length & 1) o.push(xs[xs.length - 1]); xs = o; } return xs[0]; },
  gates() { return this.t.filter(t => t >= 0).length; },
  // the same netlist with every gate swapped for its NAND version (NOT 1, AND 2, OR 3, XOR 4), as switches-that-compute counts
  nands() { return this.t.reduce((s, t) => s + (t < 0 ? 0 : [1, 2, 3, 4][t]), 0); },
  // static depth of every node: the longest path from any input, in gates
  depth() { const d = []; for (let i = 0; i < this.t.length; i++) d.push(this.t[i] < 0 ? 0 : 1 + Math.max(d[this.a[i]], d[this.b[i]])); return d; },
  step(s, i) { const x = s[this.a[i]], y = s[this.b[i]]; switch (this.t[i]) { case NOT: return ~x; case AND: return x & y; case OR: return x | y; case XOR: return x ^ y; } return s[i]; },
  // 32 independent evaluations at once, one per bit lane; `inp` lists the input words in creation order
  run(inp) { const s = new Int32Array(this.t.length); let k = 0; for (let i = 0; i < s.length; i++) s[i] = this.t[i] < 0 ? inp[k++] : this.step(s, i); return s; },
  // unit-delay simulation from the settled state of `from` to inputs `to`: the last moment each node changed
  settle(from, to) {
    let s = this.run(from), k = 0; const last = new Int32Array(s.length);
    for (let i = 0; i < s.length; i++) if (this.t[i] < 0) s[i] = to[k++];
    for (let T = 1, more = true; more; T++) { more = false; const n = s.slice(); for (let i = 0; i < s.length; i++) if (this.t[i] >= 0) { n[i] = this.step(s, i); if (n[i] !== s[i]) { last[i] = T; more = true; } } s = n; }
    return { state: s, last };
  }
};
/* carry chains: given per-column p and g and a carry-in, return the carries c[0..n] */
function rippleCarries(N, p, g, cin) { const c = [cin]; for (let i = 0; i < p.length; i++) c.push(N.or(g[i], N.and(p[i], c[i]))); return c; }
// Kogge–Stone prefix tree: after k levels (G, P)[i] describes the 2^k columns ending at i
function prefixCarries(N, p, g, cin) {
  const n = p.length; let G = g.slice(), Q = p.slice();
  for (let d = 1; d < n; d *= 2) { const g2 = G.slice(), q2 = Q.slice(); for (let i = d; i < n; i++) { g2[i] = N.or(G[i], N.and(Q[i], G[i - d])); q2[i] = N.and(Q[i], Q[i - d]); } G = g2; Q = q2; }
  const c = [cin]; for (let i = 0; i < n; i++) c.push(N.or(G[i], N.and(Q[i], cin))); return c;
}
function addInto(N, a, b, cin, kind) {
  const p = a.map((x, i) => N.xor(x, b[i])), g = a.map((x, i) => N.and(x, b[i])), c = (kind === 'fast' ? prefixCarries : rippleCarries)(N, p, g, cin);
  return { p, g, c, s: p.map((x, i) => N.xor(x, c[i])), cout: c[a.length] };
}
const cache = {};
function adder(n, kind) {
  const key = kind + n; if (cache[key]) return cache[key];
  const N = new Net(), a = N.bus(n), b = N.bus(n), cin = N.input(), r = addInto(N, a, b, cin, kind), d = N.depth(), out = r.s.concat(r.cout);
  return (cache[key] = { N, n, out, gates: N.gates(), depth: Math.max(...out.map(i => d[i])), cdepth: r.c.map(i => d[i]) });
}
// Race: columns from 0; a carry is born at `start` (0 = the carry-in, k = column k−1 generates) and passes `len` columns.
function raceBits(n, start, len) {
  const a = Array(n).fill(0), b = Array(n).fill(0); let cin = 0, k = 0;
  if (start === 0) cin = 1; else { a[start - 1] = b[start - 1] = 1; k = start; }
  for (let i = 0; i < len && k + i < n; i++) a[k + i] = 1;
  return { a, b, cin };
}
function chain(a, b, cin) { let best = 0, run = cin ? 0 : -1; for (let i = 0; i < a.length; i++) { if (a[i] & b[i]) run = 0; else if (a[i] ^ b[i]) { if (run >= 0) run++; } else run = -1; if (run > best) best = run; } return best; }
function race(kind, a, b, cin) {
  const A = adder(a.length, kind), w = x => (x ? -1 : 0), r = A.N.settle(Array(2 * a.length + 1).fill(0), a.map(w).concat(b.map(w), w(cin)));
  const t = A.out.map(i => r.last[i]); return { t, settle: Math.max(...t), depth: A.depth, gates: A.gates, bits: A.out.map(i => r.state[i] & 1) };
}

/* ───────── shift-and-add multiplication ───────── */
function shiftAdd(a, b, n) {
  n = n || 8; const steps = []; let acc = 0;
  for (let i = 0; i < n; i++) { const bit = b >> i & 1, part = bit ? a << i : 0; acc += part; steps.push({ i, bit, part, acc }); }
  return { steps, product: acc, adds: pop(b & (1 << n) - 1) };
}
function arrayMultiplier(n) {
  const N = new Net(), a = N.bus(n), b = N.bus(n), pp = b.map(y => a.map(x => N.and(x, y))), out = [pp[0][0]]; let hi = pp[0].slice(1);
  for (let i = 1; i < n; i++) {
    const row = []; let c = null;
    for (let j = 0; j < n; j++) {
      const x = pp[i][j], y = hi[j], two = [y, c].filter(v => v != null);
      if (two.length === 2) { const p = N.xor(x, y), g = N.and(x, y); row.push(N.xor(p, c)); c = N.or(g, N.and(p, c)); }
      else { row.push(N.xor(x, two[0])); c = N.and(x, two[0]); }
    }
    out.push(row[0]); hi = row.slice(1).concat(c);
  }
  out.push(...hi); const d = N.depth(); return { N, out, gates: N.gates(), depth: Math.max(...out.map(i => d[i])) };
}
// Rows left after each layer of 3-to-2 compressors
const wallaceLevels = n => { let k = 0; while (n > 2) { n = 2 * Math.floor(n / 3) + n % 3; k++; } return k; };

/* ───────── the ALU of the Tiny (computing/foundations/TINY.md) ───────── */
const OPS = ['ADD', 'SUB', 'AND', 'OR', 'XOR', 'SHL', 'SHR', 'PASS'];
function alu(op, a, b) {
  let r, c = 0;
  switch (op) {
    case 0: r = a + b; c = r >> 8; break;
    case 1: r = a + (b ^ 255) + 1; c = r >> 8; break;
    case 2: r = a & b; break; case 3: r = a | b; break; case 4: r = a ^ b; break;
    case 5: r = a << 1; c = a >> 7; break; case 6: r = a >> 1; c = a & 1; break; default: r = b;
  }
  r &= 255; return { r, z: r === 0 ? 1 : 0, n: r >> 7, c };
}
function aluNet(kind) {
  const key = 'alu' + kind; if (cache[key]) return cache[key];
  const N = new Net(), a = N.bus(8), b = N.bus(8), s0 = N.input(), s1 = N.input(), s2 = N.input(), part = {};
  let mark = 0; const tally = k => { const g = N.gates(); part[k] = g - mark; mark = g; };
  const bx = b.map(x => N.xor(x, s0)); tally('flip');                       // s0 is the subtract line
  const ad = addInto(N, a, bx, s0, kind); tally('add');
  const orr = a.map((x, i) => N.or(x, b[i])); tally('or');                   // AND and XOR come free: ad.g and ad.p when s0 = 0
  const n0 = N.not(s0), n1 = N.not(s1), n2 = N.not(s2);
  const dA = N.and(n2, n1), q1 = N.and(n2, s1), q2 = N.and(s2, n1), q3 = N.and(s2, s1);
  const sel = [N.and(q1, n0), N.and(q1, s0), N.and(q2, n0), N.and(q2, s0), N.and(q3, n0), N.and(q3, s0)]; tally('dec');
  const rows = i => [[dA, ad.s[i]], [sel[0], ad.g[i]], [sel[1], orr[i]], [sel[2], ad.p[i]], i > 0 ? [sel[3], a[i - 1]] : null, i < 7 ? [sel[4], a[i + 1]] : null, [sel[5], b[i]]].filter(Boolean);
  const r = a.map((_, i) => N.tree(OR, rows(i).map(([s, x]) => N.and(s, x)))); tally('mux');
  const z = N.not(N.tree(OR, r)), c = N.tree(OR, [N.and(dA, ad.cout), N.and(sel[3], a[7]), N.and(sel[4], a[0])]); tally('flags');
  const d = N.depth(); return (cache[key] = { N, r, z, n: r[7], c, part, gates: N.gates(), depth: Math.max(d[z], d[c], ...r.map(i => d[i])) });
}
const signed = x => (x > 127 ? x - 256 : x);
// Over all pairs: how often does "N = 1 after A − B" give the wrong answer to "is A < B?" for signed numbers
function signedTrap() { let bad = 0; for (let a = 0; a < 256; a++) for (let b = 0; b < 256; b++) if ((alu(1, a, b).n === 1) !== (signed(a) < signed(b))) bad++; return bad; }
// The Tiny's signed "less than": flip both top bits, subtract, read C. How many pairs it gets wrong.
function biasedCompareErrors() { let bad = 0; for (let a = 0; a < 256; a++) for (let b = 0; b < 256; b++) if ((alu(1, alu(4, a, 128).r, alu(4, b, 128).r).c === 0) !== (signed(a) < signed(b))) bad++; return bad; }

return { fmt, pop, NAMES, covers, evalTerms, rowsOf, sop, cost, primes, minimise, termText, exprText, PRESETS, census3, GRAY, cellRow, groupTerm, termSet, KMAPS, bitsOf, Net, adder, raceBits, chain, race, shiftAdd, arrayMultiplier, wallaceLevels, OPS, alu, aluNet, signed, signedTrap, biasedCompareErrors };
});
