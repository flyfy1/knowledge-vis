'use strict';
// Pins the page's models against closed forms, enumeration, brute force and Monte Carlo, and the prose numbers
// ({=…} bindings and the literal source numbers the prose quotes) against independent recomputation. Also: copy
// parity, no hand-typed Chinese in index.html, literal keys used by app.js exist, registry anchors exist, reserved
// aliases not taken, no alias collides with a live page or the two sibling drafts.
// Run: node childhood/learning/how-children-learn-to-talk/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
const ZMD = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8');
const EMD = fs.readFileSync(path.join(DIR, 'content.en.md'), 'utf8');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eq = (name, key, want) => ok(name, B[key] === want, `${key} = ${B[key]}, expected ${want}`);
const has = (name, s) => ok(name, ZMD.includes(s), s);

/* helpers */
{
  near('Phi(1.96)', M.Phi(1.96), 0.9750021, 2e-7);
  near('PhiInv(0.9)', M.PhiInv(0.9), 1.2815516, 1e-6);
}

/* ch1: transitional probabilities and segmentation */
{
  for (const k of [3, 4, 5, 6]) {
    const tp = M.tpByEnumeration(k), x = M.tpExact(k);
    const within = M.WORDS.slice(0, k).flatMap(w => [w[0] + '|' + w[1], w[1] + '|' + w[2]]);
    ok(`n=${k}: within-word TP 1 by enumeration`, within.every(key => Math.abs(tp[key] - 1) < 1e-12));
    const across = Object.keys(tp).filter(key => !within.includes(key));
    ok(`n=${k}: every across-word TP = 1/(n−1)`, across.length === k * (k - 1) && across.every(key => Math.abs(tp[key] - x.across) < 1e-12));
  }
  // empirical TPs converge to the exact values on a long stream
  { const R = M.runStream(4, 4000, 7), w = [], a = []; R.tp.forEach((v, i) => ((i + 1) % 3 === 0 ? a : w).push(v));
    near('long stream: mean within-word TP', w.reduce((s, x) => s + x, 0) / w.length, 1, 1e-12);
    near('long stream: mean across-word TP ≈ 1/3', a.reduce((s, x) => s + x, 0) / a.length, 1 / 3, 0.01); }
  // no immediate repeats, and with two words the stream alternates and nothing can be cut
  { const s = M.wordSeq(4, 500, 9); ok('no word follows itself', s.every((w, i) => i === 0 || w !== s[i - 1])); }
  { let any = 0; for (let sd = 1; sd <= 50; sd++) any += M.runStream(2, 40, sd).hits; ok('two words: no boundary found', any === 0); }
  { let fc = 0; for (let sd = 1; sd <= 300; sd++) fc += M.runStream(4, 30, sd).falseCuts; ok('four words: no false cuts over 300 streams', fc === 0, fc); }
  // a learner that has heard everything finds every boundary
  { const R = M.runStream(4, 180, 1); ok('Saffran-length stream (180 words): recall 1', R.recall === 1, R.recall); ok('all four words found', R.correctWords === 4); }
  // recall curve: brute force over 120 seeds equals the binding, and it rises with listening
  { let s = 0; for (let k = 1; k <= 120; k++) s += M.runStream(4, 10, 1000 + k).recall;
    eq('ch1.r10', 'ch1.r10', M.fmt(s / 120 * 100, 0) + '%'); }
  ok('recall rises: 5 < 10 < 20 words', M.meanRecall(4, 5, 120) < M.meanRecall(4, 10, 120) && M.meanRecall(4, 10, 120) < M.meanRecall(4, 20, 120));
  ok('45 words: essentially all boundaries', M.meanRecall(4, 45, 120) > 0.99);
  eq('ch1.ac', 'ch1.ac', '0.33'); eq('dg.stream.ac', 'dg.stream.ac', '0.33');
  eq('45 words at Saffran speed (1.5 per second) = 30 s', 'ch1.s45', '30');
  has('Saffran 1996 prose', '只有四个“词”'); has('Black & Bergmann', '20 篇论文、68 个效应量、1,454 个婴儿');
}

/* ch3: parallel learning */
{
  // the fit: least squares of 680·Φ on the fitted Wordbank medians is a minimum (no better point nearby)
  const R = M.WB.en.rows, sse = (mu, s) => R.reduce((a, r) => a + Math.pow(680 * M.Phi((r[0] - mu) / s) - r[4], 2), 0);
  const base = sse(M.FIT.mu, M.FIT.s);
  ok('McMurray fit is a local least-squares minimum', [[0.05, 0], [-0.05, 0], [0, 0.05], [0, -0.05]].every(([a, b]) => sse(M.FIT.mu + a, M.FIT.s + b) >= base - 1e-6));
  near('fit centre ≈ 25.6 months', M.FIT.mu, 25.6, 0.05); near('fit spread ≈ 5.37 months', M.FIT.s, 5.37, 0.05);
  // rate = derivative of vocab (numerical)
  for (const sh of ['normal', 'uniform', 'easy']) for (const tt of [16, 20, 24]) { const P = { shape: sh }, h = 1e-4; near(`${sh}: rate = d vocab/dt at ${tt}`, M.rate(P, tt), (M.vocab(P, tt + h) - M.vocab(P, tt - h)) / (2 * h), 1e-3); }
  // the three shapes share onset and median
  for (const sh of ['uniform', 'easy']) { near(`${sh}: median at mu`, M.cdf(sh, M.FIT.mu, M.FIT.mu, M.FIT.s), 0.5, 1e-9); near(`${sh}: zero at onset`, M.cdf(sh, M.FIT.mu - 2 * M.FIT.s, M.FIT.mu, M.FIT.s), 0, 1e-9); }
  ok('normal accelerates 16 → 24', M.rate({ shape: 'normal' }, 24) > 4 * M.rate({ shape: 'normal' }, 16));
  near('uniform: constant rate', M.rate({ shape: 'uniform' }, 24) - M.rate({ shape: 'uniform' }, 16), 0, 1e-9);
  ok('easy decelerates', M.rate({ shape: 'easy' }, 24) < M.rate({ shape: 'easy' }, 16));
  eq('ch3.r16', 'ch3.r16', '10'); eq('ch3.r24', 'ch3.r24', '48'); eq('ch3.x', 'ch3.x', '4.7');
  eq('ch3.mu', 'ch3.mu', '25.6'); eq('ch3.sd', 'ch3.sd', '5.4');
  // Monte Carlo: a population of 680 sampled thresholds tracks the closed form
  { const r = M.rng(5); let k = 0; const N = 200000; for (let i = 0; i < N; i++) if (M.FIT.mu + M.FIT.s * M.gauss(r) <= 24) k++; near('Monte Carlo vocab(24)', 680 * k / N, M.vocab({}, 24), 2); }
}

/* ch4: Wordbank curves */
{
  // curves are monotone in age and ordered across percentiles
  for (const L of ['en', 'zh', 'tw']) {
    const rows = M.WB[L].rows; ok(`${L}: 15 months`, rows.length === 15);
    ok(`${L}: percentiles ordered`, rows.every(r => r[2] <= r[3] && r[3] <= r[4] && r[4] <= r[5] && r[5] <= r[6]));
    ok(`${L}: each percentile rises with age`, [2, 3, 4, 5, 6].every(j => rows.every((r, i) => i === 0 || r[j] >= rows[i - 1][j])));
    ok(`${L}: rows equal the curves`, rows.every(r => [0, 1, 2, 3, 4].every(i => r[i + 2] === Math.round(M.wbCurve(L, i, r[0])))));
  }
  eq('ch4.en10 = 46', 'ch4.en10', '46'); eq('ch4.en90 = 532', 'ch4.en90', '532'); eq('ch4.en50 = 256', 'ch4.en50', '256');
  eq('ch4.zh50 = 607', 'ch4.zh50', '607'); eq('ch4.tw50 = 220', 'ch4.tw50', '220'); eq('ch4.enx', 'ch4.enx', '12');
  eq('ch4.u50', 'ch4.u50', '11.8%'); eq('ch4.sexd', 'ch4.sexd', '0.26'); eq('ch4.sexr2', 'ch4.sexr2', '1.5%');
  // percentileOf: on the curve points exactly, and linear between
  { const r = M.wbRow('en', 24); ok('percentileOf hits the median', Math.abs(M.percentileOf('en', 24, r[4]).p - 50) < 1e-9); ok('below p10', M.percentileOf('en', 24, r[2] - 1).band === 'below'); ok('above p90', M.percentileOf('en', 24, r[6] + 1).band === 'above'); }
  has('Wordbank size', '104,106 个孩子的 120,878 份表'); has('Dale 2003', '44.1%'); has('CDC 2022', '至少 75% 的孩子');
}

/* ch5: directed vs overheard speech */
{
  const L = M.twoPredictors(0.57, 0.25, 0.17);
  // solve the 2×2 normal equations independently
  const det = 1 - 0.17 * 0.17, bD = (0.57 - 0.17 * 0.25) / det, bO = (0.25 - 0.17 * 0.57) / det;
  near('bD', L.bD, bD, 1e-12); near('bO', L.bO, bO, 1e-12); near('R²', L.r2, bD * 0.57 + bO * 0.25, 1e-12);
  eq('ch5.bd', 'ch5.bd', '0.54'); eq('ch5.bo', 'ch5.bo', '0.16'); eq('ch5.r2', 'ch5.r2', '35%');
  near('implied r(vocab, vocalisations) satisfies the partial r = .51', (0.57 - M.impliedRYV() * 0.41) / Math.sqrt((1 - M.impliedRYV() ** 2) * (1 - 0.41 ** 2)), 0.51, 1e-9);
  // leftAfter is the standardised partial coefficient with Z correlated k with both and r with nothing else
  { const k = 0.5, b = (0.57 - k * k) / (1 - k * k); near('leftAfter(.57, .5)', M.leftAfter(0.57, 0.5), b, 1e-12); eq('ch5.k5', 'ch5.k5', '0.43'); eq('ch5.kz', 'ch5.kz', '0.75'); near('nothing left at k = √.57', M.leftAfter(0.57, Math.sqrt(0.57)), 0, 1e-12); }
  // big samples recover the population coefficients
  { const S = M.sampleBetas(M.wfSample(200000, 11)); near('Monte Carlo bD', S.bD, L.bD, 0.01); near('Monte Carlo bO', S.bO, L.bO, 0.01); }
  // the 29-family wobble: theory (se of a standardised coefficient ≈ sqrt((1−R²)/((n−3)(1−r²)))) vs the binding
  { const W = M.wobble29(), se = Math.sqrt((1 - L.r2) / ((29 - 3) * (1 - 0.17 * 0.17)));
    near('wobble: 5th percentile ≈ bO − 1.645 se', W.lo, L.bO - 1.645 * se, 0.06); near('wobble: 95th percentile ≈ bO + 1.645 se', W.hi, L.bO + 1.645 * se, 0.06);
    near('wobble: share negative ≈ Φ(−bO/se)', W.neg, M.Phi(-L.bO / se), 0.05);
    eq('ch5.lo', 'ch5.lo', '−0.13'); eq('ch5.hi', 'ch5.hi', '0.41'); eq('ch5.neg', 'ch5.neg', '15%'); }
  // Hart & Risley arithmetic
  near('professional four-year total', M.hrTotal('p'), 2153 * 5200 * 4, 0); eq('ch5.y4p', 'ch5.y4p', '44,780,000'); eq('ch5.y4s', 'ch5.y4s', '12,810,000'); eq('ch5.gap', 'ch5.gap', '31,970,000');
  has('Hart & Risley sample', '13 个专业人员家庭、23 个工人家庭'); has('W&F range', '12,000 个词，有的只有 670 个'); has('RCT', '1.45 个对话轮次，对照组 1.02 个');
}

/* ch6: bilingual counting */
{
  for (const a of [22, 25, 30]) {
    const p = M.corePreset(a), R = M.countBoth(p), i = M.CORE.ages.indexOf(a);
    ok(`Core ${a}: total = published total`, R.total === M.CORE.total[i]); ok(`Core ${a}: conceptual = published conceptual`, R.concept === M.CORE.concept[i]);
    ok(`Core ${a}: total ≥ conceptual ≥ English`, R.total >= R.concept && R.concept >= R.eng);
  }
  // translation pairs can't exceed the smaller list
  { const R = M.countBoth({ age: 24, eng: 50, other: 20, both: 99 }); ok('pairs clamped to the smaller list', R.both === 20 && R.concept === 50); }
  eq('ch6.pe', 'ch6.pe', '26'); eq('ch6.pt', 'ch6.pt', '62'); eq('ch6.pc', 'ch6.pc', '39'); eq('ch6.pm', 'ch6.pm', '50');
  eq('ch6.chance', 'ch6.chance', M.fmt(381 * 199 / 680, 0)); eq('ch6.pairs', 'ch6.pairs', '117');
  has('Core 30-month numbers', '381 个，总词汇 580 个'); has('Hoff 2012', '约 21 个百分位');
}

/* ch9: overlap (brute force on a grid) */
{
  const d = 0.5, h = 1e-3; let o = 0; for (let x = -10; x < 10; x += h) o += Math.min(M.phi(x), M.phi(x - d)) * h;
  near('overlap by integration', M.overlap(d).ovl, o, 1e-4);
  { const r = M.rng(8); let w = 0; const N = 200000; for (let i = 0; i < N; i++) if (M.gauss(r) + d > M.gauss(r)) w++; near('probability of superiority by simulation', M.overlap(d).ps, w / N, 0.005); }
  eq('ch9.sexo', 'ch9.sexo', '90%'); eq('ch9.sexp', 'ch9.sexp', '57%'); eq('ch9.noblep', 'ch9.noblep', '55%'); eq('ch9.coachp', 'ch9.coachp', '71%');
  has('Noble 2019', '54 项研究、5,569 个孩子'); has('ManyBabies', 'd = 0.35');
}

/* static diagrams: the to-scale bars equal the model numbers */
{
  const g = require(path.join(DIR, 'tools', 'diagrams.cjs'));
  ok('twelve diagrams', Object.keys(g).length === 12);
  for (const [name, html] of Object.entries(g)) ok(`${name} matches the committed partial`, fs.readFileSync(path.join(DIR, 'figures', name + '.html'), 'utf8') === html);
  ok('Werker & Tees 11/12 drawn at 183.3 units', g['dg-narrow'].includes('width="183.3"'));
  ok('Hart & Risley professional bar 200 units', g['dg-gap'].includes('width="200"'));
  eq('dg.scale.oom', 'dg.scale.oom', '4');
}

/* copy and markup hygiene */
{
  const kz = Object.keys(Z).sort(), ke = Object.keys(E).sort();
  ok('copy keys zh = en', kz.join() === ke.join());
  if (!(PJ.languages && PJ.languages.en === 'stub')) {
    const cjk = /[㐀-鿿＀-￯]/;
    const bad = ke.filter(k => cjk.test(E[k]));
    ok('no CJK in English copy', bad.length === 0, bad.slice(0, 5).join());
    ok('no CJK in content.en.md', !cjk.test(EMD));
  }
  const { unprefill } = require(path.join(ROOT, 'scripts', 'lib', 'prefill.cjs'));
  const html = unprefill(fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'), Z);
  const leftover = (html.replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[一-鿿]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed Chinese in index.html', leftover.length === 0, leftover.slice(0, 5).join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in app.js or models.js', !/[一-鿿]/.test(app) && !/[一-鿿]/.test(fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.'));
  const missing = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key app.js uses exists', missing.length === 0, missing.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys || {})) for (const k of keys) ok(`dynamic key ${pre}.${k} exists`, Z[pre + '.' + k] != null);
  ok('page.json status live (registered 2026-12-10)', PJ.status === 'live');
  const reg = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  const idx = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  ok('every registry anchor is a chapter', reg.concepts.every(c => /^#ch\d+$/.test(c.anchor) && idx.includes(`id="${c.anchor.slice(1)}"`)));
  ok('at most six concepts plus the frontier', reg.concepts.length <= 7 && reg.concepts.filter(c => !/frontier/.test(c.id)).length <= 6);
  const banned = ['音位', '元音', '齐普夫', '敏感期', '关键期', 'phoneme', 'vowel', 'zipf', 'critical period', 'sensitive period', '转移概率', 'transitional probability', '效应量', 'effect size'];
  const all = reg.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase()));
  ok('no alias reserved for another page', banned.every(b => !all.includes(b.toLowerCase())), banned.filter(b => all.includes(b.toLowerCase())).join());
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  {
    const SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), taken = new Map();
    const own = new Set(reg.concepts.map(c => c.id));
    for (const [id, c] of Object.entries(SR.concepts)) if (!own.has(id)) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
    for (const sib of ['childhood/mind/why-children-melt-down', 'childhood/parenting/discipline-that-works']) {
      const f = path.join(ROOT, sib, 'REGISTRY.json');
      if (fs.existsSync(f)) for (const c of JSON.parse(fs.readFileSync(f, 'utf8')).concepts) for (const a of [...c.aliases.zh, ...c.aliases.en]) taken.set(a.toLowerCase(), sib + ':' + c.id);
    }
    const clash = all.filter(a => taken.has(a));
    ok('no alias collides with a live page or a sibling draft', clash.length === 0, clash.map(a => a + '←' + taken.get(a)).join());
  }
  // the must-link list of the series brief, as links in both languages
  for (const t of ['phonemes', 'vowel-space', 'why-a-few-words-do-most-of-the-work#ch1', 'why-a-few-words-do-most-of-the-work#ch2', 'markov-chains#step3', 'entropy#step2', 'bayes-updating#step0', 'bayes-updating#step1', 'binomial-normal#step3', 'how-we-know-what-causes-what#ch1', 'how-we-know-what-causes-what#ch6', 'why-we-forget#ch3', 'why-we-choose-badly#ch7'])
    ok('links ' + t, ZMD.includes('[[' + t) && EMD.includes('[[' + t));
  ok('medical disclaimer in both languages', ZMD.includes('这不是医疗建议') && /not medical advice/i.test(EMD));
}

console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
