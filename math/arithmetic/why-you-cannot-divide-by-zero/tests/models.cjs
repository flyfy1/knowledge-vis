'use strict';
// Recomputes every model with a different method. Run: node math/arithmetic/why-you-cannot-divide-by-zero/tests/models.cjs
const M = require('../models.js');
const fails = []; let n = 0;
const ok = (c, m) => { n++; if (!c) fails.push(m); };
const near = (a, b, e = 1e-9) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b));
const same = (a, b) => Object.is(a, b) || (typeof a === 'number' && typeof b === 'number' && near(a, b));

/* ch3: divide top by bottom directly on both sides, and check the verdict far in */
for (let c = 1; c <= 6; c++) for (let p = 0; p <= 3; p++) for (let q = 1; q <= 3; q++) {
  const tag = `race ${c},${p},${q}`;
  for (let k = 0; k <= 20; k++) {
    const m = M.race({ c, p, q, k }), x = 1 / Math.pow(2, k); let tr = c, tl = c, br = 1, bl = 1;
    for (let i = 0; i < p; i++) { tr *= x; tl *= -x; } for (let i = 0; i < q; i++) { br *= x; bl *= -x; }
    ok(near(m.right, tr / br) && near(m.left, tl / bl) && near(m.at(x), m.right) && near(m.at(-x), m.left), `${tag},${k}`);
    ok(near(m.topR, tr) && near(m.topL, tl) && near(m.botR, br) && near(m.botL, bl), `${tag},${k} parts`);
  }
  const far = M.race({ c, p, q, k: 20 });
  const seen = Math.abs(far.right) < 1e-3 ? 'zero' : near(far.right, c) && near(far.left, c) ? 'meet' : far.right > 1e5 && far.left > 1e5 ? 'up' : far.right > 1e5 && far.left < -1e5 ? 'split' : '?';
  ok(seen === far.kind, tag + ' verdict ' + seen + ' ' + far.kind);
}
/* readouts are written out in full or as m × 10ⁿ, and read back to the value */
{ const back = s => { const [m, e] = s.replace(/−/g, '-').replace(/,/g, '').split(' × 10'); return Number(m) * 10 ** (e ? Number([...e].map(c => (c === '⁻' ? '-' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c))).join('')) : 0); };
  for (let k = -60; k <= 60; k++) for (const c of [1, 6, -5]) { const x = c * 2 ** k, s = M.short(x); ok(!/e/.test(s) && near(back(s) / x, 1, 6e-4), `short ${x} ${s}`); }
  ok(M.short(1024) === '1,024' && M.short(2 ** -20, 3) === '9.54 × 10⁻⁷' && M.short(0) === '0' && M.short(-2.5, 4) === '−2.5', 'short forms'); }
/* ch4: at least one rule breaks for every value; 0 with the usual product breaks only one */
{ let best = 99, where = [];
  for (let v = -20; v <= 20; v++) for (const prod of [0, 1]) {
    const m = M.invent({ v: v / 2, prod }), b = Object.fromEntries(m.rows.map(r => [r.id, r.ok]));
    ok(m.broken >= 1, `invent ${v / 2},${prod} breaks something`);
    ok(b.undo === (prod === 1) && b.zero === (prod === 0) && b.split === (prod === 0), `invent product rows ${v / 2},${prod}`);
    ok(b.twice === (v === 0) && b.share === (v === 0) && b.sign === (v === 0), `invent value rows ${v / 2},${prod}`);
    if (m.broken < best) { best = m.broken; where = []; } if (m.broken === best) where.push([v / 2, prod].join());
  }
  ok(best === 1 && where.join(';') === '0,0', `best choice ${best} ${where.join(';')}`);
  /* 1 ÷ (x × y) = (1 ÷ x) × (1 ÷ y) for every pair, zero included, only when v = 0 */
  for (let v = -6; v <= 6; v++) { const r = t => (t === 0 ? v : 1 / t); let good = true; for (let x = -4; x <= 4; x++) for (let y = -4; y <= 4; y++) if (!near(r(x * y), r(x) * r(y))) good = false; ok(good === (v === 0), `product of reciprocals, v = ${v}`); }
}
/* clocks: k × 0 gives 1 only on the clock with one hour (prose, ch4) */
for (let h = 1; h <= 12; h++) { let found = false; for (let k = 0; k < h; k++) if ((k * 0) % h === 1 % h) found = true; ok(found === (h === 1), `clock ${h}`); }

/* ch6 */
{ const fin = [0, 1, 2, -1], P = [...fin, 'inf'], W = [...P, 'bot'], w = M.wheel, ch = (a, op, b) => M.circle(a, op, b);
  for (const a of P) for (const op of M.OPS) for (const b of P) {
    const c = ch(a, op, b), v = w(a, op, b), tag = `${a} ${op} ${b}`;
    ok(c === null ? v === 'bot' : same(c, v), `circle against wheel ${tag}`);
    ok(M.real(a, op, b) === 'absent' ? a === 'inf' || b === 'inf' : M.real(a, op, b) === null ? op === '/' && b === 0 : same(M.real(a, op, b), c), `real against circle ${tag}`);
  }
  /* the wheel laws as printed by Carlström: x + 0/0 = 0/0; (x + y)z + 0z = xz + yz; x/x = 1 + 0x/x; x − x = 0x²; //x = x */
  for (const x of W) {
    ok(w(x, '+', 'bot') === 'bot', `wheel (8) ${x}`); ok(same(w(1, '/', w(1, '/', x)), x), `wheel // ${x}`);
    ok(same(w(x, '/', x), w(1, '+', w(w(0, '*', x), '/', x))), `wheel x/x ${x}`); ok(same(w(x, '-', x), w(0, '*', w(x, '*', x))), `wheel x−x ${x}`);
    for (const y of W) { ok(same(w(x, '+', y), w(y, '+', x)) && same(w(x, '*', y), w(y, '*', x)), `wheel commutes ${x},${y}`); for (const z of W) ok(same(w(w(w(x, '+', y), '*', z), '+', w(0, '*', z)), w(w(x, '*', z), '+', w(y, '*', z))), `wheel (3) ${x},${y},${z}`); }
  }
  /* invalid operations in Kahan's list give NaN; finite ÷ 0 gives a signed infinity */
  for (const [a, op, b, r] of [[0, '/', 0, 'bot'], ['inf', '-', 'inf', 'bot'], [0, '*', 'inf', 'bot'], ['inf', '/', 'inf', 'bot'], [1, '/', 0, 'inf'], [-1, '/', 0, '-inf'], [1, '/', 'inf', 0], ['inf', '+', 'inf', 'inf'], ['inf', '*', -1, '-inf']]) ok(same(M.ieee(a, op, b), r), `ieee ${a}${op}${b}`);
}
/* ch9: exact fractions; n digits leave b^-n, the n-th beats the claim, the one before does not */
for (const b of [2, 3, 10, 16]) for (let d = 1; d <= 9; d++) for (let e = 1; e <= 12; e++) {
  const m = M.nines({ d, e, b }); let num = 0n, den = 1n; for (let i = 0; i < m.n; i++) { num = num * BigInt(b) + BigInt(b - 1); den *= BigInt(b); }
  ok(den - num === 1n, `nines leftover ${b},${m.n}`); ok(BigInt(d) * den > 10n ** BigInt(e), `nines beat ${b},${d},${e}`); ok(m.n === 0 || BigInt(d) * (den / BigInt(b)) <= 10n ** BigInt(e), `nines first ${b},${d},${e}`);
}
/* ch10: the value of (−1) × (−1) that keeps the rule, found by search; failures counted from the algebra */
{ const keep = []; for (let v = -5; v <= 5; v++) { const t = (a, b) => (a < 0 && b < 0 ? v * a * b : a * b); let good = true; for (let a = -5; a <= 5; a++) for (let b = -5; b <= 5; b++) for (let c = -5; c <= 5; c++) if (t(a, b + c) !== t(a, b) + t(a, c)) good = false; if (good) keep.push(v); }
  ok(keep.join() === '1', 'only +1 keeps the rule');
  /* a wrong rule fails exactly when a < 0 and b, c have opposite signs: 5 × 2 × 5 × 5 = 250 */
  for (const r of ['minus', 'none']) ok(M.signs(r).bad === 250, `${r} failures ${M.signs(r).bad}`);
  ok(M.signs('plus').bad === 0 && M.signs('plus').tried === 11 ** 3, 'plus never fails'); }
/* ch11: line by line */
for (let x = 0; x <= 9; x++) {
  const c = M.proof('classic', x); ok(c.first === (x === 0 ? 6 : 4) && c.div === 0, `classic at ${x}`);
  const s = M.proof('solve', x); ok(x === 3 ? s.first === 2 && s.div === 0 : s.first === 0, `solve at ${x}`);
}
{ const r = M.proof('root'); ok(r.first === 3 && r.div === undefined && r.lines[2].l === 0.25, 'root'); }
/* prose numbers */
{ const P = require('../bindings.cjs')(M);
  ok(P['ch3.k10'] === (1024).toLocaleString('en-US') && P['ch3.k10l'] === '−1,024', 'prose ch3'); ok(P['ch4.best'] === '1', 'prose ch4');
  ok(P['ch9.ten'] === '7' && P['ch9.two'] === '20' && 2 ** 20 > 1e6 && 2 ** 19 < 1e6, 'prose ch9');
  ok(P['ch10.xx'] === Math.exp(0.01 * Math.log(0.01)).toFixed(3) && P['ch10.e'] === '0.1' && [1, 2, 3].every(k => near((10 ** -(10 ** k / 5)) ** (5 / 10 ** k), 0.1)), 'prose ch10 powers'); }
ok((14 + 7) * 3 === 63, 'Bhaskara’s number 14');
if (fails.length) { console.error(fails.slice(0, 20).map(f => 'FAIL ' + f).join('\n')); console.log(`${n - fails.length}/${n} model checks passed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
