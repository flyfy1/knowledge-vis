/* How film editing works: every number the labs and the prose compute. No DOM. Settings marked OWN are the author's. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.FilmModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const fmt = (x, d) => { const s = Number(x).toFixed(d || 0); return (/^-0(\.0*)?$/.test(s) ? s.slice(1) : s).replace('-', '−'); };
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const ease = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };

/* ch1: pictures per second on a screen that redraws R times a second. The picture on show at redraw i is floor(i·f/R). */
const pictureAt = (i, R, f) => Math.floor(i * f / R + 1e-9);
function cadence(R, f) {
  if (f >= R) return { real: R, min: 1, max: 1 };
  const holds = []; let last = 0, start = 0;
  for (let i = 1; i <= R * 4; i++) { const p = pictureAt(i, R, f); if (p !== last) { holds.push(i - start); start = i; last = p; } }
  return { real: f, min: Math.min(...holds), max: Math.max(...holds) };
}
// Wertheimer 1912 as summarised by Galifret 2006, for two lines shown one after the other: under 30 ms together, about 60 ms best motion, over 200 ms one then the other
const WERT = { together: 30, best: 60, apart: 200 };
const motionKind = f => { const g = 1000 / f; return g > WERT.apart ? 'apart' : g >= WERT.together ? 'move' : 'fine'; };
const smear = (step, angle) => step * angle / 360;           // share of the step covered while the shutter is open
const exposure = (angle, f) => angle / 360 / f;              // seconds

/* ch2: a projector shutter: f pictures a second, each lit n times, equal light and dark parts (OWN: half and half) */
const flashes = (f, n) => f * n;
// even blinking on a screen: k redraws light, k dark
const blinks = R => [1, 2, 3, 4].map(k => R / (2 * k));
const darkGap = (f, n) => 1000 / (f * n) / 2;
const lum = hex => { const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
const PATCH = { lo: '#7a7a7a', hi: '#888888', mid: '#818181', px: 48, slowHz: 2, maxSec: 8 };

/* ch3: three shots in any order. What the order makes the viewer do, by the page's own rules (OWN) */
const ORDERS = ['pfo', 'pof', 'fpo', 'fop', 'opf', 'ofp'];
function readOrder(o) {
  const i = k => o.indexOf(k), look = i('o') === i('f') + 1, react = i('f') === i('o') + 1;
  return { link: look ? 'look' : react ? 'react' : 'none', where: ['first', 'mid', 'last'][i('p')] };
}
const cutPlan = lens => { const T = lens.reduce((a, b) => a + b, 0); return { total: T, asl: T / lens.length, cuts: lens.length - 1 }; };

/* ch4: two people on the line of action, A at x = −1 and B at x = +1; the camera goes round the middle at distance r and looks at it.
   Angles in degrees, −90 is straight in front (the side where A is on the left). */
function view(deg, r) {
  r = r || 3.2; const a = deg * Math.PI / 180, cx = r * Math.cos(a), cy = r * Math.sin(a), fx = -Math.cos(a), fy = -Math.sin(a), rx = fy, ry = -fx;
  const P = x => { const dx = x - cx, dy = -cy, dep = dx * fx + dy * fy; return { x: (dx * rx + dy * ry) / dep, k: 1 / dep, dep }; };
  const A = P(-1), B = P(1), gap = B.x - A.x;
  return { A, B, left: Math.abs(gap) < 0.12 ? 'line' : gap > 0 ? 'A' : 'B', faceA: rx, cam: [cx, cy] };
}
const turn = (a, b) => { const d = Math.abs(((a - b) % 360 + 540) % 360 - 180); return d; };
const sameSide = (a, b) => { const x = view(a).left, y = view(b).left; return x === 'line' || y === 'line' ? 'line' : x === y ? 'same' : 'cross'; };

/* ch5: an arm lifts a cup: still, then an eased swing of the forearm through 100 degrees in 1.2 s (OWN) */
const ARM = { t0: 1, dur: 1.2, deg: 100 };
const arm = t => ARM.deg * ease((t - ARM.t0) / ARM.dur);
// the second shot starts at action time cut + off: off > 0 leaves action out, off < 0 shows some of it twice
const joint = (cut, off) => ({ out: arm(cut), in: arm(cut + off), jump: arm(cut + off) - arm(cut), frames: Math.round(off * 24) });

/* ch7: the page's own film, 16 shots. type = the kind of cut that opens the shot (Smith and Henderson's four kinds). */
const FILM = [
  { id: 's1', set: 'street', d: 3.4, type: null }, { id: 's2', set: 'street', d: 2.4, type: 'within' }, { id: 's3', set: 'street', d: 1.6, type: 'within' }, { id: 's4', set: 'street', d: 1.4, type: 'action' },
  { id: 's5', set: 'room', d: 3.0, type: 'between' }, { id: 's6', set: 'room', d: 1.8, type: 'within' }, { id: 's7', set: 'room', d: 1.6, type: 'gaze' }, { id: 's8', set: 'room', d: 2.0, type: 'within' },
  { id: 's9', set: 'room', d: 1.8, type: 'action' }, { id: 's10', set: 'room', d: 2.0, type: 'within' }, { id: 's11', set: 'room', d: 1.8, type: 'gaze' }, { id: 's12', set: 'street', d: 3.2, type: 'between' },
  { id: 's13', set: 'street', d: 2.4, type: 'action' }, { id: 's14', set: 'street', d: 1.6, type: 'within' }, { id: 's15', set: 'street', d: 1.6, type: 'gaze' }, { id: 's16', set: 'room', d: 3.0, type: 'between' }
];
const TYPES = ['between', 'within', 'action', 'gaze'];
function filmPlan() { let t = 0; const at = FILM.map(s => { const a = t; t = Math.round((t + s.d) * 1000) / 1000; return a; }); return { at, total: t, cuts: at.slice(1), asl: t / FILM.length }; }
const shotAt = t => { const { at } = filmPlan(); let k = 0; while (k + 1 < at.length && t >= at[k + 1] - 1e-9) k++; return k; };
// a press counts for the newest cut not yet taken that came 0.15 to 1.5 s earlier (OWN window)
const WIN = [0.15, 1.5];
function score(cuts, presses) {
  const took = cuts.map(() => null); let extra = 0;
  for (const p of [...presses].sort((a, b) => a - b)) { let hit = -1; cuts.forEach((c, i) => { if (took[i] == null && p - c >= WIN[0] && p - c <= WIN[1]) hit = i; }); if (hit < 0) extra++; else took[hit] = p - cuts[hit]; }
  const lags = took.filter(v => v != null); return { took, hits: lags.length, missed: cuts.length - lags.length, extra, lag: lags.length ? lags.reduce((a, b) => a + b, 0) / lags.length : null };
}
// Smith and Henderson 2008: share of cuts missed, per cent, seven viewers
const MISSED = { all: 15.8, between: 9.4, within: 25.1, action: 32.4, gaze: 10.9 };

/* ch9: shot lengths as a lognormal with a given mean. sigma from Salt's median/mean = 0.620 over 1,520 sound features */
const ASL = { silent: 7.5, early: 10.5, mid: 7.0, late: 4.3, short: 2.59 };
// the four sets in AutoShot 2023, supplement, table 1
const SETS = { short: 2.59, rai: 5.65, bbc: 6.57, clip: 15.34 };
// silent features are more even: 0.711 over 186 films, same page
const MEDIAN_RATIO = 0.62, SILENT_RATIO = 0.711, shape = ratio => Math.sqrt(2 * Math.log(1 / ratio)), SIGMA = shape(MEDIAN_RATIO), SIGMA_SILENT = shape(SILENT_RATIO);
const erf = x => { const t = 1 / (1 + 0.5 * Math.abs(x)), r = 1 - t * Math.exp(-x * x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); return x >= 0 ? r : -r; };
function lengths(mean, sigma) {
  const mu = Math.log(mean) - sigma * sigma / 2, cdf = x => x <= 0 ? 0 : 0.5 * (1 + erf((Math.log(x) - mu) / (sigma * Math.SQRT2)));
  return { mu, median: Math.exp(mu), cdf, pdf: x => x <= 0 ? 0 : Math.exp(-Math.pow((Math.log(x) - mu) / sigma, 2) / 2) / (x * sigma * Math.sqrt(2 * Math.PI)) };
}
const perHour = mean => 3600 / mean;
return { fmt, clamp, ease, pictureAt, cadence, WERT, motionKind, smear, exposure, flashes, blinks, darkGap, lum, PATCH, ORDERS, readOrder, cutPlan, view, turn, sameSide, ARM, arm, joint, FILM, TYPES, filmPlan, shotAt, WIN, score, MISSED, ASL, SETS, MEDIAN_RATIO, SIGMA, SIGMA_SILENT, lengths, perHour };
});
