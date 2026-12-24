/* Models for "Why Are There 60 Minutes in an Hour?". Pure functions, no text. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.HourModels = make(); })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), rad = a => a * Math.PI / 180;
function fmt(x, d = 0) { const s = Math.abs(x).toFixed(d), [a, b] = s.split('.'); return (x < 0 && Number(s) !== 0 ? '−' : '') + a.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (b ? '.' + b : ''); }
const trim = (x, d) => fmt(x, d).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');             // up to d decimals, no trailing zeros

/* ── sharing: which cuts of n come out whole ── */
const divisors = n => { const o = []; for (let k = 1; k <= n; k++) if (n % k === 0) o.push(k); return o; };
const cut = (n, k) => ({ whole: n % k === 0, q: Math.floor(n / k), r: n % k, each: n / k });
const fewer = n => { const d = divisors(n).length; for (let m = 1; m < n; m++) if (divisors(m).length >= d) return false; return true; };  // true: every smaller number has fewer divisors
const SMALL = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], wholeCuts = n => SMALL.filter(k => n % k === 0);

/* ── numbers in sixties: three places [3600s, 60s, 1s] and what a scribe's marks can mean ── */
const PLACES = [3600, 60, 1];
const value = d => d[0] * 3600 + d[1] * 60 + d[2];
const places = n => [Math.floor(n / 3600), Math.floor(n / 60) % 60, n % 60];
const marks = d => 'T'.repeat(Math.floor(d / 10)) + 'O'.repeat(d % 10);                         // T: the sign for ten, O: the sign for one
// how: 'late' marks a gap inside a number but not at its end; 'spaced' keeps digits apart but leaves gaps unmarked; 'crammed' runs every sign together
function written(d, how) {
  if (how === 'late') { const e = d.slice(); while (e.length && e[0] === 0) e.shift(); while (e.length && e[e.length - 1] === 0) e.pop(); return e.map(x => x === 0 ? '/' : marks(x)).join(' '); }
  const e = d.filter(x => x > 0).map(marks); return e.join(how === 'spaced' ? ' ' : '');
}
function readings(d, how) {
  const out = new Set(); if (value(d) === 0) return [];
  if (how === 'late') { const e = d.slice(); while (e[0] === 0) e.shift(); while (e[e.length - 1] === 0) e.pop(); for (let s = 0; s + e.length <= 3; s++) { const v = [0, 0, 0]; e.forEach((x, i) => { v[s + i] = x; }); out.add(value(v)); } }
  else if (how === 'spaced') { const e = d.filter(x => x > 0), put = (i, from, v) => { if (i === e.length) { out.add(value(v)); return; } for (let p = from; p <= 3 - (e.length - i); p++) { const w = v.slice(); w[p] = e[i]; put(i + 1, p + 1, w); } }; put(0, 0, [0, 0, 0]); }
  else { const s = written(d, how), go = (p, at, v) => { if (p === 3) { if (at === s.length) out.add(value(v)); return; } for (let t = 0; t <= 5; t++) { if (t && s[at + t - 1] !== 'T') break; for (let o = 0; o <= 9; o++) { if (o && s[at + t + o - 1] !== 'O') break; const w = v.slice(); w[p] = t * 10 + o; go(p + 1, at + t + o, w); } } }; go(0, 0, [0, 0, 0]); }
  return [...out].sort((a, b) => a - b);
}

/* ── hours that change with the season: centre of the Sun, no refraction, circular orbit, solar time ── */
const TILT = 23.44, YEAR = 365.25, EQUINOX = 80;                                               // day 80 of the year is about 21 March
const decl = day => Math.asin(Math.sin(rad(TILT)) * Math.sin(2 * Math.PI * (day - EQUINOX) / YEAR));   // radians
const daylight = (lat, day) => 24 / Math.PI * Math.acos(clamp(-Math.tan(rad(lat)) * Math.tan(decl(day)), -1, 1));   // hours
const JUNE = EQUINOX + YEAR / 4, DECEMBER = EQUINOX + 3 * YEAR / 4;
function season(lat, day, n = 0) { const D = daylight(lat, day), rise = 12 - D / 2; return { D, rise, set: 12 + D / 2, day: D * 5, night: (24 - D) * 5, from: rise + (n - 1) * D / 12, to: rise + n * D / 12, ke: D / 24 * 100 }; }
const hm = h => { const m = Math.round(h * 60); return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
const MONTHS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function date(day) { let d = day, m = 0; while (d > MONTHS[m]) { d -= MONTHS[m]; m++; } return { m: m + 1, d }; }

/* ── decimal time: 10 hours of 100 minutes of 100 seconds ── */
const DEC = { hour: 144, minute: 86.4, second: 0.864 };                                        // in our minutes, seconds, seconds
function toDecimal(sec) { const t = Math.floor(sec * 100000 / 86400 + 1e-9); return { h: Math.floor(t / 10000), m: Math.floor(t / 100) % 100, s: t % 100, t }; }
const days = (a, b) => Math.round((Date.UTC(...b) - Date.UTC(...a)) / 864e5);                    // [year, month from 0, day]

/* ── a day of your own ── */
const FRACS = [2, 3, 4, 5, 6, 8, 10, 12];
const tenPower = n => { while (n > 1 && n % 10 === 0) n /= 10; return n === 1; };
function design(D, H, S) { const row = n => FRACS.map(k => n % k === 0); const g = [row(D), row(H), row(S)]; return { hour: 1440 / D, minute: 86400 / (D * H), second: 86400 / (D * H * S), grid: g, whole: g.flat().filter(Boolean).length, step: H * S, easy: tenPower(H * S) }; }

return { clamp, rad, fmt, trim, divisors, cut, fewer, SMALL, wholeCuts, PLACES, value, places, marks, written, readings, TILT, decl, daylight, JUNE, DECEMBER, season, hm, date, DEC, toDecimal, days, FRACS, tenPower, design };
});
