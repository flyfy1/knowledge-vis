// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, O = (r, g) => M.otto({ r, g: g || 1.4 }), E = M.engine(), Lo = M.engine({ n0: 3500 });
  const S = m => M.sprint({ mode: m }), L = (pt, prof, o) => M.ledger(Object.assign({ pt, prof }, o || {}));
  const W = M.wtw(), kmh = (g, n) => n * 2 * Math.PI / 60 / M.BOX.ratios[g] / M.BOX.final * M.BOX.rw * 3.6;
  // errors on the other cars in EPA's 2025 list (tests/epa-2025.json): 10th and 90th percentile and the worst underestimate
  const IND = require('./tests/epa-2025.json'), ind = pt => { const R = IND.filter(r => r[0] === pt), e = R.flatMap(r => M.check({ pt, c: M.coef(r[2], r[3], r[4], r[5]), city: r[6], hwy: r[7] }).map(x => x.err * 100)).sort((a, b) => a - b), q = p => e[Math.round((e.length - 1) * p)]; return { n: f(R.length, 0), lo: f(q(0.1), 0), hi: f(q(0.9), 0), w: f(-e[0], 0) }; };
  const iP = ind('petrol'), iH = ind('hybrid'), iE = ind('ev');
  const st = (pt, v) => L(pt, 'steady', { v }), T = M.trip(), T250 = M.trip({ peak: 250 });
  const gas = 3412 / 7535, coal = 3412 / 10040;
  return {
    'ch1.fires': f(4 * 2000 / 60 / 2, 0),
    'ch2.e8': f(O(8).eta * 100, 0), 'ch2.e10': f(O(10).eta * 100, 0), 'ch2.e13': f(O(13).eta * 100, 0), 'ch2.h13': f(O(13, 1.3).eta * 100, 0),
    'ch2.t2': f(O(13).T2, 0), 'ch2.t2c': f(O(13).T2 - 273.15, 0), 'ch2.t3': f(O(13).T3, 0), 'ch2.ca': f(O(13).carnot * 100, 0), 'ch2.r900': f(Math.pow(3, 2.5), 1),
    'ch3.t15': f(E.T(1500), 0), 'ch3.t3': f(E.T(3000), 0), 'ch3.p3': f(E.kW(3000), 0), 'ch3.lo15': f(Lo.T(1500), 0), 'ch3.loP': f(Lo.Pmax, 0),
    'ch4.r1': f(M.BOX.ratios[0] * M.BOX.final, 1), 'ch4.r8': f(M.BOX.ratios[7] * M.BOX.final, 1), 'ch4.f1': f(M.engF(0, 30 / 3.6) / 1000, 1), 'ch4.f8': f(M.engF(7, 30 / 3.6) / 1000, 1),
    'ch4.v1': f(kmh(0, M.ENG.max), 0), 'ch4.v2': f(kmh(1, M.ENG.max), 0), 'ch4.n8': f(M.rpmAt(7, 110 / 3.6), 0), 'ch4.n3': f(M.rpmAt(2, 110 / 3.6), 0),
    'ch4.tTop': f(S('top').t, 0), 'ch4.leaf': f(M.sprint({ mode: 'motor', m: 4250 * M.LB }).t, 1),
    'ch4.road110': f(M.road(110 / 3.6), 0), 'ch4.kw110': f(M.road(110 / 3.6) * 110 / 3.6 / 1000, 0),
    'ch4.grip': f(0.5 * 1700 * 9.81 / 1000, 1),
    'ch5.rim': f(340 / 0.08, 0),
    'ch5.f0': f(M.motF(0) / 1000, 1), 'ch5.vb': f(M.motorBase / M.MOTOR.ratio * 2 * Math.PI / 60 * M.MOTOR.rw * 3.6, 0), 'ch5.n130': f(M.motRpm(130 / 3.6), 0),
    'ch6.wC': f(L('petrol', 'city').w.pos, 1), 'ch6.wH': f(L('petrol', 'hwy').w.pos, 1), 'ch6.wCe': f(L('ev', 'city').w.pos, 1), 'ch6.wHe': f(L('ev', 'hwy').w.pos, 1),
    'ch6.pC': f(L('petrol', 'city').input, 0), 'ch6.pH': f(L('petrol', 'hwy').input, 0), 'ch6.hC': f(L('hybrid', 'city').input, 0), 'ch6.hH': f(L('hybrid', 'hwy').input, 0), 'ch6.eC': f(L('ev', 'city').input, 0), 'ch6.eH': f(L('ev', 'hwy').input, 0),
    'ch6.shC': f(L('petrol', 'city').share * 100, 0), 'ch6.shH': f(L('petrol', 'hwy').share * 100, 0), 'ch6.shhC': f(L('hybrid', 'city').share * 100, 0), 'ch6.shhH': f(L('hybrid', 'hwy').share * 100, 0), 'ch6.seC': f(L('ev', 'city').share * 100, 0), 'ch6.seH': f(L('ev', 'hwy').share * 100, 0),
    'ch6.idle': f(M.PT.petrol.b, 1), 'ch6.idleL': f(M.PT.petrol.b / M.KWH_PER_L, 1), 'ch6.marg': f(100 / M.PT.petrol.a, 0), 'ch6.hC2': f(L('petrol', 'city').w.h, 1), 'ch6.hH2': f(L('petrol', 'hwy').w.h, 1),
    'ch6.idC': f(M.PT.petrol.b * L('petrol', 'city').w.h, 0), 'ch6.idH': f(M.PT.petrol.b * L('petrol', 'hwy').w.h, 0),
    'ch6.np': iP.n, 'ch6.nh': iH.n, 'ch6.ne': iE.n, 'ch6.ipLo': iP.lo, 'ch6.ipHi': iP.hi, 'ch6.ipW': iP.w, 'ch6.ihLo': iH.lo, 'ch6.ihHi': iH.hi, 'ch6.ihW': iH.w, 'ch6.ieLo': iE.lo, 'ch6.ieHi': iE.hi, 'ch6.ieW': iE.w,
    'ch6.kwhL': f(M.KWH_PER_L, 1), 'ch6.eq': f(78 / M.KWH_PER_L, 1),
    'ch7.neg': f(L('petrol', 'city').w.neg, 1), 'ch7.negS': f(L('petrol', 'city').w.neg / L('petrol', 'city').w.pos * 100, 0), 'ch7.negH': f(L('petrol', 'hwy').w.neg / L('petrol', 'hwy').w.pos * 100, 0),
    'ch7.eNo': f(L('ev', 'city', { regen: false }).input, 1), 'ch7.eYes': f(L('ev', 'city').input, 1), 'ch7.hNo': f(L('hybrid', 'city', { regen: false }).input, 0), 'ch7.hYes': f(L('hybrid', 'city').input, 0),
    'ch7.rt': f(M.PT.ev.eta * M.PT.ev.eta * M.PT.ev.phi * 100, 0), 'ch7.ke': f(0.5 * 1700 * Math.pow(50 / 3.6, 2) / 3600, 0),
    'ch7.air50': f(st('ev', 50).w.air, 1), 'ch7.air100': f(st('ev', 100).w.air, 1), 'ch7.airS': f(st('ev', 110).w.air / st('ev', 110).w.pos * 100, 0),
    'ch7.e90': f(st('ev', 90).input, 1), 'ch7.e130': f(st('ev', 130).input, 1), 'ch7.eX': f((st('ev', 130).input / st('ev', 90).input - 1) * 100, 0), 'ch7.pX': f((st('petrol', 130).input / st('petrol', 90).input - 1) * 100, 0), 'ch7.pBest': f(Math.round(M.bestSpeed('petrol').v / 5) * 5, 0), 'ch7.min': f((100 / 90 - 100 / 130) * 60, 0),
    'ch8.p': f(W.sumP, 0), 'ch8.h': f(W.sumH, 0), 'ch8.e': f(W.ev, 0), 'ch8.tail': f(W.petrol.tail, 0), 'ch8.up': f(W.petrol.up, 0), 'ch8.eu': f(M.wtw({ grid: 210 }).ev, 0), 'ch8.cn': f(M.wtw({ grid: 525 }).ev, 0), 'ch8.in': f(M.wtw({ grid: 670 }).ev, 0), 'ch8.coal': f(M.wtw({ grid: 1023 }).ev, 0), 'ch8.beH': f(W.beH, 0), 'ch8.beP': f(W.beP, 0),
    'ch8.gas': f(gas * 100, 0), 'ch8.coalE': f(coal * 100, 0), 'ch8.gC': f(M.plantFuel(L('ev', 'city').input, gas), 0), 'ch8.gH': f(M.plantFuel(L('ev', 'hwy').input, gas), 0), 'ch8.cH': f(M.plantFuel(L('ev', 'hwy').input, coal), 0),
    'ch9.t80': f(M.mins(0.1, 0.8), 0), 'ch9.t100': f(M.mins(0.8, 1), 0), 'ch9.m1': f(M.mins(0.16, 0.76), 0), 'ch9.best': f(T.best * 100, 0), 'ch9.x80': f(T.at(0.8).per100 - T.bestAt.per100, 1), 'ch9.x100': f(T.at(1).per100 - T.bestAt.per100, 1), 'ch9.t250': f(M.mins(0.1, 0.8, { peak: 250 }), 0), 'ch9.t250b': f(M.mins(0.8, 1, { peak: 250 }), 0), 
    'ch10.ef': f(L('petrol', 'hwy').input * 2, 0), 'ch10.efx': f(L('petrol', 'hwy').input * 2 / L('ev', 'hwy').input, 0),
  };
};
