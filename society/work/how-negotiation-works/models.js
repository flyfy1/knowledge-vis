/* How negotiation works: the page's models. Every setting marked OURS is this page's own illustration, not a measurement.
   - ch3  split. Two people can make 100 together; alone they have a and b. Nash (1950): maximise (x - a)^r (100 - x - b); r = 1 is the plain
          solution, r < 1 a first person who values extra gains less and less (OURS). Alternating offers with patience d (Rubinstein 1982) and
          outside options taken only after refusing (Binmore, Shaked & Sutton): the responder is given max(d * own future, option).
   - ch4  ultimatum. The smallest share a person accepts is normal(m, s), cut to 0..50. Expected take = (100 - x) P(accepts x). m, s OURS.
   - ch5  first offer. A simple rule, not a person: price = w * opening + (1 - w) * reply. The buyer's limit is normal(mu, sd); the buyer leaves if the
          price is above the limit, or if the ask is above (1 + h) * limit. All settings OURS.
   - ch6  four issues, five levels each, 625 packages. Points OURS.
   - ch7  split-the-difference double auction (Chatterjee & Samuelson 1983): value v and cost c uniform on 0..1, trade if bid >= ask, price halfway.
          Shading k = 0 is honest, k = 1 the linear equilibrium b = 2v/3 + 1/12, s = 2c/3 + 1/4.
   DATA: figures copied from the papers named in BRIEF.md. */
(function (root) {
  'use strict';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function fmt(x, d) {
    let s = Number(x).toFixed(d || 0); if (Number(s) === 0) s = s.replace('-', '');
    const p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); return p.join('.');
  }
  // normal distribution function (Abramowitz & Stegun 26.2.17 is too coarse here; use the series and continued fraction)
  function Phi(z) {
    const x = Math.abs(z); let p;
    if (x > 8) p = 0;
    else if (x < 3) { let t = x, s = x; for (let k = 1; k < 80; k++) { t *= -x * x / (2 * k); s += t / (2 * k + 1); } p = 0.5 - s / Math.sqrt(2 * Math.PI); }
    else { let f = 0; for (let k = 60; k > 0; k--) f = k / (x + f); p = Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI) / (x + f); }
    return z > 0 ? 1 - p : p;
  }

  /* ch3 */
  const PIE = 100, SPLIT = { a: 30, b: 0, d: 0.95, r: 1 };
  function nash(a, b, r) { const s = PIE - a - b; return s < 0 ? null : a + s * (r == null ? 1 : r) / (1 + (r == null ? 1 : r)); }
  // what the first proposer (person A) gets: iterate the two proposers' values to the fixed point
  function turns(a, b, d) {
    if (a + b > PIE) return null;
    let A = PIE, B = PIE; for (let i = 0; i < 4000; i++) { const A2 = PIE - Math.max(d * B, b), B2 = PIE - Math.max(d * A2, a); if (Math.abs(A2 - A) + Math.abs(B2 - B) < 1e-12) { A = A2; B = B2; break; } A = A2; B = B2; }
    return A;
  }
  function split(o) { const P = Object.assign({}, SPLIT, o); return { P, surplus: PIE - P.a - P.b, nash: nash(P.a, P.b, P.r), turns: turns(P.a, P.b, P.d), even: PIE / 2 }; }

  /* ch4 */
  const ULT = { m: 25, s: 12, x: 40 };
  function accept(x, m, s) { const lo = Phi(-m / s), hi = Phi((50 - m) / s); return clamp((Phi((x - m) / s) - lo) / (hi - lo), 0, 1); }
  function ultimatum(o) {
    const P = Object.assign({}, ULT, o), take = x => (PIE - x) * accept(x, P.m, P.s); let best = 0; for (let x = 0; x <= 50; x += 0.5) if (take(x) > take(best) + 1e-9) best = x;
    return { P, yes: accept(P.x, P.m, P.s), take: take(P.x), best, bestTake: take(best), take1: take(1), curve: take };
  }

  /* ch5 */
  const OPEN = { A: 130, O: 85, w: 0.6, h: 0.15, c: 70, mu: 120, sd: 18 };
  function opening(o) {
    const P = Object.assign({}, OPEN, o), mine = P.w * P.A + (1 - P.w) * P.O, theirs = P.w * P.O + (1 - P.w) * P.A;
    const deal = p => (p < P.c ? 0 : 1 - Phi((Math.max(p, P.A / (1 + P.h)) - P.mu) / P.sd)), side = p => ({ price: p, deal: deal(p), gain: Math.max(0, p - P.c) * deal(p) });
    return { P, mine: side(mine), theirs: side(theirs) };
  }
  function bestAsk(o) { let b = null; for (let A = 80; A <= 220; A++) { const g = opening(Object.assign({}, o, { A })).mine.gain; if (!b || g > b.gain + 1e-9) b = { A, gain: g }; } return b; }

  /* ch6: points for the employee and the company at levels 0..4 */
  const ISSUES = [
    { id: 'pay', me: [0, 10, 20, 30, 40], you: [40, 30, 20, 10, 0] },
    { id: 'home', me: [0, 8, 16, 24, 32], you: [12, 9, 6, 3, 0] },
    { id: 'start', me: [0, 2, 4, 6, 8], you: [28, 21, 14, 7, 0] },
    { id: 'team', me: [0, 5, 10, 15, 20], you: [0, 5, 10, 15, 20] }
  ];
  const FLOOR = 35; // both sides' points without a deal, OURS
  const score = L => L.reduce((s, l, i) => [s[0] + ISSUES[i].me[l], s[1] + ISSUES[i].you[l]], [0, 0]);
  const PACK = []; for (let i = 0; i < 625; i++) { const L = [Math.floor(i / 125), Math.floor(i / 25) % 5, Math.floor(i / 5) % 5, i % 5], s = score(L); PACK.push({ L, me: s[0], you: s[1] }); }
  const better = (p, q) => p.me >= q.me && p.you >= q.you && (p.me > q.me || p.you > q.you);
  PACK.forEach(p => { p.edge = !PACK.some(q => better(q, p)); });
  function pack(L) { const s = score(L), here = { L, me: s[0], you: s[1] }; const up = PACK.filter(q => better(q, here)); return { L, me: s[0], you: s[1], up: up.length, edge: !up.length, ok: s[0] >= FLOOR && s[1] >= FLOOR }; }
  // a simple rule, not a person: change at most two issues so that the side that gains less gains as much as possible
  function swap(L) {
    const h = pack(L); let best = null; for (const q of PACK) { const n = q.L.filter((l, i) => l !== L[i]).length; if (!n || n > 2) continue; const g = Math.min(q.me - h.me, q.you - h.you), t = q.me + q.you - h.me - h.you; if (g < 0 || t <= 0) continue; if (!best || g > best.g || (g === best.g && t > best.t)) best = { L: q.L.slice(), g, t }; }
    return best;
  }
  const nashPack = PACK.reduce((b, p) => (p.me < FLOOR || p.you < FLOOR ? b : !b || (p.me - FLOOR) * (p.you - FLOOR) > (b.me - FLOOR) * (b.you - FLOOR) ? p : b), null);

  /* ch7 */
  const HIDE = { kb: 1, ks: 1 };
  const bid = (v, k) => v - k * Math.max(0, v / 3 - 1 / 12), ask = (c, k) => c + k * Math.max(0, 0.25 - c / 3);
  function hidden(o, n) {
    const P = Object.assign({}, HIDE, o), N = n || 240; let trade = 0, worth = 0, buy = 0, sell = 0, all = 0;
    const B = [], S = []; for (let i = 0; i < N; i++) { const z = (i + 0.5) / N; B.push(bid(z, P.kb)); S.push(ask(z, P.ks)); }
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const v = (i + 0.5) / N, c = (j + 0.5) / N; if (v > c) { worth++; all += v - c; } else if (i === j) worth += 0.5; const e = B[i] - S[j]; if (e > -1e-12) { const q = Math.abs(e) < 1e-12 ? 0.5 : 1, p = (B[i] + S[j]) / 2; trade += q; buy += q * (v - p); sell += q * (p - c); } }
    const D = N * N; return { P, trade: trade / D, worth: worth / D, done: trade / worth, buy: buy / D, sell: sell / D, kept: (buy + sell) / all };
  }
  // the buyer's best shading if the seller keeps ks
  function reply(ks) { let b = null; for (let k = 0; k <= 2.001; k += 0.1) { const g = hidden({ kb: k, ks }, 120).buy; if (!b || g > b.g + 1e-9) b = { k: Math.round(k * 10) / 10, g }; } return b; }

  const DATA = {
    first: { mover: [0.42, 0.20, 0.65], bold: [1.14, 0.73, 1.55], deals: [-0.42, -0.73, -0.11], mood: [-0.40, -0.53, -0.26] },
    option: { cake: 7, opts: [0, 2, 4] },                       // Binmore, Shaked & Sutton 1989
    ult: { mean: 40, reject: 16, lo: 26, hi: 58 },
    ebay: { best: 80, lo: 33, hi: 95, zones: [90, 20] },
    dead: { slow: [4, 89], fast: [22, 70] },
    ask: { ask: 2.9, bid: 2.2, final: 1.4 },
    honest: { general: 12.1, positive: 39.4, negative: 100 }
  };

  const M = { clamp, fmt, Phi, PIE, SPLIT, nash, turns, split, ULT, accept, ultimatum, OPEN, opening, bestAsk, ISSUES, FLOOR, PACK, pack, swap, nashPack, HIDE, bid, ask, hidden, reply, DATA };
  root.NegotiationModels = M;
  if (typeof module !== 'undefined' && module.exports) module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
