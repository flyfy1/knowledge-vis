// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d == null ? 0 : d);
  const mn = s => s / 60;
  const tm = (med, L, shape, T0, target) => M.timeMin(med, L, shape, T0, target);
  const w1 = tm('water', 1), w2 = tm('water', 2), w4 = tm('water', 4);
  const o1 = tm('oven', 1), o2 = tm('oven', 2), o4 = tm('oven', 4);
  const s3 = M.slabCook({ medium: 'water', thickCm: 3 }), fan3 = M.slabCook({ medium: 'fan', thickCm: 3 }), oven3 = M.slabCook({ medium: 'oven', thickCm: 3 });
  const pan3 = M.slabCook({ medium: 'pan', thickCm: 3 }), steam3 = M.slabCook({ medium: 'steam', thickCm: 3 }), low3 = M.slabCook({ medium: 'low', thickCm: 3 });
  const bath3 = M.slabCook({ medium: 'bath', thickCm: 3, bathT: 57.5 });
  const room3 = M.slabCook({ medium: 'water', thickCm: 3, T0: 20 });
  const sph3 = tm('water', 3, 'sphere'), cyl3 = tm('water', 3, 'cyl');
  const Bi = med => M.MEDIA[med].h * 0.015 / M.MEAT.k;

  const e0 = M.egg({ goal: 'soft' }), eRoom = M.egg({ goal: 'soft', T0: 20 }), eBig = M.egg({ goal: 'soft', gram: 70 });
  const eSmall = M.egg({ goal: 'soft', gram: 45 });
  // the exact series for a pinned surface (water hands heat over infinitely fast), at the yolk edge, 63 °C
  const eggPinned = (() => { const R = M.eggR(57), th = (63 - 100) / (5 - 100); return M.root(F => M.series('sphere', Infinity, F, M.yolkRho(), 80) - th, 1e-4, 2) * R * R / M.alphaOf(M.EGG); })();
  const lhasa = M.boilAtAltitude(3650), eL = M.egg({ goal: 'soft', Tw: lhasa });
  const b95 = M.braise({ T: 95 }), b60 = M.braise({ T: 60 }), b70 = M.braise({ T: 70 }), b80 = M.braise({ T: 80 });
  const b100 = M.braise({ T: 100 }), bL = M.braise({ T: lhasa }), cooker = M.cookerT(100), bC = M.braise({ T: cooker });

  const rPan = M.rest({ medium: 'pan', thickCm: 3, pull: 52 }), rLow = M.rest({ medium: 'low', thickCm: 3, pull: 52 });
  const rRoast = M.rest({ medium: 'fan', thickCm: 10, pull: 50 }), rPanNo = M.rest({ medium: 'pan', thickCm: 3, pull: 52, evap: false });
  const hR = M.REST_H(70);

  const mw = M.microwave(), mw1 = M.microwave({ thickCm: 1.5 });
  const p60 = M.pasteurise({ bathT: 60, thickCm: 3 }), p60t = M.pasteurise({ bathT: 60, thickCm: 1.5 }), p60T = M.pasteurise({ bathT: 60, thickCm: 6 });
  const p65 = M.pasteurise({ bathT: 65, thickCm: 3 });

  // ch11 worked example: a 2.5 cm recipe at 25 min, scaled to 5 cm in a fan oven to 63 °C; pull 53 °C and rest
  // the pull temperature is the lowest whole degree whose carry-over peak reaches 63 °C (rounded)
  const exRatio = tm('fan', 5, 'slab', 5, 63) / tm('fan', 2.5, 'slab', 5, 63);
  let exPull = 45, exRest = M.rest({ medium: 'fan', thickCm: 5, pull: exPull });
  while (exRest.peak < 62.5 && exPull < 63) { exPull++; exRest = M.rest({ medium: 'fan', thickCm: 5, pull: exPull }); }

  const slice = tm('water', 0.2), cm1 = tm('water', 1);

  return {
    'ch1.slice': f(slice * 60, 0), 'ch1.sliceX': f(cm1 / slice, 0),
    'ch11.ratio': f(exRatio, 1), 'ch11.est': f(Math.round(25 * exRatio / 5) * 5, 0), 'ch11.pull': f(exPull, 0), 'ch11.peak': f(exRest.peak, 0),
    'ch1.alpha': f(M.alphaOf(M.MEAT) * 1e7, 2), 'ch1.hrad': f(M.hRad(60, 180), 0),
    'ch1.biW': f(Bi('water'), 0), 'ch1.biO': f(Bi('oven'), 2), 'ch1.biF': f(Bi('fan'), 1),
    'ch1.water': f(mn(s3.time), 0), 'ch1.steam': f(mn(steam3.time), 0), 'ch1.fan': f(mn(fan3.time), 0), 'ch1.oven': f(mn(oven3.time), 0),
    'ch1.pan': f(mn(pan3.time), 0), 'ch1.low': f(mn(low3.time), 0), 'ch1.bath': f(mn(bath3.time), 0),
    'ch1.greyPan': pc(pan3.greyFrac), 'ch1.greyWater': pc(s3.greyFrac), 'ch1.greyLow': pc(low3.greyFrac), 'ch1.room': f(mn(room3.time), 0),

    'ch2.w1': f(w1, 1), 'ch2.w2': f(w2, 1), 'ch2.w4': f(w4, 0), 'ch2.wr': f(w2 / w1, 1), 'ch2.wr4': f(w4 / w2, 1),
    'ch2.o1': f(o1, 1), 'ch2.o2': f(o2, 1), 'ch2.o4': f(o4, 0), 'ch2.or': f(o2 / o1, 1), 'ch2.or4': f(o4 / o2, 1),
    'ch2.eW': f(M.exponent('water', 3), 2), 'ch2.eO': f(M.exponent('oven', 1), 2), 'ch2.eO4': f(M.exponent('oven', 4), 2),
    'ch2.slab3': f(s3.time / 60, 0), 'ch2.cyl3': f(cyl3, 0), 'ch2.sph3': f(sph3, 0),
    'ch2.tau3': f(0.015 * 0.015 / M.alphaOf(M.MEAT) / 60, 0),

    'ch3.R': f(e0.R * 100, 1), 'ch3.rho': f(M.yolkRho(), 2), 'ch3.A': f(M.williamsA(M.yolkRho()), 2),
    'ch3.soft': f(mn(e0.times.soft), 1), 'ch3.jammy': f(mn(e0.times.jammy), 1), 'ch3.hard': f(mn(e0.times.hard), 1),
    'ch3.formula': f(mn(e0.formula), 1), 'ch3.pinned': f(mn(eggPinned), 1), 'ch3.room': f(mn(eRoom.times.soft), 1), 'ch3.big': f(mn(eBig.times.soft), 1), 'ch3.small': f(mn(eSmall.times.soft), 1),
    'ch3.lhasaHard': f(mn(eL.times.hard), 0),

    'ch4.t95': f(b95.tender, 1), 'ch4.t60': f(b60.tender, 0), 'ch4.t70': f(b70.tender, 0), 'ch4.t80': f(b80.tender, 1), 'ch4.t100': f(b100.tender, 1),
    'ch4.ea': f(M.COLL.EoR * 8.314 / 1000, 0), 'ch4.q10': f(M.braise({ T: 85 }).q10, 1),
    'ch4.w95': pc(b95.lossAtTender), 'ch4.w60': pc(b60.lossAtTender), 'ch4.w70': pc(b70.lossAtTender),

    'ch5.near15': f(mn(p60t.tNear), 0), 'ch5.near3': f(mn(p60.tNear), 0), 'ch5.near6': f(mn(p60T.tNear) / 60, 1),

    'ch6.panRise': f(rPan.rise, 0), 'ch6.panPeak': f(rPan.peak, 0), 'ch6.panTp': f(mn(rPan.tPeak), 0), 'ch6.panNo': f(rPanNo.rise, 0),
    'ch6.lowRise': f(rLow.rise, 1), 'ch6.lowCook': f(mn(rLow.cookTime), 0), 'ch6.panCook': f(mn(rPan.cookTime), 0),
    'ch6.roastRise': f(rRoast.rise, 0), 'ch6.roastTp': f(rRoast.tPeak / 60, 0),'ch6.roastCook': f(rRoast.cookTime / 3600, 1),
    'ch6.hEvap': f(hR.evap, 0), 'ch6.hConv': f(hR.conv + hR.rad, 0),

    'ch7.p3650': f(M.pressureAt(3650), 0), 'ch7.b1000': f(M.boilAtAltitude(1000), 0), 'ch7.b2000': f(M.boilAtAltitude(2000), 0),
    'ch7.b3650': f(lhasa, 0), 'ch7.b5000': f(M.boilAtAltitude(5000), 0), 'ch7.b8849': f(M.boilAtAltitude(8849), 0),
    'ch7.cooker': f(cooker, 0), 'ch7.cookerL': f(M.cookerT(100, 3650), 0), 'ch7.cooker70': f(M.cookerT(70), 0),
    'ch7.lhasaH': f(bL.tender, 1), 'ch7.cookerMin': f(bC.tender * 60, 0), 'ch7.lhasaSoft': f(mn(eL.times.soft), 1),

    'ch8.outer': pc(mw.outer), 'ch8.centre': f(mw.centre, 0), 'ch8.at1': f(mw.at1cm, 0), 'ch8.surf': f(mw.surface, 0),
    'ch8.thin': f(mw1.centre, 0),

    'ch9.D60': f(M.dMin(60), 1), 'ch9.z': f(M.LETH.z, 1), 'ch9.h55': f(M.holdMin(55) / 60, 1), 'ch9.h60': f(M.holdMin(60), 0),
    'ch9.h63': f(M.holdMin(63), 1), 'ch9.h65': f(M.holdMin(65), 1), 'ch9.h74': f(M.holdMin(74) * 60, 0),
    'ch9.safe60': f(mn(p60.tSafe), 0), 'ch9.near60': f(mn(p60.tNear), 0), 'ch9.safe65': f(mn(p65.tSafe), 0)
  };
};
