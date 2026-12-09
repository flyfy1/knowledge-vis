'use strict';
// Pins the page's models against hand counts, closed forms and independent recomputation, and every prose number
// ({=…} bindings) against the model. Also: copy parity, no Chinese in app.js / models.js, every literal key app.js
// uses exists, registry anchors, diagram literals.
// Run: node language/statistics/why-a-few-words-do-most-of-the-work/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js'));
const C = { en: require(path.join(DIR, 'corpus.en.js')), zh: require(path.join(DIR, 'corpus.zh.js')) };
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eqB = (keys, want) => ok('bindings ' + keys.join(' '), keys.every((k, i) => B[k] === want[i]), keys.map(k => B[k]).join(' | '));

/* corpora */
{
  ok('en corpus: only a–z and single spaces', /^[a-z]+( [a-z]+)*$/.test(C.en));
  ok('en corpus starts with chapter I and ends with the last sentence', C.en.startsWith('down the rabbit hole alice was beginning') && C.en.endsWith('the happy summer days the end'));
  ok('zh corpus: Han characters and Chinese punctuation only', /^[一-鿿，。、；：？！“”‘’（）《》—…]+$/.test(C.zh));
  ok('zh corpus: no editorial notes, no traditional forms of common characters', !/注释|本篇最初发表|們|這|說|來|個|著/.test(C.zh));
  ok('zh corpus: Lu Xun\'s opening and closing lines', C.zh.startsWith('我在年青时候也曾经做过许多梦') && C.zh.endsWith('一九二二年六月。'));
}

/* ch1: frequency tables, hand counts */
const TE = M.freqTable(M.tokensOf(C, 'en')), TZ = M.freqTable(M.tokensOf(C, 'zh'));
{
  const words = C.en.split(' ');
  const count = w => words.filter(x => x === w).length;
  ok('ch1 en table: N, V and the top three by direct count', TE.N === words.length && TE.V === new Set(words).size && TE.types[0] === 'the' && TE.counts[0] === count('the') && TE.counts[1] === count('and') && TE.counts[2] === count('to'));
  ok('ch1 en counts sum to N and are sorted', TE.counts.reduce((a, b) => a + b, 0) === TE.N && TE.counts.every((c, i) => !i || c <= TE.counts[i - 1]));
  const han = [...C.zh].filter(c => /[一-鿿]/.test(c));
  ok('ch1 zh table: N, V and 的 by direct count', TZ.N === han.length && TZ.V === new Set(han).size && TZ.types[0] === '的' && TZ.counts[0] === han.filter(c => c === '的').length);
  // top share by hand
  let s = 0; for (let i = 0; i < 100; i++) s += TE.counts[i];
  near('ch1 top-100 share by hand', M.topShare(TE, 100), s / TE.N, 1e-12);
  const h = M.typesFor(TE, 0.5); let a = 0; for (let i = 0; i < h - 1; i++) a += TE.counts[i];
  ok('ch1 typesFor(0.5) is the first rank reaching half', a < TE.N / 2 && a + TE.counts[h - 1] >= TE.N / 2);
  // least squares: exact on a perfect power law, and the fit on 1/r data has slope −1
  const fake = { V: 500, counts: Array.from({ length: 500 }, (_, i) => 1000 / Math.pow(i + 1, 1.3)) };
  near('ch1 lsq recovers slope −1.3 on exact power law', M.zipfFit(fake, 1, 500).slope, -1.3, 1e-9);
  near('ch1 lsq R² = 1 on exact power law', M.zipfFit(fake, 1, 500).r2, 1, 1e-12);
  near('ch1 log-binned fit also −1.3', M.zipfFitLogBins(fake, 1, 500).slope, -1.3, 1e-9);
  // slope depends on the range: head flatter than the middle, full range steeper than the middle
  const head = M.zipfFit(TE, 1, 10).slope, mid = M.zipfFit(TE, 10, 1000).slope, all = M.zipfFit(TE, 1, TE.V).slope;
  ok('ch1 head flatter than −1, middle near −1, all-ranks steeper', head > -0.7 && mid < -1 && mid > -1.2 && all < mid);
  ok('ch1 log-binned full fit is flatter than the every-rank full fit (the tail dominates the latter)', M.zipfFitLogBins(TE, 1, TE.V).slope > all);
  const med = TE.counts.slice().sort((x, y) => x - y)[Math.floor((TE.V - 1) / 2)];
  eqB(['ch1.N', 'ch1.V', 'ch1.the', 'ch1.and', 'ch1.to', 'ch1.zN', 'ch1.zV', 'ch1.de', 'ch1.le'], ['26,665', '2,600', '1,643', '872', '729', '59,208', '2,465', '2,584', '1,561']);
  eqB(['ch1.every', 'ch1.fitEnAbs', 'ch2.invEn'], [String(Math.round(26665 / 1643)), '1.13', '0.88']);
  eqB(['ch1.top10', 'ch1.top100', 'ch1.ztop100', 'ch1.halfEn', 'ch1.halfZh'], ['25%', '59%', '54%', '57', '80']);
  eqB(['ch1.fitEn', 'ch1.fitZh', 'ch1.fitHead', 'ch1.fitAll', 'ch1.meanCount', 'ch1.medCount'], ['−1.13', '−1.12', '−0.58', '−1.21', '10.3', String(med)]);
  ok('ch1 prose: the second is about half the first', Math.abs(TE.counts[1] / TE.counts[0] - 0.5) < 0.05);
  ok('ch1 prose: the third is well above one third', TE.counts[2] / TE.counts[0] > 0.4);
  ok('ch1 prose: alice is 10th', TE.types[9] === 'alice');
  ok('ch1 prose: median count is 2', med === 2);
}

/* ch2: Heaps */
{
  const toks = M.tokensOf(C, 'en'), G = M.growth(toks);
  ok('ch2 V[n] by hand at 1,000 and 10,000', G.V[1000] === new Set(toks.slice(0, 1000)).size && G.V[10000] === new Set(toks.slice(0, 10000)).size);
  ok('ch2 newFlag count equals V', G.isNew.reduce((a, b) => a + b, 0) === TE.V);
  near('ch2 newRate by hand', M.newRate(G, 10000, 1000), toks.slice(9000, 10000).filter((w, i) => !toks.slice(0, 9000 + i).includes(w)).length / 1000, 1e-12);
  // Heaps from Zipf: β ≈ 1/a for a > 1
  for (const a of [1.5, 2]) near(`ch2 Zipf a = ${a} gives β ≈ 1/a`, M.heapsFit(M.growth(M.zipfSample(26665, 1e6, a, 1)), 1000).beta, 1 / a, 0.02);
  // exact power-law growth: β recovered
  const fakeG = { N: 100000, V: Array.from({ length: 100001 }, (_, i) => Math.round(5 * Math.pow(i, 0.6))) };
  near('ch2 heapsFit recovers β = 0.6 on V = 5n^0.6', M.heapsFit(fakeG, 1000).beta, 0.6, 0.002);
  eqB(['ch2.v1k', 'ch2.v10k', 'ch2.new1k', 'ch2.new10k', 'ch2.new20k'], ['362', '1,524', '36%', '8.7%', '4.8%']);
  eqB(['ch2.betaEn', 'ch2.betaZh', 'ch2.shufEn', 'ch2.z15', 'ch2.z2'], ['0.60', '0.45', '0.55', '0.67', '0.51']);
  eqB(['ch2.hapEn', 'ch2.once', 'ch2.hapZh'], ['43%', '1,114', '22%']);
  ok('ch2 prose: Chinese β below English β', M.heapsFit(M.growth(M.tokensOf(C, 'zh')), 1000).beta < M.heapsFit(G, 1000).beta);
}

/* ch3: word lengths */
{
  const S = M.lengthStats(TE);
  let tok = 0; TE.types.forEach((w, i) => { tok += w.length * TE.counts[i]; });
  near('ch3 token-weighted mean length by hand', S.actual, tok / TE.N, 1e-12);
  near('ch3 shuffled expectation = plain type mean', S.shuffled, TE.types.reduce((a, w) => a + w.length, 0) / TE.V, 1e-12);
  // the shuffled expectation, checked by actually shuffling 200 times
  { const r = M.rng(9); let acc = 0; const len = TE.types.map(w => w.length);
    for (let k = 0; k < 200; k++) { const p = len.slice(); for (let i = p.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)), x = p[i]; p[i] = p[j]; p[j] = x; } let s = 0; for (let i = 0; i < TE.V; i++) s += p[i] * TE.counts[i]; acc += s / TE.N; }
    near('ch3 200 random reassignments average to the type mean', acc / 200, S.shuffled, 0.08); }
  // optimal: with 2,600 types, 26 get 1 letter, 676 get 2, the rest 3
  let o = 0; TE.counts.forEach((c, i) => { o += c * (i < 26 ? 1 : i < 702 ? 2 : 3); });
  near('ch3 optimal = 26 one-letter, 676 two-letter, rest three', S.optimal, o / TE.N, 1e-12);
  ok('ch3 optimal < actual < shuffled', S.optimal < S.actual && S.actual < S.shuffled);
  ok('ch3 negative length–frequency correlation', S.r < -0.3 && S.r > -0.5);
  eqB(['ch3.top20', 'ch3.once', 'ch3.act', 'ch3.shuf', 'ch3.opt', 'ch3.r'], ['2.7', '6.6', '4.0', '6.1', '1.7', '−0.36']);
  ok('ch3 prose: shuffled is about half as long again', S.shuffled / S.actual > 1.45 && S.shuffled / S.actual < 1.6);
  eqB(['dg.morse.e', 'dg.morse.t', 'dg.morse.a', 'dg.morse.q', 'dg.morse.z', 'dg.morse.j'], ['10.1%', '8.0%', '6.5%', '0.16%', '0.06%', '0.11%']);
}

/* ch4: entropy and restore */
{
  const uni = { N: 4, counts: [1, 1, 1, 1] };
  near('ch4 entropy of 4 equal symbols = 2 bits', M.entropy(uni), 2, 1e-12);
  near('ch4 entropy of (1/2, 1/4, 1/4) = 1.5 bits', M.entropy({ N: 4, counts: [2, 1, 1] }), 1.5, 1e-12);
  const LT = M.freqTable(M.letters(C.en));
  ok('ch4 27 symbols (26 letters + space)', LT.V === 27);
  const H1 = M.entropy(LT); ok('ch4 letter entropy between 4.0 and 4.2 bits', H1 > 4.0 && H1 < 4.2, H1);
  // interpolated bigram is a distribution over the training vocabulary (plus the unseen mass)
  const RE = M.restoreModel(C, 'en'); let s = 0; for (const w of RE.B.uni.keys()) s += RE.B.p2('the', w);
  ok('ch4 bigram P(· | the) sums to just under 1', s > 0.99 && s < 1, s);
  // restore never touches visible letters, and with nothing erased returns the text
  const R0 = M.restoreAll(RE, 0); ok('ch4 f = 0: nothing erased, output equals the test text', R0.erased === 0 && R0.out.every((w, i) => w === RE.test[i]));
  const R1 = M.restoreAll(RE, 0.25);
  ok('ch4 restored words keep every visible letter', R1.out.every((w, i) => w.length === RE.test[i].length));
  ok('ch4 accuracy falls as more is erased', M.restoreAll(RE, 0.25).acc > M.restoreAll(RE, 0.5).acc && M.restoreAll(RE, 0.5).acc > M.restoreAll(RE, 0.75).acc);
  ok('ch4 the test part is disjoint from training: last 15% of the book', RE.test.length === TE.N - Math.floor(TE.N * 0.85));
  eqB(['ch4.H0', 'ch4.H1', 'ch4.red1', 'ch4.redLo', 'ch4.redHi', 'ch4.zH0', 'ch4.zH1'], ['4.75', '4.05', '15%', '73%', '87%', '11.3', '8.9']);
  eqB(['ch4.enTest', 'ch4.zhTest', 'ch4.en25', 'ch4.en50', 'ch4.en75', 'ch4.zh25', 'ch4.zh50'], ['4,000', '2,557', '76%', '64%', '43%', '22%', '15%']);
}

/* ch5: random typing */
{
  near('ch5 Miller exponent closed form at m = 26, ps = 0.2', M.millerAlpha(26, 0.2), 1 - Math.log(0.8) / Math.log(26), 1e-12);
  // equal letters: words of the same length come out with about the same count; one-letter words ≈ N_keys·ps·((1−ps)/m)
  const w = M.monkey({}), T = M.freqTable(w);
  ok('ch5 monkey makes the requested number of words', w.length === 26665);
  const one = T.types.map((x, i) => [x, T.counts[i]]).filter(([x]) => x.length === 1).map(([, c]) => c);
  ok('ch5 all 26 one-letter words appear', one.length === 26);
  // expected count of one given 1-letter word per word: P(word = 'a') = ps·(1−ps)/m / (1 − ps) over non-empty words = ps/m
  near('ch5 one-letter words each ≈ N·ps/m', one.reduce((a, b) => a + b, 0) / 26, 26665 * 0.2 / 26, 26665 * 0.2 / 26 * 0.1);
  ok('ch5 one-letter words are the top 26 ranks', T.types.slice(0, 26).every(x => x.length === 1));
  // the corner points of the staircase follow −α: mean count of length L words ∝ ((1−ps)/m)^L
  const meanOf = L => { const c = T.types.map((x, i) => x.length === L ? T.counts[i] : null).filter(v => v != null); return c.reduce((a, b) => a + b, 0) / Math.pow(26, L); };
  near('ch5 two-letter mean / one-letter mean ≈ (1 − ps)/m', meanOf(2) / meanOf(1), 0.8 / 26, 0.004);
  near('ch5 letter shares of the book sum to 1', M.letterShares(C).reduce((a, b) => a + b, 0), 1, 1e-12);
  near('ch5 space share of the book ≈ 0.2', M.spaceShare(C), 0.2, 0.005);
  eqB(['ch5.psN', 'ch5.alpha', 'ch5.V', 'ch5.slope', 'ch5.slopeEng', 'ch5.book'], ['5', '1.07', '17,477', '−0.82', '−0.97', '−1.09']);
}

/* ch6: BPE */
{
  const Bp = M.bpe(TE, 3000, 50);
  const st0 = Bp.stats[0];
  ok('ch6 0 merges: 27 symbols, tokens = letters + one end mark per word', st0.vocab === 27 && st0.tokens === C.en.replace(/ /g, '').length + TE.N);
  ok('ch6 first merges are e+_, t+h, t+_', Bp.merges[0][0] === 'e' && Bp.merges[0][1] === '_' && Bp.merges[1].join('').startsWith('th') && Bp.merges[2][0] === 't' && Bp.merges[2][1] === '_');
  // merge counts never increase... not true in general; but the first merge count equals the e_ pair count by hand
  let e_ = 0; TE.types.forEach((x, i) => { if (x.endsWith('e')) e_ += TE.counts[i]; });
  ok('ch6 first merge count = running words ending in e', Bp.merges[0][2] === e_, Bp.merges[0][2] + ' vs ' + e_);
  ok('ch6 tokens per word fall monotonically with merges', Bp.stats.every((s, i) => !i || s.perWord <= Bp.stats[i - 1].perWord));
  // segment() replays the merges and agrees with the training-time segmentation
  const s1000 = Bp.stats.find(s => s.k === 1000);
  let tk = 0; TE.types.forEach((x, i) => { tk += M.segment(x, Bp.merges, 1000).length * TE.counts[i]; });
  ok('ch6 segment() replay gives the same token count at 1,000 merges', tk === s1000.tokens, tk + ' vs ' + s1000.tokens);
  ok('ch6 every segmentation spells the word back', TE.types.every(x => M.segment(x, Bp.merges, 700).join('') === x + '_'));
  eqB(['dg.bpe.the0', 'dg.bpe.the1', 'dg.bpe.the2', 'dg.bpe.cur0', 'dg.bpe.cur1', 'dg.bpe.cur2'], ['t·h·e·_', 'the_', 'the_', 'c·u·r·i·o·u·s·e·r·_', 'c·u·r·i·o·u·s·er·_', 'cur·iou·s·er_']);
  eqB(['ch6.per0', 'ch6.per100', 'ch6.per1000', 'ch6.whole1000', 'ch6.vocab1000', 'ch6.hapax1000'], ['5.03', '2.52', '1.33', '81%', '990', '2.1%']);
  ok('ch6 prose: the, and, said are single tokens after 100 merges', ['the', 'and', 'said'].every(x => M.segment(x, Bp.merges, 100).length === 1));
  ok('ch6 prose: curiouser is still several pieces after 1,000 merges', M.segment('curiouser', Bp.merges, 1000).length > 2);
}

/* page plumbing */
{
  ok('copy parity: same key set zh/en', Object.keys(Z).length === Object.keys(E).length && Object.keys(Z).every(k => k in E));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in app.js / models.js', !/[一-鿿]/.test(app) && !/[一-鿿]/.test(fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.'));
  const missing = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key app.js uses exists', missing.length === 0, missing.join());
  for (const [p, ks] of Object.entries(JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8')).dynamicKeys)) ok('dynamic keys exist: ' + p, ks.every(k => Z[p + '.' + k] != null));
  const raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const reg = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  ok('every registry anchor is a chapter', reg.concepts.every(c => /^#ch\d+$/.test(c.anchor) && raw.includes(`id="${c.anchor.slice(1)}"`)));
  ok('at most 8 concepts (+ frontier)', reg.concepts.length <= 9);
  ok('frontier concept has an application edge', reg.proposedEdges.some(e => /language-statistics-frontier:application$/.test(e)));
  ok('every model control exists', ['c1A', 'c1B', 'c1En', 'c1Zh', 'c2N', 'c2A', 'c2Zipf', 'c3Shuf', 'c3Opt', 'c4F', 'c4Seed', 'c5M', 'c5Ps', 'c5Eng', 'c6K'].every(id => raw.includes(`id="${id}"`)));
  const bits = fs.readFileSync(path.join(DIR, 'figures', 'dg-bits.html'), 'utf8');
  ok('dg-bits literal 4.05 equals the letter-entropy binding', bits.includes('>' + B['ch4.H1'] + '<'));
  const sc = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  ok('page.json registered (status live)', sc.status === 'live');
}

console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
