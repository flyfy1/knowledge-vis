// Prose numbers computed from models.js on hanzi-data.js ({=name} in content.*.md). Language-neutral.
const path = require('path');
const D = require(path.join(__dirname, 'hanzi-data.js'));
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d || 0) + '%';
  const K = M.book(D), BG = M.bigramTable(D), T = D.book.testText;
  const F = M.famStats(D.fam), fam = p => D.fam.find(x => x[0] === p);
  const famSyl = p => { const x = fam(p); return x[2].filter(([, py]) => ['same', 'tone'].includes(M.matchClass(x[1], py))).length; };
  const rad = r => M.radical(D, r), W = M.bucketStats(rad(85));
  const st = M.bookStrokes(K), naive = M.convScore(D, false), phr = M.convScore(D, true);
  const xu = M.bitsPerChar(K, BG, T, 0), xb = M.bitsPerChar(K, BG, T, 0.5), PL = M.pinyinLetters(K, T);
  const P = D.book.passage, su = M.surprisal(K, BG, P, 0), sb = M.surprisal(K, BG, P, 0.5);
  const at = c => su.findIndex(x => x.c === c);
  const IM = M.imeModel(K, D), U = M.imeScore(IM, D, 0, 't'), B = M.imeScore(IM, D, 0.5, 't');
  const shi = Array.from(D.ime.find(x => x.py.split(' ')[1] === 'shi').cands[1]).length;
  return {
    'ch3.tot': f(F.tot), 'ch3.syl': pc(F.syl), 'ch3.same': pc(F.same), 'ch3.rhyme': pc(F.n.rhyme / F.tot), 'ch3.none': pc(F.none),
    'ch3.fang': f(famSyl('方')), 'ch3.ye': f(fam('也')[2].length),
    'ch4.l1': f(D.tgh[0]), 'ch4.nrad': f(M.radicalTable(D).length), 'ch4.top10': pc(M.topRadShare(D, 10)),
    'ch4.hand': f(rad(64).chars.length), 'ch4.water': f(rad(85).chars.length), 'ch4.mouth': f(rad(30).chars.length),
    'ch4.bucket': f(M.allBucketMean(D), 1), 'ch4.waterMean': f(W.mean, 1), 'ch4.waterMax': f(W.max), 'ch4.waterMaxAt': f(W.maxAt),
    'ch6.trad': f(st.trad, 1), 'ch6.simp': f(st.simp, 1), 'ch6.saved': pc(1 - st.simp / st.trad), 'ch6.changed': pc(st.changed), 'ch6.srcTypes': f(st.types),
    'ch6.convTot': f(naive.tot), 'ch6.convChanged': f(naive.changed), 'ch6.naiveWrong': f(naive.wrong), 'ch6.phrWrong': f(phr.wrong),
    'ch7.N': f(K.N.all), 'ch7.V': f(K.V), 'ch7.train': f(K.N.train), 'ch7.test': f(K.N.test),
    'ch7.c100': pc(M.coverTest(K, 100)), 'ch7.c500': pc(M.coverTest(K, 500)), 'ch7.c1000': pc(M.coverTest(K, 1000)), 'ch7.c2000': pc(M.coverTest(K, 2000), 1),
    'ch7.unseen': pc(M.unseenTest(K), 1), 'ch7.t80': f(M.typesFor(K, 0.8)), 'ch7.t90': f(M.typesFor(K, 0.9)), 'ch7.t99': f(M.typesFor(K, 0.99)),
    'ch7.once': pc(M.onceShare(K)), 'ch7.l1': pc(M.coverLevel(K, 1), 1), 'ch7.l2': pc(M.coverLevel(K, 2), 1),
    'ch7.tgh1': f(D.tgh[0]), 'ch7.tgh2': f(D.tgh[1]), 'ch7.tgh3': f(D.tgh[2]), 'ch7.tghAll': f(D.tgh[0] + D.tgh[1] + D.tgh[2]),
    'ch8.H0': f(Math.log2(K.V), 2), 'ch8.H1': f(M.entropy(K.all), 2), 'ch8.xUni': f(xu, 2), 'ch8.xBi': f(xb, 2),
    'ch8.letters': f(PL.letters), 'ch8.lpc': f(PL.letters / PL.han, 1), 'ch8.bpl': f(xu / (PL.letters / PL.han), 1),
    'ch8.maxBits': f(su[at('笏')].bits, 1), 'ch8.shuoUni': f(su[at('烁')].bits, 1), 'ch8.shuoBi': f(sb[at('烁')].bits, 1),
    'ch9.gb1': f(D.gb[0]), 'ch9.gb2': f(D.gb[1]), 'ch9.gb': f(D.gb[0] + D.gb[1]), 'ch9.shi': f(shi),
    'ch9.tot': f(U.tot), 'ch9.uniOk': f(U.ok), 'ch9.uniAcc': pc(U.acc), 'ch9.biOk': f(B.ok), 'ch9.biAcc': pc(B.acc), 'ch9.sBi': f(B.sent), 'ch9.sUni': f(U.sent),
    'ch9.uro0': f(0x9FA5 - 0x4E00 + 1), 'ch9.uro': f(D.uni.uro), 'ch9.extA': f(D.uni.extA), 'ch9.p2': f(D.uni.plane2), 'ch9.p3': f(D.uni.plane3),
    'ch9.total': f(D.uni.total), 'ch9.ver': D.uni.version,
  };
};
