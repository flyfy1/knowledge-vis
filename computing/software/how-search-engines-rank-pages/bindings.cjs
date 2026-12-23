// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, c = M.chain();
  const q2 = M.bm25(['bike', 'brake']), q1 = M.bm25(['fix', 'squeak', 'bike', 'brake']);
  const at = (l, i) => l.find(x => x.i === i);
  const p1 = at(q2, 0), nq = ['repair', 'noise', 'bicycle'];
  const both = M.INDEX.bike.filter(x => M.INDEX.brake.some(y => y[0] === x[0])).length;
  const ids = w => M.INDEX[w].map(x => x[0] + 1).join(', ');
  return {
    'ch1.indexed': f(c.indexed), 'ch1.shown': f(c.shown), 'ch1.visits': f(c.visits),
    'ch1.upCrawl': f(c.up.crawl), 'ch1.upClick': f(c.up.click),
    'ch2.oldMed': f(M.find().median), 'ch2.homeMed': f(M.find({ home: true }).median),
    'ch4.nBike': f(M.df('bike')), 'ch4.nBrake': f(M.df('brake')), 'ch4.both': f(both),
    'ch5.N': f(M.N), 'ch5.idf': f(M.idf('bike'), 3), 'ch5.len1': f(M.LEN[0]), 'ch5.avg': f(M.AVG, 2), 'ch5.K1': f(p1.parts[0].K, 3),
    'ch5.g1': f(p1.parts[0].g, 3), 'ch5.s1': f(p1.parts[0].score, 3), 'ch5.g2': f(p1.parts[1].g, 3), 'ch5.s2': f(p1.parts[1].score, 3),
    'ch5.total1': f(p1.score, 2), 'ch5.nHow': f(M.df('how')), 'ch5.idfHow': f(M.idf('how'), 2), 'ch5.idfSq': f(M.idf('squeak'), 2),
    'ch5.idfHow0': f(Math.log((M.N - M.df('how') + 0.5) / (M.df('how') + 0.5)), 2), // the original weight, without "1 +"
    'ch5.q1top': f(q1[0].score, 2), 'ch5.q1second': f(q1[1].score, 2), 'ch5.stuff': f(M.TF[10].bike), 'ch5.q2top': f(q2[0].score, 2),
    'ch6.p1k4': f(at(M.lsa(nq, 4), 0).score, 2), 'ch6.p1k12': f(Math.abs(at(M.lsa(nq, 12), 0).score), 2), 'ch6.p10k4': f(at(M.lsa(nq, 4), 9).score, 2), 'ch6.p2k4': f(at(M.lsa(nq, 4), 1).score, 2),
    'ch10.blend': f(M.mix(M.CTR.fpsNo[0], 0.82, M.AI.lossFps), 1), 'ch10.implied': f(M.impliedShare(0) * 100),
    'ch10.expAll': f(M.AI.exp * M.AI.lossExp * 100)
  };
};
