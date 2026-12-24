/* How a trade gets done: every number on the page comes from here. No DOM. Works in Node and in the browser.
   Prices in the order book and the auction are whole ticks (1 tick = 0.01); rates and shares are fractions; simulations are seeded. */
(function (root, make) { const m = make(); if (typeof module === 'object' && module.exports) module.exports = m; else root.TradeModels = m; })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const fmt = (x, d) => {
  const s = Math.abs(x).toFixed(d == null ? 0 : d), neg = x < 0 && Number(s) !== 0, p = s.split('.');
  p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (neg ? '−' : '') + p.join('.');
};
const pct = (x, d) => fmt(x * 100, d == null ? 0 : d) + '%';
const px = (ticks, d) => fmt(ticks / 100, d == null ? 2 : d);
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

const DEFAULTS = {
  book: { bids: [[999, 400], [998, 600], [997, 500], [996, 700], [995, 400]], asks: [[1001, 300], [1002, 500], [1003, 400], [1004, 600], [1005, 800]], walk: 1000, seed: 21 },
  impact: { x: 0.1, T: 0.5, sig: 0.0157, turn: 1728 / 6.561 },
  auction: { buys: [[1003, 300], [1002, 400], [1000, 500], [998, 600]], sells: [[997, 200], [999, 300], [1000, 400], [1002, 700]], seed: 31 },
  gm: { H: 101, L: 99, mu: 0.2, half: 0.2, n: 1000, seed: 10 },
  cost: { amt: 2000, spread: 0.001, comm: 0.0003, min: 5, market: 'cn' }
};

/* ── ch2–3: a limit order book. Best price first; at one price, earlier order first ── */
function newBook(levels) {
  const b = { bids: [], asks: [], id: 0, last: null };
  if (levels) { levels.bids.forEach(l => submit(b, { side: 'B', type: 'L', price: l[0], qty: l[1] })); levels.asks.forEach(l => submit(b, { side: 'S', type: 'L', price: l[0], qty: l[1] })); }
  return b;
}
function submit(b, { side, type, price, qty, who }) {
  const buy = side === 'B', opp = buy ? b.asks : b.bids, own = buy ? b.bids : b.asks, o = { id: ++b.id, side, price, qty, who: who || '' }, fills = [];
  while (o.qty > 0 && opp.length) {
    const m = opp[0];
    if (type === 'L' && (buy ? m.price > price : m.price < price)) break;
    const q = Math.min(o.qty, m.qty); fills.push({ price: m.price, qty: q, maker: m.id, who: m.who });
    o.qty -= q; m.qty -= q; b.last = m.price; if (!m.qty) opp.shift();
  }
  if (type === 'L' && o.qty > 0) { let i = own.length; while (i > 0 && (buy ? own[i - 1].price < price : own[i - 1].price > price)) i--; own.splice(i, 0, o); }
  const got = fills.reduce((a, f) => a + f.qty, 0), paid = fills.reduce((a, f) => a + f.qty * f.price, 0);
  return { id: o.id, fills, got, left: o.qty, avg: got ? paid / got : null, worst: got ? fills[fills.length - 1].price : null };
}
function cancel(b, id) { for (const s of [b.bids, b.asks]) { const i = s.findIndex(o => o.id === id); if (i >= 0) return s.splice(i, 1)[0]; } return null; }
function levels(side) { const out = []; for (const o of side) { let l = out[out.length - 1]; if (!l || l.price !== o.price) { l = { price: o.price, qty: 0, mine: 0 }; out.push(l); } l.qty += o.qty; if (o.who === 'me') l.mine += o.qty; } return out; }
/* shares that must trade or be withdrawn before order id is next */
function ahead(b, id) { for (const s of [b.bids, b.asks]) { let q = 0; for (const o of s) { if (o.id === id) return q; q += o.qty; } } return null; }
/* random flow with no opinion: about half limit orders, a fifth market orders, the rest withdrawals. All settings are this page's own */
function flow(b, R) {
  const side = R() < 0.5 ? 'B' : 'S', qty = 100 * (1 + Math.floor(R() * 5)), v = R(), thin = Math.min(b.bids.length, b.asks.length) < 5, all = b.bids.length + b.asks.length;
  const limit = s => { const opp = s === 'B' ? b.asks : b.bids, ref = opp.length ? opp[0].price : (b.last || 1000), off = 1 + Math.floor(-Math.log(1 - R()) * 2.2); return { kind: 'L', side: s, r: submit(b, { side: s, type: 'L', price: Math.max(1, s === 'B' ? ref - off : ref + off), qty }) }; };
  if (thin) return limit(b.bids.length < b.asks.length ? 'B' : 'S');
  if ((v < 0.5 && all < 60) || (v >= 0.7 && all < 24)) return limit(side);
  if (v >= 0.5 && v < 0.7) return { kind: 'M', side, r: submit(b, { side, type: 'M', qty }) };
  const pool = b.bids.concat(b.asks).filter(o => o.who !== 'me'); cancel(b, pool[Math.floor(R() * pool.length)].id); return { kind: 'C' };
}

/* ── ch4: Almgren, Thum, Hauptmann and Li (2005). x = order ÷ a day's volume, T = duration in days of volume, turn = shares outstanding ÷ daily volume ── */
const ALM = { gamma: 0.314, eta: 0.142, delta: 0.25, beta: 0.6 };
function almgren({ x, T, sig, turn }) {
  const perm = ALM.gamma * sig * x * Math.pow(turn, ALM.delta), temp = ALM.eta * sig * Math.pow(x / T, ALM.beta);
  return { perm, temp, cost: perm / 2 + temp, risk: sig * Math.sqrt(T / 3), rate: x / T };
}
const sqrtImpact = (x, sig, Y) => (Y || 1) * sig * Math.sqrt(x);

/* ── ch5: call auction under Shanghai rule 3.5.2 (2026): orders are [price in ticks, shares], in order of arrival ── */
const cumBuy = (buys, p) => buys.reduce((a, o) => a + (o[0] >= p ? o[1] : 0), 0);
const cumSell = (sells, p) => sells.reduce((a, o) => a + (o[0] <= p ? o[1] : 0), 0);
function auction(buys, sells) {
  const ps = [...new Set(buys.concat(sells).map(o => o[0]))].sort((a, b) => a - b);
  const rows = ps.map(p => { const D = cumBuy(buys, p), S = cumSell(sells, p); return { p, D, S, V: Math.min(D, S), gap: Math.abs(D - S), above: cumBuy(buys, p + 1), below: cumSell(sells, p - 1) }; });
  const V = Math.max(0, ...rows.map(r => r.V));
  if (!V) return { price: null, vol: 0, rows, ties: 0 };
  let c = rows.filter(r => r.V === V && r.above <= V && r.below <= V); const ties = c.length;
  const g = Math.min(...c.map(r => r.gap)); c = c.filter(r => r.gap === g);
  const price = Math.round((c[0].p + c[c.length - 1].p) / 2 + 1e-9);
  return { price, vol: V, D: cumBuy(buys, price), S: cumSell(sells, price), rows, ties };
}
/* who is filled: price first, then arrival; everyone pays or gets the one price */
function allocate(orders, side, res) {
  const out = orders.map(() => 0); if (!res.vol) return out; let left = res.vol;
  orders.map((o, i) => [o, i]).filter(([o]) => (side === 'B' ? o[0] >= res.price : o[0] <= res.price)).sort((a, b) => (side === 'B' ? b[0][0] - a[0][0] : a[0][0] - b[0][0]) || a[1] - b[1])
    .forEach(([o, i]) => { const q = Math.min(left, o[1]); out[i] = q; left -= q; });
  return out;
}
function randomOrders(seed) {
  const R = rng(seed), c = 996 + Math.floor(R() * 9), buys = [], sells = [];
  for (let i = 0; i < 9; i++) { buys.push([c + Math.round((R() + R() - 0.85) * 5), 100 * (1 + Math.floor(R() * 8))]); sells.push([c + Math.round((R() + R() - 1.15) * 5), 100 * (1 + Math.floor(R() * 8))]); }
  return { buys, sells };
}

/* ── ch6: Glosten–Milgrom with two values. mu = share of customers who know the value, p = chance that it is high ── */
function gm({ mu, H, L, p }) {
  const q = p == null ? 0.5 : p, up = (1 + mu) / 2, dn = (1 - mu) / 2, pb = q * up + (1 - q) * dn, ps = q * dn + (1 - q) * up;
  const afterBuy = q * up / pb, afterSell = q * dn / ps;
  return { ask: L + (H - L) * afterBuy, bid: L + (H - L) * afterSell, afterBuy, afterSell, pb };
}
/* a market maker who quotes 100 ± half to n strangers, each about a new stock worth H or L */
function maker({ mu, H, L, half, n, seed }) {
  const R = rng(seed), mid = (H + L) / 2, ask = mid + half, bid = mid - half, path = []; let inf = 0, uninf = 0, ni = 0, nu = 0;
  for (let i = 0; i < n; i++) {
    const V = R() < 0.5 ? H : L, knows = R() < mu, coin = R() < 0.5;
    if (knows) { const buys = V > ask, sells = V < bid; if (buys || sells) { inf += buys ? ask - V : V - bid; ni++; } }
    else { uninf += coin ? ask - V : V - bid; nu++; }
    path.push([inf, uninf]);
  }
  return { path, inf, uninf, total: inf + uninf, ni, nu };
}
const makerExpect = ({ mu, H, L, half }) => ({ uninf: (1 - mu) * half, inf: half < (H - L) / 2 ? -mu * ((H - L) / 2 - half) : 0 });

/* typical size (one standard deviation) of the total after n customers */
function makerSpread({ mu, H, L, half, n }) { const d = (H - L) / 2, e = makerExpect({ mu, H, L, half }), m = e.uninf + e.inf, sq = (1 - mu) * (d * d + half * half) + (half < d ? mu * (d - half) ** 2 : 0); return Math.sqrt(n * (sq - m * m)); }

/* ── ch10: a round trip, bought at the ask and sold at the bid with the midpoint unchanged ── */
const FEES = { cn: { stampSell: 0.0005 }, hk: { stamp: 0.001, levies: 0.000027 + 0.0000015 + 0.0000565 }, none: {} };
function cost({ amt, spread, comm, min, market }) {
  const f = FEES[market], side = Math.max(amt * comm, min), up = x => Math.ceil(x - 1e-9);
  const tax = market === 'cn' ? amt * f.stampSell : market === 'hk' ? 2 * up(amt * f.stamp) + 2 * amt * f.levies : 0;
  const commission = 2 * side, spr = spread * amt, total = commission + tax + spr;
  return { commission, tax, spread: spr, total, share: total / amt, seen: commission + tax, minBites: amt * comm < min };
}

return { fmt, pct, px, rng, DEFAULTS, newBook, submit, cancel, levels, ahead, flow, ALM, almgren, sqrtImpact, auction, allocate, cumBuy, cumSell, randomOrders, gm, maker, makerExpect, makerSpread, FEES, cost };
});
