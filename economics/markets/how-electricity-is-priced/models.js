/* How Electricity Is Priced: the page's models as pure functions (UMD: window.PowerModels in the page, module.exports in node).
   Every number the prose states is recomputed from here by bindings.cjs and pinned by tests/models.cjs.
   The fleet, the demand day and the costs are a TOY system (round numbers chosen to show the mechanisms),
   not a calibration of any real market. Units: GW for power, GWh for energy, yuan (CNY) per MWh for prices.
   Nothing here is random. */
(function (root, factory) {
  const M = factory();
  if (typeof module === 'object' && module.exports) module.exports = M;
  else root.PowerModels = M;
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

function fmt(x, d, lang) {
  if (x == null || !isFinite(x)) return '—';
  const s = Math.abs(x).toFixed(d == null ? 0 : d);
  const [i, f] = s.split('.');
  const ii = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const neg = x < 0 && Number(s) !== 0;
  return (neg ? '−' : '') + ii + (f ? '.' + f : '');
}
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const sum = a => a.reduce((s, x) => s + x, 0);

/* ───────── the toy fleet ─────────
   Thermal marginal cost = fuel price / efficiency + carbon price × emission factor / efficiency + variable O&M.
   Fuel prices are per MWh of heat (CNY/MWh_th); emission factors in t CO2 per MWh of heat. */
const FUEL = { coal: 140, gas: 300 };          // default fuel prices, CNY/MWh_th (illustrative)
const EF = { coal: 0.34, gas: 0.20 };          // t CO2 / MWh_th (IPCC default order of magnitude)
const PLANTS = [
  { id: 'hydro',   cap: 6,  mc0: 5 },
  { id: 'nuclear', cap: 8,  mc0: 60 },
  { id: 'coalA',   cap: 25, fuel: 'coal', eta: 0.42, vom: 20 },
  { id: 'coalB',   cap: 15, fuel: 'coal', eta: 0.36, vom: 25 },
  { id: 'ccgt',    cap: 12, fuel: 'gas',  eta: 0.55, vom: 15 },
  { id: 'ocgt',    cap: 6,  fuel: 'gas',  eta: 0.35, vom: 30 }
];
const CAP = 1500;     // toy price cap, CNY/MWh (above it, demand is shed)
const VRE = { wind: 20, solar: 30 };  // default installed wind and solar, GW

function mcOf(p, o) {
  o = o || {};
  if (p.mc0 != null) return p.mc0;
  const fuel = p.fuel === 'gas' ? (o.gas != null ? o.gas : FUEL.gas) : (o.coal != null ? o.coal : FUEL.coal);
  const co2 = o.carbon || 0;
  return fuel / p.eta + co2 * EF[p.fuel] / p.eta + p.vom;
}

/* A thermal fleet is many units, not one: each block is split into NSUB equal units whose costs spread evenly over
   ±SPREAD around the block's average marginal cost (older and newer units). Hydro and nuclear are single steps. */
const NSUB = 10, SPREAD = 0.08;
function blocks(p, o, q, bidOverride) {
  const mc = mcOf(p, o), cap = q == null ? p.cap : q;
  if (p.mc0 != null || bidOverride != null) return [{ id: p.id, q: cap, bid: bidOverride != null ? bidOverride : mc, mc }];
  const out = [];
  for (let k = 0; k < NSUB; k++) { const c = mc * (1 - SPREAD + 2 * SPREAD * (k + 0.5) / NSUB); out.push({ id: p.id, q: cap / NSUB, bid: c, mc: c }); }
  return out;
}
/* Supply stack: VRE (bid 0, or −subsidy), then thermal units by marginal cost. Returns sorted segments. */
function stack(o) {
  o = o || {};
  const segs = [];
  if (o.vre > 0) segs.push({ id: 'vre', q: o.vre, bid: -(o.subsidy || 0), mc: 0 });
  for (const p of PLANTS) segs.push(...blocks(p, o));
  segs.sort((a, b) => a.bid - b.bid);
  return segs;
}

/* Uniform-price clearing against vertical demand D (GW). */
function clear(segs, D, cap) {
  cap = cap == null ? CAP : cap;
  let acc = 0;
  for (let i = 0; i < segs.length; i++) {
    const s = segs[i];
    if (s.bid > cap) break;                 // a unit that would need more than the cap does not run: demand is shed instead
    if (acc + s.q >= D - 1e-9) {
      return { price: s.bid, marginal: s.id, idx: i, served: D, shed: 0, disp: segs.map((x, j) => (j < i ? x.q : j === i ? D - acc : 0)) };
    }
    acc += s.q;
  }
  return { price: cap, marginal: 'shed', idx: segs.length, served: acc, shed: D - acc, disp: segs.map(x => (x.bid > cap ? 0 : x.q)) };
}

/* Chapter 2–3: merit order with rents, and pay-as-bid against uniform price.
   Pay-as-bid "at cost": every unit is paid its own bid = marginal cost (what a naive comparison assumes).
   Pay-as-bid "learned": every unit bids max(own cost, forecast price − margin), forecast = the uniform price. */
const MO_DEFAULT = { D: 65, gas: 300, vre: 6, carbon: 0, margin: 30 };
function meritOrder(o) {
  o = Object.assign({}, MO_DEFAULT, o || {});
  const segs = stack(o), r = clear(segs, o.D);
  const P = r.price;
  const units = segs.map((s, j) => {
    const q = r.disp[j];
    return { id: s.id, q, mc: s.mc, bid: s.bid, rent: q * (P - s.mc) };   // GW × CNY/MWh = kCNY/h
  });
  const uniform = P * r.served;                                        // CNY/MWh × GW = kCNY per hour
  const atCost = sum(units.map(u => u.q * u.mc));
  const learned = sum(units.map(u => u.q * Math.max(u.mc, P - o.margin)));
  const ids = ['vre'].concat(PLANTS.map(p => p.id));
  const byPlant = ids.map(id => {
    const us = units.filter(u => u.id === id), q = sum(us.map(u => u.q));
    return { id, q, rent: sum(us.map(u => u.rent)), cost: sum(us.map(u => u.q * u.mc)) };
  });
  const margQ = (byPlant.find(b => b.id === r.marginal) || { q: 0 }).q;
  return { P, marginal: r.marginal, shed: r.shed, served: r.served, segs, units, byPlant,
    uniform, atCost, learned, avgAtCost: atCost / r.served, avgLearned: learned / r.served,
    rentTotal: sum(units.map(u => u.rent)), margQ };
}
/* The carbon price (CNY/t) at which the CCGT's average marginal cost falls to a coal block's. */
function fuelSwitch(coalId, o) {
  const c = PLANTS.find(p => p.id === coalId), g = PLANTS.find(p => p.id === 'ccgt');
  const gap0 = mcOf(g, o) - mcOf(c, o), slope = EF.coal / c.eta - EF.gas / g.eta;
  return gap0 / slope;
}
/* Uniform price paid by consumers per hour in units of 10,000 CNY (GW·CNY/MWh·1000 MWh/GW / 1e4). */
const wanPerHour = x => x * 1000 / 1e4;

/* Chapter 4: scarcity with an inelastic demand. P1/P0 = (Q1/Q0)^(1/ε). */
function scarcity(eps, short) { return Math.pow(1 - short, 1 / eps); }

/* ───────── a day in the toy market (chapters 5, 6, 7, 10) ───────── */
const LOAD = [48, 46, 45, 44, 45, 47, 51, 55, 58, 60, 61, 61, 60, 60, 60, 61, 63, 66, 69, 70, 68, 64, 58, 52];   // GW, hour-beginning
const SOLAR_SHAPE = LOAD.map((_, h) => Math.max(0, Math.sin(Math.PI * (h + 0.5 - 6) / 13)));    // clear-sky day, 6:00–19:00
const DAY_DEFAULT = { solar: 30, wind: 0.3, gas: 300, carbon: 0, subsidy: 0, mustRun: 10, restart: 100, nucBid: 50,
  storP: 0, storH: 2, eta: 0.85 };

/* Hourly stack with inflexibility: nuclear bids −nucBid, the coal fleet's minimum-stable block (mustRun GW, taken from coalA)
   bids −restart (the cost of shutting down and restarting, per MWh), wind and solar bid −subsidy. */
function hourStack(o, vre) {
  const segs = [];
  segs.push({ id: 'vre', q: vre, bid: -(o.subsidy || 0), mc: 0 });
  for (const p of PLANTS) {
    if (p.id === 'nuclear') segs.push(...blocks(p, o, p.cap, -o.nucBid));
    else if (p.id === 'coalA' && o.mustRun > 0) {
      const m = Math.min(o.mustRun, p.cap);
      segs.push({ id: 'coalMin', q: m, bid: -o.restart, mc: mcOf(p, o) });
      if (p.cap - m > 0) segs.push(...blocks(p, o, p.cap - m));
    } else segs.push(...blocks(p, o));
  }
  segs.sort((a, b) => a.bid - b.bid);
  return segs;
}
function clearHour(o, h, extra) {
  const solarOut = o.solar * SOLAR_SHAPE[h], windOut = VRE.wind * o.wind, vre = solarOut + windOut;
  const D = LOAD[h] + (extra || 0);
  const segs = hourStack(o, vre), r = clear(segs, D);
  const j = segs.findIndex(s => s.id === 'vre');
  const vreUsed = r.disp[j];
  return { price: r.price, marginal: r.marginal, vreAvail: vre, vreUsed, curtail: vre - vreUsed, solarOut, windOut,
    solarUsed: vre > 0 ? solarOut * vreUsed / vre : 0, D, shed: r.shed };
}
/* Battery arbitrage by a competitive storage fleet with price impact: greedy increments of dq GWh, each placed on the
   (charge hour, discharge hour) pair with the highest p_sell·η − p_buy at the prices that pair would face AFTER the step
   (so a step that would push an hour up a whole supply step is ranked at that higher price and cheaper hours are filled
   first); it stops when no pair still pays. Reviewer fix 2026-12-02: the first version ranked pairs at pre-step prices and
   could buy at a coal price while a near-zero hour was still free, which made the per-kW curve a false sawtooth.
   One equivalent full cycle per day (discharged energy ≤ E), power ≤ P each hour, the day repeats (order of hours ignored). */
function dispatchStorage(o, P, E) {
  const ch = new Array(24).fill(0), dis = new Array(24).fill(0);
  const dq = Math.min(0.1, P / 10);
  let out = 0, lastGain = null;
  for (let it = 0; it < 4000 && P > 0 && E > 0; it++) {
    if (out + dq * o.eta > E + 1e-9) break;
    const pc = [], pd = [];
    for (let h = 0; h < 24; h++) {
      pc[h] = (dis[h] > 0 || ch[h] + dq > P + 1e-9) ? Infinity : clearHour(o, h, ch[h] + dq - dis[h]).price;
      pd[h] = (ch[h] > 0 || dis[h] + dq * o.eta > P + 1e-9) ? -Infinity : clearHour(o, h, ch[h] - dis[h] - dq * o.eta).price;
    }
    let best = 0, bi = -1, bj = -1;
    for (let i = 0; i < 24; i++) for (let j = 0; j < 24; j++) {
      if (j === i) continue;
      const g = pd[j] * o.eta - pc[i];
      if (g > best + 1e-9) { best = g; bi = i; bj = j; }
    }
    if (bi < 0) break;
    ch[bi] += dq; dis[bj] += dq * o.eta; out += dq * o.eta; lastGain = best;
  }
  return { ch, dis, out, lastGain };
}
function day(o) {
  o = Object.assign({}, DAY_DEFAULT, o || {});
  const P = o.storP, E = o.storP * o.storH;
  const st = P > 0 ? dispatchStorage(o, P, E) : { ch: new Array(24).fill(0), dis: new Array(24).fill(0), out: 0, lastGain: null };
  const hours = LOAD.map((_, h) => clearHour(o, h, st.ch[h] - st.dis[h]));
  const price = hours.map(x => x.price);
  const solarUsed = hours.map(x => x.solarUsed), solarAvail = hours.map(x => x.solarOut);
  const sE = sum(solarUsed), cap = sE > 0 ? sum(hours.map((x, h) => x.price * solarUsed[h])) / sE : null;
  const avg = sum(price) / 24;
  const loadAvg = sum(hours.map((x, h) => x.price * LOAD[h])) / sum(LOAD);
  const negHours = price.filter(p => p < 0).length;
  const curtail = sum(hours.map(x => x.curtail));
  const storProfit = sum(price.map((p, h) => p * st.dis[h] - p * st.ch[h]));   // GWh·CNY/MWh = kCNY per day
  return { o, hours, price, avg, loadAvg, capture: cap, valueFactor: cap != null && avg > 0 ? cap / avg : null,
    negHours, minPrice: Math.min(...price), maxPrice: Math.max(...price), curtail, solarEnergy: sE, solarAvail: sum(solarAvail),
    noon: price[12], eve: price[19], st, storProfit, spread: Math.max(...price) - Math.min(...price) };
}
/* Storage economics as the fleet grows: profit per kW-year and the marginal value of one more increment. */
function storageSweep(o, sizes) {
  o = Object.assign({}, DAY_DEFAULT, o || {});
  return sizes.map(P => {
    const d = day(Object.assign({}, o, { storP: P }));
    const perKWyr = P > 0 ? d.storProfit * 1000 / (P * 1e6) * 365 : null;   // kCNY/day → CNY per kW → per year
    return { P, perKWyr, profitDay: d.storProfit, spread: d.spread, noon: d.noon, eve: d.eve, lastGain: d.st.lastGain };
  });
}
/* The value of the first small battery (price-taker): marginal profit per kW-year. */
function firstMW(o) { o = Object.assign({}, DAY_DEFAULT, o || {}); const d = day(Object.assign({}, o, { storP: 0.25 })); return d.storProfit * 1000 / (0.25 * 1e6) * 365; }

/* Chapter 8: missing money. A peaker earns (cap − mc) in each scarcity hour; it needs F a year (CNY/kW·yr). */
const MM_DEFAULT = { cap: 1500, H: 50, F: 500, mc: null };
function missingMoney(o) {
  o = Object.assign({}, MM_DEFAULT, o || {});
  const mc = o.mc != null ? o.mc : mcOf(PLANTS[5]);
  const margin = o.H * Math.max(0, o.cap - mc) / 1000;                 // CNY/MWh × h / 1000 = CNY/kW·yr
  const gap = Math.max(0, o.F - margin);
  const capStar = mc + o.F * 1000 / o.H;                               // the cap at which it breaks even
  const hStar = o.cap > mc ? o.F * 1000 / (o.cap - mc) : Infinity;     // hours of scarcity needed at this cap
  return { mc, margin, gap, capStar, hStar, built: margin >= o.F - 1e-9 };
}

/* Chapter 9: two nodes and one line. North has wind (bid 0) and coal; south has gas. */
const NET_DEFAULT = { T: 10, W: 15, dN: 10, dS: 40, coalN: 20, gasS: 50, mcCoal: 340, mcGas: 560 };
function twoNode(o) {
  o = Object.assign({}, NET_DEFAULT, o || {});
  const D = o.dN + o.dS;
  // unconstrained: one merit order
  const segs = [{ n: 'N', q: o.W, mc: 0 }, { n: 'N', q: o.coalN, mc: o.mcCoal }, { n: 'S', q: o.gasS, mc: o.mcGas }];
  let acc = 0, pU = null; const gU = [0, 0, 0];
  for (let i = 0; i < 3; i++) { const take = Math.min(segs[i].q, D - acc); gU[i] = Math.max(0, take); acc += gU[i]; if (acc >= D - 1e-9 && pU == null) pU = segs[i].mc; }
  const flowU = gU[0] + gU[1] - o.dN;
  if (flowU <= o.T + 1e-9) {
    const costU = gU[1] * o.mcCoal + gU[2] * o.mcGas;
    return { binding: false, pN: pU, pS: pU, flow: Math.max(0, flowU), rent: 0, curtail: o.W - gU[0], cost: costU, costU, redispatch: 0, gN: gU[0] + gU[1], gS: gU[2] };
  }
  // binding: north serves its own load plus T; south serves the rest
  const needN = o.dN + o.T;
  const wUse = Math.min(o.W, needN), cUse = Math.max(0, needN - wUse);
  const pN = cUse > 0 ? o.mcCoal : 0;
  const gS = o.dS - o.T, pS = o.mcGas;
  const cost = cUse * o.mcCoal + gS * o.mcGas;
  const costU = gU[1] * o.mcCoal + gU[2] * o.mcGas;
  return { binding: true, pN, pS, flow: o.T, rent: (pS - pN) * o.T, curtail: o.W - wUse, cost, costU, redispatch: cost - costU, gN: wUse + cUse, gS };
}

/* Chapter 10: levelised cost against value.
   LCOE = Σ costs_t/(1+r)^t ÷ Σ energy_t/(1+r)^t, capex at t = 0, O&M and energy in years 1..life. */
const LCOE_DEFAULT = { capex: 3000, om: 45, hours: 1300, life: 25, r: 6, degr: 0 };   // CNY/kW, CNY/kW·yr, h/yr, yr, %
function lcoe(o) {
  o = Object.assign({}, LCOE_DEFAULT, o || {});
  const r = o.r / 100;
  let C = o.capex, E = 0;
  for (let t = 1; t <= o.life; t++) { const df = Math.pow(1 + r, -t); C += o.om * df; E += o.hours * Math.pow(1 - o.degr / 100, t - 1) * df / 1000; }  // kWh→MWh
  return C / E;   // CNY/MWh
}
function captureSweep(sizes, o) { return sizes.map(S => { const d = day(Object.assign({}, o || {}, { solar: S })); return { S, capture: d.capture, avg: d.avg, vf: d.valueFactor, curtail: d.curtail, share: d.solarEnergy / sum(LOAD) }; }); }

return { fmt, clamp, sum, FUEL, EF, PLANTS, CAP, VRE, mcOf, stack, clear, MO_DEFAULT, meritOrder, fuelSwitch, wanPerHour, scarcity,
  LOAD, SOLAR_SHAPE, DAY_DEFAULT, hourStack, clearHour, dispatchStorage, day, storageSweep, firstMW,
  MM_DEFAULT, missingMoney, NET_DEFAULT, twoNode, LCOE_DEFAULT, lcoe, captureSweep };
});
