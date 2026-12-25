'use strict';
// Recomputes every model with a different method. Run: node philosophy/reasoning/which-came-first-chicken-or-egg/tests/models.cjs
const M = require('../models.js');
const fails = []; let n = 0;
const ok = (c, m) => { n++; if (!c) fails.push(m); };
const near = (a, b, e = 1e-9) => Math.abs(a - b) <= e * Math.max(1, Math.abs(a), Math.abs(b));

/* ch2: the ruler never holds both the egg and a chicken history worth 1% of it, so the result sentences need no such case */
for (const egg of ['cell', 'land', 'shell']) ok(13000 / M.EGGS[egg].lo < 0.01, 'one ruler ' + egg);
/* ch2: whichever dates are taken, the egg is older by thousands of times */
for (const egg of ['cell', 'land', 'shell']) for (let y = 3000; y <= 13000; y += 100) {
  const R = M.clock({ egg, years: y }), E = M.EGGS[egg];
  ok(R.lo > 14000 && R.lo <= R.ratio && R.ratio <= R.hi, `clock ${egg} ${y}`);
  ok(near(R.sec / 86400, y / E.mid) && near(R.metres * 100 * y, E.mid), `clock units ${egg} ${y}`);
}
ok(M.BONES.lo === 2026 + 1250 - 1 && M.BONES.hi - M.BONES.lo === 400, 'BCE to years ago');

/* ch3: write the row out as a list of births and read off the first bird and the first egg that qualify */
for (const means of ['hatch', 'laid']) for (let line = 1; line <= 7; line++) for (let wide = 0; wide <= 3; wide++) {
  const R = M.order({ line, wide, means }), firsts = new Set();
  for (let k = R.lo; k <= R.hi; k++) {
    const births = [['bird', 0]]; for (let i = 1; i < 30; i++) births.push(['egg', i], ['bird', i]);
    const chicken = i => i >= k, bird = births.findIndex(([t, i]) => t === 'bird' && chicken(i)), egg = births.findIndex(([t, i]) => t === 'egg' && (means === 'hatch' ? chicken(i) : chicken(i - 1)));
    firsts.add(egg < bird ? 'egg' : 'chicken');
    ok(births[egg][1] === R.eggOf(k) && births[bird][1] === k, `row ${means} ${k}`);
    const both = births.findIndex(([t, i]) => t === 'egg' && chicken(i) && chicken(i - 1)); ok(both > bird, `laid by and hatching ${k}`);
  }
  ok(firsts.size === 1 && firsts.has(R.first), `one order for every line: ${means} ${line} ${wide}`);
}

/* ch4: recount from the birds themselves, and compare the drift with the breeder's rule */
for (let seed = 1; seed <= 12; seed++) for (const b of [0, 0.01, 0.03, 0.06]) for (const line of [5, 9, 14, 20]) {
  const P = M.population({ b, seed, line }), G = M.POP.G; let first = -1, last = -1;
  for (let g = 0; g <= G; g++) { const up = Array.from(P.X[g]).filter(v => v >= line).length; if (up && first < 0) first = g; if (up < M.POP.N) last = g; }
  ok(P.first === first && P.last === last && P.never === (first < 0) && P.done === (first >= 0 && last < G), `population ${seed},${b},${line}`);
  if (P.bird) ok(P.bird.x >= line && P.bird.a < line && P.bird.b < line, `first bird has parents short of the line ${seed},${b},${line}`);
  if (P.done) { let z = 0, w = 0; for (let g = first; g <= last; g++) { const up = Array.from(P.X[g]).filter(v => v >= line).length; if (!up) z++; if (up === M.POP.N) w++; } ok(P.zero === z && P.full === w, `generations with one kind only ${seed},${b},${line}`); }
  if (P.done) ok(P.span > 10, `crossing takes generations ${seed},${b},${line}`);
}
{ let s = 0; for (let seed = 1; seed <= 40; seed++) s += M.population({ b: 0.03, seed }).step; ok(Math.abs(s / 40 - 0.03) < 0.006, `drift per generation ${s / 40}`); }
{ let s = 0; for (let seed = 1; seed <= 40; seed++) s += M.population({ b: 0, seed }).step; ok(Math.abs(s / 40) < 0.004, `no selection, no trend ${s / 40}`); }
{ const P = M.population(); ok(P.near > 20 * P.step && P.near < 40 * P.step, 'a family differs far more than a generation moves'); }

{ const med = v => v.sort((x, y) => x - y)[v.length >> 1], lead = [], near = []; for (let seed = 1; seed <= 40; seed++) for (const line of [5, 9, 14]) { const P = M.population({ seed, line }); if (!P.first || P.first < 0) continue; const v = Array.from(P.X[P.first]).sort((x, y) => y - x); lead.push(v[0] - v[1]); near.push(P.near); }
  const a = med(lead), b = med(near); ok(a > 0.6 * b && a < 1.6 * b, `the first bird leads by about a family gap: ${a} ${b}`); }

/* ch7: build the comb as nested sets and look for the smallest group that holds every animal with the gene */
const S = ['open', 'yes', 'no'], K = M.COMB.slice(0, 6);
for (let c = 0; c < 3 ** 6; c++) {
  let q = c; const st = {}; K.forEach(k => { st[k] = S[q % 3]; q = Math.floor(q / 3); });
  const R = M.origin(st), groups = M.COMB.map((_, i) => M.COMB.slice(i)), yes = M.COMB.filter(k => k === 'chicken' || st[k] === 'yes'), small = groups.filter(g => yes.every(k => g.includes(k))).pop();
  ok(M.COMB.length - small.length === R.young, 'latest origin ' + JSON.stringify(st));
  ok(R.old <= R.young && M.COMB.slice(R.old, R.young).every(k => st[k] === 'open') && (R.old === 0 || st[M.COMB[R.old - 1]] !== 'open' || R.old === R.young && false), 'earliest origin ' + JSON.stringify(st));
  ok(R.lost === small.filter(k => st[k] === 'no').length && R.onlyChicken === (yes.length === 1), 'losses ' + JSON.stringify(st));
}

/* ch8: small Euler steps to a late time against the formula */
for (const p of [0, 0.2, 0.3, 0.5, 1, 1.5, 2]) for (const q of [0, 0.2, 0.5, 1, 2]) for (const [a0, b0] of [[0.01, 0], [0, 0.01], [0.3, 0.3], [0, 0]]) {
  if (Math.abs(p * q - 0.25) < 0.1) continue;
  let a = a0, b = b0; for (let i = 0; i < 60000; i++) { const da = p * b * (1 - a) - 0.5 * a, db = q * a * (1 - b) - 0.5 * b; a += da * 0.01; b += db * 0.01; }
  const E = M.loop({ a0, b0, p, q }).end; ok(Math.abs(a - E.a) < 1e-4 && Math.abs(b - E.b) < 1e-4, `loop ${p},${q},${a0},${b0}: ${a} ${E.a}`);
}
for (let i = 0; i <= 40; i++) for (let j = 0; j <= 40; j++) { const E = M.loop({ p: i / 20, q: j / 20 }); if (E.up) ok(E.end.a >= 0.0005 && E.end.b >= 0.0005, `a surviving share reads above 0.0% ${i},${j}`); }
ok(M.loop({ p: 0.5, q: 0.5 }).edge && !M.loop({ p: 0.5, q: 0.55 }).edge, 'boundary');

if (fails.length) { console.error(fails.slice(0, 20).map(f => 'FAIL ' + f).join('\n')); console.log(`${n - fails.length}/${n} model checks passed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
