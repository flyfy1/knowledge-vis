// Prose numbers computed from models.js ({=name} in content.*.md). Colour names (ch6) are per language { zh, en }.
module.exports = M => {
  const f = M.fmt;
  // ch1
  const pk = M.conePeaks();
  const m580 = M.lms100(M.mono(580)), w = M.matchWeights(M.mono(580));
  // ch2
  const mg = M.mix2(450, 630, 0.5), yel = M.mix2(620, 540, 0.5);
  const yd = M.dominant(yel.xy), mgd = M.dominant(mg.xy);
  const c480 = Math.round(M.complementOf(480));
  // ch3
  const W = M.relY(M.lightSpec(1, 1, 1)), rel = (r, g, b) => M.relY(M.lightSpec(r, g, b)) / W * 100;
  const sub = (c, m, y) => M.relY(M.filtered(c, m, y)) * 100;
  const dom = s => M.dominant(M.xy(M.toXYZ(s))).l;
  // ch4
  const G = M.GAMUTS, ic = M.inkCorners(), hull = ['c', 'cy', 'y', 'my', 'm', 'cm'].map(k => ic[k]);
  const inkShare = M.polyArea(M.clip(hull, M.HULL)) / M.locusArea();
  const inkIn = M.polyArea(M.clip(hull, G.srgb)) / M.polyArea(hull);
  const row = M.SRGB_M[1];
  // ch6
  const bb = M.bbXY(M.REF_T), d0 = M.dressAt(0), d1 = M.dressAt(1);
  const NAMES = { white: { zh: '白色', en: 'white' }, black: { zh: '黑色', en: 'black' }, blue: { zh: '蓝色', en: 'blue' }, gold: { zh: '金色', en: 'gold' }, brown: { zh: '棕色', en: 'brown' }, grey: { zh: '灰色', en: 'grey' } };
  // ch8
  // the 1 nm CIE 1931 rows (CVRL ciexyz31_1.csv) for the Rec. 2020 wavelengths: the page's 5 nm table, linearly
  // interpolated at 532 and 467 nm, lands about 0.001 off the true locus and would overstate the gap (reviewer, 2026-12-02)
  const CIE1NM = { 630: [0.6424, 0.265, 0.00004999999], 532: [0.18914, 0.8849624, 0.03693564], 467: [0.2298512, 0.0802664, 1.4395215] };
  const dxy = Math.max(...[[630, [0.708, 0.292]], [532, [0.170, 0.797]], [467, [0.131, 0.046]]].map(([l, p]) => { const q = M.xy(CIE1NM[l]); return Math.max(Math.abs(q[0] - p[0]), Math.abs(q[1] - p[1])); }));
  return {
    'ch1.pL': f(pk[0], 0), 'ch1.pM': f(pk[1], 0), 'ch1.pS': f(pk[2], 0),
    'ch1.L580': f(m580[0], 1), 'ch1.M580': f(m580[1], 1), 'ch1.S580': f(m580[2], 1),
    'ch1.wR': f(w[0], 2), 'ch1.wG': f(w[1], 2), 'ch1.wB': f(w[2], 3),
    'ch1.pooled': f(M.pooledSquare() * 100, 2), 'ch1.female': f(M.femaleRate() * 100, 2),
    'ch1.protan': f(M.CVD.protan * 100, 0), 'ch1.deutan': f(M.CVD.deutan * 100, 0),
    'ch2.yel': f(yd.l, 0), 'ch2.yelP': f(yd.purity * 100, 0),
    'ch2.mgx': f(mg.xy[0], 3), 'ch2.mgy': f(mg.xy[1], 3), 'ch2.mgComp': f(mgd.l, 0),
    'ch2.c480': f(c480, 0), 'ch2.wShare': f(M.whiteShare(480, c480) * 100, 0),
    'ch3.rgDom': f(dom(M.lightSpec(1, 1, 0)), 0), 'ch3.rg': f(rel(1, 1, 0), 0),
    'ch3.r': f(rel(1, 0, 0), 0), 'ch3.g': f(rel(0, 1, 0), 0), 'ch3.b': f(rel(0, 0, 1), 0),
    'ch3.cY': f(sub(1, 0, 0), 0), 'ch3.mY': f(sub(0, 1, 0), 0), 'ch3.yY': f(sub(0, 0, 1), 0),
    'ch3.cyDom': f(dom(M.filtered(1, 0, 1)), 0), 'ch3.cyY': f(sub(1, 0, 1), 0), 'ch3.cmyY': f(sub(1, 1, 1), 1),
    'ch4.srgb': f(M.gamutShare(G.srgb) * 100, 1), 'ch4.p3': f(M.gamutShare(G.p3) * 100, 1), 'ch4.r2020': f(M.gamutShare(G.rec2020) * 100, 1),
    'ch4.srgbUV': f(M.gamutShareUV(G.srgb) * 100, 1), 'ch4.p3UV': f(M.gamutShareUV(G.p3) * 100, 1), 'ch4.r2020UV': f(M.gamutShareUV(G.rec2020) * 100, 1),
    'ch4.ink': f(inkShare * 100, 0), 'ch4.inkOut': f((1 - inkIn) * 100, 0),
    'ch4.row': { zh: row.map(v => f(v, 4)).join('、'), en: row.map(v => f(v, 4)).join(', ') },
    'ch5.L18': f(M.Lstar(0.18), 1), 'ch5.Y50': f(M.LstarInv(50) * 100, 1),
    'ch5.lin8': f(M.banding(8, 1).worst, 1), 'ch5.enc8': f(M.banding(8, 'srgb').worst, 1),
    'ch5.lin10': f(M.banding(10, 1).worst, 1), 'ch5.lin12': f(M.banding(12, 1).worst, 2),
    'ch5.dkLin': f(M.codesBelow(8, 1, 10), 0), 'ch5.dkEnc': f(M.codesBelow(8, 'srgb', 10), 0),
    'ch5.c128': f(M.srgbDecode(128 / 255) * 100, 1), 'ch5.avg': f(M.srgbDecode(127.5 / 255) * 100, 0), 'ch5.c50': f(M.srgbEncode(0.5) * 255, 0),
    'ch6.bbx': f(bb[0], 4), 'ch6.bby': f(bb[1], 4), 'ch6.cct': f(Math.round(M.mccamy(M.D65)), 0),
    'ch6.T0': f(M.GUESS.T0, 0), 'ch6.T1': f(M.GUESS.T1, 0),
    'ch6.n0b': NAMES[d0.nb], 'ch6.n0l': NAMES[d0.nl], 'ch6.n1b': NAMES[d1.nb], 'ch6.n1l': NAMES[d1.nl],
    'ch7.d550': f(M.firstMax(550), 0), 'ch7.Rmax': f(M.filmR(550, M.firstMax(550)) * 100, 1),
    'ch7.pk0': f(M.filmPeak(300, 1.33, 0), 0), 'ch7.pk30': f(M.filmPeak(300, 1.33, 30), 0),
    'ch8.dxy': f(dxy, 4)
  };
};
