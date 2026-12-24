/* What entanglement is: pure models, no text. Works in the page (window.PairModels) and in node.
   Cards: 0 = black, 1 = red. Answers: 1 = yes, 0 = no. A round is won when the answers are equal, unless both cards are red; then they must differ.
   Angles are photon polariser angles in degrees: two photons of a pair agree with chance cos² of the angle between the polarisers. */
(function (root, make) { const m = make(); if (typeof module === 'object' && module.exports) module.exports = m; else root.PairModels = m; })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
const RAD = Math.PI / 180, PLAN = 0.75, QUANTUM = Math.cos(22.5 * RAD) ** 2, V_MIN = Math.SQRT1_2;
const ALICE = [0, 45], BOB = [22.5, -22.5];          // the angle each player uses for a black card and for a red card

function fmt(x, d) {
  if (!isFinite(x)) return '—';
  const s = Math.abs(x).toFixed(d), [i, f] = s.split('.'), neg = x < 0 && Number(s) !== 0;
  return (neg ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
}
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const sup = n => String(n).split('').map(c => SUP[c]).join('');
function sci(x, d) { if (x === 0) return '0'; let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (Number(Math.abs(m).toFixed(d)) >= 10) { m /= 10; e++; } return fmt(m, d) + ' × 10' + sup(e); }

/* seeded random numbers (mulberry32), so every run can be repeated */
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ── the game ── */
const wins = (x, y, a, b) => (a === b) !== (x === 1 && y === 1);
const CARDS = [[0, 0], [0, 1], [1, 0], [1, 1]];
function plan(p) { const w = CARDS.map(([x, y]) => wins(x, y, p[x], p[2 + y])); return { w, n: w.filter(Boolean).length }; }   // p = [Alice black, Alice red, Bob black, Bob red]
const PLANS = Array.from({ length: 16 }, (_, i) => [i & 1, (i >> 1) & 1, (i >> 2) & 1, (i >> 3) & 1]);

/* ── the pair ── */
const agree = (deg, v = 1) => (1 + v * Math.cos(2 * deg * RAD)) / 2;
const pairWin = (x, y, v = 1) => { const p = agree(ALICE[x] - BOB[y], v); return x && y ? 1 - p : p; };
const gameRate = (v = 1) => CARDS.reduce((s, [x, y]) => s + pairWin(x, y, v), 0) / 4;
/* a simple note: each pair carries one hidden direction, and a polariser answers "yes" when it is within 45° of it */
const note = deg => 1 - Math.abs(deg) / 90;
const rateOfS = S => 0.5 + S / 8;

/* one simulated round with a pair. The program knows both cards when it draws; two separated boxes could not do this. */
function pairRound(r, v = 1) { const x = r() < 0.5 ? 0 : 1, y = r() < 0.5 ? 0 : 1, a = r() < 0.5 ? 0 : 1, same = r() < agree(ALICE[x] - BOB[y], v), b = same ? a : 1 - a; return { x, y, a, b, win: wins(x, y, a, b) }; }
function planRound(r, p) { const x = r() < 0.5 ? 0 : 1, y = r() < 0.5 ? 0 : 1, a = p[x], b = p[2 + y]; return { x, y, a, b, win: wins(x, y, a, b) }; }

/* chance of at least k wins in n independent rounds, each won with chance p */
const LF = [0]; const lf = n => { while (LF.length <= n) LF.push(LF[LF.length - 1] + Math.log(LF.length)); return LF[n]; };
function tail(n, k, p) { if (k <= 0) return 1; if (k > n) return 0; let s = 0; const lp = Math.log(p), lq = Math.log(1 - p); for (let i = n; i >= k; i--) s += Math.exp(lf(n) - lf(i) - lf(n - i) + i * lp + (n - i) * lq); return Math.min(1, s); }

/* ── cheating by silence. In a share t of the rounds one partner (picked at random beforehand) guesses the other's card g,
   the other stays silent when the guess was wrong; the plan they follow wins for sure when it was right. In the rest they use a plan for 75%. ── */
function silent(t) {
  const both = 1 - t / 2, one = 1 - t / 4, won = t / 2 + PLAN * (1 - t);
  return { both, one, partner: both / one, shown: won / both, counted: PLAN };
}
const SILENT_NEEDED = 2 - Math.SQRT2;                 // the share t at which the shown rate reaches cos² 22.5°
function silentRound(r, t) {
  const x = r() < 0.5 ? 0 : 1, y = r() < 0.5 ? 0 : 1;
  if (r() >= t) return { x, y, a: 1, b: 1, quiet: 0, win: wins(x, y, 1, 1), winYes: wins(x, y, 1, 1) };
  const bobQuiet = r() < 0.5, g = r() < 0.5 ? 0 : 1;  // the note both boxes carry: who may stay silent, and the guess
  const mine = bobQuiet ? x : y, other = bobQuiet ? y : x, ans = mine && g ? 0 : 1, hush = other !== g;
  const a = bobQuiet ? ans : 1, b = bobQuiet ? 1 : ans;
  return { x, y, a, b, quiet: hush ? (bobQuiet ? 2 : 1) : 0, win: !hush && wins(x, y, a, b), winYes: wins(x, y, a, b) };   // the silent one is written down as "yes", which is also what they would have said
}

/* ── a picture sent by choosing settings: 0 = Alice measures at 0° like Bob, 1 = at 45° ── */
const PICS = {
  heart: ['.........', '.XX...XX.', 'XXXX.XXXX', 'XXXXXXXXX', 'XXXXXXXXX', '.XXXXXXX.', '..XXXXX..', '...XXX...', '....X....'],
  arrow: ['....X....', '...XXX...', '..XXXXX..', '.XXXXXXX.', '...XXX...', '...XXX...', '...XXX...', '...XXX...', '...XXX...'],
  cross: ['XX.....XX', 'XXX...XXX', '.XXX.XXX.', '..XXXXX..', '...XXX...', '..XXXXX..', '.XXX.XXX.', 'XXX...XXX', 'XX.....XX']
};
const bits = k => PICS[k].join('').split('').map(c => (c === 'X' ? 1 : 0));
function send(pic, n, seed) {
  const r = rng(seed), src = bits(pic), alone = [], after = []; let yes = 0;
  for (const s of src) { let y = 0, diff = 0; for (let i = 0; i < n; i++) { const b = r() < 0.5 ? 1 : 0, same = r() < agree(s ? 45 : 0); y += b; if (!same) diff++; } yes += y; alone.push(2 * y > n ? 1 : 2 * y < n ? 0 : r() < 0.5 ? 1 : 0); after.push(diff ? 1 : 0); }
  const right = v => v.filter((q, i) => q === src[i]).length;
  return { src, alone, after, yes: yes / (n * src.length), rightAlone: right(alone), rightAfter: right(after) };
}

/* ── three steps of 22.5° ── */
const step = 1 - QUANTUM, stepsMax = 3 * step, stepsReal = 1 - agree(67.5);

return { RAD, PLAN, QUANTUM, V_MIN, ALICE, BOB, fmt, sup, sci, rng, wins, CARDS, plan, PLANS, agree, pairWin, gameRate, note, rateOfS, pairRound, planRound, tail, silent, SILENT_NEEDED, silentRound, PICS, bits, send, step, stepsMax, stepsReal };
});
