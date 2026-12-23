/* How calendars keep time: every number on the page. Works in the browser (window.CalendarModels) and in node (module.exports).
   Days are counted as "JDN": the whole number of the civil day (Julian day number at noon). No visible text in this file. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.CalendarModels = make(); })(this, () => {
'use strict';
const D2R = Math.PI / 180, TW = 2 * Math.PI, mod = (a, n) => ((a % n) + n) % n, fl = Math.floor;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const fmt = (x, d = 0) => { const s = Math.abs(x).toFixed(d), [i, f] = s.split('.'), g = i.replace(/\B(?=(\d{3})+(?!\d))/g, ','); return (x < 0 && Number(s) !== 0 ? '−' : '') + g + (f ? '.' + f : ''); };

/* ───────── lengths, in days ───────── */
const YEAR = 365.2422, MONTH = 29.530589;                       // mean tropical year (USNO: 365.2422), mean synodic month

/* ───────── civil calendars as day numbers ───────── */
const jdnG = (y, m, d) => { const a = fl((14 - m) / 12), Y = y + 4800 - a, M = m + 12 * a - 3; return d + fl((153 * M + 2) / 5) + 365 * Y + fl(Y / 4) - fl(Y / 100) + fl(Y / 400) - 32045; };
const jdnJ = (y, m, d) => { const a = fl((14 - m) / 12), Y = y + 4800 - a, M = m + 12 * a - 3; return d + fl((153 * M + 2) / 5) + 365 * Y + fl(Y / 4) - 32083; };
function gOf(j) { const a = j + 32044, b = fl((4 * a + 3) / 146097), c = a - fl(146097 * b / 4), d = fl((4 * c + 3) / 1461), e = c - fl(1461 * d / 4), m = fl((5 * e + 2) / 153); return { y: 100 * b + d - 4800 + fl(m / 10), m: m + 3 - 12 * fl(m / 10), d: e - fl((153 * m + 2) / 5) + 1 }; }
function jOf(j) { const c = j + 32082, d = fl((4 * c + 3) / 1461), e = c - fl(1461 * d / 4), m = fl((5 * e + 2) / 153); return { y: d - 4800 + fl(m / 10), m: m + 3 - 12 * fl(m / 10), d: e - fl((153 * m + 2) / 5) + 1 }; }
const wday = j => mod(j + 1, 7);                                 // 0 = Sunday
const leapG = y => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

/* ───────── ch1: leap rules. pts[n] = how many days later (+) or earlier (-) the same season falls by the calendar after n years ───────── */
const RULES = { none: () => false, four: y => y % 4 === 0, hundred: y => y % 4 === 0 && y % 100 !== 0, full: leapG };
const RULE_YEAR = { none: 365, four: 365.25, hundred: 365.24, full: 365.2425 };
function drift(rule, years) {                                    // the count starts after the year 2000
  const f = RULES[rule], pts = [0]; let days = 0, leaps = 0;
  for (let n = 1; n <= years; n++) { const L = f(2000 + n) ? 1 : 0; leaps += L; days += 365 + L; pts.push(n * YEAR - days); }
  return { pts, leaps, end: pts[years], perDay: Math.abs(1 / (RULE_YEAR[rule] - YEAR)) };
}

/* ───────── ch2: how many whole months fit into N years ───────── */
function cycle(N) { const exact = N * YEAR / MONTH, months = Math.round(exact), extra = months - 12 * N; return { N, exact, months, extra, err: months * MONTH - N * YEAR }; }

/* ───────── ch5: tabular Islamic calendar (30-year cycle, leap years 2 5 7 10 13 16 18 21 24 26 29; 1 Muharram 1 = 16 July 622 Julian) ───────── */
const HLEAP = [2, 5, 7, 10, 13, 16, 18, 21, 24, 26, 29], hLeap = y => HLEAP.includes(mod(y, 30));
const jdnH = (y, m, d) => { const c = fl((y - 1) / 30), r = mod(y - 1, 30); return 1948440 - 1 + c * 10631 + r * 354 + HLEAP.filter(k => k <= r).length + Math.ceil(29.5 * (m - 1)) + d; };
const ramadan = y => jdnH(y, 9, 1);
const hYearOfRamadanIn = g => { let y = Math.round((g - 622) * YEAR / (12 * MONTH)); while (gOf(ramadan(y)).y > g) y--; while (gOf(ramadan(y)).y < g) y++; return y; };

/* ───────── ch6: Hebrew calendar arithmetic: molad 29 d 12 h 793 parts (1 h = 1080 parts), 7 leap years in 19, four postponements ───────── */
const hebLeap = y => mod(7 * y + 1, 19) < 7, HPART = 29 * 25920 + 12 * 1080 + 793;
const hebMonths = y => fl((235 * y - 234) / 19);                 // months before year y
function hebNew(y) {                                             // day number of 1 Tishri
  const at = Y => { const p = 12084 + HPART * hebMonths(Y), day = fl(p / 25920); return mod(3 * (day + 1), 7) < 3 ? day + 1 : day; };
  const a = at(y - 1), b = at(y), c = at(y + 1), fix = c - b === 356 ? 2 : b - a === 382 ? 1 : 0;
  return 347998 + b + fix;
}

/* ───────── Sun and Moon ───────── */
// Earth's heliocentric longitude and distance: VSOP87 (Bretagnon and Francou 1988), leading terms [amplitude, phase, rate per 1000 years], equinox J2000
const L0 = [[1.75347045673, 0, 0], [0.03341656453, 4.66925680415, 6283.0758499914], [0.00034894275, 4.62610242189, 12566.1516999828], [0.00003417572, 2.82886579754, 3.523118349], [0.00003497056, 2.74411783405, 5753.3848848968], [0.00003135899, 3.62767041756, 77713.7714681205], [0.00002676218, 4.41808345438, 7860.4193924392], [0.00002342691, 6.13516214446, 3930.2096962196], [0.00001273165, 2.03709657878, 529.6909650946], [0.00001324294, 0.74246341673, 11506.7697697936], [0.00000901854, 2.04505446477, 26.2983197998], [0.00001199167, 1.10962946234, 1577.3435424478], [0.00000857223, 3.50849152283, 398.1490034082], [0.00000779786, 1.17882681962, 5223.6939198022], [0.0000099025, 5.23268072088, 5884.9268465832], [0.00000753141, 2.53339052847, 5507.5532386674], [0.00000505267, 4.58292599973, 18849.2275499742], [0.00000492392, 4.20505711826, 775.522611324], [0.00000356672, 2.91954114478, 0.0673103028], [0.00000284125, 1.89869240932, 796.2980068164], [0.00000242879, 0.34481445893, 5486.777843175], [0.00000317087, 5.84901948512, 11790.6290886588], [0.00000271112, 0.31486255375, 10977.078804699], [0.00000206217, 4.80646631478, 2544.3144198834], [0.00000205478, 1.86953770281, 5573.1428014331], [0.00000202318, 2.45767790232, 6069.7767545534], [0.00000126225, 1.08295459501, 20.7753954924], [0.00000155516, 0.83306084617, 213.299095438]];
const L1 = [[6283.0758499914, 0, 0], [0.00206058863, 2.67823455808, 6283.0758499914], [0.00004303419, 2.63512233481, 12566.1516999828]], L2 = [[0.00008721859, 1.07253635559, 6283.0758499914]];
const sum = (T, t) => T.reduce((s, a) => s + a[0] * Math.cos(a[1] + a[2] * t), 0);
function nutation(T) { const o = (125.04452 - 1934.136261 * T) * D2R, l = (280.4665 + 36000.7698 * T) * D2R, k = (218.3165 + 481267.8813 * T) * D2R; return (-17.20 * Math.sin(o) - 1.32 * Math.sin(2 * l) - 0.23 * Math.sin(2 * k) + 0.21 * Math.sin(2 * o)) / 3600; }
function sunLong(jde) {                                          // apparent geocentric longitude of the Sun, degrees, equinox of date; jde in Terrestrial Time
  const t = (jde - 2451545) / 365250, T = t * 10, L = sum(L0, t) + t * sum(L1, t) + t * t * sum(L2, t), R = 1.00013988784 + 0.01670699632 * Math.cos(3.09846350258 + 6283.0758499914 * t) + 0.00013956024 * Math.cos(3.05524609456 + 12566.1516999828 * t);
  const prec = (5028.796195 * T + 1.1054348 * T * T) / 3600;
  return mod(L / D2R + 180 + prec + nutation(T) - 20.4898 / 3600 / R, 360);
}
function sunAt(deg, near) { let t = near; for (let i = 0; i < 12; i++) { const e = mod(deg - sunLong(t) + 180, 360) - 180; t += e * 365.2422 / 360; if (Math.abs(e) < 1e-9) break; } return t; }  // moment (TT) nearest to `near` when the Sun reaches deg
// New moon number k (k = 0: 6 January 2000), Meeus, Astronomical Algorithms, ch. 49
function newMoon(k) {
  const T = k / 1236.85, E = 1 - 0.002516 * T - 0.0000074 * T * T, r = x => x * D2R;
  const J = 2451550.09766 + 29.530588861 * k + 0.00015437 * T * T - 0.00000015 * T ** 3 + 0.00000000073 * T ** 4;
  const S = r(2.5534 + 29.1053567 * k - 0.0000014 * T * T), P = r(201.5643 + 385.81693528 * k + 0.0107582 * T * T + 0.00001238 * T ** 3), F = r(160.7108 + 390.67050284 * k - 0.0016118 * T * T - 0.00000227 * T ** 3), O = r(124.7746 - 1.56375588 * k + 0.0020672 * T * T);
  const s = Math.sin;
  let c = -0.4072 * s(P) + 0.17241 * E * s(S) + 0.01608 * s(2 * P) + 0.01039 * s(2 * F) + 0.00739 * E * s(P - S) - 0.00514 * E * s(P + S) + 0.00208 * E * E * s(2 * S) - 0.00111 * s(P - 2 * F) - 0.00057 * s(P + 2 * F) + 0.00056 * E * s(2 * P + S) - 0.00042 * s(3 * P) + 0.00042 * E * s(S + 2 * F) + 0.00038 * E * s(S - 2 * F) - 0.00024 * E * s(2 * P - S) - 0.00017 * s(O) - 0.00007 * s(P + 2 * S) + 0.00004 * s(2 * P - 2 * F) + 0.00004 * s(3 * S) + 0.00003 * s(P + S - 2 * F) + 0.00003 * s(2 * P + 2 * F) - 0.00003 * s(P + S + 2 * F) + 0.00003 * s(P - S + 2 * F) - 0.00002 * s(P - S - 2 * F) - 0.00002 * s(3 * P + S) + 0.00002 * s(4 * P);
  const A = [[299.77 + 0.107408 * k - 0.009173 * T * T, 325], [251.88 + 0.016321 * k, 165], [251.83 + 26.651886 * k, 164], [349.42 + 36.412478 * k, 126], [84.66 + 18.206239 * k, 110], [141.74 + 53.303771 * k, 62], [207.14 + 2.453732 * k, 60], [154.84 + 7.30686 * k, 56], [34.52 + 27.261239 * k, 47], [207.19 + 0.121824 * k, 42], [291.34 + 1.844379 * k, 40], [161.72 + 24.198154 * k, 37], [239.56 + 25.513099 * k, 35], [331.55 + 3.592518 * k, 23]];
  for (const [a, w] of A) c += w * 1e-6 * s(r(a));
  return J + c;
}
// TT minus civil clock, seconds. Espenak and Meeus polynomials to 1972, then the leap-second table; fixed at 69.184 s from 2017 (no leap second since, and none after May 2027)
const LEAPS = [[1972, 42.184], [1972.5, 43.184], [1973, 44.184], [1974, 45.184], [1975, 46.184], [1976, 47.184], [1977, 48.184], [1978, 49.184], [1979, 50.184], [1980, 51.184], [1981.5, 52.184], [1982.5, 53.184], [1983.5, 54.184], [1985.5, 55.184], [1988, 56.184], [1990, 57.184], [1991, 58.184], [1992.5, 59.184], [1993.5, 60.184], [1994.5, 61.184], [1996, 62.184], [1997.5, 63.184], [1999, 64.184], [2006, 65.184], [2009, 66.184], [2012.5, 67.184], [2015.5, 68.184], [2017, 69.184]];
function deltaT(y) {
  if (y >= 1972) { let v = 42.184; for (const [a, b] of LEAPS) if (y >= a) v = b; return v; }
  if (y >= 1961) { const t = y - 1975; return 45.45 + 1.067 * t - t * t / 260 - t ** 3 / 718; }
  if (y >= 1941) { const t = y - 1950; return 29.07 + 0.407 * t - t * t / 233 + t ** 3 / 2547; }
  if (y >= 1920) { const t = y - 1920; return 21.20 + 0.84493 * t - 0.0761 * t * t + 0.0020936 * t ** 3; }
  const t = y - 1900; return -2.79 + 1.494119 * t - 0.0598939 * t * t + 0.0061966 * t ** 3 - 0.000197 * t ** 4;
}
const ZONE = 8;                                                  // Beijing time, UTC+8
const civil = jde => jde - deltaT(2000 + (jde - 2451545) / 365.2425) / 86400 + ZONE / 24;   // TT -> Beijing clock, still as a Julian date
// The Severe Cold term of 1979 came seconds before midnight (17 s in this model, 6 s with JPL's DE440); the published calendars print the next day, so that day is used
const PRINTED = { [jdnG(1979, 1, 20)]: 1 };
const dayOf = jd => fl(jd + 0.5), termDay = (deg, jd) => dayOf(jd) + (deg === 300 && PRINTED[dayOf(jd)] || 0), fromMidnight = jd => { const h = clock(jd); return (h > 12 ? h - 24 : h) * 60; }, clock = jd => mod(jd + 0.5, 1) * 24;                       // civil day number; hour of the day 0..24

/* ───────── ch7-9: the Chinese calendar from the rules of GB/T 33661-2017 ───────── */
const memo = {};
const winter = y => memo['w' + y] || (memo['w' + y] = civil(sunAt(270, 2451900.05 + (y - 2000) * YEAR)));   // winter solstice of year y, Beijing clock
const nm = k => memo['n' + k] || (memo['n' + k] = civil(newMoon(k)));
const lastNewOnOrBefore = day => { let k = Math.round((day - 2451550) / MONTH) + 1; while (dayOf(nm(k)) > day) k--; return k; };
function sui(y) {                                                // the months from the 11th month holding the solstice of y-1 up to the one holding the solstice of y
  if (memo['s' + y]) return memo['s' + y];
  const w0 = winter(y - 1), k0 = lastNewOnOrBefore(dayOf(w0)), k1 = lastNewOnOrBefore(dayOf(winter(y))), n = k1 - k0, months = [];
  const mid = []; for (let i = -1; i <= 13; i++) { const jd = civil(sunAt(270 + 30 * i, w0 + i * YEAR / 12)); mid.push({ i, deg: mod(270 + 30 * i, 360), jd, day: termDay(mod(270 + 30 * i, 360), jd) }); }
  for (let i = 0; i <= n; i++) { const a = dayOf(nm(k0 + i)), b = dayOf(nm(k0 + i + 1)); months.push({ k: k0 + i, start: a, len: b - a, jd: nm(k0 + i), mid: mid.filter(z => z.day >= a && z.day < b) }); }
  const leapAt = n === 13 ? months.findIndex((m, i) => i > 0 && i < 13 && !m.mid.length) : -1; let no = 11;
  months.forEach((m, i) => { if (i === 0) m.no = 11; else if (i === leapAt) { m.no = no; m.leap = true; } else { no = no % 12 + 1; m.no = no; } m.leap = !!m.leap; });
  const next = months.pop();                                     // the 11th month that opens the following count
  return (memo['s' + y] = { y, n, months, next, mid, leapAt });
}
const lunarNewYear = y => sui(y).months.find(m => m.no === 1 && !m.leap).start;
function monthsOfYear(y) {                                       // the months of the Chinese year that begins in Gregorian year y
  const a = sui(y).months, b = sui(y + 1).months; return [...a.slice(a.findIndex(m => m.no === 1 && !m.leap)), ...b.slice(0, b.findIndex(m => m.no === 1 && !m.leap))];
}
function toLunar(j) { let y = gOf(j).y; if (j < lunarNewYear(y)) y--; const m = monthsOfYear(y).find(q => j >= q.start && j < q.start + q.len); return { y, m: m.no, leap: m.leap, d: j - m.start + 1, len: m.len }; }
function fromLunar(y, m, leap, d) { const q = monthsOfYear(y).find(x => x.no === m && x.leap === !!leap); return q && d >= 1 && d <= q.len ? q.start + d - 1 : null; }
const leapOf = y => { const m = monthsOfYear(y).find(q => q.leap); return m ? m.no : 0; };
function terms(y) {                                              // the 24 terms of Gregorian year y, from Minor Cold (285 deg)
  if (memo['t' + y]) return memo['t' + y]; const out = []; let t = 2451549.7 + (y - 2000) * YEAR;
  for (let i = 0; i < 25; i++) { const deg = mod(285 + 15 * i, 360), jde = sunAt(deg, t), jd = civil(jde); out.push({ i: i % 24, deg, jd, day: termDay(deg, jd), hour: clock(jd) }); t = jde + 15.2; }
  return (memo['t' + y] = out);
}

/* ───────── a moment this close to midnight cannot be dated safely in advance (against JPL's DE440 this model is at most 17 s off for new Moons and 55 s for solar terms; the observatories warn of the same cases) ───────── */
const doubtful = jd => Math.abs(fromMidnight(jd)) < 2 && gOf(dayOf(jd)).y > 2026;
/* The Hong Kong Observatory's table starts two months one day earlier, and one solar term too (tests/models.cjs derives these lists from the table) */
const HKO_MONTH = [jdnG(2057, 9, 29), jdnG(2097, 8, 8)], HKO_TERM = [jdnG(2084, 3, 20)];
const hkoStart = a => a - (HKO_MONTH.includes(a) ? 1 : 0);
function toLunarHKO(j) { const q = toLunar(j); if (HKO_MONTH.includes(j + 1)) { const n = toLunar(j + 1); return { ...n, d: 1, len: n.len + 1 }; } const a = j - q.d + 1; return HKO_MONTH.includes(a) ? { ...q, d: q.d + 1, len: q.len + 1 } : q; }
function fromLunarHKO(y, m, leap, d) { const q = monthsOfYear(y).find(x => x.no === m && x.leap === !!leap); if (!q) return null; const a = hkoStart(q.start), b = hkoStart(q.start + q.len); return d >= 1 && d <= b - a ? a + d - 1 : null; }
const monthDoubt = j => { const m = toLunar(j), q = monthsOfYear(m.y).find(x => j >= x.start && j < x.start + x.len); return doubtful(q.jd) || doubtful(nm(q.k + 1)); };
/* ───────── ch6: three new years in Gregorian year y, as day numbers ───────── */
function newYears(y) { const out = { zh: lunarNewYear(y), heb: hebNew(y + 3761), isl: [] }; for (let h = Math.floor((y - 622) * YEAR / (12 * MONTH)) - 1, n = 0; n < 5; n++, h++) { const j = jdnH(h, 1, 1); if (gOf(j).y === y) out.isl.push(j); } return out; }
const doy = j => j - jdnG(gOf(j).y, 1, 1) + 1;

return { fromMidnight, doubtful, monthDoubt, HKO_MONTH, HKO_TERM, toLunarHKO, fromLunarHKO, newYears, doy, termDay, YEAR, MONTH, D2R, TW, mod, clamp, fmt, jdnG, jdnJ, gOf, jOf, wday, leapG, RULES, RULE_YEAR, drift, cycle, HLEAP, hLeap, jdnH, ramadan, hYearOfRamadanIn, hebLeap, hebMonths, hebNew, HPART, sunLong, sunAt, newMoon, deltaT, civil, dayOf, clock, winter, nm, sui, lunarNewYear, monthsOfYear, toLunar, fromLunar, leapOf, terms };
});
