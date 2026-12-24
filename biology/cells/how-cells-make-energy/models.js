/* How cells turn food into ATP: models. Language-neutral; used by app.js, bindings.cjs and tests/models.cjs. */
(function (root, factory) { const M = factory(); if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.CellModels = M; })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
function fmt(x, d = 0) {
  if (!isFinite(x)) return '–';
  const s = Math.abs(x).toFixed(d), neg = x < 0 && Number(s) !== 0, [i, f] = s.split('.');
  return (neg ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
}
const R = 8.314462, F = 96.48533;                            // J/(mol K); kJ/(mol V) = C/mmol
const T37 = 310.15;

/* ───── ATP: what splitting it is worth in a cell ─────
   Same formula and setting as the live page which-way-reactions-go, ch8: −30.5 standard, ATP:ADP = 10, 10 mM phosphate, 37 °C. */
function atpValue({ ratio = 10, pi = 0.01, T = T37, std = -30.5 } = {}) { return std + R * T / 1000 * Math.log(pi / ratio); }   // kJ/mol
const COST = -atpValue();

/* ───── ch5: the proton battery ───── */
const mvPerPH = (T = T37) => R * T * Math.LN10 / F;          // mV for one pH unit
const MACHINES = { mito: { ring: 8, carry: 1 }, chloro: { ring: 14, carry: 0 } };   // carry: protons spent on moving ATP, ADP and phosphate
const perAtp = m => MACHINES[m].ring / 3 + MACHINES[m].carry;
function battery({ mv = 160, dpH = 0.5, m = 'mito', cost = COST } = {}) {
  const chem = mvPerPH() * dpH, pmf = mv + chem, h = perAtp(m), each = pmf * F / 1000, got = each * h;
  const need = cost / h / F * 1000;                          // mV at which making and splitting ATP balance
  return { chem, pmf, h, each, got, cost, need, share: cost / got, zone: Math.abs(got / cost - 1) <= 0.03 ? 'even' : got < cost ? 'back' : 'make' };
}

/* ───── ch6: the turning machine ─────
   angle in turns, one ring unit per proton, one ATP per third of a turn; dir +1 makes ATP, −1 splits it and pumps protons back. */
function motor({ turns = 0, ring = 8 } = {}) {
  const a = Math.abs(turns);
  return { protons: Math.floor(a * ring + 1e-9), atp: Math.floor(a * 3 + 1e-9), per: ring / 3, turns: a };
}
/* state of the three pockets at a given angle: which third of the cycle each is in (0 open, 1 loose, 2 tight) */
const pockets = turns => [0, 1, 2].map(i => ((Math.floor(turns * 3 + 1e-9) + i) % 3 + 3) % 3);

/* ───── ch7: the ledger for one glucose ─────
   carriers: 2 from glycolysis, 2 from the link step, 6 + 2 (the lesser kind) from the cycle; 2 ATP in glycolysis, 2 in the cycle. */
const CARRIERS = { glyc: 2, link: 2, cycle: 6, low: 2 };
const RULES = {
  old: { hi: 3, lo: 2 },                                     // whole numbers of the older books
  book: { hi: 10 / 4, lo: 6 / 4 },                           // 10 and 6 protons pumped, 4 per ATP
  ring8: { hi: 10 * 3 / 11, lo: 6 * 3 / 11 },                // 8 protons for 3 ATP in the machine, 3 more for transport
};
function ledger({ rule = 'book', shuttle = 'full', leak = 0 } = {}) {
  const r = RULES[rule], c = CARRIERS, keep = 1 - leak, exact = rule === 'ring8', h = 3 / 11;
  let glyc = shuttle === 'full' ? r.hi : r.lo;
  if (exact && shuttle === 'full') glyc -= h;                // one proton per carrier drives the full-value shuttle
  const direct = exact ? 2 * (1 - h) : 2;                    // the cycle's 2 ATP are made inside and pay for their own export
  const rows = [['glyc2', 2], ['cycle2', direct], ['eGlyc', c.glyc * glyc * keep], ['eLink', c.link * r.hi * keep], ['eCycle', c.cycle * r.hi * keep], ['eLow', c.low * r.lo * keep]];
  const total = rows.reduce((s, x) => s + x[1], 0);
  return { rows, total, direct: 2 + direct, electrons: total - 2 - direct, hi: r.hi, lo: r.lo };
}

/* ───── how much ATP a body makes in a day ───── */
const ATP_M = 507.18, GLC = { M: 180.156, dH: 2805.0 };      // g/mol; kJ/mol, NIST WebBook
function turnover({ kcal, perGlucose, mito = 1 }) {          // all energy counted as if it came from glucose
  const mol = kcal * 4.184 / GLC.dH * mito * perGlucose;
  return { mol, kg: mol * ATP_M / 1000 };
}

/* ───── ch8: one cell loses its oxygen ─────
   n: share of the carrier that is empty; loaded = 1 − n. Glucose split at g, burnt fully at x, fermented at y (all per minute).
   Demand is met by turning glucose splitting up or down, up to gMax. Own settings: gMax, kinetics, pool, tau. */
const CELL = { atpFull: 32, atpSplit: 2, gMax: 8, pool: 0.5, tau: 0.1, xMax: 1.3, yMax: 10 };
function flows(n, set, o2, ferm) {
  const l = 1 - n, g = set * n / (0.05 + n), x = CELL.xMax * o2 * l / (0.01 + l), y = ferm ? CELL.yMax * l * l / (0.25 + l * l) : 0;
  return { g, x, y, atp: CELL.atpSplit * g + (CELL.atpFull - CELL.atpSplit) * x };
}
function cell({ o2 = 0, ferm = true, demand = 32, tOff = 1, tEnd = 6, dt = 0.0005 } = {}) {
  let n = 0.97, set = 1, used = 0, made = 0; const pts = [], steps = Math.round(tEnd / dt), every = Math.round(steps / 300);
  for (let i = 0; i <= steps; i++) {
    const t = i * dt, f = flows(n, set, t < tOff ? 1 : o2, ferm);
    if (i % every === 0) pts.push({ t, n, atp: f.atp / demand, g: f.g, y: f.y, x: f.x });
    if (t >= tEnd - 1) { used += f.g * dt; made += f.atp * dt; }
    n = Math.min(1, Math.max(0, n + dt * 2 * (f.x + f.y - f.g) / (2 * CELL.pool)));
    set = Math.min(CELL.gMax, Math.max(0.05, set + dt * (demand - f.atp) / 30 / CELL.tau));
  }
  const e = pts[pts.length - 1], per = used > 0.02 ? made / used : NaN;
  const zone = e.atp < 0.05 ? 'stuck' : e.atp > 0.97 ? (e.y > 0.4 ? 'mixed' : 'full') : ferm ? 'ferm' : 'short';
  return { pts, end: e, used, made, per, zone };
}

/* ───── ch9: how many electrons a fuel has to give ───── */
const MASS = { C: 12.011, H: 1.008, O: 15.999 };
const KJ_PER_E = 113;                                        // per mole of electrons: average of the three measured heats below, rounded
const FUELS = { sugar: { c: 6, h: 12, o: 6, dH: 2805.0 }, fat: { c: 16, h: 32, o: 2, dH: 9977.6 }, alcohol: { c: 2, h: 6, o: 1, dH: 1367.6 } };   // kJ/mol, NIST WebBook
function fuel({ c, h, o }) {
  const hh = Math.min(h, 2 * c + 2), e = 4 * c + hh - 2 * o, m = c * MASS.C + hh * MASS.H + o * MASS.O;
  const key = Object.keys(FUELS).find(k => FUELS[k].c === c && FUELS[k].h === hh && FUELS[k].o === o) || null;
  return { h: hh, e, m, o2: e / 4, perG: e / m, est: Math.max(0, e) * KJ_PER_E / m, key, meas: key ? FUELS[key].dH / m : null };
}

return { fmt, R, F, T37, atpValue, COST, mvPerPH, MACHINES, perAtp, battery, motor, pockets, CARRIERS, RULES, ledger, ATP_M, GLC, turnover, CELL, flows, cell, MASS, KJ_PER_E, FUELS, fuel };
});
