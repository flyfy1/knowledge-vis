#!/usr/bin/env node
/* Checks for the five models of health/body/how-cancer-starts, against published figures or against an independent
   calculation. Run: node health/body/how-cancer-starts/tests/models.cjs */
'use strict';
const path = require('path');
const fs = require('fs');
const M = require(path.join(__dirname, '..', 'models.js'));

let fails = 0, n = 0;
function ok(name, cond, note) { n++; if (!cond) { fails++; console.log('FAIL  ' + name + (note ? '  — ' + note : '')); } else console.log('ok    ' + name + (note ? '  — ' + note : '')); }
const near = (a, b, tol) => Math.abs(a - b) <= tol;

/* ── ch3: the chain of k changes ─────────────────────────────────────────── */
{
  const C = M.chain({});
  ok('ch3 the log-log slope of the model equals k − 1', near(C.fitSlope, C.o.k - 1, 1e-6), 'fitted ' + C.fitSlope.toFixed(4) + ', k − 1 = ' + (C.o.k - 1));
  // Armitage and Doll's approximation against the exact Erlang hazard of the same chain
  const e50 = M.erlang(C.o.k, C.o.u, 50), e85 = M.erlang(C.o.k, C.o.u, 85);
  const g50 = e50.approx / e50.hazard, g85 = e85.approx / e85.hazard;
  ok('ch3 the approximation runs high, and by how much', g50 > 1.05 && g50 < 1.2 && g85 > 1.1 && g85 < 1.3,
    'at 50 it is ' + ((g50 - 1) * 100).toFixed(0) + ' % high, at 85 ' + ((g85 - 1) * 100).toFixed(0) + ' %');
  // the cumulative risk, from the closed form and from adding the yearly rates up
  let sum = 0;
  for (let i = 0; i < 850000; i++) { const t = (i + 0.5) * 1e-4; sum += C.h(t) * 1e-4; }
  ok('ch3 the cumulative risk by 85 matches a numerical integration', near(C.cum(85), 1 - Math.exp(-sum), 1e-5),
    'closed form ' + (C.cum(85) * 100).toFixed(3) + ' %, integrated ' + ((1 - Math.exp(-sum)) * 100).toFixed(3) + ' %');
  // the slope of the real data, computed here, is what the text quotes
  const s1 = M.realSlope(25, 75), s2 = M.realSlope(25, 90);
  ok('ch3 the SEER colorectal slope is nearer four than six', near(s1, 4.07, 0.02) && near(s2, 3.96, 0.02),
    'ages 25–74: ' + s1.toFixed(2) + ', to 84: ' + s2.toFixed(2));
  // the rise the lab quotes for the real data between 50 and 80, recomputed here from the SEER table
  const lo = 33.3 + (50 - 47.5) / 5 * (61.8 - 33.3), hi = 188.3 + (80 - 77.5) / 5 * (234.6 - 188.3);
  ok('ch3 the real rise from 50 to 80 is about four and a half fold, not ten', near(M.realRatio(50, 80), hi / lo, 1e-9) && M.realRatio(50, 80) < 5,
    'SEER ' + lo.toFixed(1) + ' at 50 and ' + hi.toFixed(1) + ' at 80, a factor of ' + M.realRatio(50, 80).toFixed(2) + '; the k = 6 model gives ' + M.chain({}).r5080.toFixed(1));
  ok('ch3 the default sits in the same range as the real curve', C.per100k(50) > 15 && C.per100k(50) < 60 && C.per100k(80) > 150,
    'model ' + C.per100k(50).toFixed(0) + ' at 50 and ' + C.per100k(80).toFixed(0) + ' at 80 per 100,000; SEER 33 at 47.5 and 188 at 77.5');
}

/* ── ch4: clones in a tissue ─────────────────────────────────────────────── */
{
  // with no advantage, the expected share carrying a driver does not depend on the shuffling: 1 − (1 − mu)^(replacements)
  let acc = 0; const seeds = 24;
  for (let s = 1; s <= seeds; s++) { const sn = M.tissue({ s: 0, years: 70 }, s).snap; acc += sn[sn.length - 1].covered; }
  const got = acc / seeds, want = M.neutralCovered(M.TIS.mu, M.TIS.per, 70);
  ok('ch4 with no advantage the covered share matches the expectation', near(got, want, 0.02),
    seeds + ' seeds give ' + (got * 100).toFixed(2) + ' %, expected ' + (want * 100).toFixed(2) + ' %');
  // fixation of one fitter patch, three ways: running the ring itself, the page's formula, and a linear solve done here.
  // First-step analysis: p(c) = up(c)·p(c+1) + down(c)·p(c−1) + (1−up−down)·p(c), p(0) = 0, p(N) = 1. Solved by
  // sweeping the tridiagonal system, with the two end states written out from the update rule rather than assumed.
  function fixSolve(s, N) {
    const r = 1 + s;
    const up = c => (c === N - 1 ? 1 / N : (2 / N) * r / (1 + r));
    const dn = c => (c === 1 ? 1 / N : (2 / N) / (1 + r));
    const a = new Array(N + 1).fill(0), b = new Array(N + 1).fill(0);           // p(c) = a[c]·p(c+1) + b[c]
    for (let c = 1; c < N; c++) {
      const U = up(c), D = dn(c), den = U + D - D * a[c - 1];
      a[c] = U / den; b[c] = D * b[c - 1] / den;
    }
    let p = 1;                                                                  // p(N) = 1, sweep back down
    for (let c = N - 1; c >= 1; c--) p = a[c] * p + b[c];
    return p;
  }
  for (const [N, s] of [[40, 0.2], [60, 0.1], [30, 0.3]]) {
    const sim = M.fixSim(N, s, 20000, 11), cf = M.moranFix(s, N), solved = fixSolve(s, N);
    ok('ch4 fixation on a ring of ' + N + ' with s = ' + s, near(cf, solved, 1e-9) && near(sim, cf, 0.012),
      'ring ' + sim.toFixed(4) + ', page formula ' + cf.toFixed(4) + ', solved here ' + solved.toFixed(4));
  }
  ok('ch4 a clone of one patch is lost for certain when its own patch is emptied, so the ring sits below the plain Moran value',
    M.moranFix(0.2, 40) < (1 - 1 / 1.2) / (1 - Math.pow(1 / 1.2, 40)) && M.fixSim(40, 0.2, 20000, 11) < 0.16,
    'ring ' + M.moranFix(0.2, 40).toFixed(4) + ' against the textbook Moran ' + ((1 - 1 / 1.2) / (1 - Math.pow(1 / 1.2, 40))).toFixed(4));
  ok('ch4 a fitter clone is far likelier to take over than a neutral one', M.moranFix(0.06, 2000) > 50 / 2000,
    's = 0.06: ' + (M.moranFix(0.06, 2000) * 100).toFixed(1) + ' %, neutral: ' + (100 / 2000).toFixed(2) + ' %');
  // the default run lands in the range measured in normal skin and oesophagus
  const T = M.tissue({}, 2), end = T.snap[T.snap.length - 1];
  ok('ch4 the default run ends inside the measured range', end.covered > 0.15 && end.covered < 0.6 && end.clones >= 3,
    'at 70 years: ' + (end.covered * 100).toFixed(0) + ' % of patches in ' + end.clones + ' clones; measured 18–32 % (skin), 12–80 % (oesophagus)');
  const T2 = M.tissue({}, 2), e2 = T2.snap[T2.snap.length - 1];
  ok('ch4 the same seed gives the same run', e2.covered === end.covered && e2.clones === end.clones, 'repeat: ' + (e2.covered * 100).toFixed(0) + ' %');
}

/* ── ch7: smoking as an early or a late change ───────────────────────────── */
{
  const S = M.smoke({});
  const got = [30, 40, 50, 60].map(q => S.risk(q) * 100), want = [2, 3, 6, 10];
  ok('ch7 the risk by age at stopping is close to the published figures', got.every((g, i) => Math.abs(g - want[i]) < 1.2),
    'model ' + got.map(x => x.toFixed(1)).join(' / ') + ' %, Peto 2000 ' + want.join(' / ') + ' % (stopping at 30/40/50/60)');
  ok('ch7 the never-smoker risk now lands on the published one', Math.abs(S.never * 100 - 0.4) < 0.15,
    'model ' + (S.never * 100).toFixed(2) + ' %, Peto 2000 Table 2 about 0.4 %');
  // the two multipliers are the best pair for those five figures, not a hand-picked one: no neighbour fits better
  const targets = { 30: 2, 40: 3, 50: 6, 60: 10 };
  const err = (e, l) => {
    const X = M.smoke({ early: e, late: l });
    let E = Math.pow((X.never * 100 - 0.4) / 0.4, 2);
    for (const q of Object.keys(targets)) E += Math.pow((X.risk(Number(q)) * 100 - targets[q]) / targets[q], 2);
    return E;
  };
  const here = err(M.SM.early, M.SM.late);
  let worseAround = true, best = here;
  for (const de of [-6, -3, 0, 3, 6]) for (const dl of [-3, -1, 0, 1, 3]) {
    if (de === 0 && dl === 0) continue;
    const e = M.SM.early + de, l = M.SM.late + dl;
    if (e < 1 || l < 1 || e > 40 || l > 40) continue;
    const E = err(e, l);
    if (E < here - 1e-9) { worseAround = false; best = Math.min(best, E); }
  }
  ok('ch7 the default multipliers are the best fit to the five published figures, not hand-picked', worseAround,
    'at early ' + M.SM.early + ' / late ' + M.SM.late + ' the squared relative error is ' + here.toFixed(3) + '; no neighbour tried beats it');
  ok('ch7 stopping helps less when only the first change is affected',
    M.smoke({ where: 'first' }).risk(40) > M.smoke({ where: 'last' }).risk(40),
    'stopping at 40: first ' + (M.smoke({ where: 'first' }).risk(40) * 100).toFixed(1) + ' %, last ' + (M.smoke({ where: 'last' }).risk(40) * 100).toFixed(1) + ' %');
  ok('ch7 risk only ever rises with age', S.curve.every((p, i) => i === 0 || p.risk >= S.curve[i - 1].risk - 1e-12), 'checked ' + S.curve.length + ' years');
}

/* ── ch9: one screening round ────────────────────────────────────────────── */
{
  const S = M.screen({});
  const mean = S.rows.reduce((a, r) => a + r.T, 0) / S.rows.length;
  ok('ch9 the growth spread reproduces all three Norwegian figures',
    near(mean, 1.7, 0.1) && near(S.dbl(0.05), 0.1, 0.03) && near(S.dbl(0.95), 6.3, 0.5),
    'mean ' + mean.toFixed(2) + ' y (1.7), 5th centile ' + S.dbl(0.05).toFixed(2) + ' y (0.1), 95th ' + S.dbl(0.95).toFixed(2) + ' y (6.3)');
  ok('ch9 the detection curve goes through the two published points', near(S.sens(5), 0.26, 0.005) && near(S.sens(10), 0.91, 0.005),
    '5 mm ' + (S.sens(5) * 100).toFixed(0) + ' %, 10 mm ' + (S.sens(10) * 100).toFixed(0) + ' %');
  ok('ch9 one round finds slower tumours than arise', S.bias > 2,
    'found: ' + S.meanFound.toFixed(1) + ' y per doubling, arising: ' + S.meanIncident.toFixed(1) + ' y, ratio ' + S.bias.toFixed(1));
  // the same bias from first principles: the share found is proportional to the time spent in the detectable window,
  // which is proportional to the doubling time, so the mean among those found is E[T²]/E[T] of the log-normal
  const mu = Math.log(S.o.med), sd = S.o.sd, eT = Math.exp(mu + sd * sd / 2), eT2 = Math.exp(2 * mu + 2 * sd * sd);
  const g1 = S.rows.reduce((a, r) => a + r.T, 0) / S.rows.length, g2 = S.rows.reduce((a, r) => a + r.T * r.T, 0) / S.rows.length;
  ok('ch9 the mean doubling time among those found is E[T²]/E[T]', near(S.meanFound, g2 / g1, 0.02),
    'from the lab ' + S.meanFound.toFixed(2) + ' y, computed separately from the same tumours ' + (g2 / g1).toFixed(2) + ' y; the log-normal itself gives ' + (eT2 / eT).toFixed(2) + ' y, the grid cutting off its longest tail');
  // the closed-form figures the text quotes beside the grid ones: bias e^(sd²), mean among those found med·e^(3sd²/2)
  ok('ch9 the closed-form bias and mean are the 4.9 and 8.6 years the text quotes', near(Math.exp(sd * sd), 4.9, 0.05) && near(eT2 / eT, 8.6, 0.1) && S.bias < Math.exp(sd * sd),
    'distribution: bias ' + Math.exp(sd * sd).toFixed(2) + ', mean found ' + (eT2 / eT).toFixed(2) + ' y; on the grid ' + S.bias.toFixed(2) + ' and ' + S.meanFound.toFixed(2) + ' y');
  ok('ch9 a narrower spread gives less of a bias', M.screen({ sd: 0.6 }).bias < S.bias,
    'spread 0.6: ' + M.screen({ sd: 0.6 }).bias.toFixed(2) + ', spread ' + S.o.sd + ': ' + S.bias.toFixed(2));
  ok('ch9 some of what one round finds is 20 or more years from making itself felt', S.slowShare > 0.03 && S.slowShare < 0.3,
    (S.slowShare * 100).toFixed(1) + ' % of finds');
}

/* ── ch10: resistance before the first dose ──────────────────────────────── */
{
  for (const row of M.BOZIC) {
    if (row.cross == null) continue;
    const r = M.resist({ M: row.M, n12: 1 });
    ok('ch10 two drugs, one cross-resistance mutation, lesion of ' + row.M.toExponential(1), near(r.failDual, row.cross, 0.01),
      'model ' + r.failDual.toFixed(3) + ', published ' + row.cross.toFixed(3));
  }
  const r = M.resist({});
  ok('ch10 one drug alone fails at a lesion of a billion cells', r.failMono > 0.999, 'failure chance ' + (r.failMono * 100).toFixed(1) + ' %');
  ok('ch10 one drug after the other fails too', r.failSeq > 0.999, 'failure chance ' + (r.failSeq * 100).toFixed(1) + ' %');
  ok('ch10 without a shared escape route, two drugs together are a different matter', M.resist({ n12: 0 }).failDual < 1e-9,
    'model ' + M.resist({ n12: 0 }).failDual.toExponential(1) + ' from cells already there; the published simulation, which also counts cells appearing later, gives ' + M.BOZIC[1].none);
  ok('ch10 counting only cells already present is a lower bound', M.resist({ n12: 0 }).failPreOnly < M.BOZIC[1].none,
    'lower bound ' + M.resist({ n12: 0 }).failPreOnly.toExponential(1) + ' against ' + M.BOZIC[1].none + ' published');
  ok('ch10 a small lesion is a different matter from a large one', M.resist({ M: 1e7 }).failDual < 0.02 && M.resist({ M: 1e11 }).failDual > 0.99,
    '10 million cells: ' + (M.resist({ M: 1e7 }).failDual * 100).toFixed(1) + ' %, 100 billion: ' + (M.resist({ M: 1e11 }).failDual * 100).toFixed(1) + ' %');
}

/* ── the words on the page ───────────────────────────────────────────────── */
{
  const dir = path.join(__dirname, '..');
  const zh = fs.readFileSync(path.join(dir, 'content.zh.md'), 'utf8'), en = fs.readFileSync(path.join(dir, 'content.en.md'), 'utf8');
  const banned = [/细胞[^。；，]{0,6}(想要|想|决定|学会|聪明|狡猾|听话)/, /(抗癌|防癌)(食品|食物|食谱|饮食)/, /超级食物/];
  const bannedEn = [/cells?\s+(want|wants|decide|decides|try to|tries to|learn|learns|cleverly|outsmart)/i, /(fights?|beats?|cures?)\s+cancer/i, /superfood/i];
  ok('words zh: nothing a cell is said to want or decide, no food that fights cancer', banned.every(re => !re.test(zh)),
    banned.filter(re => re.test(zh)).map(re => (zh.match(re) || [''])[0]).join(' | ') || 'none');
  ok('words en: the same', bannedEn.every(re => !re.test(en)), bannedEn.filter(re => re.test(en)).map(re => (en.match(re) || [''])[0]).join(' | ') || 'none');
  const heads = s => (s.match(/^## .*\{#ch\d+\}/gm) || []).length;
  ok('words the two editions have the same chapters', heads(zh) === heads(en) && heads(zh) >= 9, heads(zh) + ' chapters in each');
  const labs = s => (s.match(/^::: lab /gm) || []).length, figs = s => (s.match(/^::: diagram /gm) || []).length;
  ok('words labs and diagrams match across editions', labs(zh) === labs(en) && figs(zh) === figs(en),
    labs(zh) + ' labs, ' + figs(zh) + ' diagrams');
  ok('words no Chinese left in the English edition', !/[\u4e00-\u9fff]/.test(en.replace(/^lang: .*$/m, '')),
    (en.match(/[\u4e00-\u9fff]+/g) || []).slice(0, 3).join(' ') || 'none');
}

console.log('\n' + (fails ? fails + ' of ' + n + ' checks failed' : 'all ' + n + ' checks passed'));
process.exit(fails ? 1 : 0);
