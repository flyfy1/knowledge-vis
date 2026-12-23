'use strict';
// Models for "Why Strangers Cooperate". Pure functions, no DOM; used by the page, bindings.cjs and tests/models.cjs.
(function (root) {
  const fmt = (x, d = 0) => { const s = Math.abs(x).toFixed(d).split('.'); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); return (x < 0 && Number(Math.abs(x).toFixed(d)) !== 0 ? '−' : '') + s.join('.'); };
  const range = n => [...Array(n).keys()];

  /* ── ch1, ch2: the payoff table and the shadow of the future ── */
  const PAY = { T: 5, R: 3, P: 1, S: 0 };
  const pay = (me, them) => (me ? (them ? PAY.R : PAY.S) : (them ? PAY.T : PAY.P)); // 1 = cooperate, 0 = defect
  // Against someone who stops cooperating for good once betrayed; d = chance that there is another round.
  const shadow = d => ({ stay: PAY.R / (1 - d), cheat: PAY.T + d * PAY.P / (1 - d), star: (PAY.T - PAY.R) / (PAY.T - PAY.P), rounds: 1 / (1 - d) });

  /* ── ch3: Axelrod's first tournament. Points of the row program against the column program, 200 moves, mean of five games.
     Copied from Table 2 of Rapoport, Seale and Colman 2015 (PLoS ONE 10:e0134128, CC BY). ── */
  const A80 = {
    ids: ['TFT', 'TC', 'NYD', 'GRO', 'SHU', 'SR', 'FRI', 'DAV', 'GRA', 'DOW', 'FEL', 'JOS', 'TUL', 'ANON', 'RAND'],
    names: ['Tit for Tat', 'Tideman–Chieruzzi', 'Nydegger', 'Grofman', 'Shubik', 'Stein–Rapoport', 'Friedman', 'Davis', 'Graaskamp', 'Downing', 'Feld', 'Joss', 'Tullock', null, null],
    m: [
      [600, 595, 600, 600, 600, 595, 600, 600, 597, 597, 280, 225, 279, 359, 441],
      [600, 596, 600, 601, 600, 596, 600, 600, 310, 601, 271, 213, 291, 455, 573],
      [600, 595, 600, 600, 600, 595, 600, 600, 433, 158, 354, 374, 347, 368, 464],
      [600, 595, 600, 600, 600, 594, 600, 600, 376, 309, 289, 236, 305, 426, 507],
      [600, 595, 600, 600, 600, 595, 600, 600, 348, 271, 274, 272, 265, 448, 543],
      [600, 596, 600, 602, 600, 596, 600, 600, 319, 200, 252, 249, 280, 480, 592],
      [600, 595, 600, 600, 600, 595, 600, 600, 307, 207, 235, 213, 263, 489, 598],
      [600, 595, 600, 600, 600, 595, 600, 600, 307, 194, 238, 247, 253, 450, 598],
      [597, 305, 462, 375, 348, 314, 302, 302, 588, 625, 268, 238, 274, 466, 548],
      [597, 591, 398, 289, 261, 215, 202, 239, 555, 202, 436, 540, 243, 487, 604],
      [285, 271, 426, 286, 297, 255, 235, 239, 274, 704, 246, 236, 272, 420, 467],
      [230, 214, 409, 237, 286, 254, 213, 252, 244, 634, 236, 224, 273, 390, 469],
      [284, 287, 415, 293, 318, 271, 243, 229, 278, 193, 271, 260, 273, 426, 478],
      [362, 231, 397, 273, 230, 149, 133, 173, 187, 133, 317, 366, 345, 413, 526],
      [442, 142, 407, 313, 219, 141, 108, 137, 189, 102, 360, 416, 419, 300, 450]],
    nice: 8 // the first eight are never the first to defect
  };
  // keep: array of row indices that stay in; by: 'points' (mean per game) or 'wins' (opponents outscored)
  function rank80(keep, by = 'points') {
    const S = keep.length ? keep : [];
    return S.map(i => ({ i, points: S.reduce((s, j) => s + A80.m[i][j], 0) / S.length, wins: S.filter(j => j !== i && A80.m[i][j] > A80.m[j][i]).length }))
      .sort((a, b) => b[by] - a[by] || b.points - a.points || a.i - b.i);
  }
  const drop80 = (...ids) => rank80(range(15).filter(i => !ids.includes(A80.ids[i])));

  /* ── ch4: exact round robin with slips. A strategy is a small machine:
     c(state, t) = chance of meaning to cooperate on move t (0, 1, …); next(state, myMove, theirMove) = new state. ── */
  const mem1 = (first, q) => ({ n: 5, s0: 4, c: s => (s === 4 ? first : q[s]), next: (s, me, them) => (me ? (them ? 0 : 1) : (them ? 2 : 3)) }); // q after CC, CD, DC, DD (mine, theirs)
  // Generosity that is safe against stingier copies (Molander 1985): min(1 − (T−R)/(R−S), (R−P)/(T−P))
  const generous = p => Math.min(1 - (p.T - p.R) / (p.R - p.S), (p.R - p.P) / (p.T - p.P));
  const g = generous(PAY);
  const BOTS = {
    tft: mem1(1, [1, 0, 1, 0]),
    tf2t: { n: 3, s0: 0, c: s => (s === 2 ? 0 : 1), next: (s, me, them) => (them ? 0 : Math.min(2, s + 1)) },
    gtft: mem1(1, [1, g, 1, g]),
    wsls: mem1(1, [1, 0, 0, 1]),
    grim: { n: 2, s0: 0, c: s => (s ? 0 : 1), next: (s, me, them) => (s || !them ? 1 : 0) },
    davis: { n: 2, s0: 0, c: (s, t) => (t < 10 || !s ? 1 : 0), next: (s, me, them) => (s || !them ? 1 : 0) },
    zdg: mem1(1, [1, 1 / 8, 1, 1 / 4]),
    allc: mem1(1, [1, 1, 1, 1]),
    joss: mem1(1, [0.9, 0, 0.9, 0]),
    feld: { n: 2, s0: 0, c: (s, t) => (s ? 0 : 1 - 0.5 * Math.min(1, t / 200)), next: (s, me, them) => (them ? 0 : 1) },
    extort: mem1(1, [8 / 9, 1 / 2, 1 / 3, 0]),
    rand: mem1(0.5, [0.5, 0.5, 0.5, 0.5]),
    alld: mem1(0, [0, 0, 0, 0])
  };
  const ORDER = Object.keys(BOTS);
  // Expected points per move of A and of B over n moves; every intended move is flipped with chance e.
  function duel(A, B, n, e) {
    let v = new Float64Array(A.n * B.n); v[A.s0 * B.n + B.s0] = 1; let a = 0, b = 0, coop = 0;
    for (let t = 0; t < n; t++) {
      const w = new Float64Array(v.length);
      for (let i = 0; i < A.n; i++) { const pa0 = A.c(i, t), pa = pa0 * (1 - e) + (1 - pa0) * e;
        for (let j = 0; j < B.n; j++) { const m = v[i * B.n + j]; if (m < 1e-300) continue; const pb0 = B.c(j, t), pb = pb0 * (1 - e) + (1 - pb0) * e;
          for (const x of [1, 0]) for (const y of [1, 0]) { const p = m * (x ? pa : 1 - pa) * (y ? pb : 1 - pb); if (!p) continue;
            a += p * pay(x, y); b += p * pay(y, x); coop += p * (x + y) / 2; w[A.next(i, x, y) * B.n + B.next(j, y, x)] += p; } } }
      v = w;
    }
    return { a: a / n, b: b / n, coop: coop / n };
  }
  const memo = new Map();
  const N200 = 200;
  function cached(x, y, n, e) {
    const k = x + '|' + y + '|' + n + '|' + e; if (memo.has(k)) return memo.get(k);
    const r = duel(BOTS[x], BOTS[y], n, e); if (memo.size > 40000) memo.clear(); memo.set(k, r); memo.set(y + '|' + x + '|' + n + '|' + e, { a: r.b, b: r.a, coop: r.coop }); return r;
  }
  // The reader's own strategy: five answers, each 'c' (always), 's' (one time in three) or 'd' (never)
  const DIAL = { c: 1, s: 1 / 3, d: 0 };
  const mine = code => mem1(DIAL[code[0]], [...code.slice(1)].map(k => DIAL[k]));
  // names: which bots play; code: the reader's strategy or null. Everyone meets everyone and a copy of itself.
  function league(names, { n = N200, e = 0, code = null } = {}) {
    const all = code ? names.concat('you') : names.slice(), Y = code ? mine(code) : null;
    const meet = (x, y) => { if (x !== 'you' && y !== 'you') return cached(x, y, n, e).a; if (x === 'you') return duel(Y, y === 'you' ? Y : BOTS[y], n, e).a; return duel(BOTS[x], Y, n, e).a; };
    return all.map(x => ({ id: x, score: all.reduce((s, y) => s + meet(x, y), 0) / all.length })).sort((a, b) => b.score - a.score || all.indexOf(a.id) - all.indexOf(b.id));
  }
  // One forced slip (player A defects on move `at`), no other errors; deterministic machines only.
  function echo(x, y, n = 10, at = 2, forgiveAt = -1) {
    const A = BOTS[x], B = BOTS[y]; let i = A.s0, j = B.s0; const out = [];
    for (let t = 0; t < n; t++) { let p = A.c(i, t) >= 1 ? 1 : 0, q = B.c(j, t) >= 1 ? 1 : 0; if (t === forgiveAt) q = 1; if (t === at) p = 0; out.push([p, q]); i = A.next(i, p, q); j = B.next(j, q, p); }
    return out;
  }

  /* ── ch5: helping games with reputations. Three kinds: helps the good (d), helps everyone (c), helps nobody (x).
     Each round everyone is once a giver (cost 1) and once a receiver (gain b). A giver knows the receiver's record with chance q.
     Everyone starts with a good name. err = chance that an intended help fails. rule 'score': any refusal makes a bad name;
     rule 'why': refusing someone with a bad name leaves your own name as it was. ── */
  const REP = { cost: 1, err: 0.02, rounds: 30, gens: 120, base: 5 };
  function season(x, { b, q, rule, err = REP.err, rounds = REP.rounds }) {
    let gd = 1, gc = 1, gx = 1; const s = { d: 0, c: 0, x: 0 }; let help = 0; const k = 1 - err;
    for (let r = 0; r < rounds; r++) {
      const G = x.d * gd + x.c * gc + x.x * gx, hd = k * (1 - q * (1 - G));
      const got = gi => k * (x.c + x.d * (1 - q * (1 - gi)));
      s.d += b * got(gd) - REP.cost * hd; s.c += b * got(gc) - REP.cost * k; s.x += b * got(gx);
      help += x.d * hd + x.c * k;
      if (rule === 'score') { gd = hd; gc = k; gx = 0; }
      else { const B = 1 - G; gd = G * k + B * (q * gd + (1 - q) * (k + err * gd)); gc = G * k + B * (k + err * gc); gx = B * gx; }
    }
    for (const z of ['d', 'c', 'x']) s[z] /= rounds;
    return { s, help: help / rounds, good: { d: gd, c: gc, x: gx } };
  }
  function repute({ b = 4, q = 0.6, rule = 'why', x0 = 1 / 3, gens = REP.gens } = {}) {
    let x = { d: x0, c: (1 - x0) / 2, x: (1 - x0) / 2 }; const path = [];
    for (let t = 0; t <= gens; t++) {
      const S = season(x, { b, q, rule }); path.push({ ...x, help: S.help });
      const f = z => x[z] * (REP.base + S.s[z]), sum = f('d') + f('c') + f('x');
      // one in a thousand of each kind turns up anew every generation, so nothing is lost for good
      x = { d: 0.997 * f('d') / sum + 0.001, c: 0.997 * f('c') / sum + 0.001, x: 0.997 * f('x') / sum + 0.001 };
    }
    return { path, need: REP.cost / b, end: path[gens] };
  }

  /* ── ch6: public goods. 20 tokens, groups of four, each token put in returns 0.4 to each member. ── */
  const PG = { y: 20, n: 4, a: 0.4, learn: 0.415 }; // learn: weight on what others just did (Fischbacher and Gächter 2010, Table 1, model 3)
  const earn = (mineIn, othersIn) => PG.y - mineIn + PG.a * (mineIn + othersIn);
  // free = share who never give; match = fraction of the expected gift that the others give; start = first expectation
  function drift({ free = 0.23, match = 0.8, start = 14, T = 10 } = {}) {
    let b = start; const give = [], belief = [];
    for (let t = 0; t < T; t++) { const avg = (1 - free) * match * b; belief.push(b); give.push(avg); b = (1 - PG.learn) * b + PG.learn * avg; }
    return { give, belief, keep: 1 - PG.learn + PG.learn * (1 - free) * match };
  }

  /* ── ch7: the same game when people drift towards whichever choice pays. z = share giving all 20 tokens, the rest give nothing.
     pun = share of people who fine non-givers; anti = share who fine givers; a fine costs k and removes hit × k. Whether to fine is a
     separate habit, so the comparison between giving and not giving counts the fines received, not the money spent on fining. ── */
  const PUN = { k: 3, beta: 0.028, z0: 0.5 };
  const edge = ({ pun = 0, anti = 0, hit = 3 } = {}) => -PG.y * (1 - PG.a) + (PG.n - 1) * hit * PUN.k * (pun - anti); // giving minus not giving
  const tip = (hit = 3) => PG.y * (1 - PG.a) / ((PG.n - 1) * hit * PUN.k); // share of finers at which the two pay the same
  function fines({ pun = 0, anti = 0, hit = 3, T = 10, z0 = PUN.z0, beta = PUN.beta } = {}) {
    let z = z0, total = 0; const o = PG.n - 1, share = [], pays = [], cum = [], gap = edge({ pun, anti, hit });
    for (let t = 0; t < T; t++) {
      const burnt = o * PUN.k * (1 + hit) * (pun * (1 - z) + anti * z); // spent on fining plus taken by fines, per person
      const avg = PG.y + (PG.a * PG.n - 1) * PG.y * z - burnt; share.push(z); pays.push(avg); total += avg; cum.push(total);
      z = Math.min(0.99, Math.max(0.01, z + beta * z * (1 - z) * gap));
    }
    return { share, pays, total, cum, end: share[T - 1], gap };
  }
  // first round by which total earnings with fines have overtaken total earnings without; 0 = not within T rounds
  const payback = (o, T = 50) => { const A = fines({ ...o, T }).cum, B = fines({ T, z0: o.z0, beta: o.beta }).cum; const i = A.findIndex((v, t) => v > B[t] && A.slice(t).every((x, u) => x > B[t + u])); return i + 1; };

  /* ── ch8: a shared pasture or fishery. Stock S out of 100 regrows as r S (1 − S/100). Keepers take the agreed share of what is there,
     takers take three times as much. A taker is caught with chance p and pays F; watching costs everyone a little. ── */
  const CM = { K: 100, over: 3, h0: 0.1, watch: 1, step: 0.05, T: 60 };
  function commons({ r = 0.4, p = 0, F = 30, h0 = CM.h0, T = CM.T } = {}) {
    const low = r / 2, extra = low * (CM.over - 1); let S = 50, h = h0; const stock = [], share = [], net = [];
    for (let t = 0; t <= T; t++) {
      const E = Math.min(1, low + extra * h), H = E * S; stock.push(S); share.push(h); net.push(H - CM.watch * p);
      const gain = Math.min(1, low + extra) * S - low * S - p * F; // what taking pays over keeping, this season
      S = Math.max(0.01, S + r * S * (1 - S / CM.K) - H);
      h = Math.min(0.99, Math.max(0.01, h + CM.step * h * (1 - h) * gain));
    }
    return { stock, share, net, end: { S: stock[T], h: share[T], net: net[T] }, need: (Math.min(1, low + extra) - low) * 50 / F, best: r * CM.K / 4, low, extra };
  }

  const api = { fmt, range, PAY, pay, shadow, A80, rank80, drop80, BOTS, ORDER, duel, league, mine, echo, generous, g, REP, season, repute, PG, earn, drift, PUN, edge, fines, tip, payback, CM, commons, N200 };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.CoopModels = api;
})(typeof window !== 'undefined' ? window : globalThis);
