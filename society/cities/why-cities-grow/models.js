/* Why cities grow: the page's models. Parameters marked TUNED are this page's own.
   - ch2  thicker market: skills and jobs sit on a circle of length 1; the job nearest to a worker among n random ones is on average
          1/(2(n + 1)) away; a fit within tolerance t exists with probability 1 - (1 - 2t)^n. Exact. Jobs per town and tolerance TUNED.
   - ch4  387 US metropolitan areas (50 states and DC): resident population on 1 July 2024 (Census Bureau, vintage 2025) and gross
          domestic product in 2024 (Bureau of Economic Analysis, CAGDP2, county figures added up by metropolitan area; five metro areas
          in Virginia use BEA's county-plus-city groups). Exponent = least-squares slope of ln(GDP) on ln(population): OUR calculation.
   - ch5  rank-size fits on the same 387 areas: slope of ln(rank - 1/2) on ln(population) (Gabaix and Ibragimov's correction).
          Random growth with a floor (Gabaix 1999): every town's size is multiplied by a random factor of mean 1; none falls below a
          floor given as a share of the mean. Steady-state exponent 1/(1 - floor), his Proposition 1. Number of towns and spread TUNED.
   - ch7  Braess 1968: links ab and cz cost 10x, bz and ac cost 50 + x, bc costs 10 + x; his total flow is 6. Demand slider is ours.
   - ch8  one road: BPR travel time t0 (1 + 0.15 (V/C)^4), trips V = V0 (cost/cost0)^(-e). All numbers TUNED except the BPR form.
   - ch9  intelligent driver model (Treiber, Hennecke and Helbing 2000) on a ring. Track lengths, car counts: Sugiyama et al. 2008 (22 cars,
          230 m), Tadaki et al. 2013 (314 m). Driver parameters TUNED so that jams start between 25 and 28 cars on 314 m and move
          backward at about 20 km/h. Stability from the characteristic equation of the linearised ring. */
(function (root) {
  'use strict';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function fmt(x, d) {
    if (!isFinite(x)) return '∞';
    const v = Math.abs(x) < 0.5 * Math.pow(10, -(d || 0)) ? 0 : x;
    return v.toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
  }
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const sum = a => a.reduce((x, y) => x + y, 0);
  function ols(xs, ys) { // slope, intercept, R2
    const n = xs.length, mx = sum(xs) / n, my = sum(ys) / n; let sxx = 0, sxy = 0, syy = 0;
    for (let i = 0; i < n; i++) { const a = xs[i] - mx, b = ys[i] - my; sxx += a * a; sxy += a * b; syy += b * b; }
    const slope = sxy / sxx; let w = 0; for (let i = 0; i < n; i++) { const a = xs[i] - mx; w += (a * (ys[i] - my - slope * a)) ** 2; }
    return { n, slope, icept: my - slope * mx, r2: sxy * sxy / (sxx * syy), se: Math.sqrt(w * n / (n - 2)) / sxx }; // se allows for uneven scatter (HC1)
  }

  /* ───────── ch1: one place, two definitions (UN, WUP 2025, table 2.2; millions, 2025) ───────── */
  const DEFS = { jkt: [42, 12], dha: [37, 25], tyo: [33, 37], del: [30, 35], sha: [30, 30], can: [28, 15], sel: [22, 10] };

  /* ───────── ch2: a thicker market ───────── */
  const mismatch = n => 1 / (2 * (n + 1));
  const fitChance = (n, tol) => 1 - Math.pow(1 - 2 * tol, n);
  const circ = (a, b) => { const d = Math.abs(a - b); return Math.min(d, 1 - d); };
  function market(n, seed) { // one drawn town: your place on the circle is 0; n jobs
    const r = rng(seed || 7), jobs = Array.from({ length: n }, () => r()); let best = 0;
    jobs.forEach((j, i) => { if (circ(j, 0) < circ(jobs[best], 0)) best = i; });
    return { jobs, best, d: circ(jobs[best], 0) };
  }

  /* ───────── ch3: an elasticity as a gain per doubling ───────── */
  const perDoubling = (e, k) => Math.pow(k || 2, e) - 1;
  const EL = { rawLo: 0.04, rawHi: 0.07, fixed: 0.02, spain: 0.025, spain7: 0.049 };

  /* ───────── ch4, ch5: US metropolitan areas, [population, GDP in million dollars] ───────── */
  const RAW = [20080087,2473683,12906895,1368664,9411198,943376,8353600,818207,7777907,761206,6420229,610998,6415518,755381,6399981,571652,6313158,583588,5169873,434742,5022230,651966,4747876,267269,4623434,807555,4377045,348274,4118815,600749,3760895,362515,3405357,261515,3287542,332274,3081092,327535,2919982,230844,2884708,285199,2853522,274195,2811394,243825,2774738,201302,2567149,269622,2531245,227344,2459807,202141,2425152,206737,2385746,194702,2299751,211610,2253287,187562,2220716,196441,2183424,210645,2163236,190594,2162758,223531,1976995,440264,1793439,135093,1759347,138842,1701280,118723,1572498,140112,1558927,145593,1499068,103403,1395134,108450,1374727,125355,1345629,107668,1302282,160627,1199830,72762,1194316,93187,1175992,87208,1166241,131377,1157163,91277,1073456,64993,1061080,71035,1055265,79237,1000266,105790,999627,68571,990142,87206,974112,112060,973384,90215,959488,69642,934945,60050,924648,63137,924628,63416,913612,30195,911532,87034,884447,73292,884157,61265,883722,59944,883344,52146,874088,71363,871029,63303,861667,52378,851434,43591,845389,60099,833431,67774,820950,60838,817149,44981,799545,57102,777099,54619,772588,55150,758992,49403,750777,80059,737391,33779,714344,46293,705542,73334,705337,45717,700152,49561,667789,41243,659504,45644,656254,41784,653548,53129,635550,38791,618157,71760,614139,54805,608497,40530,607433,45312,604663,41447,599402,46057,589864,44722,577538,50172,573465,50138,573341,48911,573173,35703,562062,40115,557372,31245,556794,28074,542122,45119,539843,31546,530816,41968,506188,28301,496363,29970,485363,39473,483851,26180,480374,31868,476759,34659,469986,28582,463418,30714,462866,33176,461480,33668,455076,37525,450145,32305,443423,26836,443081,41368,438379,27035,434036,34476,433447,36357,432952,17433,430442,39364,427995,17157,427464,26326,424591,22264,422979,27637,420683,25541,416722,33888,414307,22980,412193,29030,404623,35563,401288,20429,399807,24398,399102,34498,397329,57330,396728,23786,396048,26363,392907,26167,387933,25934,383764,28807,382081,23039,379916,28919,374200,28102,373361,20444,372561,26476,371280,29531,368956,35268,367055,20199,364664,23311,363561,28620,357221,22517,349231,31515,346603,18585,336491,21356,335026,29016,329485,39982,324469,21289,324393,19620,320317,22075,316291,22885,314087,19490,310936,16117,310201,24704,309220,34684,307067,20122,302132,20762,296807,12730,296451,20171,286660,16195,286095,20509,283171,23349,282153,24455,281631,15775,281273,18105,280728,17925,280570,16211,277665,17273,277405,23767,274270,19301,272519,24892,267002,14245,266610,22526,266435,14965,264207,18769,263122,20681,261652,13212,261417,20571,258971,13125,251196,11704,249529,16368,248549,19652,243438,13963,243327,21086,239344,15335,239146,17262,237876,14040,234601,18755,233951,17485,232976,12612,232778,15689,230100,18647,228314,20086,228104,10770,227968,15770,227229,20430,226600,14433,226262,9149,224159,14714,223545,18121,223095,11770,221388,11383,221347,13076,218164,14744,214867,11285,214672,12026,211456,9568,210837,16439,208586,12423,208431,11189,208196,20272,207244,11666,206057,10303,205960,16369,204882,14514,204415,11030,201564,15836,201000,13337,199607,13387,198441,11792,193803,12229,192876,11755,192481,15072,189362,63195,188398,10944,187762,11076,186374,9525,183719,10967,183716,11835,183361,9123,183095,9997,182771,12995,181497,11563,181465,14398,181392,11842,180882,12660,177225,8216,175905,12614,173294,14363,171560,11020,171512,21640,171375,12037,170863,12583,170654,16683,170162,8426,169821,6644,169208,12677,168774,10030,168448,10676,165665,11274,164679,10305,164490,10062,162320,12677,161400,9163,160329,9723,159899,9245,159588,8868,159476,8310,158505,11102,157320,10356,157283,9810,157175,8009,156511,10369,156445,9973,156407,8348,156371,7526,155870,8086,155272,9657,154261,7371,154119,9665,152750,8034,152394,9644,151898,11762,150865,8291,150030,10649,149400,8597,148043,7793,147856,9344,146957,9599,146735,7571,145707,8044,145609,11672,145392,8234,144658,10797,141918,10581,139983,6259,139111,10940,139094,12350,138696,7911,138592,10475,136170,6075,135017,11639,134395,9129,133611,9103,133115,14576,132584,6583,132522,7024,132250,8749,131392,8261,129905,6210,129049,9323,128599,7106,128145,9016,127800,7700,127658,9003,127498,11637,127394,7064,127140,7044,126899,10107,125199,7382,125083,9081,124957,6079,122755,8020,121716,9598,121168,6747,120939,6882,120525,6975,120051,8119,119189,8064,118091,9758,117563,6857,116303,6156,115600,6830,113764,7367,113374,7808,113356,6513,113139,6603,112918,7636,112795,8003,112752,5381,111349,5703,110739,5960,109892,3698,108383,5589,107155,4755,105814,9474,104788,6282,104721,6893,104439,7480,104394,7899,104316,7570,103475,4013,102567,8556,102432,4703,101687,8498,101198,5674,100952,10740,99949,9287,99910,4732,99391,6514,99033,9382,98638,5706,97590,6097,96612,6307,94624,7495,90969,4406,90030,5438,88143,3799,87558,4797,84942,9466,84668,5659,84018,5441,83768,7756,80837,4648,80271,7055,78273,6214,75649,5909,65432,4067,62109,5080,62044,4001,58580,2474,58300,5359];
  const METRO = []; for (let i = 0; i < RAW.length; i += 2) METRO.push({ p: RAW[i], g: RAW[i + 1] });
  function scaling(min) { // cities with at least `min` people
    const S = METRO.filter(m => m.p >= (min || 0)), x = S.map(m => Math.log(m.p)), f = ols(x, S.map(m => Math.log(m.g))), c = ols(x, S.map(m => Math.log(m.g / m.p)));
    const med = S.map(m => m.g / m.p * 1e6).sort((a, b) => a - b);
    return { n: S.length, beta: f.slope, ci: [f.slope - 1.96 * f.se, f.slope + 1.96 * f.se], icept: f.icept, r2: f.r2, r2pc: c.r2, beta1: c.slope, icept1: c.icept, dbl: Math.pow(2, f.slope) - 1, pc: Math.pow(2, c.slope) - 1, lo: med[0], hi: med[med.length - 1], S };
  }
  function rankFit(N, half) { const S = METRO.slice(0, N), f = ols(S.map(m => Math.log(m.p)), S.map((m, i) => Math.log(i + 1 - (half == null ? 0.5 : half)))); return { n: N, z: -f.slope, se: -f.slope * Math.sqrt(2 / N), icept: f.icept, min: S[N - 1].p }; }

  /* random growth, with or without a floor */
  const GROW = { n: 1000, sd: 0.2, every: 20, last: 1000, top: 300, seed: 11 };
  function gauss(r) { let spare = null; return () => { if (spare != null) { const s = spare; spare = null; return s; } const u = Math.sqrt(-2 * Math.log(1 - r())), v = 2 * Math.PI * r(); spare = u * Math.sin(v); return u * Math.cos(v); }; }
  function grow(o) { // keeps a sorted snapshot every `every` rounds; sizes are relative to the mean town
    const p = { ...GROW, floor: 0.1, ...o }, g = gauss(rng(p.seed)), S = new Float64Array(p.n).fill(1), snaps = [], half = p.sd * p.sd / 2;
    const snap = t => { const a = Array.from(S).sort((x, y) => y - x); snaps.push({ t, a, ...shape(a) }); };
    snap(0);
    for (let t = 1; t <= p.last; t++) {
      let T = 0; for (let i = 0; i < p.n; i++) { S[i] *= Math.exp(p.sd * g() - half); T += S[i]; }
      const m = T / p.n; for (let i = 0; i < p.n; i++) { S[i] /= m; if (S[i] < p.floor) S[i] = p.floor; }
      if (t % p.every === 0) snap(t);
    }
    return { p, snaps, target: p.floor > 0 ? 1 / (1 - p.floor) : null };
  }
  function shape(a) { // exponent of the 300 largest towns, by the rank - 1/2 regression
    const k = GROW.top; if (a[0] / a[k - 1] < 1.0001) return { z: null, top: a[0] / sum(a) };
    const f = ols(a.slice(0, k).map(Math.log), a.slice(0, k).map((v, i) => Math.log(i + 0.5)));
    return { z: -f.slope, icept: f.icept, k, top: a[0] / sum(a), ratio: a[0] / a[1] };
  }

  const growRange = (floor, runs) => { const z = []; for (let s = 1; s <= runs; s++) z.push(grow({ floor, seed: s, every: GROW.last }).snaps[1].z); z.sort((a, b) => a - b); return { lo: z[0], mean: sum(z) / runs, hi: z[runs - 1] }; };

  /* endlessly many towns but steps of finite size: ln(size / floor) is a walk held at 0, so its mean follows from Spitzer's identity; the exponent z gives the drift z sd^2 / 2 */
  const erfc = x => { const t = 1 / (1 + 0.5 * Math.abs(x)), r = t * Math.exp(-x * x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); return x >= 0 ? r : 2 - r; }, Phi = x => erfc(-x / Math.SQRT2) / 2;
  function stepExponent(floor, sd) {
    const ratio = z => { let S = 0; for (let n = 1; n <= 20000; n++) { const m = -z * sd * sd / 2 * n, s = sd * Math.sqrt(n), q = (Math.exp(m + s * s / 2) * Phi((m + s * s) / s) - Phi(m / s)) / n; S += q; } return Math.exp(-S + sd * sd * (z - 1) / 2); };
    let lo = 1.01, hi = 3; for (let i = 0; i < 30; i++) { const z = (lo + hi) / 2; ratio(z) < floor ? lo = z : hi = z; } return (lo + hi) / 2;
  }

  /* ───────── ch6: reach of a half-hour trip ───────── */
  const reach = (kmh, min) => kmh * (min == null ? 30 : min) / 60;

  /* ───────── ch7: Braess ───────── */
  const BR = { ab: x => 10 * x, cz: x => 10 * x, bz: x => 50 + x, ac: x => 50 + x, bc: x => 10 + x };
  function braessTime(outer, mid) { // outer = flow on each side route, mid = flow through b-c
    const x = outer + mid; return { side: BR.ab(x) + BR.bz(outer), mid: BR.ab(x) + BR.bc(mid) + BR.cz(x) };
  }
  function braess(d, open) { // every driver takes the quickest route (Wardrop equilibrium)
    if (!open) { const t = braessTime(d / 2, 0).side; return { mid: 0, outer: d / 2, t }; }
    const mid = clamp((40 - 4.5 * d) / 6.5, 0, d), outer = (d - mid) / 2, T = braessTime(outer, mid);
    return { mid, outer, t: mid >= d - 1e-12 ? T.mid : T.side };
  }
  const braessBest = d => { let best = Infinity; for (let i = 0; i <= 2000; i++) { const m = d * i / 2000, o = (d - m) / 2, T = braessTime(o, m); best = Math.min(best, (2 * o * T.side + m * T.mid) / d); } return best; };
  const BR_HARM = [40 / 15.5, 40 / 4.5]; // link makes everyone slower between these demands

  /* ───────── ch8: one road, more lanes or a charge ───────── */
  const ROAD = { t0: 20, lane: 2000, lanes0: 2, v0: 5200, value: 0.25 }; // minutes, cars per hour per lane, lanes, cars wanting to go at today's cost, money per minute
  const bpr = (V, C, t0) => t0 * (1 + 0.15 * Math.pow(V / C, 4));
  function road(o) {
    const p = { ...ROAD, lanes: 2, toll: 0, e: 2, ...o }, C = p.lane * p.lanes, C0 = p.lane * p.lanes0, cost0 = p.value * bpr(p.v0, C0, p.t0);
    let lo = 0, hi = p.v0 * 20;
    for (let i = 0; i < 80; i++) { const V = (lo + hi) / 2, want = p.v0 * Math.pow((p.value * bpr(V, C, p.t0) + p.toll) / cost0, -p.e); want > V ? lo = V : hi = V; }
    const V = (lo + hi) / 2, t = bpr(V, C, p.t0), fixed = bpr(p.v0, C, p.t0), t1 = bpr(p.v0, C0, p.t0);
    return { V, t, C, p, base: t1, fixed, cost: p.value * t + p.toll, lost: t1 - fixed > 1e-9 ? 1 - (t1 - t) / (t1 - fixed) : 0, fill: C > C0 ? (V / p.v0 - 1) / (C / C0 - 1) : 0 };
  }

  /* ───────── ch9: cars on a ring, intelligent driver model ───────── */
  const IDM = { v0: 50 / 3.6, T: 0.6, s0: 1, a: 1.6, b: 4, l: 4.5, d: 4, kick: 2, secs: 420, dt: 0.05 };
  function idmAcc(v, s, dv, p) { const w = p.s0 + Math.max(0, v * p.T + v * dv / (2 * Math.sqrt(p.a * p.b))); return p.a * (1 - Math.pow(v / p.v0, p.d) - Math.pow(w / Math.max(s, 0.01), 2)); }
  function evenSpeed(gap, p) { if (gap <= p.s0) return 0; let lo = 0, hi = p.v0; for (let i = 0; i < 70; i++) { const v = (lo + hi) / 2; idmAcc(v, gap, 0, p) > 0 ? lo = v : hi = v; } return (lo + hi) / 2; }
  function sens(gap, p) { // how acceleration answers to a longer gap, to one's own speed, and to the leader pulling away
    const v = evenSpeed(gap, p), w = p.s0 + v * p.T;
    return { v, fs: 2 * p.a * w * w / Math.pow(gap, 3), fv: -p.a * (p.d * Math.pow(v, p.d - 1) / Math.pow(p.v0, p.d) + 2 * w * p.T / (gap * gap)), fl: 2 * p.a * w * v / (2 * Math.sqrt(p.a * p.b) * gap * gap) };
  }
  function growth(N, L, o) { // fastest growth rate (per second) of a small disturbance: roots of x^2 = fs(z-1) + fv x + fl(z-1) x, z = exp(2 pi i k/N)
    const p = { ...IDM, ...o }, q = sens(L / N - p.l, p); let best = -Infinity, bk = 0;
    for (let k = 1; k <= N / 2; k++) {
      const th = 2 * Math.PI * k / N, zr = Math.cos(th) - 1, zi = Math.sin(th), br = q.fv + q.fl * zr, bi = q.fl * zi, dr = br * br - bi * bi + 4 * q.fs * zr, di = 2 * br * bi + 4 * q.fs * zi, r = Math.hypot(dr, di);
      const x = (br + Math.sqrt(Math.max(0, (r + dr) / 2))) / 2; if (x > best) { best = x; bk = k; }
    }
    return { rate: best, k: bk, v: q.v };
  }
  function longWaveStable(gap, o) { const p = { ...IDM, ...o }, q = sens(gap, p), c = -q.fs / q.fv; return c * c < q.fs / 2 + q.fl * c; } // c = dv/dgap of the even flow
  function ring(o) { // deterministic run: even spacing, car 0 slowed by `kick` m/s; samples once a second
    const p = { ...IDM, N: 22, L: 230, ...o }, N = p.N, v0 = evenSpeed(p.L / N - p.l, p), x = new Float64Array(N), v = new Float64Array(N).fill(v0), A = new Float64Array(N), per = Math.round(1 / p.dt), X = [], V = [];
    for (let i = 0; i < N; i++) x[i] = i * p.L / N; v[0] = Math.max(0, v0 - p.kick);
    const steps = Math.round(p.secs * per);
    for (let k = 0; k <= steps; k++) {
      if (k % per === 0) { X.push(Array.from(x)); V.push(Array.from(v)); }
      for (let i = 0; i < N; i++) { const j = i + 1 < N ? i + 1 : 0, s = x[j] - x[i] + (j ? 0 : p.L) - p.l; A[i] = idmAcc(v[i], s, v[i] - v[j], p); }
      for (let i = 0; i < N; i++) { const n = Math.max(0, v[i] + A[i] * p.dt); x[i] += (v[i] + n) / 2 * p.dt; v[i] = n; }
    }
    const tail = V.slice(-60), all = tail.flat(), first = V.findIndex(a => Math.min(...a) < 0.1);
    return { p, X, V, even: v0 * 3.6, slow: Math.min(...all) * 3.6, fast: Math.max(...all) * 3.6, mean: sum(all) / all.length * 3.6, stopAt: first, wave: Math.max(...all) - Math.min(...all) > 3 ? waveSpeed(X, V, p.L) : null, stopped: V[V.length - 1].filter(z => z * 3.6 < 3).length, flow: sum(all) / all.length * N / p.L * 3600 };
  }
  function waveSpeed(X, V, L) { // km/h; the slow patch is followed as the phase of the first Fourier mode of (mean speed - speed) around the ring
    const n = V.length, ph = [];
    for (let t = n - 100; t < n; t++) { const m = sum(V[t]) / V[t].length; let c = 0, s = 0; V[t].forEach((v, i) => { const a = 2 * Math.PI * X[t][i] / L; c += (m - v) * Math.cos(a); s += (m - v) * Math.sin(a); }); if (Math.hypot(c, s) < 0.05 * V[t].length) return null; ph.push(Math.atan2(s, c)); }
    let u = 0; for (let i = 1; i < ph.length; i++) { let d = ph[i] - ph[i - 1]; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; u += d; }
    return u / (ph.length - 1) * L / (2 * Math.PI) * 3.6;
  }

  /* ───────── ch8, ch10: published figures drawn on the page ───────── */
  const LONDON = { y: ['2003–04', '2005', '2006', '2007'], cong: [30, 21, 8, 0], traffic07: 21 }; // TfL, sixth annual report: congestion below the 2002 level, per cent
  const STHLM = { y: ['2006', '2007', '2008', '2009', '2010', '2011', '2012', '2013'], d: [21.0, 18.7, 18.1, 18.2, 18.7, 20.5, 21.4, 22.1] }; // Eliasson 2014, table 1
  const GBG = [52597, 46855, 47581]; // Gothenburg, vehicles an hour across the cordon in charged hours, 2012 to 2014, adjusted for outside factors: Börjesson and Kristoffersson 2017, table 4
  const DETROIT = [[1950, 1849568], [1960, 1670144], [1970, 1511482], [1980, 1203339], [1990, 1027974], [2000, 951232], [2010, 713777], [2020, 639534], [2025, 649095]];

  const API = { fmt, clamp, rng, sum, ols, DEFS, mismatch, fitChance, circ, market, perDoubling, EL, METRO, scaling, rankFit, GROW, grow, growRange, shape, stepExponent, reach, braess, braessTime, braessBest, BR_HARM, ROAD, bpr, road, IDM, idmAcc, evenSpeed, sens, growth, longWaveStable, ring, waveSpeed, LONDON, STHLM, GBG, DETROIT };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.CityModels = API;
})(typeof window !== 'undefined' ? window : globalThis);
