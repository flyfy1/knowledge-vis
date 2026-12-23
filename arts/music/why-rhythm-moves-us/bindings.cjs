// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pat = id => String(M.syncIndex(M.PATTERNS.find(q => q.id === id).p)), sw = M.swing(120, 2);
  // the slowest-to-lose tempo: go down from 500 ms until a phase-only tapper (alpha 0.5) jumps to another click
  let lose = 500; while (M.follow({ T1: lose, alpha: 0.5, beta: 0, n: 80 }).locked) lose--;
  const e = M.cycle('ewe');
  return {
    'ch2.b120': f(M.beatMs(120), 0), 'ch2.t550': f(60000 / 550, 0),
    'ch4.d': pat('d'), 'ch4.dEvery': String(M.indexEveryRest(M.PATTERNS.find(q => q.id === 'd').p)),
    'ch5.n32': String(M.poly(3, 2).count), 'ch5.l43': String(M.poly(4, 3).L), 'ch5.n43': String(M.poly(4, 3).count), 'ch5.l54': String(M.poly(5, 4).L), 'ch5.n54': String(M.poly(5, 4).count),
    'ch6.l120': f(sw.long, 0), 'ch6.s120': f(sw.short, 0), 'ch6.r200': f(M.swingGuide(200), 0), 'ch6.r300': f(M.swingGuide(300), 0),
    'ch7.nma': '48.8', 'ch7.lag': f(M.follow().steady, 0), 'ch7.lose': f(lose + 1, 0),
    'ch8.r2': '1%', 'ch8.sty': '12%',
    'ch10.ewe': String(e.starts.filter(i => e.on.includes(i)).length)
  };
};
