// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral: digits only.
// Counts of grid points are written in 万 / 亿 in zh and million / billion in en ({ zh, en }).
module.exports = M => {
  const f = M.fmt;
  // ch1: 45°N, 1.5 hPa per 100 km
  const g = M.geo({ lat: 45, dp: 1.5 });
  // ch2: 10 K over 1,000 km at 45°N
  const e = M.eady({ lat: 45, dT: 10 });
  // ch3
  const grid = M.globalGrid(9, 137);
  const big = (n, digits) => ({ zh: n >= 1e8 ? f(n / 1e8, digits) + ' 亿' : f(n / 1e4, 0) + ' 万', en: n >= 1e9 ? f(n / 1e9, digits) + ' billion' : f(n / 1e6, n >= 1e8 ? 0 : 1) + ' million' });
  const sci = n => { const ex = Math.floor(Math.log10(n)), m = n / Math.pow(10, ex); const sup = String(ex).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join(''); return f(m, 1) + ' × 10' + sup; };
  // ch4: cycled assimilation, half the grid observed unless stated
  const da = (method, every) => M.assimilate({ method, every }).mean;
  // ch5
  const t05 = M.twin(0.5), t01 = M.twin(0.1), t001 = M.twin(0.01);
  const fld = M.twinField(0.01, 'one', 20), halfDay = fld.days[fld.reach.findIndex(r => r >= M.L96.n / 2)];
  // ch6
  const ens = s => M.ensemble({ spread: s }), e1 = ens(1), i4 = M.ENS.leadDays.indexOf(4), i8 = M.ENS.leadDays.indexOf(8);
  // ch7
  const p28 = M.potInt({ sst: 28 }), p29 = M.potInt({ sst: 29 }), p27 = M.potInt({ sst: 27 });
  return {
    'ch1.f': f(g.f * 1e4, 2), 'ch1.vg': f(g.vg, 1), 'ch1.per': f(g.period, 1), 'ch1.rad': f(g.radius, 0),
    'ch1.xSea': f(M.geo({ lat: 45, dp: 1.5, r: M.DRAG.sea }).cross, 0), 'ch1.xLand': f(M.geo({ lat: 45, dp: 1.5, r: M.DRAG.land }).cross, 0),
    'ch1.roTub': f(Math.round(M.rossby(0.1, 0.5, 45) / 100) * 100, 0), 'ch1.roSea': f(M.rossby(5, 2e4, 45), 1), 'ch1.roCyc': f(M.rossby(10, 1e6, 45), 1),
    'ch1.vg10': f(M.geo({ lat: 10, dp: 1.5 }).vg, 0),
    'ch2.dU': f(e.dU, 0), 'ch2.wl': f(Math.round(e.wavelength / 10) * 10, 0), 'ch2.ef': f(e.efold, 1), 'ch2.dbl': f(e.doubling, 1),
    'ch2.cut': f(Math.round(e.cutoff / 10) * 10, 0), 'ch2.efS': f(M.eady({ lat: 45, dT: 5 }).efold, 1), 'ch2.efW': f(M.eady({ lat: 45, dT: 15 }).efold, 1),
    'ch3.cols': big(grid.cols, 0), 'ch3.pts': big(grid.points, 1),
    'ch3.keep': f(M.advRun(0.5, 'upwind', 1).peak * 100, 0),
    'ch3.blow': sci(M.advRun(1.1, 'upwind', 5).peak),
    'ch3.dt100': f(M.maxStep(9, 100), 0), 'ch3.dt300': f(M.maxStep(9, 300), 0), 'ch3.n10': f(10 * 86400 / M.maxStep(9, 300), 0),
    'ch3.sl': f(M.advRun(2.5, 'semilag', 1).peak, 2),
    'ch4.dim': sci(grid.points), 'ch4.n2': sci(grid.points * grid.points),
    'ch4.none': f(da('none', 2), 1), 'ch4.var': f(da('var', 2), 2), 'ch4.enkf': f(da('enkf', 2), 2),
    'ch4.varAll': f(da('var', 1), 2), 'ch4.enkfAll': f(da('enkf', 1), 2), 'ch4.varQ': f(da('var', 4), 1), 'ch4.enkfQ': f(da('enkf', 4), 1),
    'ch5.dbl': f(Math.LN2 / M.lyapunov(100), 1), 'ch5.h05': f(t05.horizon, 0), 'ch5.h01': f(t01.horizon, 0), 'ch5.h001': f(t001.horizon, 0),
    'ch5.gain': f(t001.horizon - t01.horizon, 0), 'ch5.half': f(halfDay, 0),
    'ch6.base': f(e1.base * 100, 0), 'ch6.n70': f(e1.scores[i4].n70, 0), 'ch6.f70': f(e1.scores[i4].f70 * 100, 0),
    'ch6.f70lo': f(ens(0.5).scores[i4].f70 * 100, 0), 'ch6.f70hi': f(ens(2).scores[i4].f70 * 100, 0),
    'ch6.bss4': f(e1.scores[i4].bss, 2), 'ch6.bss8': f(e1.scores[i8].bss, 2),
    'ch7.eff': f(p28.eff * 100, 0), 'ch7.dk': f(p28.dk / 1000, 1), 'ch7.V': f(p28.V, 0), 'ch7.kmh': f(Math.round(p28.V * 3.6 / 5) * 5, 0),
    'ch7.dV': f((p29.V - p27.V) / 2, 1), 'ch7.V86': f(p28.V86, 0), 'ch7.V26': f(M.potInt({ sst: 26 }).V, 0)
  };
};
