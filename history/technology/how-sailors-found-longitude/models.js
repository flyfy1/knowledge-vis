/* How sailors found longitude: every number on the page. No text, no DOM. Works in the browser and in Node. */
(function (root, make) { const M = make(); if (typeof module === 'object' && module.exports) module.exports = M; else root.LongitudeModels = M; })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const RAD = Math.PI / 180, rad = d => d * RAD, deg = r => r / RAD;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function fmt(x, d = 0) { const s = Math.abs(x).toFixed(d), p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+$)/g, ','); return (x < 0 && Number(s) !== 0 ? '−' : '') + p.join('.'); }
  const hm = min => { const m = ((Math.round(min) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
  const dm = d => { const m = Math.round(Math.abs(d) * 60); return Math.floor(m / 60) + '°' + String(m % 60).padStart(2, '0') + '′'; };

  /* seeded randomness */
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function normal(r) { return () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()); }

  /* degrees, minutes of time, kilometres; Earth as a ball of radius 6,371 km, as on latitude-longitude */
  const R = 6371, KM = R * RAD;                                  // 111.2 km to one degree of a great circle
  const kmPerDeg = lat => KM * Math.cos(rad(lat));
  const secToDeg = s => s / 240, minToDeg = m => m / 4;
  const secToKm = (s, lat = 0) => secToDeg(s) * kmPerDeg(lat);

  /* the Sun: declination and equation of time, NOAA's formulas (day 1 = 1 January, noon) */
  const gam = day => 2 * Math.PI * (day - 1) / 365;
  const decl = day => { const g = gam(day); return deg(0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g)); };
  const eqt = day => { const g = gam(day); return 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g)); };  // minutes, sundial minus clock
  const noonAt = (lon, day) => 720 - 4 * lon - eqt(day);         // Greenwich minutes at which the Sun is highest; east is positive
  const lonFrom = (noon, day, corrected = true) => (720 - noon - (corrected ? eqt(day) : 0)) / 4;
  const height = (lat, lon, day, gmt) => { const H = rad((gmt - noonAt(lon, day)) / 4), L = rad(lat), d = rad(decl(day)); return deg(Math.asin(Math.sin(L) * Math.sin(d) + Math.cos(L) * Math.cos(d) * Math.cos(H))); };

  /* lab 1: three invented ships */
  const SHIPS = [
    { lat: 32, lon: -38.5, day: 307, from: 750, seed: 11 },      // 3 November
    { lat: 10, lon: 72, day: 43, from: 360, seed: 22 },          // 12 February
    { lat: 40, lon: -20, day: 105, from: 660, seed: 33 },        // 15 April
  ];
  const SPAN = 240, STEP = 6, NOISE = 0.25;
  function sights(k) { const s = SHIPS[k], g = normal(rng(s.seed)), o = []; for (let t = s.from; t <= s.from + SPAN; t += STEP) o.push([t, height(s.lat, s.lon, s.day, t) + NOISE * g()]); return o; }
  function fold(pts, at) {                                        // mean mismatch, in degrees, between the two halves mirrored about "at"
    const a = pts[0][0], b = pts[pts.length - 1][0], v = t => { const i = clamp(Math.floor((t - a) / STEP), 0, pts.length - 2), f = (t - pts[i][0]) / STEP; return pts[i][1] * (1 - f) + pts[i + 1][1] * f; };
    let s = 0, n = 0; for (const [t, y] of pts) { const m = 2 * at - t; if (m < a || m > b) continue; s += (y - v(m)) ** 2; n++; } return n > 6 ? Math.sqrt(s / n) : NaN;
  }
  function bestFold(pts) { let b = null; for (let t = pts[0][0] + 45; t <= pts[0][0] + SPAN - 45; t++) { const f = fold(pts, t); if (b === null || f < b.f) b = { t, f }; } return b; }
  function latitudeAt(k, at) { const s = SHIPS[k], p = sights(k).filter(q => Math.abs(q[0] - at) <= 15), h = p.reduce((a, q) => a + q[1], 0) / p.length; return 90 - h + decl(s.day); }

  /* lab 2: sixty invented ships sailing due west, 200 km a day */
  const FLEET = 60, RUN = 200, SIGHT = 18;
  function fleet(days, speed, course, noon) {
    const out = []; for (let i = 0; i < FLEET; i++) {
      const g = normal(rng(900 + i)), b = [g(), g()]; let ew = 0, ns = 0;
      for (let d = 0; d < days; d++) { const a = g(), c = g(), s = g(); ew += RUN * speed / 100 * (0.6 * b[0] + 0.8 * a); ns += RUN * Math.sin(rad(course * (0.6 * b[1] + 0.8 * c))); if (noon) ns = SIGHT * s; }
      out.push([ew, ns]);
    } return out;
  }
  const rms = a => Math.sqrt(a.reduce((s, x) => s + x * x, 0) / a.length);

  /* lab 3: the Act of 1714; minutes of longitude, the stricter reading */
  const PRIZE = [{ sec: 120, pay: 20000 }, { sec: 160, pay: 15000 }, { sec: 240, pay: 10000 }];
  const rate = x => Number((Math.pow(1800, x / 100) / 30).toPrecision(2));   // slider 0 to 100: one second a month to one minute a day
  const prize = sec => { const p = PRIZE.find(q => Math.abs(sec) <= q.sec + 1e-9); return p ? p.pay : 0; };

  /* lab 4: a rate that is known, and a wander that is not */
  function voyage(rate, wander, days, seed) { const g = normal(rng(4000 + seed)), raw = [0], left = [0]; let s = 0; for (let d = 1; d <= days; d++) { s += wander * g(); raw.push(rate * d + s); left.push(s); } return { raw, left }; }

  /* what makes a pendulum clock wrong */
  const gravity = lat => { const s = Math.sin(rad(lat)) ** 2, t = Math.sin(rad(2 * lat)) ** 2; return 9.780327 * (1 + 0.0053024 * s - 0.0000058 * t); };
  const lostByGravity = (from, to) => 86400 * (1 - Math.sqrt(gravity(to) / gravity(from)));
  const lostByHeat = (dT, alpha) => 86400 * (1 - 1 / Math.sqrt(1 + alpha * dT));
  const STEEL = 12e-6, BRASS = 19e-6;

  /* the Moon as a clock hand */
  const MONTH = 27.32166, MOON = 360 / MONTH / 24;               // degrees an hour against the stars, on average
  const almanac = h => 48 - MOON * h - 0.0008 * h * h;           // invented: Moon to star, in degrees, h hours after Greenwich noon; already as seen from the Earth's centre
  const TABLE = Array.from({ length: 9 }, (_, i) => ({ h: 3 * i, d: almanac(3 * i) }));
  function hourFor(d, T = TABLE) { let i = 0; while (i < T.length - 2 && d < T[i + 1].d) i++; const a = T[i], b = T[i + 1]; return a.h + (a.d - d) / (a.d - b.d) * (b.h - a.h); }
  const PAR = 57 / 60, NEAR = PAR * Math.cos(rad(45));            // the Moon looks this much lower than it would from the Earth's centre, at 45 degrees up
  const wrap = x => ((x + 180) % 360 + 360) % 360 - 180;
  function lunar(read, local, err, clear) { const d = read - (clear ? NEAR : 0), h = hourFor(d), g = 720 + h * 60, lon = wrap((local - g) / 4), lo = hourFor(d + err), hi = hourFor(d - err); return { d, h, g, lon, spread: Math.abs(hi - lo) * 7.5 }; }
  const refraction = h => 1 / Math.tan(rad(h + 7.31 / (h + 4.4))) / 60;                    // degrees, h is the height seen
  function clearDistance(D, moon, star, hp = PAR) {              // seen distance and heights of the centres to true distance
    const m1 = moon - refraction(moon), mt = m1 + deg(Math.asin(Math.sin(rad(hp)) * Math.cos(rad(m1)))), st = star - refraction(star);
    const az = (Math.cos(rad(D)) - Math.sin(rad(moon)) * Math.sin(rad(star))) / (Math.cos(rad(moon)) * Math.cos(rad(star)));
    return { d: deg(Math.acos(Math.sin(rad(mt)) * Math.sin(rad(st)) + Math.cos(rad(mt)) * Math.cos(rad(st)) * az)), moon: mt, star: st, az: deg(Math.acos(az)) };
  }
  const EX = { D: 40, moon: 35, star: 50, t0: { h: 0, d: 40.25 }, t1: { h: 3, d: 38.6 }, local: 21 * 60 + 10 };   // the worked example, all invented; Greenwich hours after midnight
  function example() { const c = clearDistance(EX.D, EX.moon, EX.star), h = hourFor(c.d, [EX.t0, EX.t1]), g = h * 60, lon = (EX.local - 1440 - g) / 4; return { ...c, h, g, lon, naive: hourFor(EX.D, [EX.t0, EX.t1]) }; }

  /* what the Board and Parliament paid Harrison: D. Howse 1998, pp. 408-409 */
  const PAID = [[1737, 250], [1741, 500], [1746, 500], [1753, 500], [1755, 500], [1757, 500], [1760, 500], [1762, 1500], [1764, 1000], [1765, 7500], [1773, 8750]];
  const paid = (a, b) => PAID.filter(p => p[0] >= a && p[0] <= b).reduce((s, p) => s + p[1], 0);

  return { rad, deg, clamp, fmt, hm, dm, rng, normal, R, KM, kmPerDeg, secToDeg, minToDeg, secToKm, decl, eqt, noonAt, lonFrom, height, SHIPS, SPAN, STEP, NOISE, sights, fold, bestFold, latitudeAt, FLEET, RUN, SIGHT, fleet, rms, PRIZE, rate, prize, voyage, gravity, lostByGravity, lostByHeat, STEEL, BRASS, MONTH, MOON, almanac, TABLE, hourFor, PAR, NEAR, wrap, lunar, refraction, clearDistance, EX, example, PAID, paid };
});
