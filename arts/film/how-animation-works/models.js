/* Models for "How does animation work?". Pure functions, no DOM; shared by the page, bindings.cjs, tools/diagrams.cjs and tests/models.cjs.
   Heights in metres, times in seconds, angles in degrees unless a comment says otherwise. */
(function (root, factory) { if (typeof module === 'object' && module.exports) module.exports = factory(); else root.AnimModels = factory(); })(typeof self !== 'undefined' ? self : this, () => {
  'use strict';
  const fmt = (x, d = 0) => { const s = (Math.abs(x) < 0.5 * Math.pow(10, -d) ? 0 : x).toFixed(d), [a, b] = s.split('.'); return a.replace(/^-/, '−').replace(/\B(?=(\d{3})+$)/g, ',') + (b ? '.' + b : ''); };
  const G = 9.8, FPS = 24;

  /* ch1: a ball dropped from H; every hit keeps the fraction e of its speed. No air, no spin, the hit takes no time. */
  const DROP = { H: 1, win: 3.2, top: 2 };
  const fallTime = (h, g = G) => Math.sqrt(2 * h / g);
  function height(t, e, H = DROP.H) {
    let t0 = fallTime(H); if (t <= t0) return H - G * t * t / 2;
    let v = G * t0 * e;
    for (let i = 0; i < 400; i++) { const d = 2 * v / G; if (d < 1e-3) return 0; if (t <= t0 + d) { const s = t - t0; return Math.max(0, v * s - G * s * s / 2); } t0 += d; v *= e; }
    return 0;
  }
  const peak = (n, e, H = DROP.H) => H * Math.pow(e, 2 * n);
  // hits needed before the ball no longer rises above `low`; null when it never settles
  function hits(e, low = 0.05, H = DROP.H) { if (e >= 1) return null; for (let n = 1; n < 1000; n++) if (peak(n, e, H) < low) return n; return null; }
  const bounceKind = e => e > 1 ? 'alive' : e === 1 ? 'never' : e === 0 ? 'dead' : e < 0.55 ? 'dull' : 'lively';

  /* ch3: five drawings of one fall, 16 blocks high; the first and the last are fixed */
  const FALL = { blocks: 16, steps: 4, rate: 12, slow: 3 };
  const gravityAt = i => FALL.blocks * (i / FALL.steps) ** 2;
  const steps = p => p.slice(1).map((v, i) => v - p[i]);
  function spacingKind(p) {
    const s = steps(p), up = s.every((v, i) => !i || v >= s[i - 1]), down = s.every((v, i) => !i || v <= s[i - 1]);
    if (s.some(v => v < 0)) return 'back'; if (p.every((v, i) => Math.abs(v - gravityAt(i)) <= 0.5) && s.every((v, i) => !i || v > s[i - 1])) return 'grav';
    if (up && down) return 'even'; if (up) return 'faster'; if (down) return 'slower'; return 'mixed';
  }
  const farthest = p => Math.max(...p.map((v, i) => Math.abs(v - gravityAt(i))));

  /* ch4: h is the height as a share of the round ball; how wide must it be? */
  const width = (h, mode) => mode === 'flat' ? 1 / h : mode === 'solid' ? 1 / Math.sqrt(h) : 1;
  const area = (h, mode) => h * width(h, mode), volume = (h, mode) => h * width(h, mode) ** 2;
  const stretchOf = h => 1 + (1 - h) / 2;
  const HOP = { fall: 0.55, hit: 4 / 24, rise: 0.55 }; HOP.dur = HOP.fall + HOP.hit + HOP.rise;
  // height above the ground (0..1 of the drop) and the height factor of the ball at time t
  function hop(t, h) {
    const S = stretchOf(h);
    if (t < HOP.fall) { const u = Math.max(0, t) / HOP.fall; return { y: 1 - u * u, hf: 1 + (S - 1) * u * u }; }
    if (t < HOP.fall + HOP.hit) { const v = (t - HOP.fall) / HOP.hit; return { y: 0, hf: S + (h - S) * Math.sin(Math.PI * v) }; }
    const u = 1 - Math.min(1, (t - HOP.fall - HOP.hit) / HOP.rise); return { y: 1 - u * u, hf: 1 + (S - 1) * u * u };
  }

  /* ch6: a held end and five pieces; piece j shows the angle the held end had j·k pictures ago. Times in pictures. */
  const TAIL = { n: 5, period: 40, amp: 28, stopAt: 80, winGo: 80, winStop: 112 };
  const rootAngle = (f, stop) => stop && f >= TAIL.stopAt ? 0 : TAIL.amp * Math.sin(2 * Math.PI * f / TAIL.period);
  const pieceAngle = (f, j, k, stop) => rootAngle(f - j * k, stop);
  const lag = k => TAIL.n * k;

  /* ch7: from key drawing 0 to key drawing 1, leaving at speed a and arriving at speed b (1 = the average speed): a cubic Hermite curve */
  const ease = (u, a, b) => a * (u * u * u - 2 * u * u + u) + u * u * (3 - 2 * u) + b * (u * u * u - u * u);
  const between = (n, a, b) => Array.from({ length: n + 2 }, (_, i) => ease(i / (n + 1), a, b));
  function range(a, b) { let lo = 0, hi = 1; for (let i = 0; i <= 2000; i++) { const x = ease(i / 2000, a, b); if (x < lo) lo = x; if (x > hi) hi = x; } return { lo, hi }; }
  function easeKind(a, b) {
    const r = range(a, b), under = r.lo < -0.002, over = r.hi > 1.002;
    let slowest = 1; for (let i = 0; i <= 1000; i++) { const u = i / 1000; slowest = Math.min(slowest, a * (3 * u * u - 4 * u + 1) + 6 * u * (1 - u) + b * (3 * u * u - 2 * u)); }
    return under ? 'under' : over ? 'over' : slowest < -1e-9 ? 'wobble' : a === 1 && b === 1 ? 'even' : a < 1 && b < 1 ? 'soft' : a < 1 ? 'pick' : b < 1 ? 'settle' : 'other';
  }

  /* ch8 */
  const pictures = min => min * 60 * FPS;
  const drawings = (min, hold) => Math.ceil(pictures(min) / hold);
  const YEAR = 2000; // working hours in a year: the page's own round figure
  const personYears = (n, minEach) => n * minEach / 60 / YEAR;

  /* PUBLISHED, used by the prose and the diagrams */
  const PUB = {
    manual: 289, assisted: 83,        // Raël et al. 2026, minutes
    secPerWeek: 4.2, posesPerSec: 12, // Post Magazine 2024
    slow: 0.28, constant: 0.49        // Dragicevic et al. 2011, mean tracking error, generated data
  };
  return { fmt, G, FPS, DROP, fallTime, height, peak, hits, bounceKind, FALL, gravityAt, steps, spacingKind, farthest, width, area, volume, stretchOf, HOP, hop, TAIL, rootAngle, pieceAngle, lag, ease, between, range, easeKind, pictures, drawings, YEAR, personYears, PUB };
});
