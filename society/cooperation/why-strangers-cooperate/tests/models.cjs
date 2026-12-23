'use strict';
// Model checks for "Why Strangers Cooperate". Run: node society/cooperation/why-strangers-cooperate/tests/models.cjs
const fs = require('fs'), path = require('path');
const M = require('../models.js'), lib = require('./axelrod-library.json');
let n = 0; const bad = [];
const ok = (c, m) => { n++; if (!c) bad.push(m); };
const near = (a, b, tol, m) => ok(Math.abs(a - b) <= tol, `${m}: ${a} is not ${b} ± ${tol}`);
const B = M.BOTS;

/* ch2: closed form against adding up the rounds */
for (const d of [0.2, 0.5, 0.8]) { let s = 0, c = 0; for (let k = 0; k < 400; k++) { s += 3 * d ** k; c += (k ? 1 : 5) * d ** k; } near(M.shadow(d).stay, s, 1e-9, `stay ${d}`); near(M.shadow(d).cheat, c, 1e-9, `cheat ${d}`); }
near(M.shadow(0.8).stay, 15, 1e-9, 'stay'); near(M.shadow(0.8).cheat, 9, 1e-9, 'cheat'); near(M.shadow(0.5).stay, M.shadow(0.5).cheat, 1e-9, 'half is the line'); near(M.shadow(0.8).rounds, 5, 1e-9, 'five meetings'); ok(M.shadow(0.5).star === 0.5, 'threshold');

/* ch3: the copied table against the averages printed in the same paper */
const PRINTED = [504, 500, 486, 482, 481, 478, 473, 472, 401, 391, 328, 304, 301, 282, 276];
const all = M.rank80(M.range(15)); PRINTED.forEach((v, i) => near(all.find(r => r.i === i).points, v, 1, `printed mean of row ${i}`));
ok(all[0].i === 0 && all[0].wins === 0, 'tit for tat is first and outscores nobody');
M.A80.m.forEach((r, i) => { ok(r.length === 15, 'row length'); ok(M.A80.m[0][i] <= r[0] && r[0] - M.A80.m[0][i] <= 5, `tit for tat trails opponent ${i} by at most one defection`); });
ok(M.A80.ids[M.drop80('GRA')[0].i] === 'TC' && M.A80.ids[M.drop80('DOW')[0].i] === 'NYD', 'the kingmakers');
{ let first = 0, tot = 0; for (let b = 1; b < 1 << 14; b++) { const S = [0]; for (let k = 0; k < 14; k++) if (b >> k & 1) S.push(k + 1); let top = -1, me = 0; for (const i of S) { let s = 0; for (const j of S) s += M.A80.m[i][j]; if (i === 0) me = s; if (s > top) top = s; } tot++; if (me === top) first++; } near(100 * first / tot, 57.6, 0.05, 'share of fields tit for tat wins'); ok(tot === 16383, 'number of fields'); }

// the paper's printed "Rank Wins" column agrees with a recount of its own table, which settles six misprints in its "No. of Wins" column
{ const w = M.range(15).map(i => all.find(r => r.i === i).wins), rank = w.map(v => w.filter(x => x > v).length + (w.filter(x => x === v).length + 1) / 2); ok(rank.join() === '15,2,13.5,6,11.5,3.5,8,9.5,9.5,6,3.5,1,6,11.5,13.5', 'ranks by wins as printed: ' + rank.join()); }

/* ch4: every pair against an independent implementation (Axelrod library, fixture) */
ok(lib.pairs.length === 273, 'fixture size'); let exact = 0, worst = 0;
for (const [x, y, e, reps, a, sa, b, sb] of lib.pairs) { const r = M.duel(B[x], B[y], 200, e);
  if (reps === 1) { exact++; near(r.a, a, 6e-6, `${x}-${y} exact`); near(r.b, b, 6e-6, `${x}-${y} exact, other side`); }
  else { near(r.a, a, 4.5 * sa + 1e-4, `${x}-${y} at ${e}`); near(r.b, b, 4.5 * sb + 1e-4, `${y}-${x} at ${e}`); worst = Math.max(worst, Math.abs(r.a - a)); } }
ok(exact >= 28, 'deterministic pairs in the fixture');
near(M.duel(B.tft, B.tft, 40000, 0.01).a, 2.25, 0.002, 'long-run tit for tat under errors');
near(M.duel(B.gtft, B.gtft, 200, 0.01).a, 2.97, 0.005, 'generous pair'); near(M.g, 1 / 3, 1e-12, 'generosity');
{ const r = M.duel(B.extort, B.allc, 40000, 0); near((r.a - 1) / (r.b - 1), 2, 0.001, 'extortion ratio'); const s = M.duel(B.zdg, B.alld, 40000, 0); near((s.a - 3) / (s.b - 3), 0.5, 2, 'generous leveller is defined'); }
const pick = (ids, e) => M.league(ids, { e });
ok(pick(M.ORDER, 0)[0].id === 'gtft' && pick(M.ORDER, 0.01)[0].id === 'tf2t', 'winners at 0 and 1%'); ok(pick(M.ORDER, 0).slice(-1)[0].id === 'extort', 'extortioner last');
ok(pick(['tft', 'grim', 'alld'], 0.01)[0].id === 'tft', 'tough field'); ok(pick(['allc', 'alld', 'rand'], 0)[0].id === 'alld', 'soft field');
{ const D = 'csd', firsts = []; for (let k = 0; k < 243; k++) { let q = k, code = ''; for (let i = 0; i < 5; i++) { code += D[q % 3]; q = Math.floor(q / 3); } const L = M.league(M.ORDER, { e: 0, code }), y = L.find(r => r.id === 'you'); if (L[0].score - y.score < 1e-6) firsts.push(code); } ok(firsts.join() === 'ccscs', `only one of the 243 comes first: ${firsts.join()}`); }
{ const e = M.echo('tft', 'tft', 10, 2); ok(e.slice(3).every(p => p[0] !== p[1]), 'the echo never stops'); ok(M.echo('gtft', 'gtft', 10, 2, 3).slice(3).every(p => p[0] && p[1]), 'one act of forgiveness ends it'); }

/* ch5: the recurrences against individuals played out one by one */
{
  let seed = 7; const R = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  for (const rule of ['score', 'why']) for (const [q, b] of [[0.6, 4], [0.9, 3]]) {
    const N = 6000, kind = M.range(N).map(i => 'dcx'[i % 3]).map(k => [R(), k]).sort((p, r) => p[0] - r[0]).map(p => p[1]), sum = { d: 0, c: 0, x: 0 }; let name = Array(N).fill(1);
    for (let r = 0; r < 30; r++) { const shift = 1 + Math.floor(R() * (N - 1)), next = name.slice();
      for (let i = 0; i < N; i++) { const j = (i + shift) % N, wants = kind[i] === 'c' || (kind[i] === 'd' && !(R() < q && !name[j])), helps = wants && R() >= 0.02;
        if (helps) { sum[kind[i]] -= 1; sum[kind[j]] += b; next[i] = 1; } else if (rule === 'score' || name[j]) next[i] = 0; }
      name = next; }
    const S = M.season({ d: 1 / 3, c: 1 / 3, x: 1 / 3 }, { b, q, rule }).s; for (const z of 'dcx') near(sum[z] / (N / 3) / 30, S[z], 0.06, `reputation ${rule} q=${q} ${z}`);
  }
}
ok(M.repute({ rule: 'score' }).end.help < 0.1 && M.repute({ rule: 'why' }).end.help > 0.9, 'one clause decides the default case'); near(M.repute().need, 0.25, 1e-12, 'cost over benefit');
for (const q of [0, 0.1, 0.2, 0.25]) for (const rule of ['score', 'why']) ok(M.repute({ q, rule }).end.help < 0.05, 'nothing holds below the condition');
{ const h = (q, rule, x0) => M.repute({ q, rule, x0, gens: 3000 }).end.help; ok(h(0.55, 'why') > 0.8 && h(0.5, 'why') < 0.2 && h(0.8, 'score') > 0.8 && h(0.75, 'score') < 0.2, 'how much must be known under each record'); ok(h(0.6, 'why', 0.2) < 0.05 && h(0.6, 'score', 0.2) < 0.05, 'a small start fails');
  for (const b of [2, 3, 4, 5, 6, 7, 8]) for (let i = 0; i <= 20; i++) for (const rule of ['score', 'why']) { const e = M.repute({ b, q: i / 20, rule }).end.help, l = M.repute({ b, q: i / 20, rule, gens: 3000 }).end.help; if (e > 0.8) ok(l > 0.8, `holds for good ${rule} b=${b} q=${i / 20}`); else if (e > 0.2) ok(l > 0.8 || l < 0.2, `undecided at the end of the chart ${rule} b=${b} q=${i / 20}`); else ok(l < 0.2, `gone for good ${rule} b=${b} q=${i / 20}`); } }

/* ch6 */
ok([M.earn(20, 60), M.earn(0, 0), M.earn(0, 60), M.earn(20, 0)].join() === '32,20,44,8', 'four totals');
{ const D = M.drift(); near(D.give[0], 8.6, 0.05, 'first gift'); near(D.give[9], 1.8, 0.05, 'last gift'); ok(M.drift({ free: 0 }).give[9] < M.drift({ free: 0 }).give[0], 'falls without free riders'); const H = M.drift({ free: 0, match: 1 }); near(H.give[9], H.give[0], 1e-9, 'perfect matching holds'); for (let t = 1; t < 10; t++) near(D.give[t] / D.give[t - 1], D.keep, 1e-12, 'constant rate'); }

/* ch7: payoffs against a count over all groups of four */
{
  const { y, n: g4, a } = M.PG, k = M.PUN.k, z = 0.5, C3 = [1, 3, 3, 1], pay = (give, pun, anti, hit) => { let s = 0; for (let m = 0; m <= 3; m++) { const w = C3[m] * z ** m * (1 - z) ** (3 - m); s += w * (y - (give ? y : 0) + a * y * (m + (give ? 1 : 0)) - 3 * hit * k * (give ? anti : pun)); } return s; };
  for (const [pun, anti, hit] of [[0, 0, 3], [0.8, 0, 3], [0.4, 0.1, 2]]) near(pay(1, pun, anti, hit) - pay(0, pun, anti, hit), M.edge({ pun, anti, hit }), 1e-9, 'giving minus not giving');
  near(100 * M.tip(), 44.4, 0.1, 'share of finers needed'); ok(M.edge({ pun: 0.4 }) < 0 && M.edge({ pun: 0.45 }) > 0, 'either side of the line'); ok(g4 === 4, 'four people');
  ok(M.fines({ pun: 0.8 }).total < M.fines({}).total && M.fines({ pun: 0.8, T: 50 }).total > M.fines({ T: 50 }).total, 'loses in 10 rounds, pays in 50');
  for (const f of [0.5, 1, 2]) for (const z0 of [0.3, 0.5, 0.7]) { const o = { beta: f * M.PUN.beta, z0 }, k = M.payback({ pun: 0.8, ...o }); ok(k > 1 && k <= 50, `loss first, gain later at speed ×${f}, start ${z0}: ${k}`); ok(M.fines({ pun: 0.8, T: k - 1, ...o }).total <= M.fines({ T: k - 1, ...o }).total, 'break-even round is the first'); }
}

/* ch8 */
near(M.commons().need, 2 / 3, 1e-12, 'checking needed'); ok(M.commons().end.S < 1, 'collapse without checks'); ok(M.commons({ p: 0.7 }).end.S > 48, 'holds above the line'); { const mid = M.commons({ p: 0.4, T: 4000 }).stock.slice(-1000).reduce((s, v) => s + v, 0) / 1000; near(mid, 0.4 * 30 / 0.4, 1, 'long-run stock is where fine and gain balance'); }

// the checking needed, against the taker's gain read off at the best stock, including fast growth where nobody can take more than everything
for (const r of [0.2, 0.4, 0.6, 0.7, 0.8]) for (const F of [30, 60]) near(M.commons({ r, F }).need * F, (Math.min(1, 1.5 * r) - 0.5 * r) * 50, 1e-9, `checking needed r=${r} F=${F}`);

/* numbers stated in both editions */
const T = ['zh', 'en'].map(l => fs.readFileSync(path.join(__dirname, '..', `content.${l}.md`), 'utf8')); for (const s of ['57.6', '27.4%', '77.8%', '73%', '84.3%', '82.5%', '23%', '60%', '8.1%', '0.37', '511', '243']) T.forEach((t, i) => ok(t.includes(s), `${s} missing in ${i ? 'en' : 'zh'}`));

if (bad.length) { console.error(bad.map(b => 'FAIL ' + b).join('\n')); console.log(`${n - bad.length}/${n} model checks passed`); process.exit(1); }
console.log(`${n}/${n} model checks passed (${exact} exact library matches, largest difference in the sampled ones ${worst.toFixed(3)})`);
