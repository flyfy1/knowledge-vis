'use strict';
// Checks the models against published worked examples and separately written calculations, then pins numbers typed into the prose.
// Run: node investment/basics/how-a-trade-gets-done/tests/models.cjs
const path = require('path'), fs = require('fs');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M), D = M.DEFAULTS;
const zh = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8'), en = fs.readFileSync(path.join(DIR, 'content.en.md'), 'utf8');
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const has = (name, z, e) => { ok('zh ' + name, zh.includes(z), z); ok('en ' + name, en.includes(e), e); };

/* ── order book: a second engine that keeps one unsorted list and searches it for the best order every time ── */
function slow() {
  let L = [], id = 0;
  return {
    submit({ side, type, price, qty }) {
      const me = { id: ++id, side, price, qty }, fills = [];
      while (me.qty > 0) {
        const c = L.filter(o => o.side !== side && (type === 'M' || (side === 'B' ? o.price <= price : o.price >= price)));
        if (!c.length) break;
        const best = c.reduce((a, o) => { const d = side === 'B' ? o.price - a.price : a.price - o.price; return d < 0 || (d === 0 && o.id < a.id) ? o : a; });
        const q = Math.min(best.qty, me.qty); best.qty -= q; me.qty -= q; fills.push([best.price, q, best.id]); L = L.filter(o => o.qty > 0);
      }
      if (type === 'L' && me.qty > 0) L.push(me);
      return fills;
    },
    cancel(i) { L = L.filter(o => o.id !== i); },
    book: () => L.map(o => [o.side, o.price, o.id, o.qty].join()).sort().join('|')
  };
}
for (const seed of [1, 2, 3]) {
  const R = M.rng(seed), a = M.newBook(), b = slow(); let same = true, crossed = false, sh = 0, traded = 0;
  for (let i = 0; i < 4000; i++) {
    const v = R(), o = { side: R() < 0.5 ? 'B' : 'S', type: v < 0.7 ? 'L' : 'M', price: 990 + Math.floor(R() * 21), qty: 100 * (1 + Math.floor(R() * 9)) };
    if (v > 0.9) { const c = 1 + Math.floor(R() * a.id); M.cancel(a, c); b.cancel(c); continue; }
    const before = a.bids.concat(a.asks).reduce((s, x) => s + x.qty, 0), r = M.submit(a, o), f = b.submit(o);
    if (JSON.stringify(r.fills.map(x => [x.price, x.qty, x.maker])) !== JSON.stringify(f)) same = false;
    const after = a.bids.concat(a.asks).reduce((s, x) => s + x.qty, 0); traded += r.got;
    if (after !== before - r.got + (o.type === 'L' ? r.left : 0) || r.got + r.left !== o.qty) sh++;
    if (a.bids.length && a.asks.length && a.bids[0].price >= a.asks[0].price) crossed = true;
  }
  ok('two engines, same fills, seed ' + seed, same); ok('two engines, same final book, seed ' + seed, a.bids.concat(a.asks).map(o => [o.side, o.price, o.id, o.qty].join()).sort().join('|') === b.book());
  ok('book never crossed, seed ' + seed, !crossed); ok('shares conserved, seed ' + seed, sh === 0); ok('trades happened, seed ' + seed, traded > 1e5);
}
// by hand: 300 at 10.01, 500 at 10.02, 200 at 10.03
near('walk by hand', (300 * 10.01 + 500 * 10.02 + 200 * 10.03) / 1000, 10.019, 1e-9); ok('walk', B['ch3.avg'] === '10.019' && B['ch3.over'] === '19' && B['ch3.newask'] === '10.03' && B['ch3.newspr'] === '0.04');
// figure 3: 300 into a queue of 200, 200, 100
{ const b = M.newBook({ bids: [[998, 100], [999, 200], [999, 200], [999, 100]], asks: [] }), r = M.submit(b, { side: 'S', type: 'M', qty: 300 }); ok('queue figure', r.fills.map(f => f.maker + ':' + f.qty).join() === '2:200,3:100'); }
// the waiting order sets the price; an empty side gives nothing and no NaN
{ const b = M.newBook({ bids: [], asks: [[1001, 100]] }), r = M.submit(b, { side: 'B', type: 'L', price: 1005, qty: 100 }), e = M.submit(b, { side: 'B', type: 'M', qty: 100 }); ok('resting price', r.avg === 1001); ok('empty side', e.got === 0 && e.avg === null && e.left === 100); }
// random flow keeps a two-sided book for a long time
for (let s = 0; s < 20; s++) { const b = M.newBook(D.book), R = M.rng(s); let min = 99; for (let i = 0; i < 3000; i++) { M.flow(b, R); min = Math.min(min, b.bids.length, b.asks.length); } ok('flow keeps both sides ' + s, min >= 1 && b.bids.length + b.asks.length < 120, min + '/' + (b.bids.length + b.asks.length)); }

/* ── Almgren and co-authors 2005, table 3: 10 % of a day's volume in IBM and DRI ── */
const T3 = { IBM: { sig: 0.0157, turn: 1728 / 6.561, I: 20, K: [22, 15, 8], J: [32, 25, 18] }, DRI: { sig: 0.0226, turn: 168 / 1.929, I: 22, K: [32, 21, 12], J: [43, 32, 23] } };
for (const [k, v] of Object.entries(T3)) [0.1, 0.2, 0.5].forEach((T, i) => { const a = M.almgren({ x: 0.1, T, sig: v.sig, turn: v.turn }); near(`table 3 ${k} I`, a.perm * 1e4, v.I, 0.55); near(`table 3 ${k} K ${T}`, a.temp * 1e4, v.K[i], 0.55); near(`table 3 ${k} J ${T}`, a.cost * 1e4, v.J[i], 0.75); });
ok('table 3 in the prose', [B['ch4.c1'], B['ch4.c2'], B['ch4.c5']].join() === '32,25,18');
near('square root: four times the size, twice the push', M.sqrtImpact(0.04, 0.02) / M.sqrtImpact(0.01, 0.02), 2, 1e-12);
near('Sato–Kanazawa: 1 % of volume, a tenth of the range', M.sqrtImpact(0.01, 1), 0.1, 1e-12);
// drift of the average price when buying evenly over T: simulated, against sigma * sqrt(T/3)
{ const R = M.rng(5), N = 20000, K = 60; let s2 = 0; for (let i = 0; i < N; i++) { let x = 0, sum = 0; for (let j = 0; j < K; j++) { x += (R() + R() + R() - 1.5) * 2 / Math.sqrt(K); sum += x; } s2 += (sum / K) ** 2; } near('drift of an even purchase', Math.sqrt(s2 / N), Math.sqrt(1 / 3), 0.015); }

/* ── call auction: brute force straight from the wording of rule 3.5.2, trying to fill order by order ── */
function brute(buys, sells) {
  const ps = [...new Set(buys.concat(sells).map(o => o[0]))].sort((a, b) => a - b), res = ps.map(p => {
    const b = buys.filter(o => o[0] >= p).sort((x, y) => y[0] - x[0]).map(o => o.slice()), s = sells.filter(o => o[0] <= p).sort((x, y) => x[0] - y[0]).map(o => o.slice()); let v = 0;
    while (b.length && s.length) { const q = Math.min(b[0][1], s[0][1]); v += q; b[0][1] -= q; s[0][1] -= q; if (!b[0][1]) b.shift(); if (!s[0][1]) s.shift(); }
    const rest = b.concat(s).reduce((a, o) => a + o[1], 0);
    return { p, v, rest, full: b.every(o => o[0] === p) && s.every(o => o[0] === p), one: !b.some(o => o[0] === p) || !s.some(o => o[0] === p) };
  });
  const V = Math.max(0, ...res.map(r => r.v)); if (!V) return { price: null, vol: 0 };
  const c = res.filter(r => r.v === V && r.full && r.one), m = Math.min(...c.map(r => r.rest)), k = c.filter(r => r.rest === m);
  return { price: Math.round((k[0].p + k[k.length - 1].p) / 2 + 1e-9), vol: V, ties: c.length };
}
{ let bad = 0, ties = 0, none = 0; const R = M.rng(9);
  for (let i = 0; i < 4000; i++) { const mk = () => Array.from({ length: 1 + Math.floor(R() * 6) }, () => [995 + Math.floor(R() * 11), 100 * (1 + Math.floor(R() * 5))]), b = mk(), s = mk(), x = M.auction(b, s), y = brute(b, s); if (x.price !== y.price || x.vol !== y.vol) bad++; if (y.ties > 1) ties++; if (!y.vol) none++;
    if (x.vol) { const fb = M.allocate(b, 'B', x).reduce((a, q) => a + q, 0), fs2 = M.allocate(s, 'S', x).reduce((a, q) => a + q, 0); if (fb !== x.vol || fs2 !== x.vol) bad++; } }
  ok('auction against brute force', bad === 0, bad); ok('tied cases were covered', ties > 200 && none > 20, ties + ' ' + none); }
{ const A = M.auction(D.auction.buys, D.auction.sells); ok('figure 5', A.price === 1000 && A.vol === 900 && A.D === 1200 && A.S === 900); const t = M.auction([[1002, 500]], [[998, 500]]); ok('tie takes the middle', t.price === 1000 && t.ties === 2); ok('no overlap', M.auction([[998, 100]], [[1000, 100]]).price === null); }
for (let s = 1; s <= 60; s++) { const o = M.randomOrders(31 + s); ok('random orders trade ' + s, M.auction(o.buys, o.sells).vol > 0); }

/* ── Glosten–Milgrom ── */
{ const g = M.gm({ mu: 0.5, H: 1, L: 0 }); near('Buffalo notes bid', g.bid, 0.25, 1e-12); near('Buffalo notes ask', g.ask, 0.75, 1e-12); }
for (const mu of [0.1, 0.2, 0.6]) { const g = M.gm({ mu, H: 101, L: 99 }); near('spread is mu times (H − L)', g.ask - g.bid, 2 * mu, 1e-12); }
// average value among those who buy, counted in a simulation, also after one earlier purchase
{ const R = M.rng(77); let s1 = 0, k1 = 0, s2 = 0, k2 = 0, s3 = 0, k3 = 0; for (let i = 0; i < 600000; i++) { const V = R() < 0.5 ? 101 : 99, act = () => (R() < 0.2 ? V === 101 : R() < 0.5), a = act(), b = act(); if (a) { s1 += V; k1++; if (b) { s2 += V; k2++; } else { s3 += V; k3++; } } }
  near('ask by counting', s1 / k1, 100.2, 0.01); near('ask after a purchase', s2 / k2, M.gm({ mu: 0.2, H: 101, L: 99, p: 0.6 }).ask, 0.012); near('bid after a purchase', s3 / k3, 100, 0.012); }
ok('quotes in the prose', B['ch6.a'] === '100.20' && B['ch6.a2'] === '100.38' && B['ch6.b2'] === '100.00' && B['ch6.up'] === '60%');
{ const o = { ...D.gm, n: 400000 }, r = M.maker(o), e = M.makerExpect(o); near('maker breaks even', r.total / o.n, 0, 0.006); near('gain from the uninformed', r.uninf / o.n, e.uninf, 0.006); near('loss to the informed', r.inf / o.n, e.inf, 0.004); const w = M.maker({ ...o, half: 0.4 }); near('wider quotes earn', w.total / o.n, 0.2, 0.006);
  let m = 0, q = 0; for (let s = 1; s <= 2000; s++) { const x = M.maker({ ...D.gm, seed: s }).total; m += x; q += x * x; } m /= 2000; near('typical luck after 1,000 customers', Math.sqrt(q / 2000 - m * m), M.makerSpread(D.gm), 1.5); ok('the opening draw is an ordinary one', Math.abs(M.maker(D.gm).total) < 1.2 * M.makerSpread(D.gm)); }

/* ── costs, by hand ── */
{ const c = M.cost(D.cost); near('2,000 yuan', c.total, 5 + 5 + 1 + 2, 1e-9); near('50,000 yuan', M.cost({ ...D.cost, amt: 50000 }).total, 15 + 15 + 25 + 50, 1e-9);
  near('Hong Kong 10,000', M.cost({ ...D.cost, market: 'hk', amt: 10000, comm: 0, min: 0, spread: 0 }).total, 10 + 10 + 2 * (0.27 + 0.015 + 0.565), 1e-9); near('Hong Kong rounds up', M.cost({ ...D.cost, market: 'hk', amt: 10001, comm: 0, min: 0, spread: 0 }).tax, 22 + 2 * 10001 * 0.000085, 1e-9);
  near('only the spread', M.cost({ amt: 2000, spread: 0.001, comm: 0, min: 0, market: 'none' }).total, 2, 1e-12); }

/* ── typed into the prose ── */
near('99.80 / 100.20: loss to an informed customer', 101 - 100.2, 0.8, 1e-9); has('stall numbers', '你每次亏 0.80 元', 'costs you 0.80');
has('figure 3 numbers', '300 股的卖单', 'sell 300 shares'); has('Shenzhen tie', '结果是 9.98 元', 'the answer is 9.98'); near('three Hong Kong charges', 0.0027 + 0.00015 + 0.00565, 0.0085, 1e-12); has('Hong Kong levies', '0.0085%', '0.0085%');
/* Shenzhen rule 3.4.3 (2026) at the open, on the tick grid: most volume, better prices all filled, least difference, then nearest the previous close */
{ const shenzhen = (b, s, ref) => { const c = []; for (let p = 950; p <= 1050; p++) { const D = M.cumBuy(b, p), S = M.cumSell(s, p), V = Math.min(D, S); if (M.cumBuy(b, p + 1) <= V && M.cumSell(s, p - 1) <= V) c.push([p, V, Math.abs(D - S)]); } const V = Math.max(...c.map(x => x[1])), k = c.filter(x => x[1] === V), g = Math.min(...k.map(x => x[2])); return k.filter(x => x[2] === g).sort((x, y) => Math.abs(x[0] - ref) - Math.abs(y[0] - ref))[0][0]; }; ok('Shenzhen example', shenzhen([[1002, 500]], [[998, 500]], 990) === 998); ok('Shenzhen, close inside the range', shenzhen([[1002, 500]], [[998, 500]], 1001) === 1001); }
has('flash crash size', '75,000 张', '75,000 stock-index futures');
const strip = s => (s.match(/\{=[\w.]+\}/g) || []).sort().join(); ok('same bindings in both languages', strip(zh) === strip(en));
console.log(`${n - fails}/${n} model checks passed`); process.exit(fails ? 1 : 0);
