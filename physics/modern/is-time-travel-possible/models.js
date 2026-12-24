/* Is time travel possible: pure models, no text. Works in the page (window.TimeModels) and in node.
   Lab 1: a ring in Gödel's universe (his 1949 metric, exact). Lab 2: a wormhole with one mouth taken on a trip (flat space outside, a hole of no length).
   Lab 3: a film that photographs its own later self (fixed points of a map of [0,1]). Lab 4: a ball that meets its later self (rigid map through a door, elastic knock).
   Lab 5: the grandfather switch with chances. */
(function (root, make) { const m = make(); if (typeof module === 'object' && module.exports) module.exports = m; else root.TimeModels = m; })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
const C = 299792458, YEAR = 365.25 * 86400;
function fmt(x, d) {
  if (!isFinite(x)) return '—';
  const s = Math.abs(x).toFixed(d), [i, f] = s.split('.'), neg = x < 0 && Number(s) !== 0;
  return (neg ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
}
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const sup = n => String(n).split('').map(c => SUP[c]).join('');
function sci(x, d) { if (x === 0) return '0'; let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (Number(Math.abs(m).toFixed(d)) >= 10) { m /= 10; e++; } return fmt(m, d) + ' × 10' + sup(e); }
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ── ch2: the traveller's clock ── */
const slow = b => Math.sqrt(1 - b * b);                    // own seconds per outside second
const speedFor = g => Math.sqrt(1 - 1 / (g * g));          // speed, as a share of light, at which clocks run g times slow
const kinetic = (kg, g) => (g - 1) * kg * C * C;           // joules
const ISS = { h: 420e3 };
function station(days) {                                   // seconds a station crew falls behind sea level (weak field; same constants as how-gravity-bends-time)
  const GME = 3.986004418e14, AE = 6378137, W0C2 = 6.969290134e-10;
  return -(W0C2 - 1.5 * GME / (C * C * (AE + ISS.h))) * days * 86400;
}

/* ── ch3: a ring of radius r (in units of 2a) round any point of Gödel's universe.
   ds² = 4a² [dt² − dr² − dy² + (sh⁴r − sh²r) dφ² + 2√2 sh²r dφ dt]. With x = sh r · φ, light along the ring has dt/dx = −√2 sh r ± √(sh²r + 1). ── */
const R_CRIT = Math.log(1 + Math.SQRT2);
function ring(r) {
  const q = Math.sinh(r), S = q * q, up = Math.sqrt(S + 1), tilt = Math.SQRT2 * q;
  return { r, S, right: up - tilt, left: up + tilt, round: 2 * Math.PI * q };          // map time light needs per unit of x, going right and going left; length of a lap in x
}
/* one direction inside the light cone: w = −1 light to the left, +1 light to the right. Every |w| < 1 is allowed. */
function heading(g, w) {
  const a = (1 + w) / 2, b = (1 - w) / 2, dx = a - b, dt = a * g.right + b * g.left;
  return { dx, dt, own: Math.sqrt(Math.max(0, 4 * a * b * (g.S + 1))) };              // own time: τ² = 4ab·(sh²r + 1)
}
const interval = (g, dx, dt) => dt * dt + 2 * Math.SQRT2 * Math.sqrt(g.S) * dx * dt + (g.S - 1) * dx * dx;
function lap(r, w) { const g = ring(r), h = heading(g, w); if (Math.abs(h.dx) < 1e-9) return null; const k = g.round / Math.abs(h.dx); return { dt: h.dt * k, own: h.own * k }; }
const ringSpeed = r => { const S = Math.sinh(r) ** 2; return S > 1 ? Math.sqrt((S + 1) / (2 * S)) : null; };   // speed past the local matter on a circle of constant map time
/* Staying on the closed circle of radius r (map time standing still) takes a steady push. Per lap, in units of 2a and c: own time 2π·√(sh⁴r − sh²r), push = ½ d ln(sh⁴r − sh²r)/dr.
   A rocket that turns fuel into light needs e^(push × time) times its final mass at the start. */
function closedLap(r) {
  const s = Math.sinh(r), c = Math.cosh(r), G = s ** 4 - s ** 2; if (G <= 0) return null;
  const own = 2 * Math.PI * Math.sqrt(G), push = s * c * (2 * s * s - 1) / G; return { r, own, push, total: own * push, fuel: Math.exp(own * push) - 1 };
}
function cheapestLap() { let best = null; for (let r = R_CRIT + 0.001; r < 3; r += 0.0005) { const l = closedLap(r); if (!best || l.total < best.total) best = l; } return best; }
function godel(rho = 1e-30) {                              // ρ in g/cm³
  const k = 6.674e-8, a = 1 / Math.sqrt(8 * Math.PI * k * rho), om = 2 * Math.sqrt(Math.PI * k * rho);
  return { a: a / YEAR, turn: 2 * Math.PI / om / YEAR, radius: 2 * a * R_CRIT / YEAR };                       // years, years, light years
}

/* ── ch4: mouth A stays at x = 0; mouth B starts at d, goes out at speed b for half of L years, comes back, and stays at d. The clocks of the two mouths agree through the hole. ── */
function mouthB(P, T) {
  const s = slow(P.b), h = P.L / 2;
  const x = T <= h ? P.d + P.b * T : T <= P.L ? P.d + P.b * (P.L - T) : P.d;
  return { x, clock: T <= P.L ? T * s : P.L * s + T - P.L };
}
function meet(P, a) {                                      // leave A at time a at speed v: when is B reached?
  const f = T => P.v * (T - a) - mouthB(P, T).x, k = [a, P.L / 2, P.L].filter(t => t >= a);
  for (let i = 0; i < k.length; i++) {
    const t0 = k[i], t1 = i + 1 < k.length ? k[i + 1] : t0 + 1, f0 = f(t0), f1 = f(t1);
    if (i + 1 < k.length ? f1 >= 0 : true) return t0 - f0 * (t1 - t0) / (f1 - f0);
  }
  return NaN;
}
const wormLap = (P, T) => { const out = mouthB(P, T).clock; return { enter: T, out, back: meet(P, out) }; };   // into B at outside time T, out of A, across to B again
function worm(P) {
  const lag = P.L * (1 - slow(P.b)), cross = P.d / P.v, gain = lag - cross, open = gain > 1e-9;
  const first = open ? (P.d + P.b * P.L) / (P.v * (1 - slow(P.b)) + P.b) : null;                              // first moment at which a round trip ends when it began (on the way home)
  return { lag, cross, gain, open, first, firstOut: open ? mouthB(P, first).clock : null };
}

/* ── ch7: brightness of the film that comes out → brightness of the film that goes in ── */
const FILMS = {
  negative: (x, k, c) => 1 / (1 + Math.exp(k * (x - c))),
  copy: (x, k, c) => 1 / (1 + Math.exp(-k * (x - c))),
  snap: (x, k, c) => (x < c ? 1 : 0)
};
function fixed(rule, k, c) {                               // every fixed point, by a fine scan and halving; a jump across the diagonal is not one
  if (rule === 'snap') return [0, 1].filter(x => FILMS.snap(x, k, c) === x);
  const g = x => FILMS[rule](x, k, c) - x, N = 4000, out = [];
  for (let i = 0; i < N; i++) {
    let lo = i / N, hi = (i + 1) / N; const a = g(lo), b = g(hi);
    if (a === 0) { out.push(lo); continue; }
    if (a * b < 0) { for (let j = 0; j < 60; j++) { const m = (lo + hi) / 2; if (g(m) * a > 0) lo = m; else hi = m; } out.push((lo + hi) / 2); }
  }
  if (g(1) === 0) out.push(1);
  return out;
}
function halve(rule, k, c, [lo, hi]) { const m = (lo + hi) / 2; return FILMS[rule](m, k, c) > m ? [m, hi] : [lo, m]; }   // f(lo) ≥ lo and f(hi) ≤ hi stay true

/* ── ch7: a flat table with a one-way door. What crosses door A comes out of door B, turned by a fixed angle, `back` seconds earlier. ── */
const add = (a, b, k = 1) => [a[0] + k * b[0], a[1] + k * b[1]], dot = (a, b) => a[0] * b[0] + a[1] * b[1], len = a => Math.hypot(a[0], a[1]);
const rot = (t, v) => [Math.cos(t) * v[0] - Math.sin(t) * v[1], Math.sin(t) * v[0] + Math.cos(t) * v[1]];
const TABLE = { A: [8, 0], B: [7.2, -3], turn: 125 * Math.PI / 180, w: 1.2, rb: 0.3, v: [1, 0] };              // door A faces the incoming ball; speeds in lengths per second
function through(p, v) {                                   // where and when does a ball at p with velocity v cross door A?
  if (v[0] <= 1e-9) return null; const t = (TABLE.A[0] - p[0]) / v[0]; if (t <= 0) return null;
  const e = add(p, v, t); return Math.abs(e[1] - TABLE.A[1]) <= TABLE.w ? { t, e } : null;
}
const image = p => add(TABLE.B, rot(TABLE.turn, add(p, TABLE.A, -1)));
function gap(p, pv, q, qv, t1) { const r = add(p, q, -1), u = add(pv, qv, -1), uu = dot(u, u), ts = [0, t1]; if (uu > 1e-12) { const s = -dot(r, u) / uu; if (s > 0 && s < t1) ts.push(s); } return Math.min(...ts.map(t => len(add(r, u, t)))); }
function plain(y, back) {                                  // the ball as if it met nobody
  const s = [0, y], c = through(s, TABLE.v); if (!c) return { kind: 'miss', s };
  const T = c.t - back, o = image(c.e), ov = rot(TABLE.turn, TABLE.v), t0 = Math.max(T, 0);
  const g = gap(add(s, TABLE.v, t0), TABLE.v, add(o, ov, t0 - T), ov, c.t - t0);
  return { kind: g < 2 * TABLE.rb ? 'clash' : 'pass', s, te: c.t, e: c.e, T, o, ov };
}
/* Every history with one knock and one trip. Unknowns: the time t1 of the knock and the direction m from the younger ball to the older.
   An elastic knock between equal balls changes the younger one's velocity to v + k m; the older one arrives with that velocity turned by the door, which fixes k; the contact condition
   is two equations, linear in t1, so one scan over the angle of m finds every solution. */
function knocks(y, back) {
  const s = [0, y], v1 = TABLE.v, R = v => rot(TABLE.turn, v), dv = add(R(v1), v1, -1), side = [-dv[1], dv[0]], den = 1 - Math.cos(TABLE.turn), free = through(s, v1), out = [];
  const F = th => { const m = [Math.cos(th), Math.sin(th)], k = dot(dv, m) / den, v = add(v1, m, k); return { m, k, v, f: add(add(image(add(s, v, back)), s, -1), m, -2 * TABLE.rb) }; };
  const N = 1440; let was = dot(F(0).f, side);
  for (let i = 1; i <= N; i++) {
    const th = i * 2 * Math.PI / N, now = dot(F(th).f, side);
    if (was * now < 0) {
      let lo = th - 2 * Math.PI / N, hi = th; for (let j = 0; j < 60; j++) { const mid = (lo + hi) / 2; if (dot(F(mid).f, side) * was > 0) lo = mid; else hi = mid; }
      const q = F((lo + hi) / 2), t1 = -dot(q.f, dv) / dot(dv, dv), p1 = add(s, v1, t1), c = t1 > 0 && q.k < -1e-6 ? through(p1, q.v) : null;
      if (c && c.t < back && (!free || free.t > t1)) {
        const te = t1 + c.t, T = te - back, o = image(c.e), v2 = R(q.v), v3 = add(v2, q.m, -q.k), o1 = add(p1, q.m, 2 * TABLE.rb), t0 = Math.max(T, 0);
        const clear = gap(add(s, v1, t0), v1, add(o, v2, t0 - T), v2, t1 - t0 - 1e-6) >= 2 * TABLE.rb - 1e-4;
        if (clear && !through(o1, v3)) out.push({ kind: 'knock', s, t1, p1, m: q.m, k: q.k, v: q.v, te, e: c.e, T, o, v2, o1, v3 });
      }
    }
    was = now;
  }
  return out.sort((a, b) => a.t1 - b.t1);
}
function histories(y, back) { const p = plain(y, back), k = knocks(y, back); return { plain: p, all: p.kind === 'clash' ? k : [p].concat(k) }; }
function young(h, t) { if (h.te != null && t > h.te) return null; if (h.kind === 'knock' && t > h.t1) return add(h.p1, h.v, t - h.t1); return add(h.s, TABLE.v, t); }
function old(h, t) { if (h.T == null || t < h.T) return null; if (h.kind === 'knock') return t > h.t1 ? add(h.o1, h.v3, t - h.t1) : add(h.o, h.v2, t - h.T); return add(h.o, h.ov, t - h.T); }

/* ── ch8: the switch. If somebody arrives, the shot hits with chance q, and then nobody sets out. ── */
const leave = (p, q) => 1 - q * p;                         // share that arrives → share that sets out
const balance = q => 1 / (1 + q);
function sieve(q, n, seed) { const r = rng(seed), hit = Array.from({ length: n }, () => r() < q); return { hit, kept: hit.filter(h => !h).length }; }   // keep only the tries that agree with themselves: the misses

return { C, YEAR, fmt, sup, sci, rng, slow, speedFor, kinetic, station, R_CRIT, ring, heading, interval, lap, ringSpeed, closedLap, cheapestLap, godel, mouthB, meet, wormLap, worm, FILMS, fixed, halve,
  TABLE, rot, image, through, plain, knocks, histories, young, old, leave, balance, sieve };
});
