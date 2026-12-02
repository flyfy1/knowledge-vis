// Prose numbers computed from models.js on the page's two corpora ({=name} in content.*.md). Language-neutral.
// Every random model uses the page's fixed seeds, so these strings are what the labs show at their default settings.
const path = require('path');
const C = { en: require(path.join(__dirname, 'corpus.en.js')), zh: require(path.join(__dirname, 'corpus.zh.js')) };
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d || 0) + '%', sl = x => f(x, 2);
  const tE = M.tokensOf(C, 'en'), tZ = M.tokensOf(C, 'zh');
  const E = M.freqTable(tE), Z = M.freqTable(tZ);
  const cnt = (T, w) => T.counts[T.types.indexOf(w)];
  const sorted = E.counts.slice().sort((a, b) => a - b), med = sorted[Math.floor((sorted.length - 1) / 2)];
  const GE = M.growth(tE), GZ = M.growth(tZ);
  const shuffled = (() => { const r = M.rng(5), s = tE.slice(); for (let i = s.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)), t = s[i]; s[i] = s[j]; s[j] = t; } return s; })();
  const beta = toks => M.heapsFit(M.growth(toks), 1000).beta;
  const LS = M.lengthStats(E);
  const meanLen = idx => idx.reduce((a, i) => a + E.types[i].length, 0) / idx.length;
  const LT = M.freqTable(M.letters(C.en)), H0 = Math.log2(27), H1 = M.entropy(LT);
  const share = ch => LT.counts[LT.types.indexOf(ch)] / LT.N;
  const RE = M.restoreModel(C, 'en'), RZ = M.restoreModel(C, 'zh');
  const re = x => M.restoreAll(RE, x), rz = x => M.restoreAll(RZ, x);
  const sh = M.letterShares(C);
  const mon = o => M.freqTable(M.monkey(o, sh));
  const B = M.bpe(E, 3000, 50), at = k => B.stats.find(s => s.k === k);
  const seg = (w, k) => M.segment(w, B.merges, k).join('·');
  return {
    'ch1.N': f(E.N), 'ch1.V': f(E.V), 'ch1.the': f(cnt(E, 'the')), 'ch1.and': f(cnt(E, 'and')), 'ch1.to': f(cnt(E, 'to')),
    'ch1.zN': f(Z.N), 'ch1.zV': f(Z.V), 'ch1.de': f(cnt(Z, '的')), 'ch1.le': f(cnt(Z, '了')),
    'ch1.top10': pc(M.topShare(E, 10)), 'ch1.top100': pc(M.topShare(E, 100)), 'ch1.ztop100': pc(M.topShare(Z, 100)),
    'ch1.halfEn': f(M.typesFor(E, 0.5)), 'ch1.halfZh': f(M.typesFor(Z, 0.5)),
    'ch1.fitEn': sl(M.zipfFit(E, 10, 1000).slope), 'ch1.fitZh': sl(M.zipfFit(Z, 10, 1000).slope),
    'ch1.fitHead': sl(M.zipfFit(E, 1, 10).slope), 'ch1.fitAll': sl(M.zipfFit(E, 1, E.V).slope),
    'ch1.fitEnAbs': sl(-M.zipfFit(E, 10, 1000).slope), 'ch2.invEn': sl(-1 / M.zipfFit(E, 10, 1000).slope),
    'ch1.every': f(E.N / cnt(E, 'the')), 'ch1.meanCount': f(E.N / E.V, 1), 'ch1.medCount': f(med),
    'ch2.v1k': f(GE.V[1000]), 'ch2.v10k': f(GE.V[10000]),
    'ch2.new1k': pc(M.newRate(GE, 1000, 1000)), 'ch2.new10k': pc(M.newRate(GE, 10000, 1000), 1), 'ch2.new20k': pc(M.newRate(GE, 20000, 1000), 1),
    'ch2.betaEn': sl(M.heapsFit(GE, 1000).beta), 'ch2.betaZh': sl(M.heapsFit(GZ, 1000).beta), 'ch2.shufEn': sl(beta(shuffled)),
    'ch2.z15': sl(beta(M.zipfSample(E.N, 1e6, 1.5, 1))), 'ch2.z2': sl(beta(M.zipfSample(E.N, 1e6, 2, 1))),
    'ch2.hapEn': pc(M.hapaxShare(E)), 'ch2.once': f(E.counts.filter(n => n === 1).length), 'ch2.hapZh': pc(M.hapaxShare(Z)),
    'ch3.top20': f(meanLen([...Array(20).keys()]), 1), 'ch3.once': f(meanLen(E.counts.map((n, i) => n === 1 ? i : -1).filter(i => i >= 0)), 1),
    'ch3.act': f(LS.actual, 1), 'ch3.shuf': f(LS.shuffled, 1), 'ch3.opt': f(LS.optimal, 1), 'ch3.r': sl(LS.r),
    'dg.morse.e': pc(share('e'), 1), 'dg.morse.t': pc(share('t'), 1), 'dg.morse.a': pc(share('a'), 1),
    'dg.morse.q': pc(share('q'), 2), 'dg.morse.z': pc(share('z'), 2), 'dg.morse.j': pc(share('j'), 2),
    'ch4.H0': f(H0, 2), 'ch4.H1': f(H1, 2), 'ch4.red1': pc(1 - H1 / H0), 'ch4.redLo': pc(1 - 1.3 / H0), 'ch4.redHi': pc(1 - 0.6 / H0),
    'ch4.zH0': f(Math.log2(Z.V), 1), 'ch4.zH1': f(M.entropy(Z), 1),
    'ch4.enTest': f(RE.test.length), 'ch4.zhTest': f(rz(0.25).units),
    'ch4.en25': pc(re(0.25).acc), 'ch4.en50': pc(re(0.5).acc), 'ch4.en75': pc(re(0.75).acc),
    'ch4.zh25': pc(rz(0.25).acc), 'ch4.zh50': pc(rz(0.5).acc),
    'ch5.psN': f(1 / M.CH5.ps), 'ch5.alpha': f(M.millerAlpha(26, M.CH5.ps), 2),
    'ch5.V': f(mon({}).V), 'ch5.slope': sl(M.zipfFit(mon({}), 1, 1000).slope), 'ch5.slopeEng': sl(M.zipfFit(mon({ english: true }), 1, 1000).slope),
    'ch5.book': sl(M.zipfFit(E, 1, 1000).slope),
    'dg.bpe.the0': seg('the', 0), 'dg.bpe.the1': seg('the', 8), 'dg.bpe.the2': seg('the', 1000),
    'dg.bpe.cur0': seg('curiouser', 0), 'dg.bpe.cur1': seg('curiouser', 8), 'dg.bpe.cur2': seg('curiouser', 1000),
    'ch6.per0': f(at(0).perWord, 2), 'ch6.per100': f(at(100).perWord, 2), 'ch6.per1000': f(at(1000).perWord, 2),
    'ch6.whole1000': pc(at(1000).whole), 'ch6.vocab1000': f(at(1000).vocab), 'ch6.hapax1000': pc(at(1000).hapax, 1),
  };
};
