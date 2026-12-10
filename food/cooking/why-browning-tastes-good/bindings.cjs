// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt;
  const s = (T, k) => M.searFrom('fridge', T, k);
  const d200 = s(200, 'dry'), m200 = s(200, 'damp'), w200 = s(200, 'wet');
  const m160 = s(160, 'damp'), m250 = s(250, 'damp'), m180 = s(180, 'damp'), m220 = s(220, 'damp');
  const o200 = M.searFrom('oven', 200);
  const gMin = T => M.goldenTime(T) / 60;
  const a140 = M.aroma(140), a160 = M.aroma(160), a180 = M.aroma(180), a200 = M.aroma(200);
  const soda = M.phFactor(8.3), baked = M.phFactor(M.PH.sodaBaked), egg = M.phFactor(M.PH.egg), lemon = M.phFactor(4, null, M.PH.meat);
  const crustW = M.SEAR.d0 * M.MEAT.rho * M.MEAT.water * 1000;   // g/m² of water in the 0.5 mm crust cell

  return {
    // ch2: water holds the surface at 100 °C; how slow browning is there
    'ch2.g100': f(gMin(100), 0), 'ch2.g150': f(M.GOLD.t150, 0), 'ch2.g100h': f(gMin(100) / 60, 1),
    'ch2.lv': f(M.LV / 1000, 0),

    // ch3: the drying sear
    'ch3.h': f(M.SEAR.h, 0), 'ch3.crustW': f(crustW, 0),
    'ch3.fDry': f(M.FILM.dry, 0), 'ch3.fDamp': f(M.FILM.damp, 0), 'ch3.fWet': f(M.FILM.wet, 0),
    'ch3.dryD': f(d200.tDry, 0), 'ch3.dampD': f(m200.tDry, 0), 'ch3.wetD': f(w200.tDry, 0),
    'ch3.dryG': f(d200.tGold, 0), 'ch3.dampG': f(m200.tGold, 0), 'ch3.wetG': f(w200.tGold, 0),
    'ch3.wetDelay': f(w200.tDry - d200.tDry, 0), 'ch3.filmPure': f(M.filmDelay(M.FILM.wet - M.FILM.dry, 200), 0),
    'ch3.steady200': f(M.crustSteady(200), 0), 'ch3.steady250': f(M.crustSteady(250), 0), 'ch3.steady160': f(M.crustSteady(160), 0),
    'ch3.p160G': f(m160.tGold / 60, 1), 'ch3.p160D': f(m160.tDry, 0), 'ch3.p250G': f(m250.tGold, 0), 'ch3.p180G': f(m180.tGold / 60, 1), 'ch3.p220G': f(m220.tGold, 0),

    // ch4: Arrhenius and Q10 (Ea = 109 kJ/mol)
    'ch4.ea': f(M.ARR.Ea, 0), 'ch4.g120': f(gMin(120), 0), 'ch4.g140': f(M.goldenTime(140), 0), 'ch4.g160': f(M.goldenTime(160), 0),
    'ch4.g180': f(M.goldenTime(180), 0), 'ch4.g200': f(M.goldenTime(200), 1),
    'ch4.q30': f(M.q10(30), 1), 'ch4.q100': f(M.q10(100), 1), 'ch4.q150': f(M.q10(150), 1), 'ch4.q200': f(M.q10(200), 1),
    'ch4.days25': f(M.goldenTime(25) / 86400, 0),
    'ch4.g100lo': f(M.goldenTime(100, M.ARR.EaMin) / 60, 1), 'ch4.g100hi': f(M.goldenTime(100, M.ARR.EaMax) / 3600, 0),
    'ch4.r150': f(M.rateRel(150) / M.rateRel(100), 0),

    // ch5: pH (lysine side chain, pKa 10.5), relative to pH 6
    'ch5.pka': f(M.PKA.lysine, 1), 'ch5.frac6': f(M.amineFrac(6) * 1e5, 1), 'ch5.soda': f(soda, 0), 'ch5.baked': f(baked, 0),
    'ch5.egg': f(egg, 0), 'ch5.lemon': f(1 / lemon, 0), 'ch5.lye': f(M.amineFrac(M.PH.lye) * 100, 0),
    'ch5.degSoda': f(M.degreesFor(soda, 150), 0), 'ch5.degEgg': f(M.degreesFor(egg, 150), 0),

    // ch6: the aroma window (P → A → C)
    'ch6.k1': f(M.AROMA.k1_160, 1), 'ch6.k2': f(M.AROMA.k2_160, 1), 'ch6.ea2': f(M.AROMA.Ea2, 0),
    'ch6.p140': f(a140.tPeak, 0), 'ch6.p160': f(a160.tPeak, 1), 'ch6.p180': f(a180.tPeak * 60, 0), 'ch6.p200': f(a200.tPeak * 60, 0),
    'ch6.h140': f(a140.peak * 100, 0), 'ch6.h160': f(a160.peak * 100, 0), 'ch6.h180': f(a180.peak * 100, 0), 'ch6.h200': f(a200.peak * 100, 0),
    'ch6.w160lo': f(a160.lo, 1), 'ch6.w160hi': f(a160.hi, 1), 'ch6.w180': f(a180.width * 60, 0), 'ch6.w200': f(a200.width * 60, 0), 'ch6.w140': f(a140.width, 0),

    // ch7: straight from the fridge versus after a low oven, 200 °C pan
    'ch7.fD': f(m200.tDry, 0), 'ch7.fG': f(m200.tGold, 0), 'ch7.oD': f(o200.tDry, 0), 'ch7.oG': f(o200.tGold, 0),
    'ch7.save': f(m200.tGold - o200.tGold, 0),

    // ch9: when the burnt share passes one third
    'ch9.b160': f(a160.tBurnt, 0), 'ch9.b180': f(a180.tBurnt, 1), 'ch9.b200': f(a200.tBurnt * 60, 0)
  };
};
