/* How Brunelleschi's dome was built: every calculation on the page. Works in the browser (window.DomeModels) and in node (require).
   Units: metres, newtons, kilograms; angles in degrees unless a name says otherwise. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.DomeModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const fmt = (x, d = 0) => { const s = Math.abs(x).toFixed(d), z = Number(s) === 0, p = s.split('.'); return (x < 0 && !z ? '−' : '') + p[0].replace(/\B(?=(\d{3})+$)/g, ',') + (p[1] ? '.' + p[1] : ''); };
const RAD = Math.PI / 180, sin = a => Math.sin(a * RAD), cos = a => Math.cos(a * RAD), tan = a => Math.tan(a * RAD);

/* ───────── the inner edge at a corner ───────── */
/* Como 2009: the circle through the inner corners has a radius of 22.62 m. Pointed fifth: the arc's radius is 4/5 of that circle's diameter. */
const CORNER = 2 * 22.62, FLATS = CORNER * cos(22.5), ARC = 0.8 * CORNER, OFF = ARC - CORNER / 2, BRACCIO = FLATS / 72;
const reach = z => Math.sqrt(ARC * ARC - z * z) - OFF; // distance from the axis at height z above the springing
const lean = z => Math.asin(z / ARC) / RAD; // tilt of a bed that points to the centre of the arc
const heightOf = a => ARC * sin(a);

/* ───────── one brick on a sloping bed ───────── */
const grip = mu => Math.atan(mu) / RAD; // the steepest bed on which friction alone holds
function brick(a, mu) { const g = grip(mu), d = a - g; return { down: sin(a), most: mu * cos(a), short: Math.max(0, sin(a) - mu * cos(a)), state: Math.abs(d) < 0.5 ? 'edge' : d < 0 ? 'hold' : 'slide' }; }

/* ───────── a ring of wedge stones ───────── */
/* push: level push each stone needs from its neighbours, in stone weights; squeeze: the force passed from stone to stone round a closed ring */
function ring(n, laid, a, mu) {
  const d = a - grip(mu), push = d > 0 ? tan(d) : 0, closed = laid === n, rough = d <= 0;
  return { push, squeeze: push / (2 * Math.sin(Math.PI / n)), loose: rough || closed ? 0 : laid, state: !laid ? 'empty' : rough ? 'rough' : closed ? 'closed' : 'open' };
}

/* ───────── a course divided by upright bricks ───────── */
const COURSE = 96, SLOPE = 45, MU = 0.6;
function course(uprights, laid) {
  const n = uprights ? COURSE / uprights : COURSE, p = brick(SLOPE, MU).short, loose = laid % n;
  /* flat arch as deep as one brick is long: least thrust = load × span² ÷ (8 × depth) */
  return { piece: n, loose, most: n - 1, thrust: uprights ? p * n * n / 8 : null, done: Math.floor(laid / n), state: !laid ? 'start' : uprights ? (loose ? 'part' : 'shut') : (laid < COURSE ? 'bare' : 'ring') };
}

/* ───────── thin half-sphere under its own weight ───────── */
/* forces per metre, as multiples of (weight per square metre × radius); a is counted from the top; hoop > 0 pulls */
const down = a => 1 / (1 + cos(a)), hoop = a => 1 / (1 + cos(a)) - cos(a);
const TURN = Math.acos((Math.sqrt(5) - 1) / 2) / RAD;

/* ───────── the ox hoist ───────── */
const HOIST = { pull: 900, arm: 3, walk: 0.7, gear: 2, high: 55, drums: { thick: 0.6, mid: 0.4, thin: 0.2 } }, G = 9.81;
function hoist(drum, kg, loss) {
  const r = HOIST.drums[drum], keep = 1 - loss, need = kg * G * r / (HOIST.arm * HOIST.gear * keep), speed = HOIST.walk / HOIST.arm / HOIST.gear * r;
  return { need, speed, time: HOIST.high / speed, out: kg * G * HOIST.high, put: kg * G * HOIST.high / keep, most: HOIST.pull * HOIST.arm * HOIST.gear * keep / r / G, can: need <= HOIST.pull };
}
function fits(kg, loss) { return ['thick', 'mid', 'thin'].filter(d => hoist(d, kg, loss).can); }

return { fmt, CORNER, FLATS, ARC, OFF, BRACCIO, reach, lean, heightOf, grip, brick, ring, COURSE, SLOPE, MU, course, down, hoop, TURN, HOIST, hoist, fits };
});
