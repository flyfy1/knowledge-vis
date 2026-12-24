/* How are underwater tunnels built: the page's models. SI units inside, pressures in kPa above the air pressure.
   - ch4  a pressurised tunnel face, checked at its top edge (the crown), where both limits are tightest because the support
          fluid is denser than water. Lower limit: the water pressure there. Upper limit: the weight of water and soil above.
   - ch6  a sealed chamber between two tunnel elements is pumped out; net push = pressure difference × end area. The gasket's
          stiffness is the writer's own.
   - ch7  steady inflow to a drained circular tunnel under a flat sea bed: q = 2·pi·K·H / arcosh(z/r) per metre, H = water depth
          + z. A grouted ring is added as a second resistance in series.
   - ch8  the settlement trough above a tunnel: a normal curve whose area equals the ground lost.
   - ch9  the shortest symmetric tunnel under a parabolic sea bed for a given cover and steepest slope.
   UMD: window.TunnelModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.TunnelModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    const [i, f] = s.split('.');
    const ii = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + ii + (f ? '.' + f : '');
  }
  const g = 9.80665, SEA = 1025, GW = SEA * g / 1000;   // kN/m³
  const GSAT = 19, GSUP = 11.5, SPARE = 30;             // soaked soil, support fluid, spare pressure kept (kPa)
  const water = d => GW * d;

  /* ───────── ch4: hold the face ───────── */
  function face(P) {
    const p = Object.assign({ hw: 30, c: 15, D: 12, p: 480 }, P || {});
    const wTop = GW * (p.hw + p.c), roof = GW * p.hw + GSAT * p.c, half = GSUP * p.D / 2;
    const lo = wTop + half, hi = roof + half;
    const out = p.p === 0 ? 'open' : p.p < lo ? 'in' : p.p > hi ? 'up' : p.p < lo + SPARE ? 'near' : 'ok';
    return { p, lo, hi, room: hi - lo, out, waterAt: y => GW * (p.hw + p.c + y), supportAt: y => p.p + GSUP * (y - p.D / 2) };
  }

  /* ───────── ch6: close the joint ───────── */
  // outside width and height of the end, length, mass in tonnes: see BRIEF.md for the source of each
  const TUBES = { h: { W: 38, H: 11.4, L: 180, m: 76000 }, f: { W: 42, H: 9, L: 217, m: 73500 }, s: { W: 46, H: 10.6, L: 165, m: 80000 }, b: { W: 15.3, H: 8.6, L: 135, m: 18000 } };
  const JACK = 3000, Q0 = 40, X0 = 0.035;               // jacks pull with 3 MN; rubber: load per metre = Q0·(e^(x/X0) − 1) kN/m
  function joint(P) {
    const p = Object.assign({ tube: 'h', d: 30, jack: true, pump: 0 }, P || {}), T = TUBES[p.tube];
    const out = GW * p.d, inside = p.jack ? out * (1 - p.pump) : out, A = T.W * T.H, edge = 2 * (T.W + T.H);
    const push = (out - inside) * A, load = p.jack ? (push + JACK) / edge : 0;
    return { p, T, out, inside, A, edge, push, tonnes: push / g, share: push / g / T.m, squeeze: X0 * Math.log(1 + load / Q0), state: !p.jack ? (p.pump > 0 ? 'leak' : 'apart') : p.pump === 0 ? 'touch' : p.pump < 1 ? 'half' : 'shut' };
  }
  const floats = k => { const T = TUBES[k], w = T.W * T.H * T.L * SEA / 1000; return { displaced: w, spare: 1 - T.m / w }; };

  /* ───────── ch7: water leaking in ───────── */
  const R = 4, RING = 5, TIGHT = 30, LIMIT = 5;         // tunnel radius, grouted ring (m), how many times tighter, litres/s per km
  function inflow(P) {
    const p = Object.assign({ K: 1e-7, hw: 50, z: 30, grout: false, r: R }, P || {});
    const H = p.hw + p.z, all = Math.acosh(p.z / p.r), ring = p.grout ? Math.log((p.r + RING) / p.r) : 0;
    const q = 2 * Math.PI * H / (ring * TIGHT / p.K + (all - ring) / p.K), lps = q * 1e6;   // m²/s → litres/s per km
    return { p, H, q, lps, day: q * 1000 * 86400, power: SEA * g * q * 1000 * H, out: lps < LIMIT + 0.05 ? 'ok' : lps <= 100 ? 'pump' : 'flood' };
  }
  function bestCover(hw) { let b = 20, q = Infinity; for (let z = 20; z <= 150; z += 0.5) { const v = inflow({ hw, z }).q; if (v < q) { q = v; b = z; } } return b; }

  /* ───────── ch8: the ground above ───────── */
  function trough(P) {
    const p = Object.assign({ D: 8, z: 20, loss: 1, K: 0.5, x: 10 }, P || {});
    const V = Math.PI * p.D * p.D / 4 * p.loss / 100, i = p.K * p.z, S = V / (i * Math.sqrt(2 * Math.PI));
    const at = x => S * Math.exp(-x * x / (2 * i * i)), slope = x => at(x) * x / (i * i);
    return { p, V, i, S, at, slope, here: at(p.x), tilt: slope(p.x), steep: S * Math.exp(-0.5) / i, out: at(p.x) > 0.01 || slope(p.x) > 1 / 500 ? 'look' : 'small' };
  }

  /* ───────── ch9: deeper means longer ───────── */
  const WAYS = { sink: 10, bore: 25, rock: 58 };        // roadway below the sea bed (m), the writer's own
  function route(P) {
    const p = Object.assign({ w: 8000, hw: 30, g: 0.0125, c: 10 }, P || {});
    const u = Math.min(p.w / 2, p.w * p.w * p.g / (8 * p.hw)), bed = x => (Math.abs(x) >= p.w / 2 ? 0 : -p.hw * (1 - 4 * x * x / (p.w * p.w)));
    const X = u + (p.c - bed(u)) / p.g;
    // under the middle part the road follows the bed; from ±u it climbs at the steepest slope
    const road = x => { const a = Math.abs(x); return a <= u ? bed(a) - p.c : bed(u) - p.c + p.g * (a - u); };
    return { p, u, bed, road, half: X, L: 2 * X, low: p.hw + p.c };
  }

  // the three lengths as shown (km, one decimal), and what the result sentence says about them
  function compare(P) {
    const [s, b, r] = ['sink', 'bore', 'rock'].map(k => Math.round(route(Object.assign({}, P, { c: WAYS[k] })).L / 100) / 10), q = r / s;
    return { s, b, r, d: r - s, q, out: P.hw > 60 ? 'deep' : q >= 1.5 ? 'short' : 'long' };
  }

  return { fmt, g, SEA, GW, GSAT, GSUP, SPARE, water, face, TUBES, JACK, joint, floats, R, RING, TIGHT, LIMIT, inflow, bestCover, trough, WAYS, route, compare };
});
