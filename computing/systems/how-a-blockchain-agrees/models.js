/* How a blockchain agrees: the page's models as pure functions (UMD: page + node tests).
   No visible text here; every label lives in content.<lang>.md.
   Every input is a round number chosen for the model, not data about any real chain or the value of any asset
   (see BRIEF.md). Time is in seconds unless a name says otherwise. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ChainModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* number formatting shared by page and bindings: thousands separators, fixed decimals, true minus sign */
  function fmt(x, d) {
    d = d == null ? 0 : d;
    if (!isFinite(x)) return String(x);
    const s = Math.abs(x).toFixed(d), parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    const out = parts.join('.');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + out;
  }

  /* seeded RNG (mulberry32) so every run of a model is repeatable */
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const expDraw = (r, mean) => -Math.log(1 - r()) * mean;

  /* ───────── SHA-256 (FIPS 180-4), on the UTF-8 bytes of a string; returns 64 hex digits ───────── */
  const K256 = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
  function utf8(s) {
    if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(s);
    const out = []; const e = unescape(encodeURIComponent(s)); for (let i = 0; i < e.length; i++) out.push(e.charCodeAt(i)); return out;
  }
  const W64 = new Int32Array(64);
  function sha256(str) {
    const b = utf8(str), n = b.length, L = ((n + 9 + 63) >> 6) << 6, m = new Uint8Array(L);
    m.set(b); m[n] = 0x80;
    const bits = n * 8; m[L - 4] = (bits >>> 24) & 255; m[L - 3] = (bits >>> 16) & 255; m[L - 2] = (bits >>> 8) & 255; m[L - 1] = bits & 255;
    m[L - 5] = Math.floor(bits / 4294967296) & 255;
    let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a, h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    const w = W64;
    for (let o = 0; o < L; o += 64) {
      for (let i = 0; i < 16; i++) w[i] = (m[o + 4 * i] << 24) | (m[o + 4 * i + 1] << 16) | (m[o + 4 * i + 2] << 8) | m[o + 4 * i + 3];
      for (let i = 16; i < 64; i++) {
        const x = w[i - 15], y = w[i - 2];
        const s0 = ((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3);
        const s1 = ((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
      }
      let a = h0, b2 = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (let i = 0; i < 64; i++) {
        const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        const t1 = (h + S1 + ((e & f) ^ (~e & g)) + K256[i] + w[i]) | 0;
        const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        const t2 = (S0 + ((a & b2) ^ (a & c) ^ (b2 & c))) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b2; b2 = a; a = (t1 + t2) | 0;
      }
      h0 = (h0 + a) | 0; h1 = (h1 + b2) | 0; h2 = (h2 + c) | 0; h3 = (h3 + d) | 0;
      h4 = (h4 + e) | 0; h5 = (h5 + f) | 0; h6 = (h6 + g) | 0; h7 = (h7 + h) | 0;
    }
    return [h0, h1, h2, h3, h4, h5, h6, h7].map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
  }
  /* how many of the 256 bits differ between two hex digests */
  function bitDiff(h1, h2) {
    let n = 0;
    for (let i = 0; i < h1.length; i++) { let x = parseInt(h1[i], 16) ^ parseInt(h2[i], 16); while (x) { n += x & 1; x >>= 1; } }
    return n;
  }

  /* ───────── ch1: a hash chain with a toy proof of work ───────── */
  const ZERO = '0'.repeat(64);
  const CHAIN = { data: ['A→B 5', 'B→C 2', 'C→A 1', 'A→D 3', 'D→B 4'], k: 3, edit: { i: 1, data: 'B→C 20' } };
  const header = (i, prev, data, nonce) => i + '|' + prev + '|' + data + '|' + nonce;
  const meets = (h, k) => h.lastIndexOf('0'.repeat(k), 0) === 0;
  /* the first nonce from 0 whose header hash starts with k hex zeros; tries = nonces tested */
  function mine(i, prev, data, k, cap) {
    cap = cap || 5e6;
    for (let nonce = 0; nonce < cap; nonce++) { const h = sha256(header(i, prev, data, nonce)); if (meets(h, k)) return { nonce, hash: h, tries: nonce + 1 }; }
    return null;
  }
  /* mine a whole chain from scratch */
  function buildChain(data, k) {
    const out = []; let prev = ZERO;
    data.forEach((d, i) => { const r = mine(i, prev, d, k); out.push({ i, prev, data: d, nonce: r.nonce, hash: r.hash, tries: r.tries }); prev = r.hash; });
    return out;
  }
  /* re-check a chain whose data may have been edited (nonces and stored prev links kept): which blocks still hold */
  function checkChain(blocks, k) {
    let prevReal = ZERO;
    return blocks.map(b => {
      const h = sha256(header(b.i, b.prev, b.data, b.nonce));
      const linkOk = b.prev === prevReal, powOk = meets(h, k);
      prevReal = h;
      return { hash: h, linkOk, powOk, ok: linkOk && powOk };
    });
  }
  /* re-mine from block `from` to the end (after an edit): returns the new chain and the total nonces tried */
  function remineFrom(blocks, from, k) {
    const out = blocks.map(b => Object.assign({}, b)); let tries = 0;
    let prev = from === 0 ? ZERO : sha256(header(out[from - 1].i, out[from - 1].prev, out[from - 1].data, out[from - 1].nonce));
    for (let j = from; j < out.length; j++) {
      const r = mine(out[j].i, prev, out[j].data, k);
      Object.assign(out[j], { prev, nonce: r.nonce, hash: r.hash, tries: r.tries }); tries += r.tries; prev = r.hash;
    }
    return { blocks: out, tries };
  }

  /* ───────── ch2: Merkle tree and proof ───────── */
  const leafHash = tx => sha256(tx);
  const pairHash = (a, b) => sha256(a + b);
  /* levels[0] = leaf hashes, last level = [root]; an odd level duplicates its last hash (as Bitcoin does) */
  function merkleLevels(txs) {
    const lv = [txs.map(leafHash)];
    while (lv[lv.length - 1].length > 1) {
      const cur = lv[lv.length - 1], next = [];
      for (let i = 0; i < cur.length; i += 2) next.push(pairHash(cur[i], i + 1 < cur.length ? cur[i + 1] : cur[i]));
      lv.push(next);
    }
    return lv;
  }
  const merkleRoot = txs => { const lv = merkleLevels(txs); return lv[lv.length - 1][0]; };
  /* the sibling hashes from leaf i up to the root; side 'L' means the sibling sits on the left */
  function merkleProof(txs, i) {
    const lv = merkleLevels(txs), path = [];
    for (let l = 0; l < lv.length - 1; l++) {
      const cur = lv[l], sib = i ^ 1;
      path.push({ hash: sib < cur.length ? cur[sib] : cur[i], side: i & 1 ? 'L' : 'R', level: l, index: sib < cur.length ? sib : i });
      i >>= 1;
    }
    return path;
  }
  function merkleVerify(tx, proof, root) {
    let h = leafHash(tx);
    for (const s of proof) h = s.side === 'L' ? pairHash(s.hash, h) : pairHash(h, s.hash);
    return h === root;
  }
  const proofLen = n => n <= 1 ? 0 : Math.ceil(Math.log2(n));
  const HASH_BYTES = 32, HEADER_BYTES = 80;
  const txList = n => Array.from({ length: n }, (_, i) => 'tx' + i);

  /* ───────── ch3: proof of work, block intervals, retargeting, forks ───────── */
  const POW = { T: 600, W: 2016, clamp: 4 };
  const pWithin = (t, T) => 1 - Math.exp(-t / T);          // exponential gaps: P(next block within t)
  const pGapOver = (t, T) => Math.exp(-t / T);
  const forkRate = (d, T) => 1 - Math.exp(-d / T);          // another block found while the last one is still spreading
  const triesFor = k => Math.pow(16, k);                    // k leading hex zeros
  const blocksPerYear = T => 365 * 86400 / T;
  /* Retarget simulation. Hashrate jumps by `jump` at t = 0 (difficulty was tuned to hashrate 1); every W blocks the
     difficulty is scaled by expected/actual time, clamped to [1/clamp, clamp]. Returns per-period mean interval (s). */
  function retargetRun(o) {
    const P = Object.assign({ jump: 2, periods: 6, seed: 7, T: POW.T, W: POW.W, clamp: POW.clamp }, o || {});
    const r = rng(P.seed); let D = 1; const H = P.jump, out = [];
    for (let k = 0; k < P.periods; k++) {
      const mean = P.T * D / H; let sum = 0; const iv = [];
      for (let b = 0; b < P.W; b++) { const g = expDraw(r, mean); sum += g; if (b % 48 === 0) iv.push(g); }
      out.push({ D, mean: sum / P.W, days: sum / 86400, sample: iv });
      const f = Math.min(P.clamp, Math.max(1 / P.clamp, (P.W * P.T) / sum));
      D *= f;
    }
    return out;
  }
  /* the same, with the expected time instead of random draws */
  function retargetExpected(o) {
    const P = Object.assign({ jump: 2, periods: 6, T: POW.T, clamp: POW.clamp }, o || {});
    let D = 1; const out = [];
    for (let k = 0; k < P.periods; k++) { const mean = P.T * D / P.jump; out.push({ D, mean }); D *= Math.min(P.clamp, Math.max(1 / P.clamp, P.T / mean)); }
    return out;
  }

  /* ───────── ch4: the double-spend race ───────── */
  function poissonPmf(k, lam) { let p = Math.exp(-lam); for (let i = 1; i <= k; i++) p *= lam / i; return p; }
  /* Nakamoto 2008 §11: attacker share q, merchant waits z blocks */
  function nakamoto(q, z) {
    const p = 1 - q; if (q >= p) return 1;
    // the printed form is 1 − Σ_{k≤z} Pois(k)(1 − (q/p)^(z−k)); summed here as positive terms in log space, so tiny
    // risks stay exact and large z (λ > 745) does not underflow e^(−λ)
    const lam = z * q / p, lr = Math.log(q / p), ll = Math.log(lam || 1);
    let sum = 0, lp = -lam;                                   // log Pois(0)
    for (let k = 0; k <= z; k++) { sum += Math.exp(lp + (z - k) * lr); lp += ll - Math.log(k + 1); }
    for (let k = z + 1; k < z + 20000; k++) { const t = Math.exp(lp); sum += t; if (k > lam && t < sum * 1e-17) break; lp += ll - Math.log(k + 1); }
    return Math.min(1, sum);
  }
  function binom(n, k) { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; }
  /* Grunspan & Pérez-Marco 2018: the attacker's progress is negative binomial, not Poisson */
  /* Their result, 1 − Σ_{k<z} (p^z q^k − q^z p^k) C(k+z−1, k), equals 2 Σ_{k<z} C(k+z−1, k) q^z p^k (the two
     negative-binomial tails); the second form has no cancellation, so tiny risks stay exact. */
  function exactRace(q, z) {
    const p = 1 - q; if (q >= p || z <= 0) return 1;
    let s = 0, lt = z * Math.log(q);                         // log of the k = 0 term, C(z−1, 0) q^z (log space: no underflow)
    for (let k = 0; k < z; k++) { s += Math.exp(lt); lt += Math.log(p * (k + z) / (k + 1)); }
    return Math.min(1, 2 * s);
  }
  /* the printed Grunspan–Pérez-Marco form, kept for the tests */
  function exactRacePrinted(q, z) {
    const p = 1 - q; if (q >= p) return 1;
    let s = 1; for (let k = 0; k < z; k++) s -= (Math.pow(p, z) * Math.pow(q, k) - Math.pow(q, z) * Math.pow(p, k)) * binom(k + z - 1, k);
    return s;
  }
  /* gambler's ruin: chance of ever making up a deficit of d blocks */
  const catchUp = (q, d) => { const p = 1 - q; return d <= 0 || q >= p ? 1 : Math.pow(q / p, d); };
  /* smallest z that pushes the risk below eps */
  /* the risk falls monotonically in z: double until below eps, then bisect; Infinity above the cap or at q ≥ 1/2 */
  const Z_CAP = 100000;
  function zFor(q, eps, f) {
    f = f || nakamoto; if (q >= 0.5) return Infinity;
    if (f(q, 0) < eps) return 0;
    let hi = 1; while (f(q, hi) >= eps) { hi *= 2; if (hi > Z_CAP) return Infinity; }
    let lo = hi >> 1;                                       // f(lo) ≥ eps > f(hi)
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (f(q, mid) < eps) hi = mid; else lo = mid; }
    return hi;
  }
  /* Monte Carlo race: honest mines z blocks, then the attacker tries to draw level. Deficit cap stops hopeless runs. */
  function raceMC(q, z, runs, seed, cap) {
    const r = rng(seed || 11); cap = cap || 60; let win = 0;
    for (let n = 0; n < runs; n++) {
      let h = 0, a = 0;
      while (h < z) { if (r() < q) a++; else h++; }
      let d = h - a;
      while (d > 0 && d < cap) d += r() < q ? -1 : 1;
      if (d <= 0) win++;
    }
    return win / runs;
  }
  /* one race drawn for the picture: the two chains' heights after each block event */
  function raceTrace(q, z, seed, maxSteps) {
    const r = rng(seed || 3); let h = 0, a = 0; const pts = [[0, 0]]; maxSteps = maxSteps || 80;
    for (let s = 0; s < maxSteps; s++) {
      if (r() < q) a++; else h++;
      pts.push([h, a]);
      if (h >= z && a >= h) return { pts, win: true };
      if (h >= z && h - a >= 12) return { pts, win: false };
    }
    return { pts, win: false };
  }

  /* ───────── ch5: Byzantine quorums ───────── */
  /* n voters, a decision needs `q` votes, `b` of the voters are Byzantine (may vote both ways) */
  function bft(n, q, b) {
    const overlap = 2 * q - n;                    // the least two quorums can share
    const safe = overlap > b;                     // the shared part always holds an honest voter
    const live = n - b >= q;                      // the honest alone can still form a quorum
    // worst case for safety: the honest split as evenly as possible, the Byzantine tell each half "yes"
    const hon = n - b, g1 = Math.ceil(hon / 2), g2 = hon - g1;
    const both = g1 + b >= q && g2 + b >= q;
    return { overlap, safe, live, g1, g2, A: g1 + b, B: g2 + b, both };
  }
  const twoThirds = n => Math.floor(2 * n / 3) + 1;  // more than 2/3
  const majority = n => Math.floor(n / 2) + 1;
  const maxFaulty = n => Math.floor((n - 1) / 3);    // n ≥ 3f + 1

  /* ───────── ch6: incentives — selfish mining (Eyal & Sirer 2014) and the cost of a majority attack ───────── */
  function selfishRevenue(a, g) {
    const num = a * Math.pow(1 - a, 2) * (4 * a + g * (1 - 2 * a)) - Math.pow(a, 3);
    const den = 1 - a * (1 + (2 - a) * a);
    return num / den;
  }
  const selfishThreshold = g => (1 - g) / (3 - 2 * g);
  /* the same strategy simulated block by block; returns the selfish pool's share of the blocks that end up in the chain */
  function selfishSim(a, g, events, seed) {
    const r = rng(seed || 5); let lead = 0, race = false, S = 0, H = 0;
    for (let n = 0; n < events; n++) {
      const sel = r() < a;
      if (race) {
        if (sel) S += 2; else if (r() < g) { S += 1; H += 1; } else H += 2;
        race = false; lead = 0; continue;
      }
      if (sel) { lead++; continue; }
      if (lead === 0) H += 1;
      else if (lead === 1) { race = true; lead = 0; }
      else if (lead === 2) { S += 2; lead = 0; }
      else { S += 1; lead--; }
    }
    return S / (S + H);
  }
  /* Majority attack. The attacker's hashrate is `ratio` times the honest network's (share = ratio/(1+ratio)).
     Time is in honest block intervals; the merchant waits z honest blocks; the attack ends when the attacker's chain
     is longer. Exact expectation by dynamic programming over (honest, attacker) block counts. */
  function attackTime(ratio, z) {
    if (ratio <= 1) return Infinity;
    const u = ratio / (1 + ratio);                 // the next block is the attacker's
    const drift = 2 * u - 1;
    // after the honest chain reaches z blocks, a deficit d ≥ 0 needs (d + 1)/drift more blocks on average
    const rest = d => d >= 0 ? (d + 1) / drift : 0;
    if (z <= 0) return rest(0) / (1 + ratio);
    // p[h] = probability that after s blocks the honest chain has h < z blocks (the attacker has s − h)
    let p = new Float64Array(z); p[0] = 1; let mass = 1, expectN = 0;
    for (let s = 0; s < 200000 && mass > 1e-13; s++) {
      const q2 = new Float64Array(z);
      for (let h = 0; h < z; h++) {
        const pr = p[h]; if (!pr) continue;
        q2[h] += pr * u;                                           // attacker's block
        if (h + 1 < z) q2[h + 1] += pr * (1 - u);
        else { const a = s - h, pa = pr * (1 - u); expectN += pa * (s + 1 + rest(z - a)); mass -= pa; }
      }
      p = q2;
    }
    return expectN / (1 + ratio);                  // blocks arrive at rate 1 + ratio per honest interval
  }
  /* rented at the honest miners' break-even cost: one honest interval of the whole honest network costs one block reward */
  const attackCost = (ratio, z) => ratio * attackTime(ratio, z);
  const ratioOf = share => share / (1 - share);

  /* ───────── ch7: a contract is a state machine; order changes the state ───────── */
  const AMM = { x: 1000, y: 1000, fee: 0.003, user: 100, front: 50, tol: 0.10 };
  function swapOut(pool, dir, amt, fee) {
    const f = fee == null ? AMM.fee : fee, inN = amt * (1 - f);
    return dir === 'AB' ? pool.y * inN / (pool.x + inN) : pool.x * inN / (pool.y + inN);
  }
  /* the user's quote if executed alone, and the minimum it will accept */
  const quote = o => swapOut({ x: o.x, y: o.y }, 'AB', o.user, o.fee);
  /* apply transactions in order. U: user swaps `user` A→B, reverts if out < minOut. F: front-runner swaps `front` A→B.
     S: front-runner swaps all its B back to A. Returns every step, the final state and its fingerprint. */
  function runOrder(order, o) {
    const P = Object.assign({}, AMM, o || {});
    const st = { x: P.x, y: P.y, uB: 0, uA: P.user, fA: P.front, fB: 0 };
    const minOut = quote(P) * (1 - P.tol), log = [];
    for (const tx of order) {
      let out = 0, ok = true;
      if (tx === 'U') {
        out = swapOut(st, 'AB', P.user, P.fee);
        if (out < minOut) ok = false; else { st.x += P.user; st.y -= out; st.uA -= P.user; st.uB += out; }
      } else if (tx === 'F') {
        out = swapOut(st, 'AB', P.front, P.fee); st.x += P.front; st.y -= out; st.fA -= P.front; st.fB += out;
      } else if (tx === 'S') {
        const amt = st.fB; out = amt > 0 ? swapOut(st, 'BA', amt, P.fee) : 0; st.y += amt; st.x -= out; st.fB = 0; st.fA += out;
      }
      log.push({ tx, ok, out });
    }
    const r2 = v => Math.round(v * 1e6) / 1e6;
    const state = { x: r2(st.x), y: r2(st.y), uA: r2(st.uA), uB: r2(st.uB), fA: r2(st.fA), fB: r2(st.fB) };
    return { log, st, minOut, fGain: st.fA - P.front, stateHash: sha256(JSON.stringify(state)) };
  }
  const BASE_GAS = 21000;

  return {
    fmt, rng, sha256, bitDiff,
    ZERO, CHAIN, header, meets, mine, buildChain, checkChain, remineFrom,
    leafHash, pairHash, merkleLevels, merkleRoot, merkleProof, merkleVerify, proofLen, HASH_BYTES, HEADER_BYTES, txList,
    POW, pWithin, pGapOver, forkRate, triesFor, blocksPerYear, retargetRun, retargetExpected,
    poissonPmf, nakamoto, binom, exactRace, exactRacePrinted, catchUp, zFor, raceMC, raceTrace,
    bft, twoThirds, majority, maxFaulty,
    selfishRevenue, selfishThreshold, selfishSim, attackTime, attackCost, ratioOf,
    AMM, swapOut, quote, runOrder, BASE_GAS
  };
});
