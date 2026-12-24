'use strict';
// language-neutral numbers for the prose: {=ch2.flat} and so on
module.exports = M => {
  const pct = x => M.fmt(100 * x, 0) + '%', share = id => pct(M.stringOnBody(110, id).share1), rel = b => pct(M.force(5, b) / M.force(1, b)), c = n => M.fmt(Math.abs(M.cents(M.ksPitch(n) / 440)), 1);
  const f = (kind, L, on) => M.fmt(M.pipe(kind, L, 0.01, on).f1, on ? 1 : 0);
  return {
    'ch2.flat': share('flat'), 'ch2.guitar': share('guitar'), 'ch2.pipa': share('pipa'),
    'ch3.mid5': rel(0.5), 'ch3.edge5': rel(0.1), 'ch3.need': M.fmt(M.ksNeed(440), 1), 'ch3.f100': M.fmt(M.ksPitch(100), 1), 'ch3.c100': c(100), 'ch3.f99': M.fmt(M.ksPitch(99), 1), 'ch3.c99': c(99),
    'ch4.c4': M.fmt(M.cents(4.012 / 4), 0),
    'ch6.o50': f('open', 0.5), 'ch6.c50': f('closed', 0.5), 'ch6.o60': f('open', 0.6), 'ch6.c60': f('closed', 0.6), 'ch6.oe': f('open', 0.6, true), 'ch6.ce': f('closed', 0.6, true),
    'ch8.best': M.fmt(Math.floor(M.bestFit('plain')), 0),
  };
};
