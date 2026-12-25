/* Models for "How Do Kidneys Work?". Pure functions, no DOM; used by app.js, bindings.cjs, tools/diagrams.cjs and tests/models.cjs.
   No function takes a reader's own reading: every input is a setting of an invented body, in shares or in arbitrary units. */
(function (root) {
'use strict';
const fmt = (x, d = 0) => { const v = Number(x).toFixed(d).replace(/^-(0(\.0+)?)$/, '$1'), [i, f] = v.split('.'); return i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : ''); };

/* the day in numbers (OpenStax A&P 2e, 25.5; sodium 145 mmol/L as on membrane-transport; glucose 5 mmol/L; bicarbonate 24 as on buffer-capacity) */
const DAY = { men: 125, women: 105, blood: 1050, plasma: 578, gfr: 110, cardiac: 5000, na: 145, glucose: 5, hco3: 24, saltG: 58.44, glucoseG: 180.16, cupMl: 236.6, quartL: 0.9464, plasmaVol: 5 * 0.55 };
const litres = mlMin => mlMin * 1440 / 1000;
const saltKg = L => L * DAY.na * DAY.saltG / 1e6;

/* ch1: two designs and a stranger. V litres of body water, each waste arrives at `make` units a day; the stranger from day 2. */
const BODY = { V: 42, make: 100, days: 14, start: 2, known: 30 };
function stranger({ design, F }) {
  const k = design === 'dump' ? F / BODY.V : 0, kKnown = design === 'dump' ? F / BODY.V : BODY.known / BODY.V;
  const at = d => (d <= BODY.start ? 0 : k ? BODY.make / k * (1 - Math.exp(-k * (d - BODY.start))) : BODY.make * (d - BODY.start));
  const back = design === 'dump' ? Math.max(0, F - 1.5) : 0;
  return { known: BODY.make / kKnown, at, plateau: k ? BODY.make / k : Infinity, end: at(BODY.days), back, salt: design === 'dump' ? saltKg(F) : 0 };
}

/* ch4: of every 100 units that arrive in the kidney's plasma, 19 are filtered; r of those come back; s of the 81 that stayed are pushed in */
const FF = DAY.gfr / DAY.plasma;
function streams({ back, push }) {
  const filtered = 100 * FF, returned = filtered * back, pushed = (100 - filtered) * push, out = filtered - returned + pushed;
  return { filtered, returned, pushed, out, vein: 100 - out, clear: out / 100 * litres(DAY.plasma), gfr: litres(DAY.gfr) };
}
const SUBST = { tracer: { back: 0, push: 0 }, glucose: { back: 1, push: 0 }, water: { back: 0.99, push: 0 }, urea: { back: 0.5, push: 0 }, drug: { back: 0, push: 0.9 } };

/* ch5: the classic step model. d = descending limb and its surroundings, a = ascending limb, level 0 at the top */
const loopNew = n => ({ n, d: Array(n).fill(300), a: Array(n).fill(300), rounds: 0, phase: 'pump', out: 300 });
function loopPump(s, diff) { const d = [], a = []; for (let i = 0; i < s.n; i++) { const m = (s.d[i] + s.a[i]) / 2; const g = Math.max(diff, 0); d.push(m + g / 2); a.push(m - g / 2); } return { ...s, d, a, phase: 'flow' }; }
function loopFlow(s) { return { ...s, out: s.a[0], d: [300, ...s.d.slice(0, -1)], a: [...s.a.slice(1), s.d[s.n - 1]], phase: 'pump', rounds: s.rounds + 1 }; }
const loopStep = (s, diff) => (s.phase === 'pump' ? loopPump(s, diff) : loopFlow(s));
function loopRun(n, diff, rounds) { let s = loopNew(n); const tips = [300]; for (let i = 0; i < rounds; i++) { s = loopPump(s, diff); tips.push(s.d[n - 1]); s = loopFlow(s); } s = loopPump(s, diff); return { s, tips }; }
const loopLimit = (n, diff) => 300 + n * diff;

/* ch6: collecting duct. A fixed 600 mOsm of waste enters in 12 L (50 mOsm/L); water leaves towards surroundings that rise from 300 to `tip` */
const DUCT = { waste: 600, start: 50, P: 0.05, N: 1500 };
function duct({ h, tip }) {
  const env = x => 300 + (tip - 300) * x, pts = []; let c = DUCT.start; const f = (x, c) => DUCT.P * h * c * c / DUCT.waste * (env(x) - c), dx = 1 / DUCT.N;
  for (let i = 0; i <= DUCT.N; i++) {
    if (i % 25 === 0) pts.push([i / DUCT.N, c, env(i / DUCT.N)]);
    if (i === DUCT.N) break;
    const x = i * dx, k1 = f(x, c), k2 = f(x + dx / 2, c + k1 * dx / 2), k3 = f(x + dx / 2, c + k2 * dx / 2), k4 = f(x + dx, c + k3 * dx);
    c += (k1 + 2 * k2 + 2 * k3 + k4) * dx / 6;
  }
  return { pts, c, urine: DUCT.waste / c, back: DUCT.waste / DUCT.start - DUCT.waste / c };
}

/* ch9: share s of the nephrons working; the rest can each do up to 40% more once half are gone (as measured in kidney donors) */
const HARDER = 0.4;
function reserve({ share, harder }) { const extra = harder ? HARDER * Math.min(1, (1 - share) / 0.5) : 0, filter = share * (1 + extra); return { extra, filter, level: 1 / filter }; }

/* ch10: two pools, blood side B (14 L) and tissue T (28 L), levels in % of the start. Rates in L per hour. */
const DIAL = { VB: 14, VT: 28, K: 15, hours: 4, make: 0.9 * 42, uf: 0.5, small: 48, slow: 5, kidney: 3.75 };
function dialyse({ K, link, hours = DIAL.hours, after = 2, b0 = 100, t0 = 100, make = DIAL.make, uf = DIAL.uf, dt = 0.002 }) {
  let mb = b0 * DIAL.VB, mt = t0 * DIAL.VT, vb = DIAL.VB, gone = 0; const pts = [[0, b0, t0]]; let end = null;
  const total = hours + after, n = Math.round(total / dt);
  for (let i = 0; i < n; i++) {
    const on = i * dt < hours - 1e-9, step = (mb, mt, vb) => { const cb = mb / vb, ct = mt / DIAL.VT, x = link * (ct - cb), out = on ? (K + uf) * cb : 0; return [make + x - out, -x, on ? -uf : 0, out]; };
    const p = step(mb, mt, vb), q = step(mb + p[0] * dt / 2, mt + p[1] * dt / 2, vb + p[2] * dt / 2);
    mb += q[0] * dt; mt += q[1] * dt; vb += q[2] * dt; gone += q[3] * dt;
    const t = (i + 1) * dt; if ((i + 1) % 25 === 0 || i === n - 1) pts.push([t, mb / vb, mt / DIAL.VT]);
    if (!end && t >= hours - 1e-9) end = { b: mb / vb, t: mt / DIAL.VT, gone, vb };
  }
  return { pts, end, last: { b: mb / vb, t: mt / DIAL.VT }, gone, mass: mb + mt, made: make * total, rebound: mb / vb - end.b };
}
/* one week with three sessions (Mon, Wed, Fri), started so that the week repeats; levels in % of the Monday start. A pool refill of the drained water is spread over the gaps. */
function week({ K, link }) {
  const starts = [8, 56, 104], dt = 0.02, H = 168; let cb = 100, ct = 100, pts = [], peak = 100;
  for (let w = 0; w < 12; w++) {
    pts = [];
    for (let i = 0; i < H / dt; i++) {
      const h = i * dt, on = starts.some(s => h >= s && h < s + DIAL.hours), x = link * (ct - cb);
      if (i % 25 === 0) pts.push([h / 24, cb, ct]);
      cb += (DIAL.make + x - (on ? K * cb : 0)) / DIAL.VB * dt; ct -= x / DIAL.VT * dt;
    }
  }
  peak = Math.max(...pts.map(p => p[1]));
  return { pts: pts.map(p => [p[0], p[1] / peak * 100, p[2] / peak * 100]), peak, kidney: DIAL.make / DIAL.kidney / peak * 100, low: Math.min(...pts.map(p => p[1])) / peak * 100 };
}

const API = { fmt, DAY, litres, saltKg, BODY, stranger, FF, streams, SUBST, loopNew, loopPump, loopFlow, loopStep, loopRun, loopLimit, DUCT, duct, HARDER, reserve, DIAL, dialyse, week,
  URINE: [['human', 1200], ['rat', 3000], ['kanga', 6000], ['hopping', 9000]] };
if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.KidneyModels = API;
})(typeof window !== 'undefined' ? window : globalThis);
