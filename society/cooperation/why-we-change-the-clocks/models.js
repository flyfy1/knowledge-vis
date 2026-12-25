/* Models for "Why Do We Change the Clocks?". Pure functions, no DOM. Nothing here reads the reader's clock, zone or place. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.ClockModels = make(); })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
const fmt = (x, d = 0) => { const s = Math.abs(x).toFixed(d), [a, b] = s.split('.'); return (x < 0 && Number(s) !== 0 ? '−' : '') + a.replace(/\B(?=(\d{3})+$)/g, ',') + (b ? '.' + b : ''); };

/* ── calendar, Gregorian, by whole days ── */
const day0 = (y, m, d) => Math.round(Date.UTC(y, m - 1, d) / 864e5);
const ymd = n => { const t = new Date(n * 864e5); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), w: t.getUTCDay() }; };
const nth = (y, m, k) => { const a = day0(y, m, 1); return a + (7 - ymd(a).w) % 7 + 7 * (k - 1); };                 // k-th Sunday
const last = (y, m) => { const a = day0(y, m + 1, 1) - 1; return a - ymd(a).w; };                                   // last Sunday
const from = (y, m, d) => { const a = day0(y, m, d); return a + (7 - ymd(a).w) % 7; };                              // first Sunday on or after
/* Is summer time in force at midday on day n? */
const RULES = {
  none: () => false,
  eu: n => { const y = ymd(n).y; return n >= last(y, 3) && n < last(y, 10); },
  us: n => { const y = ymd(n).y; return n >= nth(y, 3, 2) && n < nth(y, 11, 1); },
  au: n => { const y = ymd(n).y; return n < nth(y, 4, 1) || n >= nth(y, 10, 1); },
  cn: n => { const y = ymd(n).y; return n >= from(y, 4, 11) && n < from(y, 9, 11); }                                // China, 1988 to 1991: first Sunday in the middle ten days
};

/* ── the Sun: low-precision solar position (mean longitude, equation of centre, obliquity), refraction and the Sun's radius as −0.833° ──
   n: day number (day0), lat and lon in degrees, tz: hours the standard clock is ahead of UTC. Minutes on the standard clock; may fall outside 0..1440. */
const R = Math.PI / 180;
function solar(t) {
  const T = (t - 10957.5) / 36525, L = 280.46646 + 36000.76983 * T, M = (357.52911 + 35999.05029 * T) * R, e = 0.016708634 - 0.000042037 * T;
  const c = (1.914602 - 0.004817 * T) * Math.sin(M) + 0.019993 * Math.sin(2 * M) + 0.000289 * Math.sin(3 * M), O = (125.04 - 1934.136 * T) * R;
  const lam = (L + c - 0.00569 - 0.00478 * Math.sin(O)) * R, eps = (23.439291 - 0.0130042 * T + 0.00256 * Math.cos(O)) * R, y = Math.tan(eps / 2) ** 2, l = L * R;
  const eq = 4 / R * (y * Math.sin(2 * l) - 2 * e * Math.sin(M) + 4 * e * y * Math.sin(M) * Math.cos(2 * l) - y * y / 2 * Math.sin(4 * l) - 1.25 * e * e * Math.sin(2 * M));
  return { decl: Math.asin(Math.sin(eps) * Math.sin(lam)), eq };
}
function sun(n, lat, lon, tz) {
  const base = 720 - 4 * lon + 60 * tz, at = side => {                        // iterate at the event itself
    let m = base, h = 0;
    for (let i = 0; i < 4; i++) { const s = solar(n + (m - 60 * tz) / 1440), x = (Math.sin(-0.833 * R) - Math.sin(lat * R) * Math.sin(s.decl)) / (Math.cos(lat * R) * Math.cos(s.decl)); if (x <= -1) return { up: 1 }; if (x >= 1) return { up: -1 }; h = Math.acos(x) / R * 4; m = base - s.eq + side * h; }
    return { m };
  };
  const a = at(-1), b = at(1), noon = base - solar(n + (base - 60 * tz) / 1440).eq;
  if (a.up || b.up) { const up = (a.up || b.up) > 0; return { rise: up ? noon - 720 : noon, set: up ? noon + 720 : noon, noon, len: up ? 1440 : 0, polar: true }; }
  return { rise: a.m, set: b.m, noon, len: b.m - a.m, polar: false };
}
const hm = m => { const v = ((Math.round(m) % 1440) + 1440) % 1440, h = Math.floor(v / 60); return h + ':' + String(v % 60).padStart(2, '0'); };
const lap = (a, b, c, d) => Math.max(0, Math.min(b, d) - Math.max(a, c));

/* ── Lab 1. One day at the middle of a zone. Up at `up`, sixteen hours awake; work ends ten hours after getting up. shift: minutes the clock is put forward.
   Everything below is on the clock that people read. ── */
const Y = 2026;
function oneDay(lat, n, up, shift) {
  const s = sun(n, lat, 0, 0), rise = s.rise + shift, set = s.set + shift;
  return { rise, set, len: s.len, asleep: s.len - lap(rise, set, up, up + 960), after: lap(rise, set, up + 600, up + 960), before: Math.max(0, rise - up) };
}

/* ── Lab 2. One household at 40° N. Awake from 6:30 to 23:00, away from 8:00 to 17:30. Lamps burn when it is dark and people are up and at home.
   Cooling runs whenever they are at home, day or night, in proportion to how far it is above 24 °C outside; the day is warmest at 16:00 by the sun, 6 °C above its mean. ── */
const SEASONS = { apr: [4, 15], jun: [6, 21], oct: [10, 10], dec: [12, 21] };
function hourly(season, lamps, cool, mean, shift) {
  const s = sun(day0(Y, ...SEASONS[season]), 40, 0, 0), out = [];
  for (let m = 0; m < 1440; m++) {                                            // m: minute on the unchanged clock; c: what people's clocks say
    const c = (m + 0.5 + shift) % 1440, home = c < 480 || c >= 1050, up = c >= 390 && c < 1380, dark = m + 0.5 < s.rise || m + 0.5 > s.set;
    const temp = mean + 6 * Math.cos((m + 0.5 - 960) / 1440 * 2 * Math.PI);
    out.push({ lamp: home && up && dark ? lamps : 0, cool: home ? cool * Math.max(0, temp - 24) : 0 });
  }
  return out;
}
const kwh = (a, k) => a.reduce((s, x) => s + x[k], 0) / 60000;
function saving(season, lamps, cool, mean) { const a = hourly(season, lamps, cool, mean, 0), b = hourly(season, lamps, cool, mean, 60), l = kwh(b, 'lamp') - kwh(a, 'lamp'), c = kwh(b, 'cool') - kwh(a, 'cool'); return { lamp: l, cool: c, sum: l + c }; }

/* ── Lab 3. 162 estimates from 44 studies: Havranek, Herman and Irsova, "Does Daylight Saving Save Electricity? A Meta-Analysis", data file at meta-analysis.cz/dst, CC BY 4.0.
   [change in electricity use on days with summer time, %; latitude; method 0 regression, 1 simulation, 2 other; United States 1; study number]. Negative = less used. ── */
const EST = [[-0.12,46.0,2,0,1],[-0.37,46.0,1,0,2],[-0.29,20.0,1,0,3],[-0.3,20.0,1,0,3],[-0.3,20.0,1,0,4],[-1.0,37.8,0,1,5],[-0.4,42.8,2,0,6],[-0.5,37.8,0,1,7],[-0.38,37.8,0,1,7],[-0.6,37.8,0,1,7],[-0.5,37.8,0,1,7],[-0.6,37.8,0,1,7],[-0.5,37.8,0,1,7],[-0.7,37.8,0,1,7],[-0.1,37.8,0,1,7],[-0.4,37.8,0,1,7],[-0.4,37.8,0,1,7],[-0.7,37.8,0,1,7],[-0.58,37.8,0,1,7],[-0.7,37.8,0,1,7],[-0.5,37.8,0,1,7],[-0.2,37.8,0,1,7],[-0.4,37.8,0,1,7],[-0.3,37.8,0,1,7],[-0.4,37.8,0,1,7],[-0.3,37.8,0,1,7],[-0.3,37.8,0,1,7],[-0.4,37.8,0,1,7],[-0.6,37.8,0,1,7],[-0.4,37.8,0,1,7],[-0.7,37.8,0,1,7],[-0.6,37.8,0,1,7],[-0.2,37.8,0,1,7],[-0.2,37.8,0,1,7],[-0.6,37.8,0,1,7],[-0.3,37.8,0,1,7],[-0.8,37.8,0,1,7],[-0.8,37.8,0,1,7],[-0.7,37.8,0,1,7],[-0.5,37.8,0,1,7],[-0.4,37.8,0,1,7],[0.0,37.8,0,1,7],[-0.7,37.8,0,1,7],[-0.6,37.8,0,1,7],[-0.4,37.8,0,1,7],[-0.6,37.8,0,1,7],[-0.6,37.8,0,1,7],[-0.5,37.8,0,1,7],[-0.4,37.8,0,1,7],[0.0,37.8,0,1,7],[-0.1,37.8,0,1,7],[-0.2,37.8,0,1,7],[-0.7,37.8,0,1,7],[-0.5,37.8,0,1,7],[-0.2,37.8,0,1,7],[-0.4,37.8,0,1,7],[-0.4,37.8,0,1,7],[-0.2,37.8,0,1,7],[-0.2,37.8,0,1,7],[0.0,37.8,0,1,7],[-0.3,37.8,0,1,7],[-0.2,37.8,0,1,7],[-0.3,37.8,0,1,7],[-0.5,37.8,0,1,7],[-0.6,37.8,0,1,7],[-0.7,37.8,0,1,7],[-0.1,37.8,0,1,7],[-0.5,37.8,0,1,7],[-0.5,37.8,0,1,7],[-0.7,37.8,0,1,7],[-0.5,37.8,0,1,7],[-0.5,37.8,0,1,7],[-0.1,37.8,0,1,7],[-0.5,37.8,0,1,7],[-0.18,51.0,0,0,8],[-0.01,51.0,0,0,8],[-0.5,56.0,2,0,9],[-0.8,51.0,0,0,10],[-0.98,37.8,0,1,11],[-1.069,37.8,0,1,11],[-0.2,56.0,0,0,12],[-0.3,42.8,2,0,13],[-0.16,52.5,2,0,14],[-0.43,47.3,1,0,15],[0.0,51.0,1,0,16],[0.0,37.8,2,1,17],[-0.3,54.0,0,0,18],[-0.295,54.0,0,0,18],[-0.4,54.0,2,0,19],[-0.8,54.0,2,0,19],[-0.5,54.0,2,0,20],[0.0,39.9,2,1,21],[-0.6,37.8,1,1,22],[-0.1,37.8,1,1,22],[-0.4,37.8,1,1,22],[-0.25,37.8,1,1,22],[-0.333,37.8,1,1,22],[-0.02,36.2,0,1,23],[0.17,36.2,0,1,23],[0.18,36.2,0,1,23],[-0.3,36.2,0,1,23],[-2.3,36.2,0,1,23],[-1.3,36.2,0,1,23],[-0.56,37.8,1,1,24],[-0.6,37.8,1,1,24],[-0.7,39.0,1,0,25],[0.11,27.0,0,0,26],[-0.2,27.0,2,0,27],[0.02,27.0,0,0,27],[0.09,27.0,0,0,27],[-0.43,27.0,1,0,27],[-0.41,27.0,1,0,27],[0.96,39.9,0,1,28],[0.8,39.9,0,1,28],[1.03,39.9,0,1,28],[0.89,39.9,0,1,28],[1.23,39.9,0,1,28],[0.48,39.9,0,1,28],[0.98,39.9,1,1,28],[-2.18,49.8,0,0,29],[0.76,49.8,0,0,29],[-2.42,49.8,0,0,29],[-0.07,29.3,1,0,30],[-2.0,41.0,2,0,31],[-1.265,62.0,0,0,32],[-1.268,62.0,0,0,32],[-0.93,62.0,0,0,32],[-1.329,62.0,0,0,32],[-1.171,62.0,0,0,32],[-1.128,62.0,0,0,32],[0.5,31.0,2,0,33],[1.4,31.0,2,0,33],[-0.2,31.0,2,0,33],[0.3,31.0,2,0,33],[0.95,31.0,2,0,33],[0.05,31.0,2,0,33],[0.5,31.0,2,0,33],[-0.3,62.0,2,0,34],[-0.83,23.0,0,0,35],[0.244,37.8,1,1,36],[-0.267,37.8,1,1,36],[-0.1,52.5,2,0,37],[0.13,34.7,1,0,38],[0.0,31.5,0,0,39],[-0.213,42.8,0,0,40],[-0.212,42.8,0,0,40],[-0.204,42.8,0,0,40],[-0.203,42.8,0,0,40],[-0.205,42.8,0,0,40],[-0.205,42.8,0,0,40],[-0.198,42.8,0,0,40],[-0.181,42.8,0,0,40],[-0.179,42.8,0,0,40],[-0.18,42.8,0,0,40],[0.0,51.0,0,0,41],[-0.04,18.5,0,0,42],[-0.55,33.5,0,0,42],[0.32,36.8,0,0,42],[-0.48,53.2,0,0,42],[-0.24,47.3,2,0,43],[-0.26,47.3,2,0,43],[-0.1,47.3,2,0,44]];
const BEST = { mean: -0.01, lo: -0.76, hi: 0.73 };                            // the authors' own adjusted estimate
const pick = (method, place) => EST.filter(e => (method === 'all' || e[2] === Number(method)) && (place === 'all' || (place === 'low' ? e[1] < 37 : place === 'mid' ? e[1] >= 37 && e[1] < 45 : e[1] >= 45)));
function average(rows, by) {
  const n = {}; rows.forEach(e => { n[e[4]] = (n[e[4]] || 0) + 1; }); let s = 0, w = 0; rows.forEach(e => { const q = by === 'study' ? 1 / n[e[4]] : 1; s += q * e[0]; w += q; });
  return { mean: w ? s / w : 0, n: rows.length, studies: Object.keys(n).length, less: rows.filter(e => e[0] < 0).length, zero: rows.filter(e => e[0] === 0).length, more: rows.filter(e => e[0] > 0).length };
}

/* ── Lab 4. A year of days for someone at the middle of a zone who gets up at `up` by the clock and is awake for sixteen hours; work or school runs from 1.5 to 10 hours after getting up.
   Clocks go forward on the EU's dates. byClock false: this person keeps to the sun and lets the clock say what it likes. ── */
function year(lat, up, byClock) {
  const a = day0(Y, 1, 1), out = [];
  for (let i = 0; i < 365; i++) { const s = sun(a + i, lat, 0, 0), dst = RULES.eu(a + i), at = k => { const u = up - k; return { before: lap(s.rise, s.set, u, u + 90), after: lap(s.rise, s.set, u + 600, u + 960), awake: lap(s.rise, s.set, u, u + 960), dark: s.rise > u }; }; out.push({ dst, no: at(0), yes: at(dst && byClock ? 60 : 0) }); }
  return out;
}
function season(lat, up, byClock) { const d = year(lat, up, byClock).filter(x => x.dst), g = (w, k) => d.reduce((s, x) => s + Number(x[w][k]), 0) / d.length; return { days: d.length, before: [g('no', 'before'), g('yes', 'before')], after: [g('no', 'after'), g('yes', 'after')], awake: [g('no', 'awake'), g('yes', 'awake')], dark: [d.filter(x => x.no.dark).length, d.filter(x => x.yes.dark).length] }; }

/* ── Lab 5. Real cities under three rules. ── */
const CITY = { london: [51.507, -0.128, 0, 'eu'], glasgow: [55.861, -4.25, 0, 'eu'], newyork: [40.713, -74.006, -5, 'us'], madrid: [40.417, -3.703, 1, 'eu'], stockholm: [59.329, 18.069, 1, 'eu'], beijing: [39.904, 116.407, 8, 'cn'], guangzhou: [23.129, 113.264, 8, 'cn'], urumqi: [43.825, 87.617, 8, 'cn'] };
function regime(city, how, y = Y) {
  const [lat, lon, tz, rule] = CITY[city], a = day0(y, 1, 1), out = [];
  for (let i = 0; i < 365; i++) { const s = sun(a + i, lat, lon, tz), k = how === 'sum' || (how === 'chg' && RULES[rule](a + i)) ? 60 : 0; out.push({ n: a + i, rise: s.rise + k, set: s.set + k }); }
  return out;
}
function counts(city, how, late, early) { const d = regime(city, how), r = d.reduce((p, x) => x.rise > p.rise ? x : p), s = d.reduce((p, x) => x.set < p.set ? x : p); return { rise: r, set: s, late: d.filter(x => x.rise > late).length, early: d.filter(x => x.set < early).length }; }

/* ── Lab 6. A meeting every Tuesday of 2027, fixed on city A's clock. ── */
const TOWN = { london: [0, 'eu'], newyork: [-5, 'us'], beijing: [8, 'none'], sydney: [10, 'au'], seattle: [-8, 'us'], vancouver: [-7, 'none'] };
const PAIRS = { a: ['london', 'newyork'], b: ['london', 'beijing'], c: ['newyork', 'beijing'], d: ['london', 'sydney'], e: ['seattle', 'vancouver'] };
const offset = (town, n) => TOWN[town][0] + (RULES[TOWN[town][1]](n) ? 1 : 0);
const TUES = Array.from({ length: 52 }, (x, i) => day0(2027, 1, 5) + 7 * i);
const gaps = pair => TUES.map(n => offset(PAIRS[pair][1], n) - offset(PAIRS[pair][0], n));
const moves = pair => { const g = gaps(pair); return TUES.filter((n, i) => i && g[i] !== g[i - 1]); };

return { fmt, day0, ymd, nth, last, from, RULES, solar, sun, hm, lap, Y, oneDay, SEASONS, hourly, kwh, saving, EST, BEST, pick, average, year, season, CITY, regime, counts, TOWN, PAIRS, offset, TUES, gaps, moves };
});
