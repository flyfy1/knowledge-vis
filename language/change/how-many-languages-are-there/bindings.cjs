// Prose numbers computed from models.js and data.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const D = M.D, f = M.fmt, [b, d] = [0.6, 0.3], T = M.HORIZON;
  let top = 0; for (let s = 1; s <= 300; s++) top += M.at(M.history(b, d, s), T).top / 300;
  const lost = k => f(M.lostBy(M.PRESET[k][0], M.PRESET[k][1] / 100, M.YEARS));
  const trop = D.lat.filter(x => x[0] >= -20 && x[0] < 20).reduce((a, x) => a + x[1], 0), placed = D.lat.reduce((a, x) => a + x[1], 0);
  return {
    'g.sign': f(D.rows.sign),
    'o.gap': f(D.iso.living - M.tally(['spoken', 'sign'])), 'o.dis': f(D.iso.living - D.iso.both + D.onlyG.nocode + D.onlyG.othercode),
    'c.vu': f(D.country.VU), 'c.pg': f(D.country.PG), 'l.trop': f(100 * trop / placed),
    'v.dbl': f(Math.round(3000 * Math.LN2 / Math.log(138) / 10) * 10),
    'b.mean': f(M.grown(b, d, T)), 'b.gone': f(100 * M.gone(b, d, T)), 'b.top': f(100 * top),
    'f.n': f(D.families.n), 'f.single': f(D.families.single), 'f.top': f(100 * D.families.top6 / D.families.total),
    's.small': f(100 * (D.sizes[0] + D.sizes[1] + D.sizes[2]) / D.sized), 'h.other': '55',
    'x.elcat': lost('elcat'), 'x.simons': lost('simons'), 'x.slogan': lost('slogan'),
    'a.asr': f(100 * 1600 / D.iso.living),
  };
};
