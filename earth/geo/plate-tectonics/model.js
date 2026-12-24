'use strict';
// Plate tectonics: the maths behind the boundary, sinking-plate, earthquake and three-sites figures. No drawing here; tests/core.cjs checks it.
// Units: km, million years, cm per year (1 cm/yr = 10 km per million years); sea-floor depth in m.
(function (root) {
  const RAD = Math.PI / 180, SLIDE = 20; // this page's own rule: motion within 20 degrees of the boundary line counts as transform
  // Right-hand plate against the left one, boundary running north-south. deg: 0 = east (straight away), 90 = north (along the line), 180 = west.
  function relMotion(speed, deg) {
    const open = speed * Math.cos(deg * RAD), slide = speed * Math.sin(deg * RAD), off = Math.atan2(Math.abs(open), Math.abs(slide)) / RAD; // off: angle to the line
    const type = off < SLIDE - 1e-9 ? 'transform' : open > 0 ? 'divergent' : 'convergent';
    return { open, slide, off, type, oblique: type !== 'transform' && off < 70 };
  }
  // Sea-floor depth against age (Parsons & Sclater 1977): the square-root fit holds to 70, the exponential one from 20; they meet near 20.
  const young = a => 2500 + 350 * Math.sqrt(a), old = a => 6400 - 3200 * Math.exp(-a / 62.8);
  const SWITCH = (() => { let lo = 10, hi = 40; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (young(m) < old(m)) lo = m; else hi = m; } return lo; })();
  const seaDepth = a => (a <= SWITCH ? young(a) : old(a));
  const whoSinks = (a, b) => (Math.abs(a - b) < 5 ? 'tie' : a > b ? 'a' : 'b'); // two ocean plates; within 5 million years: too close to call

  // the same dots on every visit
  function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const ARC = 100, DEEPEST = 700; // km: plate depth below the volcanoes, deepest earthquakes
  // n earthquakes in a plate sinking in a straight line: 55% shallow, 30% intermediate, 15% deep, scattered 12 km across the plate.
  function slabQuakes(dip, n, seed) {
    const u = rng(seed), s = Math.sin(dip * RAD), c = Math.cos(dip * RAD), out = [];
    while (out.length < n) {
      const r = u(), along = r < .55 ? 5 + 65 * u() : r < .85 ? 70 + 230 * u() : 300 + 390 * u(), g = 12 * Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(2 * Math.PI * u());
      const z = along - g * c; if (z > 1 && z <= DEEPEST) out.push({ x: along * c / s + g * s, z });
    }
    return out;
  }
  // Straight line through the earthquakes (total least squares, so scatter across the plate does not bias the angle) -> dip in degrees.
  function fitDip(q) {
    const n = q.length, mx = q.reduce((s, p) => s + p.x, 0) / n, mz = q.reduce((s, p) => s + p.z, 0) / n; let a = 0, b = 0, d = 0;
    q.forEach(p => { a += (p.x - mx) ** 2; b += (p.z - mz) ** 2; d += (p.x - mx) * (p.z - mz); });
    return { dip: Math.atan2(2 * d, a - b) / 2 / RAD, mx, mz };
  }
  const arcDistance = dip => ARC / Math.tan(dip * RAD);

  // Three made-up sites for the exercise. x: distance from the boundary (km).
  const SITES = ['transform', 'divergent', 'convergent'], SITE_DIP = 45;
  function siteQuakes(type, n = 140) {
    if (type === 'convergent') return slabQuakes(SITE_DIP, n, 33);
    const u = rng(type === 'divergent' ? 32 : 31);
    return Array.from({ length: n }, () => (type === 'divergent' ? { x: 40 * (u() - .5), z: 2 + 10 * u() } : { x: 12 * (u() - .5), z: 2 + 16 * u() }));
  }
  const api = { SLIDE, relMotion, young, old, SWITCH, seaDepth, whoSinks, ARC, DEEPEST, slabQuakes, fitDip, arcDistance, SITES, SITE_DIP, siteQuakes };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PLATES = api;
})(typeof window !== 'undefined' ? window : globalThis);
