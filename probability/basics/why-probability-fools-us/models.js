/* Why probability fools us: the page's models. All of them are exact; the simulations on the page are run by app.js with rng().
   - ch1  Monty Hall with n doors: the host knows, always opens every other door but one, never shows the car. Stay 1/n, switch (n - 1)/n.
   - ch2  Three doors, you picked door 1. Four hosts; every (car, opened door) case is listed with its weight.
   - ch5  Two children, boy or girl equally likely and independent, each with a birthday label out of k equally likely ones. The answer
          depends on how the news reached you.
   - ch6  Birthday matches for any list of day weights: 1 - n!·e_n(p), e_n = elementary symmetric polynomial. Equal days give the usual product.
   - ch8  At least one success in N independent tries: 1 - (1 - p)^N.
   - ch9  Longest run of either side in n fair flips, counted exactly by a recursion on the current run length.
   UMD: window.FoolsModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.FoolsModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  function fmt(x, d = 0) {
    const s = Math.abs(x).toFixed(d), [i, f] = s.split('.');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
  }
  /* seeded generator (mulberry32) */
  function rng(seed) {
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  /* ch1 */
  const doors = n => ({ stay: 1 / n, swap: (n - 1) / n });

  /* ch2: you picked door 1. q = how often the host opens door 3 when both other doors hide goats. */
  const HOSTS = ['knows', 'forgets', 'trap', 'kind'];
  function monty({ host = 'knows', q = 0.5 } = {}) {
    const T = 1 / 3, rows = [];
    const add = (car, open, p, offer) => rows.push({ car, open, p, offer });       // open 0 = no goat door opened, no offer
    if (host === 'knows') { add(1, 2, T * (1 - q), true); add(1, 3, T * q, true); add(2, 3, T, true); add(3, 2, T, true); }
    if (host === 'forgets') for (const car of [1, 2, 3]) for (const open of [2, 3]) add(car, open, T / 2, open !== car);
    if (host === 'trap') { add(1, 2, T * (1 - q), true); add(1, 3, T * q, true); add(2, 0, T, false); add(3, 0, T, false); }
    if (host === 'kind') { add(1, 0, T, false); add(2, 3, T, true); add(3, 2, T, true); }
    const sum = f => rows.filter(f).reduce((s, r) => s + r.p, 0);
    const offered = sum(r => r.offer), three = sum(r => r.offer && r.open === 3);
    return { rows, offered, three, all: sum(r => r.offer && r.car !== 1) / offered, door3: three > 0 ? sum(r => r.offer && r.open === 3 && r.car !== 1) / three : null };
  }

  /* ch5: weight of a family (elder, younger), each { boy, label } with label 0..k-1; label 0 is the one in the news */
  const NEWS = ['elder', 'ask', 'meet'];
  function famWeight(news, e, y) {
    const hit = c => c.boy && c.label === 0;
    if (news === 'elder') return hit(e) ? 1 : 0;
    if (news === 'ask') return hit(e) || hit(y) ? 1 : 0;
    return (hit(e) ? 0.5 : 0) + (hit(y) ? 0.5 : 0);                                // meet: one of the two, by a fair coin
  }
  function family({ news = 'ask', k = 1 } = {}) {
    let kept = 0, both = 0;
    for (let i = 0; i < 2 * k; i++) for (let j = 0; j < 2 * k; j++) {
      const e = { boy: i < k, label: i % k }, y = { boy: j < k, label: j % k }, w = famWeight(news, e, y);
      kept += w; if (e.boy && y.boy) both += w;
    }
    return { kept, both, total: 4 * k * k, p: both / kept };
  }

  /* ch6, ch7 */
  function same(weights, n) {                                                       // chance that at least two of n share a day
    const t = weights.reduce((a, b) => a + b, 0), e = new Float64Array(n + 1); e[0] = 1;
    for (const w of weights) { const p = w / t; for (let j = n; j > 0; j--) e[j] += e[j - 1] * p; }
    let f = e[n]; for (let j = 2; j <= n; j++) f *= j;
    return 1 - f;
  }
  function curve(weights, max) {                                                    // same(…, 1..max) in one pass
    const t = weights.reduce((a, b) => a + b, 0), e = new Float64Array(max + 1); e[0] = 1;
    for (const w of weights) { const p = w / t; for (let j = max; j > 0; j--) e[j] += e[j - 1] * p; }
    const out = [0]; let f = 1; for (let n = 1; n <= max; n++) { f *= n; out[n] = Math.max(0, 1 - f * e[n]); }
    return out;
  }
  const equal = d => new Array(d).fill(1);
  function mine(weights, n) {                                                       // someone among the n - 1 others has your birthday
    const t = weights.reduce((a, b) => a + b, 0); let s = 0;
    for (const w of weights) { const p = w / t; s += p * (1 - Math.pow(1 - p, n - 1)); }
    return s;
  }
  const pairs = n => n * (n - 1) / 2;
  const first = (f, goal = 0.5) => { let n = 1; while (f(n) < goal) n++; return n; };
  /* same or neighbouring day in a circular year of d equal days (Naus 1968) */
  function near(n, d = 365) { let p = 1; for (let i = 1; i < n; i++) p *= (d - n - i) / d; return 1 - p; }

  /* ch8 */
  const atLeast = (p, N) => -Math.expm1(N * Math.log1p(-p));

  /* ch9: P(longest run = L) for L = 0..n */
  function runs(n) {
    const atMost = m => { if (m < 1) return 0; let a = new Float64Array(m + 1); a[1] = 1; for (let i = 1; i < n; i++) { const b = new Float64Array(m + 1); for (let r = 1; r <= m; r++) { b[1] += a[r] / 2; if (r < m) b[r + 1] += a[r] / 2; } a = b; } return a.reduce((x, y) => x + y, 0); };
    const out = [0]; let prev = 0; for (let m = 1; m <= n; m++) { const v = atMost(m); out[m] = v - prev; prev = v; }
    return out;
  }
  const runAtLeast = (n, L) => runs(n).slice(L).reduce((a, b) => a + b, 0);
  function look(seq) {                                                              // seq: array of 0/1
    let best = seq.length ? 1 : 0, cur = 1, alt = 0;
    for (let i = 1; i < seq.length; i++) { if (seq[i] === seq[i - 1]) { cur++; best = Math.max(best, cur); } else { cur = 1; alt++; } }
    return { n: seq.length, best, alt, rate: seq.length > 1 ? alt / (seq.length - 1) : null };
  }
  /* 50 flips the AI model that wrote the page made up to look random: its first attempt, unchanged. One example, not evidence about people */
  const HAND = [...'HTHHTHTTHTHHTTHTHTTTHTHHTHTHTTHHHTHTTHTHHTTHTHHTHT'].map(c => (c === 'H' ? 1 : 0));
  /* chance that a pattern never shows up in n fair flips (tracks the last flips) */
  function never(pat, n) {
    const m = pat.length, next = (s, c) => { const t = pat.slice(0, s) + c; for (let k = Math.min(m, t.length); k > 0; k--) if (t.endsWith(pat.slice(0, k))) return k; return 0; };
    let a = new Float64Array(m + 1); a[0] = 1;
    for (let i = 0; i < n; i++) { const b = new Float64Array(m + 1); for (let s = 0; s < m; s++) for (const c of 'HT') { const k = next(s, c); if (k < m) b[k] += a[s] / 2; } a = b; }
    return a.reduce((x, y) => x + y, 0);
  }
  return { fmt, rng, doors, HOSTS, monty, NEWS, famWeight, family, same, curve, equal, mine, pairs, first, near, atLeast, runs, runAtLeast, look, HAND, never };
});
