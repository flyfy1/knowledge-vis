'use strict';
// Model tests for "How Genes Become Traits". Usage: node biology/cells/how-genes-become-traits/tests/models.cjs
// Each model is compared with a published figure or with a separate calculation written here, not with itself.
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..'), M = require('../models.js'), B = require('../bindings.cjs')(M);
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); };
const near = (a, b, tol, m) => ok(Math.abs(a - b) <= tol, `${m}: ${a} against ${b} (±${tol})`);

/* ── ch1: code table typed here amino acid by amino acid, and the NCBI beta-globin record ── */
{
  const BY_AA = { F: 'UUU UUC', L: 'UUA UUG CUU CUC CUA CUG', I: 'AUU AUC AUA', M: 'AUG', V: 'GUU GUC GUA GUG', S: 'UCU UCC UCA UCG AGU AGC', P: 'CCU CCC CCA CCG', T: 'ACU ACC ACA ACG', A: 'GCU GCC GCA GCG', Y: 'UAU UAC', '*': 'UAA UAG UGA', H: 'CAU CAC', Q: 'CAA CAG', N: 'AAU AAC', K: 'AAA AAG', D: 'GAU GAC', E: 'GAA GAG', C: 'UGU UGC', W: 'UGG', R: 'CGU CGC CGA CGG AGA AGG', G: 'GGU GGC GGA GGG' };
  const T = {}; for (const a in BY_AA) for (const c of BY_AA[a].split(' ')) T[c] = a;
  ok(Object.keys(T).length === 64, 'table here has 64 codons');
  for (const c in T) ok(M.aa(c) === T[c], `codon ${c}`);
  // NM_000518.5, coding sequence 51..494, and the protein printed in the same record (NP_000509.1)
  const CDS = ('atggtgcatc' + 'tgactcctgaggagaagtctgccgttactgccctgtggggcaaggtgaacgtggatgaag' + 'ttggtggtgaggccctgggcaggctgctggtggtctacccttggacccagaggttctttg' + 'agtcctttggggatctgtccactcctgatgctgttatgggcaaccctaaggtgaaggctc' + 'atggcaagaaagtgctcggtgcctttagtgatggcctggctcacctggacaacctcaagg' + 'gcacctttgccacactgagtgagctgcactgtgacaagctgcacgtggatcctgagaact' + 'tcaggctcctgggcaacgtgctggtctgtgtgctggcccatcactttggcaaagaattca' + 'ccccaccagtgcaggctgcctatcagaaagtggtggctggtgtggctaatgccctggccc' + 'acaagtatcactaa').toUpperCase();
  const PROT = 'MVHLTPEEKSAVTALWGKVNVDEVGGEALGRLLVVYPWTQRFFESFGDLSTPDAVMGNPKVKAHGKKVLGAFSDGLAHLDNLKGTFATLSELHCDKLHVDPENFRLLGNVLVCVLAHHFGKEFTPPVQAAYQKVVAGVANALAHKYH';
  ok(CDS.length === 444 && CDS.startsWith(M.HBB), 'the 27 letters open the NCBI coding sequence');
  ok(M.translate(M.transcribe(M.template(CDS))) === PROT, 'whole gene translates to the protein in the record');
  const s = M.change(20, 'T'); ok(s.c0 === 'GAG' && s.c1 === 'GUG' && s.a0 === 'E' && s.a1 === 'V' && s.k === 6, 'sickle change: GAG to GUG, Glu to Val, group 7');
  ok(M.codons(M.template(s.dna))[6] === 'CAC' && M.codons(M.template(M.HBB))[6] === 'CTC', 'template group 7: CTC to CAC');
  ok(M.change(21, 'A').kind === 'silent' && M.change(19, 'T').kind === 'stop' && M.change(2, 'C').kind === 'start', 'examples named in the lab');
  const c = { silent: 0, swap: 0, stop: 0, start: 0 }, R = M.HBB.replace(/T/g, 'U'); // count again from the table typed here
  for (let i = 0; i < 27; i++) for (const x of 'ACGU') { if (x === R[i]) continue; const m = R.slice(0, i) + x + R.slice(i + 1), k = Math.floor(i / 3) * 3, a = T[R.slice(k, k + 3)], b = T[m.slice(k, k + 3)]; c[k === 0 ? 'start' : b === '*' ? 'stop' : a === b ? 'silent' : 'swap']++; }
  for (const k in c) ok(c[k] === M.census()[k], `census ${k}`);
  ok(c.silent + c.swap + c.stop + c.start === 81, '81 changes');
}

/* ── normal curve against printed tables ── */
near(M.Q(1.959964), 0.025, 1e-6, 'upper tail at 1.96'); near(M.Q(3), 0.001349898, 1e-8, 'upper tail at 3'); near(M.Q(5.451310), 2.5e-8, 1e-10, 'genome-wide bar, two-sided 5e-8'); near(M.Qinv(0.01), 2.326348, 1e-5, 'inverse at 1%');

/* ── ch3: Gardner, Cantor & Collins 2000 ── */
{
  near(M.iptgFlip() * 1e6, 40, 4, 'published parameters flip near the measured 40 micromolar');
  // resting states counted another way: crossings of v against the composed map, no integration
  const crossings = (a, g) => { let c = 0, last = null; for (let i = 0; i <= 40000; i++) { const u = a * i / 40000, d = a / (1 + Math.pow(a / (1 + Math.pow(u, g)), g)) - u, s = Math.sign(d); if (s !== 0) { if (last !== null && s !== last) c++; last = s; } } return c; };
  for (const g of [1.5, 2, 3, 4]) { const a = M.needed(g); ok(crossings(a * 0.97, g) === 1 && crossings(a * 1.03, g) === 3, `threshold for teamwork ${g} is ${a}`); }
  for (const a of [1, 4, 8, 50]) ok(crossings(a, 1) === 1, `teamwork 1 never remembers (strength ${a})`);
  // shortest signal by a plain Euler run with a tiny step
  const euler = L => { let u = 0.01, v = 4; const h = 5e-4; for (let t = 0; t < 60 + L + 40; t += h) { const on = t >= 60 && t < 60 + L, du = 4 / (1 + (on ? 0 : v * v)) - u, dv = 4 / (1 + u * u) - v; u += h * du; v += h * dv; } return u > v; };
  const S = M.shortest(4, 2); ok(!euler(S - 0.02) && euler(S + 0.02), `shortest signal ${S}`);
  const g = M.toggle(4, 2, 3); ok(g.kept && g.back && g.two, 'default lab setting remembers and flips back'); ok(!M.toggle(4, 2, 0.5).kept && !M.toggle(4, 1, 3).kept && !M.toggle(1.5, 2, 3).kept, 'short signal, no teamwork, weak genes');
}

/* ── ch5: every genotype listed one by one ── */
{
  for (const k of [1, 2, 3, 4]) { const cnt = new Array(2 * k + 1).fill(0); for (let i = 0; i < 4 ** k; i++) cnt[i.toString(2).split('').filter(x => x === '1').length]++; const p = M.crowd(k, 0).pr; cnt.forEach((c, j) => near(p[j], c / 4 ** k, 1e-12, `${k} genes, ${j} taller copies`)); }
  const c = M.crowd(5, 0.2), R = M.rng(99), X = []; for (let i = 0; i < 60000; i++) { let s = 0; for (let j = 0; j < 10; j++) s += R() < 0.5 ? 1 : 0; X.push(170 + (s - 5) * c.step + c.se * M.gauss(R)); }
  near(M.sd(X), 6.5, 0.08, 'simulated spread is 6.5 cm'); near(M.mean(X), 170, 0.1, 'simulated mean');
  for (const b of c.bins.filter(b => b.x % 5 === 0)) near(b.p, X.filter(x => x >= b.x && x < b.x + 1).length / X.length, 0.004, `share between ${b.x} and ${b.x + 1} cm`);
  const r = []; for (let s = 1; s <= 400; s++) r.push(M.family(50, 0.2, s, 60).sdG ** 2 * 60 / 59); near(Math.sqrt(M.mean(r)) / c.sg, 0.7071, 0.015, 'spread inside families, from simulated couples');
  ok(M.crowd(1, 0.2).gap > 10 * M.crowd(5, 0.2).gap, 'five genes are far closer to a bell than one');
}

/* ── ch6: real people simulated at one place, then a regression ── */
{
  const N = 1500, q = 0.01, cut = M.zCut(0.001), R = M.rng(5), reps = 700, b = Math.sqrt(q / 0.5), e = Math.sqrt(1 - q); let hits = 0, nul = 0;
  const z = (b0, e0) => { let sx = 0, sy = 0, xx = 0, yy = 0, xy = 0; for (let i = 0; i < N; i++) { const x = (R() < 0.5) + (R() < 0.5), y = b0 * x + e0 * M.gauss(R); sx += x; sy += y; xx += x * x; yy += y * y; xy += x * y; } const c = (xy - sx * sy / N) / Math.sqrt((xx - sx * sx / N) * (yy - sy * sy / N)); return c * Math.sqrt((N - 2) / (1 - c * c)); };
  for (let i = 0; i < reps; i++) { if (Math.abs(z(b, e)) > cut) hits++; if (Math.abs(z(0, 1)) > M.zCut(0.05)) nul++; }
  near(hits / reps, M.power(N, q, cut), 0.06, 'power at one place, from simulated genotypes'); near(nul / reps, 0.05, 0.025, 'false hits at 0.05, from simulated genotypes');
  const s = M.sites(), real = [...s].filter(x => x > 0); ok(real.length === 400 && s.length === 10000, '400 of 10,000 places'); near(real.reduce((a, x) => a + x, 0), 0.4, 1e-9, 'together 40%');
  near(M.expect(s, 1e4, 0.05).fake, 9600 * 0.05, 1e-9, 'expected false hits');
  let h = 0, est = 0, tru = 0; for (let k = 0; k < 30; k++) { const o = M.judge(s, M.study(s, 1e4, 900 + k), 1e4, 5e-6); h += o.hit / 30; est += o.est; tru += o.caught; } near(h, M.expect(s, 1e4, 5e-6).hit, 3, 'mean hits over 30 studies'); ok(est / tru > 1.15, 'hits look stronger than they are in a study of 10,000');
}

/* ── ch7: twins, parents and children built from 60 separate genes ── */
{
  const L = 60, R = M.rng(31), A = 5.8, Cc = 1.5, E = 2.5, step = A / Math.sqrt(L / 2), geno = () => Array.from({ length: L }, () => [R() < 0.5 ? 1 : 0, R() < 0.5 ? 1 : 0]), val = g => (g.reduce((s, x) => s + x[0] + x[1], 0) - L) * step, kid = (a, b) => a.map((x, j) => [x[R() < 0.5 ? 0 : 1], b[j][R() < 0.5 ? 0 : 1]]);
  const mz = [], dz = [], po = []; for (let i = 0; i < 9000; i++) { const a = geno(), b = geno(), k1 = kid(a, b), k2 = kid(a, b), c = Cc * M.gauss(R), e = () => E * M.gauss(R); mz.push([val(k1) + c + e(), val(k1) + c + e()]); dz.push([val(k1) + c + e(), val(k2) + c + e()]); const nz = Math.sqrt(Cc * Cc + E * E); po.push([(val(a) + val(b) + nz * (M.gauss(R) + M.gauss(R))) / 2, val(k1) + nz * M.gauss(R)]); }
  const W = M.twins({}); near(M.corr(mz), W.mz, 0.015, 'identical twins, gene by gene'); near(M.corr(dz), W.dz, 0.025, 'fraternal twins, gene by gene'); near(2 * (M.corr(mz) - M.corr(dz)), W.h2, 0.05, 'twin method on simulated twins');
  const mx = M.mean(po.map(p => p[0])), my = M.mean(po.map(p => p[1])), slope = po.reduce((s, [x, y]) => s + (x - mx) * (y - my), 0) / po.reduce((s, [x]) => s + (x - mx) ** 2, 0); near(slope, W.h2, 0.04, 'slope of children on parents is the same heritability');
  ok(W.h2 > 0.69 && W.h2 < 0.84, 'default falls in the published range for male twins'); near(M.twins({ lift: 10 }).h2, W.h2, 1e-12, 'adding 10 cm to everyone'); near(M.twins({ extra: 0.05 }).est - W.h2, 0.1, 1e-9, 'bias is twice the extra similarity');
}

/* ── ch9: random people, Wray et al. 2010 and Khera et al. 2018 ── */
{
  const r2 = M.fitR2(0.03, 0.111), R = M.rng(77), T = M.Qinv(0.03); let nT = 0, sT = 0, n1 = 0, s1 = 0, all = 0; const X = Math.sqrt(r2), Y = Math.sqrt(1 - r2);
  for (let i = 0; i < 1.5e6; i++) { const g = M.gauss(R), d = X * g + Y * M.gauss(R) > T; if (d) all++; if (g > 1.281552) { nT++; if (d) sT++; } if (g > 2.326348) { n1++; if (d) s1++; } }
  near(s1 / n1, 0.111, 0.008, 'top hundredth, from random people'); near(sT / all, M.overBand(r2, 0.03, 0.9, 1) * 0.1 / 0.03, 0.01, 'share of patients in the top tenth'); near(all / 1.5e6, 0.03, 0.0006, 'overall 3%');
  for (const [h, K] of [[0.07, 0.03], [0.2, 0.01], [0.4, 0.1]]) { // equation of Wray et al. 2010 for the area under the curve
    const t = M.Qinv(K), z = M.phi(t), i = z / K, v = -i * K / (1 - K), wray = M.cdf((i - v) * h / Math.sqrt(h * (1 - h * i * (i - t) + (1 - h * v * (v - t))))); near(M.auc(h, K), wray, 0.012, `area under the curve, score ${h}, frequency ${K}`); }
  const cs = M.caseMedian(r2, 0.03) * 100, ct = M.caseMedian(r2, 0.03, false) * 100; near(cs, M.CAD.cases, 4, 'median rank of patients in Khera et al.'); near(ct, M.CAD.controls, 1, 'median rank of people without the disease in Khera et al.');
  const lo = M.overBand(r2, 0.03, 0, 0.01); ok(lo < M.CAD.low && lo > M.CAD.low / 3, 'the model is too low at the bottom, as the page says');
  { // the other fit, checked on random people: match the lowest hundredth and the highest falls well short of 11.1%
    const q2 = M.fitLow(0.03, 0.008), G = M.rng(78), u = Math.sqrt(q2), w = Math.sqrt(1 - q2); let nl = 0, sl = 0, nh = 0, sh = 0, st = 0, a = 0;
    for (let i = 0; i < 3e6; i++) { const g = M.gauss(G), d = u * g + w * M.gauss(G) > T; if (d) a++; if (g < -2.326348) { nl++; if (d) sl++; } if (g > 2.326348) { nh++; if (d) sh++; } if (g > 1.281552 && d) st++; }
    near(sl / nl, 0.008, 0.0016, 'lowest hundredth under the second fit, from random people'); near(sh / nh, Number(B['ch9.toplow']) / 100, 0.005, 'highest hundredth under the second fit, from random people'); near(st / a * 100, Number(B['ch9.tenthlow']), 1.2, 'top tenth under the second fit, from random people');
    ok(q2 < r2 * 0.6 && sh / nh < 0.09, 'no single accuracy fits both ends');
  }
}

/* ── the text ── */
const src = l => fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8'), zh = src('zh'), en = src('en');
for (const [l, s] of [['zh', zh], ['en', en]]) {
  for (const k in B) ok(s.includes(`{=${k}}`), `${l} uses ${k}`);
  ok((s.match(/\{=([\w.]+)\}/g) || []).every(x => x.slice(2, -1) in B), `${l}: every bound number exists`);
  for (const x of ['12,111', '20,162', '3,150', '14,000', '6,800', 'NM_000518.5', M.codons(M.template(M.HBB)).join(' ')]) ok(s.includes(x), `${l} keeps ${x}`);
}
ok(!/[\u4e00-\u9fff]/.test(en), 'no Chinese in the English source');
{ // figures drawn to scale
  const f = k => fs.readFileSync(path.join(DIR, 'figures', k + '.html'), 'utf8'), pc = s => [...s.matchAll(/>(\d+(?:–\d+)?)%</g)].map(m => m[1]);
  ok(pc(f('dg-drop')).join() === [1, 1.6, 1.7, 2.5, 4.9].map(x => Math.round(100 / x)).join(), 'Figure 9 follows the published factors'); ok(pc(f('dg-steps')).join() === '88,69–84,71,55,40', 'Figure 7 figures');
}
if (fails.length) { console.error(fails.map(x => 'FAIL ' + x).join('\n')); console.log(`${n - fails.length}/${n} model checks passed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
