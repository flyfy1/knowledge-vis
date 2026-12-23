'use strict';
// Genetics & probability core checks. Author: Claude Code (claude-opus-5-5), 2026-11-09. Moved here with the page and extended on 2026-12-24 (claude-opus-5-6).
// Pins every numeric claim the page makes; run with `node tests/core.cjs`.
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const dir = path.resolve(__dirname, '..');
const M = require(path.join(dir, 'model.js'));
const STRINGS = require(path.join(dir, 'i18n.js')).STR;
const Z = STRINGS.zh, E = STRINGS.en;
const app = fs.readFileSync(path.join(dir, 'app.js'), 'utf8'), html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`);
let checks = 0; const ok = (c, m) => { assert.ok(c, m); checks++; };
// both languages of a key contain each piece of text
const says = (key, ...parts) => { for (const [l, T] of [['zh', Z], ['en', E]]) for (const p of parts) ok(T[key] && T[key].includes(p), `${l} ${key} says ${p}`); };
const line = name => app.match(new RegExp('^const ' + name + ' = [^\\n]+', 'm'))[0].replace('const ' + name + ' = ', '').replace(/;$/, '');
const fmt = eval(line('fmt'));
const pct = (p, d = 1) => fmt(p * 100, d) + '%';
const small = eval(line('small'));
const pctBar = eval(line('pctBar'));
ok(fmt(90, 0) === '90' && fmt(50, 0) === '50' && fmt(42.1875, 1) === '42.2' && fmt(25, 1) === '25', 'fmt trims only decimal zeros');

// ---- segregation ----
ok(M.gameteProbs('AA').A === 1 && M.gameteProbs('Aa').A === 0.5 && M.gameteProbs('Aa').a === 0.5 && M.gameteProbs('aa').a === 1, 'gamete probabilities');
{ const r = M.rng(11); let a = 0; for (let i = 0; i < 2000; i++) if (M.drawGamete('Aa', r) === 'A') a++; near(a / 2000, 0.5, 0.03, 'Aa share settles near 1/2 over the 2000-gamete cap'); }
{ const seed = +app.match(/seq: \[\], rand: M\.rng\((\d+)\)/)[1], r = M.rng(seed), first = Array.from({ length: 5 }, () => M.drawGamete('Aa', r)); ok(new Set(first).size === 2, 's0hint: a few single gametes show both letters'); }
{ const r = M.rng(5); for (let i = 0; i < 200; i++) { ok(M.drawGamete('AA', r) === 'A' && M.drawGamete('aa', r) === 'a', 'homozygotes give one allele'); } }
ok(/const CAP0 = 2000;/.test(app), 'gamete cap');

// ---- one gene: the Punnett square ----
const G = ['AA', 'Aa', 'aa'];
for (const g1 of G) for (const g2 of G) {
  const X = M.cross(g1, g2);
  near(X.geno.AA.v + X.geno.Aa.v + X.geno.aa.v, 1, 1e-12, 'genotypes sum to 1');
  near(X.dom.v + X.rec.v, 1, 1e-12, 'phenotypes sum to 1');
  near(X.dom.v, X.geno.AA.v + X.geno.Aa.v, 1e-12, 'dominance pools AA + Aa');
  for (const k of G) ok(Number.isInteger(X.geno[k].v * 4), 'whole cells');
  // cross is symmetric in the two parents
  const Y = M.cross(g2, g1); for (const k of G) ok(X.geno[k].v === Y.geno[k].v, 'symmetric');
}
{ const X = M.cross('Aa', 'Aa'); ok(M.fstr(X.geno.AA) === '1/4' && M.fstr(X.geno.Aa) === '1/2' && M.fstr(X.geno.aa) === '1/4' && M.fstr(X.dom) === '3/4' && M.fstr(X.rec) === '1/4', '1:2:1 and 3:1'); }
{ const X = M.cross('Aa', 'aa'); ok(M.fstr(X.geno.Aa) === '1/2' && M.fstr(X.geno.aa) === '1/2' && M.fstr(X.dom) === '1/2', 'test cross 1:1'); }
{ const X = M.cross('AA', 'aa'); ok(M.fstr(X.geno.Aa) === '1' && M.fstr(X.dom) === '1', 'AA × aa all Aa, all purple'); }
says('x1p1', '1:2:1', '3:1'); says('x1p2', '705', '224', (705 / 224).toFixed(2) + ':1', '5,474', '1,850', (5474 / 1850).toFixed(2) + ':1');

// ---- a small batch: the binomial ----
for (let n = 1; n <= 12; n++) {
  const p = M.binomPMF(n, 0.25);
  near(p.reduce((a, b) => a + b, 0), 1, 1e-12, 'pmf sums to 1');
  near(p.reduce((a, v, k) => a + k * v, 0), n / 4, 1e-12, 'mean n/4');
  near(p[0], Math.pow(0.75, n), 1e-12, 'P(0) = (3/4)^n'); near(p[n], Math.pow(0.25, n), 1e-12, 'P(n) = (1/4)^n');
  // a chance that is not zero is never shown as 0%
  p.forEach(v => ok(pctBar(v) !== '0%' && (v >= 0.0005 || pctBar(v) === '<0.1%'), 'small chance shown as <0.1%'));
  ok(M.modes(p).join() === (n % 4 === 3 ? [(n + 1) / 4 - 1, (n + 1) / 4].join() : String(Math.floor((n + 1) / 4))), 'most likely counts, ties included, n = ' + n);
}
ok(pct(Math.pow(0.25, 5)) === '0.1%' && small(Math.pow(0.25, 6)) && !small(0) && /not zero/.test(app), 'the limit of "less than 0.1%"');
ok(Z.tiny === '不到 0.1%' && E.tiny === 'less than 0.1%', 'words for a tiny chance');
const p4 = M.binomPMF(4, 0.25), p8 = M.binomPMF(8, 0.25), p12 = M.binomPMF(12, 0.25);
ok(pct(p4[1]) === '42.2%' && pct(p8[2]) === '31.1%' && pct(p12[3]) === '25.8%' && pct(p4[0]) === '31.6%' && pct(p8[0]) === '10%' && pct(p12[0]) === '3.2%', 'exactly a quarter and none at all, n = 4, 8, 12');
ok(p4[1] < 0.5, 'x5p1: exactly 3:1 less than half the time'); ok(p12[3] < p4[1] && p12[0] < p4[0], 's2hint: both less likely at n = 12');
{ const sd = n => Math.sqrt(0.25 * 0.75 / n); ok(sd(12) < sd(4), 's2hint: the share is steadier'); }
{ const r = M.rng(77); for (const n of [4, 12]) { let s = 0; const F = 20000; for (let i = 0; i < F; i++) s += M.family(n, r); near(s / F, n / 4, 0.03, 'simulated mean n/4 for n=' + n); } }
ok(html.includes('id="n2" data-step="5" type="range" min="1" max="12" step="1" value="4"'), 'n slider 1 to 12, default 4');

// ---- listing gametes ----
{ const f = fs.readFileSync(path.join(dir, 'figures/step6-2.html'), 'utf8');
  const rows = [...f.matchAll(/<tr><td>(\w+)<\/td><td>(\d)<\/td><td>(\d)<\/td><td>([^<]+)<\/td><\/tr>/g)].map(r => r.slice(1)); ok(rows.length === 4, 'four examples');
  for (const [g, n, kinds, list] of rows) { const het = g.match(/../g).filter(p => p[0] !== p[1]).length, L = M.listGametes(g); ok(het === +n && 2 ** het === +kinds && L.length === +kinds && L.join(', ') === list, 'gametes of ' + g); } }

// ---- two genes: 16 cells agree with the product rule for all nine crosses ----
for (const A of M.CROSSES_A) for (const B of M.CROSSES_B) {
  const p1 = { A: A[0], B: B[0] }, p2 = { A: A[1], B: B[1] }, D = M.dihybrid(p1, p2), PR = M.productRule(p1, p2);
  ok(D.cells.length === 16, '16 cells');
  for (const k of M.PHENO) near(D.prob[k].v, PR[k].v, 1e-12, `16 cells = product rule ${A}${B} ${k}`);
  near(M.PHENO.reduce((s, k) => s + D.prob[k].v, 0), 1, 1e-12, 'sums to 1');
}
const counts = (a, b) => { const D = M.dihybrid({ A: a.slice(0, 2), B: a.slice(2) }, { A: b.slice(0, 2), B: b.slice(2) }); const c = M.PHENO.map(k => D.count[k]), g = c.reduce((x, y) => { while (y) [x, y] = [y, x % y]; return x; }); return { ratio: c.map(v => v / g).join(':'), kinds: new Set(D.cells.map(q => q.gA + q.gB)).size, D }; };
ok(counts('AaBb', 'AaBb').ratio === '9:3:3:1' && counts('AaBb', 'aaBb').ratio === '3:1:3:1' && counts('AaBb', 'aabb').ratio === '1:1:1:1', 'two-gene ratios');
says('x2p1', '9/16', '3/16', '1/16'); says('s3hint', '3:1:3:1');
{ const obs = [315, 108, 101, 32], tot = obs.reduce((a, b) => a + b, 0); ok(tot === 556, "Mendel's 556 seeds"); says('x2p2', ...obs.map(String), '556', ...[9, 3, 1].map(k => String(Math.round(tot * k / 16)))); }

// ---- linkage ----
for (let i = 0; i <= 50; i++) {
  const r = i / 100, tc = M.testcross(r), sl = M.selfLinked(r);
  near(Object.values(tc).reduce((a, b) => a + b, 0), 1, 1e-12, 'test cross sums to 1');
  near(Object.values(sl).reduce((a, b) => a + b, 0), 1, 1e-12, 'self sums to 1');
  near(tc.Ab + tc.aB, r, 1e-12, 'recombinant share = r');
  if (i) { const prev = M.testcross((i - 1) / 100); ok(tc.AB < prev.AB && tc.Ab > prev.Ab, 'parental bars shrink as r grows'); ok(sl.AB < M.selfLinked((i - 1) / 100).AB, 'self AB falls as r grows'); }
  // axis ranges hold every bar and the number above it
  ok(Math.max(...Object.values(tc)) <= 0.5 + 1e-12 && Math.max(...Object.values(sl)) <= 0.75 + 1e-12, 'bars fit the axis');
}
{ const tc = M.testcross(0.5), D = M.dihybrid({ A: 'Aa', B: 'Bb' }, { A: 'aa', B: 'bb' }); for (const k of M.PHENO) near(tc[k], D.prob[k].v, 1e-12, 'r = 50% test cross = 1:1:1:1'); }
{ const sl = M.selfLinked(0.5); near(sl.AB, 0.5625, 1e-12, '56.25%'); near(sl.Ab, 0.1875, 1e-12, '18.75%'); near(sl.aB, 0.1875, 1e-12, '18.75%'); near(sl.ab, 0.0625, 1e-12, '6.25%'); says('s4readout', '56.25%', '18.75%', '6.25%'); }
{ const sl = M.selfLinked(0); near(sl.AB, 0.75, 1e-12, 'self r=0 3/4'); near(sl.ab, 0.25, 1e-12, 'self r=0 1/4'); near(sl.Ab + sl.aB, 0, 1e-12, 'no recombinants at r = 0'); says('s4hint', '75%', '25%'); }
{ const g = M.linkedGametes(0.2); near(g.AB, 0.4, 1e-12, 'x7p2: 40%'); near(g.AB ** 2, 0.16, 1e-12, 'x7p2: 16%'); says('x7p2', '40% × 40% = 16%', '17%', '1912'); }

// ---- test cross ----
{ const rnd = M.rng(9); for (const r of [0.1, 0.2, 0.3, 0.5]) { let s = 0, s2 = 0; const R = 400; for (let i = 0; i < R; i++) { const c = M.simulateTestcross(r, 200, rnd), e = (c.Ab + c.aB) / 200; s += e; s2 += e * e; } const m = s / R, sd = Math.sqrt(s2 / R - m * m); near(m, r, 0.01, 'estimate unbiased r=' + r); ok(sd < 0.04, 'estimate scatter a few percent'); } }
for (const v of [0, 1]) { const c = M.simulateTestcross(v / 2, 200, M.rng(3)); ok(Object.values(c).reduce((a, b) => a + b, 0) === 200, '200 offspring'); if (!v) ok(c.Ab + c.aB === 0, 'r = 0: no recombinant'); }
ok(Math.pow(M.cross('Aa', 'aa').dom.v, 5) === 1 / 32 && Math.round(100 / 32) === 3, 'five purple in a row from Aa: 1/32, about 3%'); says('x8p2', '1/32', '3%');

// ---- from phenotype to genotype ----
ok(M.fstr(M.conditional('dom', 'Aa').p) === '2/3' && M.fstr(M.conditional('dom', 'AA').p) === '1/3' && M.fstr(M.conditional('dom', 'aa').p) === '0', 'P(·|purple)');
ok(M.fstr(M.conditional('none', 'Aa').p) === '1/2' && M.fstr(M.conditional('none', 'AA').p) === '1/4', 'no evidence');
ok(M.fstr(M.conditional('rec', 'aa').p) === '1' && M.conditional('rec', 'aa').kept === 1, 'white → aa');
for (const e of ['none', 'dom', 'rec']) near(G.reduce((s, g) => s + M.conditional(e, g).p.v, 0), 1, 1e-12, 'conditional sums to 1');
ok(M.fstr(M.nextGeneration('aa').sum) === '1/3' && M.fstr(M.nextGeneration('Aa').sum) === '1/6', 'next generation 1/3 and 1/6; the chance halves (s5hint2)');
near(M.nextGeneration('aa').total, 1 / 3, 1e-12, 'float total agrees');
ok(193 + 372 === 565 && (100 * 372 / 565).toFixed(1) === '65.8', "Mendel's 565 plants"); says('x3p2', '565', '193', '372', '65.8%');

// ---- ratio table and examples ----
{ const f = fs.readFileSync(path.join(dir, 'figures/step9-2.html'), 'utf8'); ok((f.match(/<tr><td>/g) || []).length === 9, 'nine crosses');
  const one = { 4: ['Aa', 'Aa'], 5: ['Aa', 'aa'], 2: ['AA', 'Aa'] };
  ok(M.cross(...one[4]).keys.map(k => M.cross(...one[4]).geno[k].v * 4).join(':') === '1:2:1' && M.cross(...one[5]).dom.v === 0.5 && M.cross(...one[2]).geno.AA.v === 0.5 && M.cross(...one[2]).dom.v === 1, 'one-gene rows');
  for (const [i, b] of [[7, 'AaBb'], [8, 'aaBb'], [9, 'aabb']]) { const c = counts('AaBb', b); says(`rt${i}c`, c.ratio); says(`rt${i}b`, String(c.kinds)); ok(f.includes(`<td>AaBb × ${b}</td>`), 'row ' + b); } }
ok(M.fstr(counts('AaBb', 'aaBb').D.prob.ab) === '1/8', 'example 1'); says('x9p3', '1/8');
near(27 / 64, 0.42, 0.005, 'example 2'); says('x9p5', '1/64', '27/64', '42%');
near(1 - 0.75 ** 2, 7 / 16, 1e-12, 'example 3'); near(7 / 16, 0.44, 0.005, '44%'); says('x9p7', '9/16', '7/16', '44%');

// ---- quiz: right answers, and not printed above it ----
{ const ans = Object.fromEntries([...html.matchAll(/data-q="(q\d)" data-answer="(\w)"/g)].map(m => [m[1], m[2]])); ok(Object.keys(ans).length === 3, 'three questions');
  ok(M.listGametes('AaBBCcDd').length === 8 && E['q1' + ans.q1] === '8 kinds' && Z['q1' + ans.q1] === '8 种', 'q1');
  ok(M.cross('Aa', 'aa').rec.v === 0.5 && E['q2' + ans.q2] === '1/2' && Z['q2' + ans.q2] === '1/2' && E.q2c === '1/' + 2 ** 4, 'q2');
  ok(44 + 6 + 6 + 44 === 100 && E['q3' + ans.q3] === '12%' && Z['q3' + ans.q3] === '12%', 'q3');
  for (const T of [Z, E]) for (const [k, v] of Object.entries(T)) if (!/^q\d/.test(k)) ok(!/AaBBCcDd|\b12%|\b44 |have no memory|没有记忆/.test(v), 'no quiz answer in ' + k); }

// ---- bilingual parity ----
const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
assert.deepEqual(zk, ek, 'zh/en key sets match'); checks++;
const ph = s => (s.match(/\{[a-zA-Z0-9]+\}/g) || []).sort().join();
for (const k of zk) { assert.equal(ph(Z[k]), ph(E[k]), 'placeholders for ' + k); checks++; }
const NEUTRAL = new Set(['rt7c', 'rt8c', 'rt9c', 'q2a', 'q2c', 'q3a', 'q3b', 'q3c', 'nav2', 'k2']);
for (const k of zk) ok(NEUTRAL.has(k) || Z[k] !== E[k], 'zh text differs from en for ' + k);
for (const l of ['zh', 'en']) ok(STRINGS[l].foot.includes('claude-opus-5-5') && STRINGS[l].foot.includes('claude-opus-5-6'), 'footer names both models');
for (const l of ['zh', 'en']) for (const [k, v] of Object.entries(STRINGS[l])) ok(!/上图|下图|上面的图|下面的图|左图|右图|upper chart|lower chart|top chart|bottom chart|左边的图|右边的图|left panel|right panel|left chart|right chart|on the left|on the right/i.test(v), 'no left/right figure references in ' + k);

// ---- keys and controls ----
for (const m of html.matchAll(/data-i18n(?:-html|-aria)?="([^"]+)"/g)) ok(Z[m[1]] !== undefined, 'missing key ' + m[1]);
for (const m of app.matchAll(/\bt\('([A-Za-z0-9_]+)'(?!\s*\+)/g)) ok(Z[m[1]] !== undefined, 'app key ' + m[1]);
for (const k of M.PHENO) ok(Z['ph' + k] && E['ph' + k], 'phenotype name ' + k);
for (const id of ['g0AA', 'g0Aa', 'g0aa', 'one0', 'fifty0', 'clear0', 'pa1Aa', 'pb1aa', 'n2', 'sim2', 'clear2', 'xa0', 'xb2', 'r4', 'r6', 'sim6', 'clear6', 'ev0', 'ev1', 'ev2', 'tgAA', 'tgAa', 'tgaa', 'ptaa', 'ptAa']) ok(html.includes(`id="${id}"`), 'control ' + id);

// ---- anchors and links ----
// what other pages link to keeps its subject: 0 where alleles come from, 1 Punnett square, 2 two traits multiply, 3 phenotype to genotype, 4 check
const h2 = n => html.match(new RegExp(`id="step${n}"[\\s\\S]*?<h2[^>]*>([^<]*)`))[1];
[[0, '等位基因从哪里来'], [1, '庞纳特方格'], [2, '两对基因'], [3, '倒推'], [4, '自测'], [5, '四个后代'], [6, '全部配子'], [7, '连锁'], [8, '测交'], [9, '例题'], [10, '常见问题']].forEach(([n, s]) => ok(h2(n).includes(s), `step${n} is about ${s}`));
ok([...html.matchAll(/<section[^>]* id="step(\d+)"/g)].map(m => m[1]).join() === '0,1,5,6,2,7,8,3,9,10,4', 'reading order');
const hrefs = [...html.matchAll(/href="([^"]+#(?:step|ch)\d+)"/g)].map(m => m[1]);
for (const l of ['zh', 'en']) for (const v of Object.values(STRINGS[l])) for (const m of v.matchAll(/href="([^"]+#(?:step|ch)\d+)"/g)) hrefs.push(m[1]);
for (const h of new Set(hrefs)) {
  const [rel, anchor] = h.split('#'), target = path.join(dir, rel, 'index.html');
  ok(fs.existsSync(target), 'link target ' + h);
  ok(fs.readFileSync(target, 'utf8').includes(`id="${anchor}"`), 'anchor ' + h);
}
for (let i = 0; i <= 10; i++) ok(html.includes(`id="step${i}"`) && html.includes(`href="#step${i}"`), 'step ' + i);

console.log(`PASS genetics-probability core: ${checks} checks · ${zk.length} bilingual keys · ${new Set(hrefs).size} deep links`);
