// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const jun = M.day0(M.Y, 6, 21), len = (lat, n) => M.fmt(M.sun(n, lat, 0, 0).len / 60, 1), day = (c, how) => M.regime(c, how)[jun - M.day0(M.Y, 1, 1)];
  const pre = lat => M.fmt((420 - M.sun(jun, lat, 0, 0).rise) / 60, 1), gain = (lat, up) => { const s = M.season(lat, up, true); return M.fmt((s.awake[1] - s.awake[0]) * s.days / 60, 0); };
  const all = M.average(M.EST, 'est'), mean = p => M.fmt(-M.average(M.pick('all', p), 'est').mean, 2), q = (c, how) => M.counts(c, how, 480, 1020), L = q('london', 'sum'), noon = c => { const [la, lo, tz] = M.CITY[c]; return M.hm(M.sun(jun, la, lo, tz).noon); };
  return {
    'ch1.l22': len(22, jun), 'ch1.l35': len(35, jun), 'ch1.l52': len(52, jun), 'ch1.r0': M.hm(day('london', 'std').rise), 'ch1.r1': M.hm(day('london', 'sum').rise), 'ch1.s0': M.hm(day('london', 'std').set), 'ch1.s1': M.hm(day('london', 'sum').set),
    'ch4.n': String(all.n), 'ch4.k': String(all.studies), 'ch4.m': M.fmt(-all.mean, 2), 'ch4.us': String(M.EST.filter(e => e[3] === 1).length), 'ch4.one': String(M.EST.filter(e => e[4] === 7).length), 'ch4.lo': mean('low'), 'ch4.hi': mean('high'),
    'ch5.a': pre(0), 'ch5.b': pre(22), 'ch5.c': pre(52),
    'ch6.g7': gain(52, 420), 'ch6.g5': gain(52, 300), 'ch6.d0': String(M.season(52, 300, true).dark[0]), 'ch6.d1': String(M.season(52, 300, true).dark[1]),
    'ch7.nb': noon('beijing'), 'ch7.nu': noon('urumqi'), 'ch7.us': M.hm(day('urumqi', 'sum').rise), 'ch7.ue': M.hm(day('urumqi', 'sum').set),
    'ch8.lr': M.hm(L.rise.rise), 'ch8.ln': String(L.late), 'ch8.lo': String(q('london', 'chg').late), 'ch8.gr': M.hm(q('glasgow', 'sum').rise.rise), 'ch8.nr': M.hm(q('newyork', 'sum').rise.rise), 'ch8.e0': String(q('london', 'chg').early), 'ch8.e1': String(L.early), 'ch8.m0': String(M.counts('london', 'chg', 420, 1020).late), 'ch8.m1': String(M.counts('london', 'std', 420, 1020).late), 'ch8.u0': String(M.regime('london', 'chg').filter(x => x.set > 1200).length), 'ch8.u1': String(M.regime('london', 'std').filter(x => x.set > 1200).length)
  };
};
